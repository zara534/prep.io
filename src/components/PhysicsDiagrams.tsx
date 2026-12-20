import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type PhysicsDiagramId = Extract<
  DiagramId,
  | 'vernier-micrometer'
  | 'projectile-motion'
  | 'machines-efficiency'
  | 'wave-simulator'
  | 'optics-raybox'
  | 'ohms-circuit-lab'
  | 'ac-impedance-lab'
  | 'nuclear-decay-sim'
  | 'quantum-photoelectric'
>;

export function isPhysicsDiagram(id: DiagramId): id is PhysicsDiagramId {
  return (
    id === 'vernier-micrometer' ||
    id === 'projectile-motion' ||
    id === 'machines-efficiency' ||
    id === 'wave-simulator' ||
    id === 'optics-raybox' ||
    id === 'ohms-circuit-lab' ||
    id === 'ac-impedance-lab' ||
    id === 'nuclear-decay-sim' ||
    id === 'quantum-photoelectric'
  );
}

const MACHINE_TYPES = [
  {
    id: 'lever',
    name: 'First-Class Lever',
    vrFormula: 'Effort arm ÷ Load arm',
    vr: 4.0,
    idealPct: 85,
    note: 'Crowbar or pliers. Friction at the fulcrum lowers Mechanical Advantage (MA) slightly below Velocity Ratio (VR).',
  },
  {
    id: 'pulley',
    name: 'Block & Tackle (4 Pulleys)',
    vrFormula: 'Number of supporting ropes (n)',
    vr: 4.0,
    idealPct: 75,
    note: 'VR equals total pulleys / rope sections supporting the moving block. Extra effort goes into lifting the lower pulley block itself!',
  },
  {
    id: 'incline',
    name: 'Inclined Plane (30°)',
    vrFormula: '1 / sin θ = Length ÷ Height',
    vr: 2.0,
    idealPct: 70,
    note: 'Longer, gentler ramps increase VR so less effort force is needed to roll heavy drums onto a truck.',
  },
  {
    id: 'wheel',
    name: 'Wheel & Axle',
    vrFormula: 'Radius of Wheel (R) ÷ Radius of Axle (r)',
    vr: 5.0,
    idealPct: 80,
    note: 'Used in windlass water wells and car steering wheels. Large wheel radius multiplies small turning force.',
  },
  {
    id: 'screw',
    name: 'Screw Jack',
    vrFormula: '2πr ÷ Pitch (p)',
    vr: 62.8,
    idealPct: 35,
    note: 'Massive VR lets one person lift a 1,500 kg car, but heavy screw-thread friction keeps efficiency under 50% (preventing slip-back!).',
  },
];

const LENS_CASES = [
  {
    id: 'beyond-2f',
    label: 'u > 2F',
    uPx: 38,
    title: 'Object Beyond 2F',
    vDesc: 'Between F and 2F (opposite side)',
    nature: 'Real, Inverted, Diminished',
    use: 'Box / DSLR Camera & Human Eye',
    vX: 204,
    imgH: 18,
  },
  {
    id: 'at-2f',
    label: 'u = 2F',
    uPx: 70,
    title: 'Object Exactly at 2F',
    vDesc: 'At 2F (opposite side)',
    nature: 'Real, Inverted, Same Size (m = 1)',
    use: 'Photocopier (1:1 inversion relay)',
    vX: 230,
    imgH: 30,
  },
  {
    id: 'between-f-2f',
    label: 'F < u < 2F',
    uPx: 92,
    title: 'Object Between F and 2F',
    vDesc: 'Beyond 2F (opposite side)',
    nature: 'Real, Inverted, Magnified',
    use: 'Slide / Cinema Projector & Objective Lens',
    vX: 266,
    imgH: 48,
  },
  {
    id: 'inside-f',
    label: 'u < F',
    uPx: 130,
    title: 'Object Inside Focal Length (u < F)',
    vDesc: 'Same side as object (behind object)',
    nature: 'Virtual, Upright (Erect), Magnified',
    use: 'Simple Magnifying Glass & Eyepiece',
    vX: 84,
    imgH: -48,
  },
];

const RADIATION_TYPES = [
  {
    id: 'alpha',
    name: 'Alpha (α = ⁴₂He)',
    chargeMass: '+2e · Mass 4u',
    ionising: 'Very High (10,000 ion pairs/mm)',
    range: '3–7 cm in air · Stopped by paper or skin',
    deflect: 'Deflected gently toward NEGATIVE plate',
  },
  {
    id: 'beta',
    name: 'Beta (β⁻ = ⁰₋₁e)',
    chargeMass: '−1e · Fast Electron',
    ionising: 'Moderate (100 ion pairs/mm)',
    range: '~1 m in air · Stopped by ~5 mm Aluminium sheet',
    deflect: 'Deflected strongly toward POSITIVE plate',
  },
  {
    id: 'gamma',
    name: 'Gamma (γ photon)',
    chargeMass: '0 charge · 0 rest mass',
    ionising: 'Low (weak direct ionisation)',
    range: 'Hundreds of m · Reduced only by thick Lead / Concrete',
    deflect: 'UNDEFLECTED in electric or magnetic fields',
  },
];

const PHOTO_METALS = [
  { name: 'Caesium (Cs)', phiEv: 2.1, f0Hz14: 5.07 },
  { name: 'Sodium (Na)', phiEv: 2.3, f0Hz14: 5.56 },
  { name: 'Zinc (Zn)', phiEv: 4.3, f0Hz14: 10.39 },
];

export const PhysicsDiagram: React.FC<{ diagramId: PhysicsDiagramId }> = ({ diagramId }) => {
  // 1. vernier-micrometer
  const [toolKind, setToolKind] = useState<'vernier' | 'micro'>('vernier');
  const [msrMm, setMsrMm] = useState(24);
  const [subDiv, setSubDiv] = useState(7);

  // 2. projectile-motion
  const [speedU, setSpeedU] = useState(30);
  const [angleDeg, setAngleDeg] = useState(45);

  // 3. machines-efficiency
  const [machineIdx, setMachineIdx] = useState(0);
  const [loadN, setLoadN] = useState(600);

  // 4. wave-simulator
  const [freqHz, setFreqHz] = useState(4);
  const [waveLenM, setWaveLenM] = useState(2.5);

  // 5. optics-raybox
  const [lensCaseIdx, setLensCaseIdx] = useState(0);

  // 6. ohms-circuit-lab
  const [circuitMode, setCircuitMode] = useState<'series' | 'parallel'>('series');
  const [emfV, setEmfV] = useState(12);
  const [r1Ohm, setR1Ohm] = useState(4);
  const [r2Ohm, setR2Ohm] = useState(6);

  // 7. ac-impedance-lab
  const [acFreq, setAcFreq] = useState(50);
  const [acR, setAcR] = useState(30);
  const [acLmh, setAcLmh] = useState(200);
  const [acCuF, setAcCuF] = useState(50);

  // 8. nuclear-decay-sim
  const [halfLives, setHalfLives] = useState(2);
  const [radIdx, setRadIdx] = useState(0);

  // 9. quantum-photoelectric
  const [metalIdx, setMetalIdx] = useState(0);
  const [photonFreq14, setPhotonFreq14] = useState(7.5);

  if (diagramId === 'vernier-micrometer') {
    const vernierReadingCm = (msrMm / 10 + subDiv * 0.01).toFixed(2);
    const microMainMm = (msrMm * 0.5).toFixed(1);
    const microReadingMm = (msrMm * 0.5 + subDiv * 0.01).toFixed(2);

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Precision Reading Lab — {toolKind === 'vernier' ? 'Vernier Callipers' : 'Micrometer Screw Gauge'}
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => {
                setToolKind('vernier');
                setMsrMm(24);
                setSubDiv(7);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                toolKind === 'vernier'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Vernier (0.01 cm)
            </button>
            <button
              type="button"
              onClick={() => {
                setToolKind('micro');
                setMsrMm(11);
                setSubDiv(28);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                toolKind === 'micro'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Micrometer (0.01 mm)
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label htmlFor="msr-slider" className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Main Scale ({toolKind === 'vernier' ? 'mm mark before 0' : '0.5 mm steps'})</span>
              <span className="font-mono font-semibold tabular-nums">
                {toolKind === 'vernier' ? `${(msrMm / 10).toFixed(1)} cm` : `${microMainMm} mm`}
              </span>
            </label>
            <input
              id="msr-slider"
              type="range"
              min={toolKind === 'vernier' ? 5 : 2}
              max={toolKind === 'vernier' ? 60 : 25}
              value={msrMm}
              onChange={(e) => setMsrMm(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="sub-slider" className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>{toolKind === 'vernier' ? 'Vernier Coincidence (0–9)' : 'Thimble Division (0–49)'}</span>
              <span className="font-mono font-semibold tabular-nums">{subDiv} div</span>
            </label>
            <input
              id="sub-slider"
              type="range"
              min={0}
              max={toolKind === 'vernier' ? 9 : 49}
              value={subDiv}
              onChange={(e) => setSubDiv(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          {toolKind === 'vernier' ? (
            <>
              <p className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
                Total Reading = MSR + (VSR × 0.01 cm) = {(msrMm / 10).toFixed(1)} + ({subDiv} × 0.01) ={' '}
                <strong>{vernierReadingCm} cm</strong>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                10 Vernier divisions match 9 mm on the main scale → least count is 0.1 mm (0.01 cm). Ideal for internal/external diameters of cylinders and pipes.
              </p>
            </>
          ) : (
            <>
              <p className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
                Total Reading = Sleeve + (Thimble × 0.01 mm) = {microMainMm} + ({subDiv} × 0.01) ={' '}
                <strong>{microReadingMm} mm</strong>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                One full turn advances the spindle by 0.50 mm across 50 circular thimble marks → least count 0.01 mm. Always use the ratchet stop to prevent squashing soft wire!
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (diagramId === 'projectile-motion') {
    const g = 10;
    const rad = (angleDeg * Math.PI) / 180;
    const ux = speedU * Math.cos(rad);
    const uy = speedU * Math.sin(rad);
    const tFlight = (2 * uy) / g;
    const hMax = (uy * uy) / (2 * g);
    const range = (speedU * speedU * Math.sin(2 * rad)) / g;

    const maxScaleR = 250; // for u=50, angle=45 -> 250m
    const pxEnd = 30 + Math.min(255, (range / maxScaleR) * 255);
    const pxPeakY = Math.max(18, 126 - (hMax / 125) * 104);
    const midX = (30 + pxEnd) / 2;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Projectile Trajectory Simulator (g = 10 m/s²)
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            ux = {ux.toFixed(1)} m/s · uy = {uy.toFixed(1)} m/s
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label htmlFor="proj-u" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Launch Speed (u)</span>
              <span className="font-mono font-semibold tabular-nums">{speedU} m/s</span>
            </label>
            <input
              id="proj-u"
              type="range"
              min={10}
              max={50}
              step={5}
              value={speedU}
              onChange={(e) => setSpeedU(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="proj-a" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Launch Angle (θ)</span>
              <span className="font-mono font-semibold tabular-nums">{angleDeg}°</span>
            </label>
            <input
              id="proj-a"
              type="range"
              min={15}
              max={75}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
          <svg viewBox="0 0 310 145" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label="Projectile parabola">
            <line x1="28" y1="126" x2="294" y2="126" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="28" y1="14" x2="28" y2="126" stroke="#94A3B8" strokeWidth="1.5" />
            <path
              d={`M 30,126 Q ${midX},${2 * pxPeakY - 126} ${pxEnd},126`}
              fill="none"
              stroke="#4F46E5"
              strokeWidth="2.5"
            />
            <line x1={midX} y1={pxPeakY} x2={midX} y2="126" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx={midX} cy={pxPeakY} r="3.5" fill="#10B981" />
            <circle cx={pxEnd} cy="126" r="3.5" fill="#E11D48" />
            <text x={midX + 6} y={Math.max(24, pxPeakY + 4)} fontSize="9" fill="#059669" fontWeight="600">
              H = {hMax.toFixed(1)} m
            </text>
            <text x={Math.min(242, pxEnd - 22)} y="139" fontSize="9" fill="#E11D48" fontWeight="600">
              R = {range.toFixed(1)} m
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3 text-xs">
          <div>
            <span className="text-slate-400 block">Time of Flight (T)</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{tFlight.toFixed(2)} s</span>
          </div>
          <div>
            <span className="text-slate-400 block">Max Height (H)</span>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{hMax.toFixed(1)} m</span>
          </div>
          <div>
            <span className="text-slate-400 block">Range (R)</span>
            <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{range.toFixed(1)} m</span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'machines-efficiency') {
    const m = MACHINE_TYPES[machineIdx];
    const eff = m.idealPct;
    const ma = (m.vr * eff) / 100;
    const effortN = loadN / ma;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Simple Machines MA / VR / Efficiency Lab
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            η = {eff}% · VR = {m.vr}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {MACHINE_TYPES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMachineIdx(idx)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer whitespace-nowrap shrink-0 ${
                idx === machineIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="load-slider" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
            <span>Load to Lift (L)</span>
            <span className="font-mono font-semibold tabular-nums">{loadN} N</span>
          </label>
          <input
            id="load-slider"
            type="range"
            min={200}
            max={2000}
            step={100}
            value={loadN}
            onChange={(e) => setLoadN(Number(e.target.value))}
            className="w-full accent-indigo-700 cursor-pointer"
          />
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-2 text-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-slate-400 block">Velocity Ratio</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{m.vr}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Mech. Advantage</span>
              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{ma.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Effort Needed (E)</span>
              <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{effortN.toFixed(1)} N</span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            <strong>VR formula:</strong> {m.vrFormula}. {m.note}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'wave-simulator') {
    const speed = freqHz * waveLenM;
    const period = 1 / freqHz;
    // Build smooth sine wave SVG path proportional to freqHz (1..8 cycles across 280px)
    const pts: string[] = [];
    const cycles = freqHz;
    for (let x = 0; x <= 280; x += 4) {
      const y = 55 - 32 * Math.sin((x / 280) * cycles * 2 * Math.PI);
      pts.push(`${x === 0 ? 'M' : 'L'}${x + 15},${y.toFixed(1)}`);
    }

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Wave Equation Lab (v = fλ)
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            v = {speed.toFixed(1)} m/s · T = {period.toFixed(3)} s
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label htmlFor="wave-f" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Frequency (f)</span>
              <span className="font-mono font-semibold tabular-nums">{freqHz} Hz</span>
            </label>
            <input
              id="wave-f"
              type="range"
              min={1}
              max={8}
              step={1}
              value={freqHz}
              onChange={(e) => setFreqHz(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="wave-l" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Wavelength (λ)</span>
              <span className="font-mono font-semibold tabular-nums">{waveLenM.toFixed(1)} m</span>
            </label>
            <input
              id="wave-l"
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={waveLenM}
              onChange={(e) => setWaveLenM(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
          <svg viewBox="0 0 310 110" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label="Transverse wave profile">
            <line x1="15" y1="55" x2="295" y2="55" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 3" />
            <path d={pts.join(' ')} fill="none" stroke="#4F46E5" strokeWidth="2.5" />
            <text x="155" y="102" fontSize="9" fill="#64748B" textAnchor="middle">
              More crests = Higher Frequency (f) · Crest-to-Crest = Wavelength (λ)
            </text>
          </svg>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          When a wave crosses from deep to shallow water (or air into glass), <strong>frequency (f) NEVER changes</strong>—only speed (v) and wavelength (λ) change together!
        </p>
      </div>
    );
  }

  if (diagramId === 'optics-raybox') {
    const active = LENS_CASES[lensCaseIdx];
    const fXLeft = 115;
    const fXRight = 205;
    const lensX = 160;
    const objTopY = 50; // axis is at y=80, object height = 30px
    const axisY = 80;
    const isVirtual = active.id === 'inside-f';
    const imgTipY = axisY + active.imgH;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Converging Lens Ray Box — Move Object Position
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
            {active.label}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {LENS_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setLensCaseIdx(idx)}
              className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-mono font-medium border cursor-pointer ${
                idx === lensCaseIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
          <svg viewBox="0 0 320 150" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label="Converging lens ray diagram">
            <line x1="10" y1={axisY} x2="310" y2={axisY} stroke="#94A3B8" strokeWidth="1" />
            <ellipse cx={lensX} cy={axisY} rx="6" ry="56" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            {/* F and 2F markers */}
            <circle cx={fXLeft} cy={axisY} r="2.5" fill="#475569" />
            <text x={fXLeft} y={axisY + 12} fontSize="8" fill="#64748B" textAnchor="middle">F</text>
            <circle cx="70" cy={axisY} r="2.5" fill="#475569" />
            <text x="70" y={axisY + 12} fontSize="8" fill="#64748B" textAnchor="middle">2F</text>
            <circle cx={fXRight} cy={axisY} r="2.5" fill="#475569" />
            <text x={fXRight} y={axisY + 12} fontSize="8" fill="#64748B" textAnchor="middle">F′</text>
            <circle cx="250" cy={axisY} r="2.5" fill="#475569" />
            <text x="250" y={axisY + 12} fontSize="8" fill="#64748B" textAnchor="middle">2F′</text>

            {/* Object */}
            <line x1={active.uPx} y1={axisY} x2={active.uPx} y2={objTopY} stroke="#4F46E5" strokeWidth="3" />
            <polygon points={`${active.uPx},${objTopY - 4} ${active.uPx - 4},${objTopY + 3} ${active.uPx + 4},${objTopY + 3}`} fill="#4F46E5" />

            {/* Principal Rays */}
            <line x1={active.uPx} y1={objTopY} x2={lensX} y2={objTopY} stroke="#F59E0B" strokeWidth="1.5" />
            <line x1={lensX} y1={objTopY} x2={isVirtual ? 250 : active.vX} y2={isVirtual ? 120 : imgTipY} stroke="#F59E0B" strokeWidth="1.5" />
            <line x1={active.uPx} y1={objTopY} x2={isVirtual ? 250 : active.vX} y2={isVirtual ? 108 : imgTipY} stroke="#10B981" strokeWidth="1.5" />

            {/* Virtual extensions */}
            {isVirtual && (
              <>
                <line x1={active.vX} y1={imgTipY} x2={lensX} y2={objTopY} stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1={active.vX} y1={imgTipY} x2={active.uPx} y2={objTopY} stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 2" />
              </>
            )}

            {/* Image */}
            <line
              x1={active.vX}
              y1={axisY}
              x2={active.vX}
              y2={imgTipY}
              stroke="#E11D48"
              strokeWidth="3"
              strokeDasharray={isVirtual ? '4 2' : undefined}
            />
          </svg>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 text-xs space-y-1">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{active.title}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Image position:</strong> {active.vDesc}</p>
          <p className="text-emerald-700 dark:text-emerald-400"><strong>Nature:</strong> {active.nature} · <strong>Used in:</strong> {active.use}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'ohms-circuit-lab') {
    const rEq = circuitMode === 'series' ? r1Ohm + r2Ohm : (r1Ohm * r2Ohm) / (r1Ohm + r2Ohm);
    const totalI = emfV / rEq;
    const totalP = emfV * totalI;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            DC Resistor Circuit Simulator (V = IR)
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setCircuitMode('series')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                circuitMode === 'series' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Series
            </button>
            <button
              type="button"
              onClick={() => setCircuitMode('parallel')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                circuitMode === 'parallel' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Parallel
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label htmlFor="ohm-v" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Battery Voltage</span>
              <span className="font-mono font-semibold tabular-nums">{emfV} V</span>
            </label>
            <input id="ohm-v" type="range" min={3} max={24} step={3} value={emfV} onChange={(e) => setEmfV(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="ohm-r1" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Resistor R₁</span>
              <span className="font-mono font-semibold tabular-nums">{r1Ohm} Ω</span>
            </label>
            <input id="ohm-r1" type="range" min={2} max={12} step={2} value={r1Ohm} onChange={(e) => setR1Ohm(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="ohm-r2" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Resistor R₂</span>
              <span className="font-mono font-semibold tabular-nums">{r2Ohm} Ω</span>
            </label>
            <input id="ohm-r2" type="range" min={2} max={12} step={2} value={r2Ohm} onChange={(e) => setR2Ohm(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-2 text-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-slate-400 block">Effective R</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{rEq.toFixed(2)} Ω</span>
            </div>
            <div>
              <span className="text-slate-400 block">Total Current (I)</span>
              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{totalI.toFixed(2)} A</span>
            </div>
            <div>
              <span className="text-slate-400 block">Total Power (IV)</span>
              <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{totalP.toFixed(1)} W</span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            {circuitMode === 'series'
              ? `Same current (${totalI.toFixed(2)} A) flows through both. Voltage splits: V₁ = ${(totalI * r1Ohm).toFixed(1)} V, V₂ = ${(totalI * r2Ohm).toFixed(1)} V.`
              : `Same voltage (${emfV} V) across both branches! Branch currents: I₁ = ${(emfV / r1Ohm).toFixed(2)} A, I₂ = ${(emfV / r2Ohm).toFixed(2)} A.`}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'ac-impedance-lab') {
    const L = acLmh / 1000;
    const C = acCuF / 1e6;
    const xl = 2 * Math.PI * acFreq * L;
    const xc = 1 / (2 * Math.PI * acFreq * C);
    const z = Math.sqrt(acR * acR + (xl - xc) * (xl - xc));
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const isNearRes = Math.abs(xl - xc) < 5;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Series RLC A.C. Circuit & Resonance Tuner
          </p>
          <span className={`font-mono text-xs font-semibold tabular-nums ${isNearRes ? 'text-emerald-700 dark:text-emerald-400' : 'text-indigo-700 dark:text-indigo-300'}`}>
            {isNearRes ? 'RESONANCE (XL ≈ XC)' : `f₀ = ${f0.toFixed(1)} Hz`}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label htmlFor="ac-f" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Supply Frequency (f)</span>
              <span className="font-mono font-semibold tabular-nums">{acFreq} Hz</span>
            </label>
            <input id="ac-f" type="range" min={10} max={120} step={2} value={acFreq} onChange={(e) => setAcFreq(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="ac-r" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Resistance (R)</span>
              <span className="font-mono font-semibold tabular-nums">{acR} Ω</span>
            </label>
            <input id="ac-r" type="range" min={10} max={80} step={5} value={acR} onChange={(e) => setAcR(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="ac-l" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Inductance (L)</span>
              <span className="font-mono font-semibold tabular-nums">{acLmh} mH</span>
            </label>
            <input id="ac-l" type="range" min={50} max={400} step={25} value={acLmh} onChange={(e) => setAcLmh(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="ac-c" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Capacitance (C)</span>
              <span className="font-mono font-semibold tabular-nums">{acCuF} μF</span>
            </label>
            <input id="ac-c" type="range" min={20} max={150} step={10} value={acCuF} onChange={(e) => setAcCuF(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 grid grid-cols-4 gap-2 text-center text-xs">
          <div>
            <span className="text-slate-400 block">XL</span>
            <span className="font-mono font-semibold text-sky-700 dark:text-sky-400 tabular-nums">{xl.toFixed(1)} Ω</span>
          </div>
          <div>
            <span className="text-slate-400 block">XC</span>
            <span className="font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">{xc.toFixed(1)} Ω</span>
          </div>
          <div>
            <span className="text-slate-400 block">Impedance Z</span>
            <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{z.toFixed(1)} Ω</span>
          </div>
          <div>
            <span className="text-slate-400 block">Power Factor</span>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{(acR / z).toFixed(2)}</span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'nuclear-decay-sim') {
    const remainingPct = 100 / Math.pow(2, halfLives);
    const activeRad = RADIATION_TYPES[radIdx];

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Radioactive Half-Life & Emission Comparator
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            {halfLives} Half-lives → {remainingPct}% left
          </span>
        </div>

        <div>
          <label htmlFor="hl-slider" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
            <span>Elapsed Half-Lives (n = t / t½)</span>
            <span className="font-mono font-semibold tabular-nums">n = {halfLives} (Fraction: 1/{Math.pow(2, halfLives)})</span>
          </label>
          <input
            id="hl-slider"
            type="range"
            min={0}
            max={5}
            step={1}
            value={halfLives}
            onChange={(e) => setHalfLives(Number(e.target.value))}
            className="w-full accent-indigo-700 cursor-pointer"
          />
          <div className="mt-2 h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-indigo-600 transition-[width] duration-200" style={{ width: `${remainingPct}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {RADIATION_TYPES.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRadIdx(idx)}
              className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === radIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {r.id.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 text-xs space-y-1">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{activeRad.name} · {activeRad.chargeMass}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Ionising power:</strong> {activeRad.ionising}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Penetration:</strong> {activeRad.range}</p>
          <p className="text-indigo-700 dark:text-indigo-300"><strong>Field deflection:</strong> {activeRad.deflect}</p>
        </div>
      </div>
    );
  }

  // quantum-photoelectric
  const metal = PHOTO_METALS[metalIdx];
  // 1 eV approx: hf in eV = (6.63e-34 * f*1e14) / 1.6e-19 = 0.414375 * f14
  const photonEv = 0.4144 * photonFreq14;
  const keMaxEv = Math.max(0, photonEv - metal.phiEv);
  const emitted = photonEv >= metal.phiEv;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Photoelectric Effect Threshold Lab (KEmax = hf − Φ)
        </p>
        <span className={`font-mono text-xs font-semibold ${emitted ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
          {emitted ? 'ELECTRONS EJECTED' : 'NO EMISSION (f < f₀)'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {PHOTO_METALS.map((m, idx) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setMetalIdx(idx)}
            className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
              idx === metalIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="pe-freq" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
          <span>Incident Photon Frequency (×10¹⁴ Hz)</span>
          <span className="font-mono font-semibold tabular-nums">{photonFreq14.toFixed(1)} × 10¹⁴ Hz</span>
        </label>
        <input
          id="pe-freq"
          type="range"
          min={3}
          max={14}
          step={0.5}
          value={photonFreq14}
          onChange={(e) => setPhotonFreq14(Number(e.target.value))}
          className="w-full accent-indigo-700 cursor-pointer"
        />
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <span className="text-slate-400 block">Photon Energy (hf)</span>
          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{photonEv.toFixed(2)} eV</span>
        </div>
        <div>
          <span className="text-slate-400 block">Work Function (Φ)</span>
          <span className="font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">{metal.phiEv.toFixed(2)} eV</span>
        </div>
        <div>
          <span className="text-slate-400 block">Max Electron KE</span>
          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{keMaxEv.toFixed(2)} eV</span>
        </div>
      </div>
    </div>
  );
};
