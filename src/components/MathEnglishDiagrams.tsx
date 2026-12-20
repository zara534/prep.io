import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type MathEnglishDiagramId = Extract<
  DiagramId,
  | 'number-base-converter'
  | 'quadratic-explorer'
  | 'circle-theorems-lab'
  | 'trig-unit-circle'
  | 'calculus-tangent'
  | 'concord-checker'
  | 'oral-phonetics-lab'
  | 'stress-intonation-lab'
>;

export function isMathEnglishDiagram(id: DiagramId): id is MathEnglishDiagramId {
  return (
    id === 'number-base-converter' ||
    id === 'quadratic-explorer' ||
    id === 'circle-theorems-lab' ||
    id === 'trig-unit-circle' ||
    id === 'calculus-tangent' ||
    id === 'concord-checker' ||
    id === 'oral-phonetics-lab' ||
    id === 'stress-intonation-lab'
  );
}

const CIRCLE_THEOREMS = [
  {
    id: 'centre',
    name: 'Angle at Centre',
    rule: 'Angle subtended by an arc at the centre is TWICE the angle subtended at any point on the remaining circumference.',
    formula: '∠AOB = 2 × ∠ACB',
  },
  {
    id: 'semicircle',
    name: 'Angle in Semicircle',
    rule: 'An angle subtended by a diameter at any point on the circumference is ALWAYS 90° (right angle).',
    formula: 'If AB is diameter → ∠ACB = 90°',
  },
  {
    id: 'cyclic',
    name: 'Cyclic Quadrilateral',
    rule: 'Opposite interior angles of a cyclic quadrilateral (all 4 vertices on the circle) are supplementary (sum to 180°).',
    formula: '∠A + ∠C = 180°  &  ∠B + ∠D = 180°',
  },
  {
    id: 'altseg',
    name: 'Alternate Segment',
    rule: 'The angle between a tangent and a chord at the point of contact equals the angle subtended by that chord in the alternate (opposite) segment.',
    formula: '∠BAT = ∠BCA',
  },
];

const CONCORD_CASES = [
  {
    id: 'with',
    sentence: 'The Principal, as well as the teachers, ___ present at assembly.',
    correct: 'is (Singular)',
    rule: 'Ignore parenthetical phrases ("as well as", "along with", "together with", "in addition to")—match the TRUE first subject ("The Principal", singular).',
  },
  {
    id: 'neither',
    sentence: 'Neither the coach nor the players ___ happy with the referee.',
    correct: 'were (Plural)',
    rule: 'Proximity Rule for "either…or / neither…nor": match the verb to the CLOSER subject ("the players", plural). Flip to "Neither the players nor the coach WAS…"!',
  },
  {
    id: 'number',
    sentence: 'A number of students ___ failed, whereas the number of passes ___ rising.',
    correct: 'have … is',
    rule: '"A number of + plural noun" means "several" → PLURAL verb ("have"). "The number of + plural noun" refers to one figure → SINGULAR verb ("is")!',
  },
  {
    id: 'each',
    sentence: 'Each of the twenty candidates ___ given a fresh answer booklet.',
    correct: 'was (Singular)',
    rule: 'Indefinite distributives (each, every, everyone, somebody, neither, either, none) ALWAYS take a SINGULAR verb regardless of a plural noun inside "of the…".',
  },
  {
    id: 'time',
    sentence: 'It is high time we ___ for the WAEC examination hall.',
    correct: 'left (Past Subjunctive)',
    rule: 'Expressions "It is (high/about) time + subject" require the PAST TENSE subjunctive form ("left", "started"), NEVER present or "should leave"!',
  },
];

const PHONETICS_PAIRS = [
  {
    id: 'vowels1',
    title: 'Short /ɪ/ vs Long /iː/',
    left: '/ɪ/ — sit, ship, live, women, busy, pretty',
    right: '/iː/ — seat, sheep, leave, key, machine, quay',
    tip: 'JAMB loves spelling traps: "women" uses /ɪ/ twice; "quay" and "machine" use long /iː/!',
  },
  {
    id: 'vowels2',
    title: 'Central /ɜː/ vs /ʌ/ vs /ɔː/',
    left: '/ɜː/ — bird, nurse, earn, word, journey, colonel',
    right: '/ʌ/ vs /ɔː/ — love, blood, young (/ʌ/) vs law, court, sword (/ɔː/)',
    tip: 'Notice "word / journey / colonel" carry long /ɜː/ just like "bird", while "blood / flood" take short /ʌ/!',
  },
  {
    id: 'th',
    title: 'Voiceless /θ/ vs Voiced /ð/',
    left: '/θ/ (Voiceless) — think, thank, cloth, bath (noun), breath (noun)',
    right: '/ð/ (Voiced) — this, they, father, bathe (verb), breathe (verb)',
    tip: 'Adding silent "-e" turns voiceless noun /θ/ (breath, bath) into voiced verb /ð/ (breathe, bathe)!',
  },
  {
    id: 'sibilant',
    title: 'Fricative /ʃ/ vs Affricate /tʃ/',
    left: '/ʃ/ ("sh") — shoe, machine, ocean, pressure, champagne, nation',
    right: '/tʃ/ ("ch") — chair, nature, question, righteous, cello',
    tip: '"Machine / champagne" (French loanwords) take /ʃ/, whereas "-ture" (nature) and "cello" take /tʃ/!',
  },
  {
    id: 'endings',
    title: 'Past "-ed" & Plural "-s" Endings',
    left: 'After voiceless (/p,k,f,s,ʃ,tʃ/): "-ed" = /t/ (laughed, kissed); "-s" = /s/ (cats)',
    right: 'After /t,d/: "-ed" = /ɪd/ (wanted); after voiced: "-ed" = /d/ (played), "-s" = /z/ (dogs)',
    tip: 'Test throat vibration on the sound right BEFORE "-ed" or "-s": "laughed" ends in /f/ (voiceless) → /t/!',
  },
];

const STRESS_CASES = [
  {
    id: 'nv',
    title: 'Noun (1st syllable) vs Verb (2nd syllable)',
    examples: 'IMport (n) vs imPORT (v) · CONduct (n) vs conDUCT (v) · REcord (n) vs reCORD (v)',
    note: 'Two-syllable homographs almost always stress syllable 1 as a Noun/Adjective and syllable 2 as a Verb.',
  },
  {
    id: 'penult',
    title: 'Penultimate Stress (2nd from End)',
    examples: 'eduCAtion, comPREHENsion, scienTIFic, photoGRAPHic, elecTRIcity, curiOsity',
    note: 'Words ending in -tion, -sion, -ic, -ical, -ian, -ity ALWAYS pull stress onto the syllable right BEFORE the suffix!',
  },
  {
    id: 'antepenult',
    title: 'Antepenultimate Stress (3rd from End)',
    examples: 'phoTOgraphy, deMOcracy, eCONomy, CERtificate, EDucate, CLASsify',
    note: 'Words ending in -ate, -ise/-ize, -fy, -cy, -ty, -gy, -phy usually step 3 syllables back from the end.',
  },
  {
    id: 'emphatic',
    title: 'JAMB Emphatic Stress Rule',
    examples: 'Statement: "Ade bought a NEW car yesterday." → Question: "Did Ade buy an OLD car yesterday?"',
    note: 'The correct JAMB question ALWAYS contradicts the ONE CAPS-LOCKED word in the prompt while keeping every other fact identical!',
  },
];

export const MathEnglishDiagram: React.FC<{ diagramId: MathEnglishDiagramId }> = ({ diagramId }) => {
  // 1. number-base-converter
  const [decNum, setDecNum] = useState(45);
  const [targetBase, setTargetBase] = useState<2 | 8 | 16>(2);

  // 2. quadratic-explorer
  const [quadA, setQuadA] = useState(1);
  const [quadB, setQuadB] = useState(-4);
  const [quadC, setQuadC] = useState(3);

  // 3. circle-theorems-lab
  const [theoremIdx, setTheoremIdx] = useState(0);
  const [circumAngle, setCircumAngle] = useState(35);

  // 4. trig-unit-circle
  const [trigDeg, setTrigDeg] = useState(150);

  // 5. calculus-tangent
  const [calcX, setCalcX] = useState(2);

  // 6. concord-checker
  const [concordIdx, setConcordIdx] = useState(0);

  // 7. oral-phonetics-lab
  const [phonIdx, setPhonIdx] = useState(0);

  // 8. stress-intonation-lab
  const [stressIdx, setStressIdx] = useState(0);

  if (diagramId === 'number-base-converter') {
    const digits = '0123456789ABCDEF';
    const steps: { q: number; rem: string }[] = [];
    let n = decNum;
    if (n === 0) steps.push({ q: 0, rem: '0' });
    while (n > 0) {
      steps.push({ q: Math.floor(n / targetBase), rem: digits[n % targetBase] });
      n = Math.floor(n / targetBase);
    }
    const converted = decNum.toString(targetBase).toUpperCase();

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Repeated-Division Base Converter
          </p>
          <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
            {decNum}₁₀ = {converted} (Base {targetBase})
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs items-end">
          <div>
            <label htmlFor="base-dec" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>Decimal Input (Base 10)</span>
              <span className="font-mono font-semibold tabular-nums">{decNum}</span>
            </label>
            <input id="base-dec" type="range" min={5} max={255} value={decNum} onChange={(e) => setDecNum(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            {([2, 8, 16] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setTargetBase(b)}
                className={`flex-1 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap ${
                  targetBase === b ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Base {b}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 text-xs space-y-1.5">
          <p className="text-slate-500 dark:text-slate-400">Read remainders from bottom up:</p>
          <div className="flex flex-wrap gap-2 font-mono text-indigo-700 dark:text-indigo-300 tabular-nums">
            {steps.map((st, i) => (
              <span key={i} className="border border-slate-200 dark:border-slate-700 rounded px-2 py-0.5">
                → q:{st.q} R:{st.rem}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'quadratic-explorer') {
    const disc = quadB * quadB - 4 * quadA * quadC;
    const vx = -quadB / (2 * quadA);
    const vy = quadA * vx * vx + quadB * vx + quadC;
    const rootText =
      disc > 0
        ? `2 distinct real roots: ${((-quadB - Math.sqrt(disc)) / (2 * quadA)).toFixed(2)}, ${((-quadB + Math.sqrt(disc)) / (2 * quadA)).toFixed(2)}`
        : disc === 0
        ? `1 repeated root: ${vx.toFixed(2)}`
        : 'No real roots (Δ < 0, curve never crosses x-axis)';

    const pts: string[] = [];
    for (let px = -5; px <= 5; px += 0.25) {
      const py = quadA * px * px + quadB * px + quadC;
      const sx = 155 + px * 26;
      const sy = Math.max(8, Math.min(132, 75 - py * 6));
      pts.push(`${pts.length === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Quadratic Explorer: y = {quadA}x² {quadB >= 0 ? `+ ${quadB}` : `− ${Math.abs(quadB)}`}x {quadC >= 0 ? `+ ${quadC}` : `− ${Math.abs(quadC)}`}
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            Δ = {disc} · Vertex ({vx.toFixed(1)}, {vy.toFixed(1)})
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <div>
            <label htmlFor="qa" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>a</span><span className="font-mono tabular-nums">{quadA}</span>
            </label>
            <input id="qa" type="range" min={-2} max={2} step={1} value={quadA} onChange={(e) => setQuadA(Number(e.target.value) || 1)} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="qb" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>b</span><span className="font-mono tabular-nums">{quadB}</span>
            </label>
            <input id="qb" type="range" min={-6} max={6} step={1} value={quadB} onChange={(e) => setQuadB(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
          <div>
            <label htmlFor="qc" className="flex justify-between text-slate-600 dark:text-slate-300 mb-1">
              <span>c</span><span className="font-mono tabular-nums">{quadC}</span>
            </label>
            <input id="qc" type="range" min={-6} max={6} step={1} value={quadC} onChange={(e) => setQuadC(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
          <svg viewBox="0 0 310 140" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label="Quadratic parabola">
            <line x1="20" y1="75" x2="290" y2="75" stroke="#94A3B8" strokeWidth="1" />
            <line x1="155" y1="10" x2="155" y2="134" stroke="#94A3B8" strokeWidth="1" />
            <path d={pts.join(' ')} fill="none" stroke="#4F46E5" strokeWidth="2.5" />
          </svg>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">{rootText}</p>
      </div>
    );
  }

  if (diagramId === 'circle-theorems-lab') {
    const active = CIRCLE_THEOREMS[theoremIdx];
    const central = circumAngle * 2;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            WAEC Circle Theorems Interactive Deck
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            Circumference {circumAngle}° → Centre {central}°
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {CIRCLE_THEOREMS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheoremIdx(idx)}
              className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === theoremIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {theoremIdx === 0 && (
          <div>
            <label htmlFor="circ-ang" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
              <span>Adjust Circumference Angle</span>
              <span className="font-mono font-semibold tabular-nums">{circumAngle}°</span>
            </label>
            <input id="circ-ang" type="range" min={20} max={75} value={circumAngle} onChange={(e) => setCircumAngle(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
          </div>
        )}

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5 text-xs sm:text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{active.name}</p>
          <p className="text-slate-600 dark:text-slate-300">{active.rule}</p>
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400 pt-1">{active.formula}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'trig-unit-circle') {
    const rad = (trigDeg * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const t = Math.abs(c) < 1e-4 ? 'Undefined' : (s / c).toFixed(3);
    const quad =
      trigDeg <= 90 ? 'Q1 (All +)' : trigDeg <= 180 ? 'Q2 (Sine +)' : trigDeg <= 270 ? 'Q3 (Tan +)' : 'Q4 (Cos +)';
    const refAngle =
      trigDeg <= 90 ? trigDeg : trigDeg <= 180 ? 180 - trigDeg : trigDeg <= 270 ? trigDeg - 180 : 360 - trigDeg;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            ASTC Unit Circle Explorer (CAST Rule)
          </p>
          <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
            θ = {trigDeg}° · {quad} · Acute ref: {refAngle}°
          </span>
        </div>

        <div>
          <label htmlFor="trig-ang" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
            <span>Rotate Angle θ (0°–360°)</span>
            <span className="font-mono font-semibold tabular-nums">{trigDeg}°</span>
          </label>
          <input id="trig-ang" type="range" min={0} max={360} step={15} value={trigDeg} onChange={(e) => setTrigDeg(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <span className="text-slate-400 block">sin {trigDeg}°</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{s.toFixed(3)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">cos {trigDeg}°</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{c.toFixed(3)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">tan {trigDeg}°</span>
            <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{t}</span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'calculus-tangent') {
    const y = calcX * calcX;
    const slope = 2 * calcX;
    const area0toX = (calcX * calcX * calcX) / 3;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Calculus Sandbox on y = x² (Derivative Slope & Definite Area)
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            x = {calcX.toFixed(1)}
          </span>
        </div>

        <div>
          <label htmlFor="calc-x" className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
            <span>Move Point x along Curve</span>
            <span className="font-mono font-semibold tabular-nums">x = {calcX.toFixed(1)}</span>
          </label>
          <input id="calc-x" type="range" min={0} max={4} step={0.5} value={calcX} onChange={(e) => setCalcX(Number(e.target.value))} className="w-full accent-indigo-700 cursor-pointer" />
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <span className="text-slate-400 block">Height y = x²</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">{y.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Slope dy/dx = 2x</span>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{slope.toFixed(1)}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Area ∫₀ˣ t² dt = x³/3</span>
            <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">{area0toX.toFixed(2)}</span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'concord-checker') {
    const active = CONCORD_CASES[concordIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          WAEC & JAMB Concord Rule Checker — Pick a Tricky Sentence
        </p>

        <div className="flex flex-wrap gap-1.5">
          {CONCORD_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setConcordIdx(idx)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === concordIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              Trap #{idx + 1}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="font-medium text-slate-900 dark:text-slate-100">“{active.sentence}”</p>
          <p className="text-emerald-700 dark:text-emerald-400 font-semibold">Answer: {active.correct}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">{active.rule}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'oral-phonetics-lab') {
    const active = PHONETICS_PAIRS[phonIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Oral English Minimal-Pair Contrast Explorer
        </p>

        <div className="flex flex-wrap gap-1.5">
          {PHONETICS_PAIRS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPhonIdx(idx)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === phonIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs">
          <p className="font-mono text-sky-700 dark:text-sky-300">{active.left}</p>
          <p className="font-mono text-amber-700 dark:text-amber-300">{active.right}</p>
          <p className="text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            <strong>Exam Clue:</strong> {active.tip}
          </p>
        </div>
      </div>
    );
  }

  // stress-intonation-lab
  const activeStress = STRESS_CASES[stressIdx];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
        Word & Emphatic Stress Pattern Guide
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {STRESS_CASES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStressIdx(idx)}
            className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-medium border cursor-pointer truncate ${
              idx === stressIdx ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {s.title.split(' ')[0]} {s.title.split(' ')[1]}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs">
        <p className="font-semibold text-slate-900 dark:text-slate-100">{activeStress.title}</p>
        <p className="font-mono text-indigo-700 dark:text-indigo-300">{activeStress.examples}</p>
        <p className="text-slate-600 dark:text-slate-300">{activeStress.note}</p>
      </div>
    </div>
  );
};
