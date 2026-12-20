import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type Phase7DiagramId = Extract<
  DiagramId,
  | 'igbo-alphabet-harmony'
  | 'soil-profile-npk'
  | 'ruminant-digestion-lab'
  | 'livestock-nutrition-lab'
  | 'computer-architecture-sim'
  | 'network-topology-lab'
  | 'logic-algorithm-sandbox'
>;

export function isPhase7Diagram(id: DiagramId): id is Phase7DiagramId {
  return (
    id === 'igbo-alphabet-harmony' ||
    id === 'soil-profile-npk' ||
    id === 'ruminant-digestion-lab' ||
    id === 'livestock-nutrition-lab' ||
    id === 'computer-architecture-sim' ||
    id === 'network-topology-lab' ||
    id === 'logic-algorithm-sandbox'
  );
}

const IGBO_VOWEL_GROUPS = {
  light: {
    name: 'Otu A (Ụdaume Mfe / -ATR Light Set)',
    label: 'Otu A (Ọkara / Undotted-Mixed: A, Ị, Ọ, Ụ)',
    vowels: ['a', 'ị', 'ọ', 'ụ'],
    examples: [
      { word: 'ụlọ', gloss: 'house (ụ + ọ)' },
      { word: 'akị', gloss: 'palm kernel (a + ị)' },
      { word: 'ọkụ', gloss: 'fire (ọ + ụ)' },
      { word: 'pụta', gloss: 'come out (ụ + a)' },
    ],
    rule: 'In standard Igbo vowel harmony (Nkwekọrịta Ụdaume), simple uncompounded roots combine vowels from the SAME set: {a, ị, ọ, ụ}.',
  },
  heavy: {
    name: 'Otu E (Ụdaume Arọ / +ATR Heavy Set: E, I, O, U)',
    label: 'Otu E (+ATR Set: E, I, O, U)',
    vowels: ['e', 'i', 'o', 'u'],
    examples: [
      { word: 'egbe', gloss: 'kite / gun (e + e)' },
      { word: 'osisi', gloss: 'tree (o + i + i)' },
      { word: 'ubube', gloss: 'ladder (u + u + e)' },
      { word: 'biri', gloss: 'live / cut (i + i)' },
    ],
    rule: 'Heavy (+ATR) vowels {e, i, o, u} harmonize strictly with one another in affixes and verb inflections—e.g. o-ri-ri, e-bu-te.',
  },
};

const IGBO_TONE_EXAMPLES = [
  { word: 'akwa', tones: 'ákwá (High–High)', meaning: 'Crying / Tears' },
  { word: 'akwa', tones: 'ákwà (High–Low)', meaning: 'Cloth / Wrapper' },
  { word: 'akwa', tones: 'àkwá (Low–High)', meaning: 'Egg' },
  { word: 'akwa', tones: 'àkwà (Low–Low)', meaning: 'Bed / Bridge' },
];

const SOIL_HORIZONS = [
  {
    code: 'O',
    name: 'O-Horizon (Organic Litter)',
    depth: '0 – 5 cm',
    color: 'bg-stone-700',
    features: 'Undecomposed fallen leaves, twigs, animal droppings, and fresh dark humus layer.',
    cropRole: 'Feeds soil microbes and protects topsoil against rain-splash erosion.',
  },
  {
    code: 'A',
    name: 'A-Horizon (Topsoil)',
    depth: '5 – 25 cm',
    color: 'bg-amber-900',
    features: 'Dark humus-rich mineral layer; highest root density, earthworms, aeration, and available N-P-K.',
    cropRole: 'Primary feeding zone for fibrous crop roots (maize, rice, vegetables); lost first in sheet erosion.',
  },
  {
    code: 'B',
    name: 'B-Horizon (Subsoil)',
    depth: '25 – 75 cm',
    color: 'bg-orange-700',
    features: 'Brighter red/yellow iron-clay accumulation washed down ("illuviation") from topsoil; denser, lower humus.',
    cropRole: 'Anchors deep taproots (citrus, cocoa, cassava) and stores reserve moisture during dry spells.',
  },
  {
    code: 'C',
    name: 'C-Horizon (Parent Material / Regolith)',
    depth: '75 – 130 cm',
    color: 'bg-stone-500',
    features: 'Partially weathered fractured rock fragments sitting above solid rock; very low biological activity.',
    cropRole: 'Gradually supplies fresh mineral ions as weathering continues.',
  },
  {
    code: 'R',
    name: 'R-Horizon (Bedrock)',
    depth: '> 130 cm',
    color: 'bg-slate-700',
    features: 'Unweathered solid granite, limestone, or basalt base rock.',
    cropRole: 'Determines long-term soil pH, mineral chemistry, and water table drainage.',
  },
];

const NPK_GUIDE = [
  {
    nut: 'N — Nitrogen',
    role: 'Leaf & vegetative shoot growth; core atom inside chlorophyll and amino acids.',
    deficiency: 'Stunted growth + uniform yellowing (chlorosis) starting on OLDER lower leaves.',
    source: 'Urea, Ammonium sulphate, compost, Rhizobium root-nodule bacteria in legumes.',
  },
  {
    nut: 'P — Phosphorus',
    role: 'Strong root establishment, flowering, seed formation, and ATP energy transfer.',
    deficiency: 'Purplish/reddish underside on older leaves + weak stunted roots and delayed maturity.',
    source: 'Single Superphosphate (SSP), NPK, rock phosphate, bone meal.',
  },
  {
    nut: 'K — Potassium',
    role: 'Water balance (stomatal guard cells), tuber bulking, sugar transport, and disease resistance.',
    deficiency: 'Scorched, dry brown edges ("marginal necrosis") on older leaves + weak stems.',
    source: 'Muriate of Potash (KCl), wood ash, cocoa-pod ash.',
  },
];

const DIGESTIVE_SYSTEMS = {
  ruminant: {
    title: 'Ruminant (Cattle, Sheep, Goat) — 4-Chamber Stomach',
    stages: [
      { part: '1. Rumen (Paunch — ~80%)', role: 'Largest fermentation vat housing symbiotic bacteria & protozoa; digests cellulose via cellulase into volatile fatty acids (VFAs) and forms cud for regurgitation.' },
      { part: '2. Reticulum (Honeycomb)', role: 'Traps dense foreign objects ("hardware"), sorts fine feed particles, and shapes chewed-food boluses to regurgitate back to the mouth.' },
      { part: '3. Omasum (Manyplies / Bible)', role: 'Book-like muscular folds squeeze and absorb ~60–70% of water and remaining VFAs before acidic digestion.' },
      { part: '4. Abomasum (True Stomach)', role: 'Secretes hydrochloric acid (HCl) and pepsin/rennin enzymes—identical in function to the simple human/pig stomach!' },
    ],
  },
  nonruminant: {
    title: 'Monogastric Non-Ruminant (Pig / Rabbit)',
    stages: [
      { part: '1. Mouth & Teeth', role: 'Incisors, canines, premolars, and molars chew feed thoroughly; salivary amylase begins starch digestion.' },
      { part: '2. Single Simple Stomach', role: 'Secretes HCl + pepsinogen to break proteins into peptones; cannot digest raw cellulose fibre efficiently.' },
      { part: '3. Small Intestine', role: 'Pancreatic & intestinal enzymes complete digestion; villi absorb amino acids, glucose, and fatty acids.' },
      { part: '4. Caecum & Colon', role: 'Small in pigs; ENLARGED in rabbits/horses to ferment forage cellulose via caecal bacteria (rabbits practice coprophagy to recover B-vitamins!).' },
    ],
  },
  poultry: {
    title: 'Avian / Poultry (Domestic Fowl — No Teeth!)',
    stages: [
      { part: '1. Beak & Crop', role: 'Picks grain whole without chewing; Crop is an oesophageal pouch storing, moistening, and softening feed before digestion.' },
      { part: '2. Proventriculus (Glandular Stomach)', role: 'True chemical stomach secreting HCl and digestive enzymes onto softened mash/grain.' },
      { part: '3. Gizzard (Ventriculus)', role: 'Thick muscular "mechanical teeth" lined with tough koilin + swallowed grit stones that grind whole maize/grains into paste!' },
      { part: '4. Intestines, Paired Caeca & Cloaca', role: 'Paired caeca ferment minor fibre/absorb water; Vent/Cloaca serves as common exit for faeces, urates, and eggs.' },
    ],
  },
};

const TOPOLOGIES = [
  {
    id: 'star',
    name: 'Star Topology',
    detail: 'Every workstation connects independently to one central Switch or Hub.',
    pros: 'One broken cable affects ONLY one PC; easy to add/remove devices or isolate faults.',
    cons: 'Single point of failure at the central Switch; uses more cable than Bus.',
  },
  {
    id: 'bus',
    name: 'Bus Topology',
    detail: 'All nodes tap along a single shared coaxial backbone cable with Terminators at both ends.',
    pros: 'Cheapest cable layout for short small networks; easy initial setup.',
    cons: 'A break in the main backbone brings down the ENTIRE network; data collisions rise with traffic.',
  },
  {
    id: 'ring',
    name: 'Ring Topology',
    detail: 'Devices connect point-to-point in a closed loop where a token/packet travels around sequentially.',
    pros: 'Orderly collision-free transmission under Token Ring under steady load.',
    cons: 'One failed node or cable cut breaks a unidirectional ring unless dual-ring backup exists.',
  },
  {
    id: 'mesh',
    name: 'Mesh Topology',
    detail: 'Nodes interconnect with multiple redundant direct links (full mesh: n(n−1)/2 links).',
    pros: 'Maximum fault tolerance and reliability—used across internet backbone routers!',
    cons: 'Highest cable/port cost and complex cabling in local buildings.',
  },
];

const LOGIC_GATES: Record<'AND' | 'OR' | 'NAND' | 'XOR', { rule: string; fn: (a: number, b: number) => number }> = {
  AND: { rule: 'Output is 1 ONLY when BOTH A = 1 and B = 1 (A · B)', fn: (a, b) => a & b },
  OR: { rule: 'Output is 1 whenever AT LEAST ONE input is 1 (A + B)', fn: (a, b) => a | b },
  NAND: { rule: 'Inverted AND — Output is 0 ONLY when A = 1 and B = 1 ¬(A · B)', fn: (a, b) => (a & b ? 0 : 1) },
  XOR: { rule: 'Exclusive OR — Output is 1 when inputs DIFFER (A ≠ B)', fn: (a, b) => a ^ b },
};

export const Phase7Diagram: React.FC<{ diagramId: Phase7DiagramId }> = ({ diagramId }) => {
  const [vowelTab, setVowelTab] = useState<'light' | 'heavy'>('light');
  const [toneIdx, setToneIdx] = useState(0);

  const [horizonIdx, setHorizonIdx] = useState(1);
  const [npkIdx, setNpkIdx] = useState(0);

  const [animalType, setAnimalType] = useState<'ruminant' | 'nonruminant' | 'poultry'>('ruminant');

  const [maizePct, setMaizePct] = useState(65);
  const [soyaPct, setSoyaPct] = useState(35);

  const [cpuBlock, setCpuBlock] = useState<'cu' | 'alu' | 'reg' | 'ram'>('alu');
  const [topoIdx, setTopoIdx] = useState(0);

  const [gate, setGate] = useState<'AND' | 'OR' | 'NAND' | 'XOR'>('AND');
  const [inA, setInA] = useState<0 | 1>(1);
  const [inB, setInB] = useState<0 | 1>(0);

  if (diagramId === 'igbo-alphabet-harmony') {
    const group = IGBO_VOWEL_GROUPS[vowelTab];
    const tone = IGBO_TONE_EXAMPLES[toneIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Igbo Vowel Harmony (Nkwekọrịta Ụdaume) & Tone Explorer
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            <button
              type="button"
              onClick={() => setVowelTab('light')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                vowelTab === 'light'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Otu A (a, ị, ọ, ụ)
            </button>
            <button
              type="button"
              onClick={() => setVowelTab('heavy')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                vowelTab === 'heavy'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Otu E (e, i, o, u)
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{group.label}</p>
            <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
              {group.vowels.join(' · ').toUpperCase()}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{group.rule}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            {group.examples.map((ex) => (
              <div key={ex.word} className="rounded-md border border-slate-200 dark:border-slate-800 px-2.5 py-1.5">
                <span className="font-semibold text-slate-900 dark:text-slate-100 block">{ex.word}</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{ex.gloss}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Akara Ụda (Tone Contrast on “akwa” — tap each pattern)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {IGBO_TONE_EXAMPLES.map((item, idx) => (
              <button
                key={item.tones}
                type="button"
                onClick={() => setToneIdx(idx)}
                className={`min-h-[38px] px-2 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                  toneIdx === idx
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-slate-50 dark:bg-[#0B0E14] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.tones.split(' ')[0]}
              </button>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <span className="font-semibold">{tone.tones}</span> → Meaning:{' '}
            <span className="font-semibold text-indigo-700 dark:text-indigo-300">{tone.meaning}</span>
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'soil-profile-npk') {
    const h = SOIL_HORIZONS[horizonIdx];
    const n = NPK_GUIDE[npkIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Interactive Soil Profile (O–A–B–C–R) & N-P-K Nutrient Checker
        </p>

        <div className="grid sm:grid-cols-5 gap-1.5">
          {SOIL_HORIZONS.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setHorizonIdx(idx)}
              className={`min-h-[42px] px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                idx === horizonIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="font-mono text-xs font-bold block">{item.code}-Horizon</span>
              <span className="text-[11px] opacity-80 block truncate">{item.depth}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{h.name}</p>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">{h.depth}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{h.features}</p>
          <p className="text-xs text-emerald-700 dark:text-emerald-400 pt-1.5 border-t border-slate-100 dark:border-slate-800">
            Crop importance: {h.cropRole}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">Macro-Nutrient Deficiency Guide</p>
            <div className="inline-flex gap-1">
              {NPK_GUIDE.map((item, idx) => (
                <button
                  key={item.nut}
                  type="button"
                  onClick={() => setNpkIdx(idx)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                    npkIdx === idx
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-slate-50 dark:bg-[#0B0E14] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {item.nut[0]}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{n.nut}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">Role: {n.role}</p>
          <p className="text-xs text-amber-700 dark:text-amber-300">Deficiency sign: {n.deficiency}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Sources: {n.source}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'ruminant-digestion-lab') {
    const sys = DIGESTIVE_SYSTEMS[animalType];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Farm Animal Digestive System Explorer
          </p>
          <div className="inline-flex flex-wrap p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            {(
              [
                ['ruminant', 'Ruminant'],
                ['nonruminant', 'Monogastric'],
                ['poultry', 'Poultry'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAnimalType(id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  animalType === id
                    ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{sys.title}</p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {sys.stages.map((st) => (
              <div
                key={st.part}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-3"
              >
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{st.part}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{st.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'livestock-nutrition-lab') {
    const targetCP = 18;
    const maizeCP = 9;
    const soyaCP = 44;
    const soyaPart = Math.abs(targetCP - maizeCP); // 9
    const maizePart = Math.abs(soyaCP - targetCP); // 26
    const totalParts = soyaPart + maizePart; // 35
    const recMaize = Math.round((maizePart / totalParts) * 100);
    const recSoya = 100 - recMaize;

    const currentMixCP = ((maizePct * maizeCP + soyaPct * soyaCP) / 100).toFixed(1);
    const statusOk = Number(currentMixCP) >= 17.5 && Number(currentMixCP) <= 19.5;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Pearson Square Feed Ration Balancer (Target: {targetCP}% Crude Protein)
          </p>
          <span
            className={`font-mono text-xs font-semibold tabular-nums ${
              statusOk ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'
            }`}
          >
            Current Mix: {currentMixCP}% CP ({statusOk ? 'BALANCED' : 'ADJUST'})
          </span>
        </div>

        <div className="space-y-2">
          <label htmlFor="maize-slider" className="text-xs text-slate-600 dark:text-slate-300 flex justify-between">
            <span>Maize (9% CP energy base): {maizePct}%</span>
            <span>Soybean Meal (44% CP protein): {soyaPct}%</span>
          </label>
          <input
            id="maize-slider"
            type="range"
            min={40}
            max={95}
            value={maizePct}
            onChange={(e) => {
              const m = Number(e.target.value);
              setMaizePct(m);
              setSoyaPct(100 - m);
            }}
            className="w-full accent-indigo-700 cursor-pointer"
          />
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 text-xs sm:text-sm space-y-1.5">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Pearson Square Formula Result: {recMaize}% Maize + {recSoya}% Soybean Meal
          </p>
          <p className="text-slate-600 dark:text-slate-300">
            Subtract diagonally from 18% target: |44 − 18| = {maizePart} parts Maize; |18 − 9| = {soyaPart} parts
            Soybean Meal (Total = {totalParts} parts → {recMaize}% : {recSoya}%).
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'computer-architecture-sim') {
    const blocks = {
      cu: {
        name: 'Control Unit (CU)',
        desc: 'Fetches instructions from RAM, decodes opcodes, and sends timing/control signals telling ALU, memory, and I/O devices what to do (does NOT do arithmetic itself!).',
      },
      alu: {
        name: 'Arithmetic & Logic Unit (ALU)',
        desc: 'Executes all mathematical operations (+, −, ×, ÷) and logical comparisons (=, <, >, AND, OR) using data loaded into Registers.',
      },
      reg: {
        name: 'CPU Registers (Fastest Memory)',
        desc: 'Tiny ultra-fast storage cells directly inside the CPU—Program Counter (PC), MAR, MDR, CIR, and Accumulator—holding active instructions/operands.',
      },
      ram: {
        name: 'RAM vs ROM (Primary Memory)',
        desc: 'RAM (Random Access Memory) is VOLATILE read/write workspace lost when power goes off; ROM (Read-Only Memory) is NON-VOLATILE permanent firmware holding BIOS/UEFI boot code.',
      },
    };
    const active = blocks[cpuBlock];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Von Neumann CPU & Memory Inspector — Tap any subsystem
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {(
            [
              ['cu', 'Control Unit'],
              ['alu', 'ALU'],
              ['reg', 'Registers'],
              ['ram', 'RAM / ROM'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCpuBlock(id)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                cpuBlock === id
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{active.name}</p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{active.desc}</p>
          <p className="text-xs font-mono text-indigo-700 dark:text-indigo-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            Cycle: Fetch (PC → MAR → RAM) → Decode (CU) → Execute (ALU) → Store
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'network-topology-lab') {
    const topo = TOPOLOGIES[topoIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Network Topology Explorer — Compare reliability & cabling
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {TOPOLOGIES.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopoIdx(idx)}
              className={`min-h-[38px] px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === topoIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{topo.name}</p>
          <p className="text-slate-600 dark:text-slate-300">{topo.detail}</p>
          <div className="grid sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <p className="text-emerald-700 dark:text-emerald-400">Advantage: {topo.pros}</p>
            <p className="text-amber-700 dark:text-amber-300">Trade-off: {topo.cons}</p>
          </div>
        </div>
      </div>
    );
  }

  // logic-algorithm-sandbox
  const currentGate = LOGIC_GATES[gate];
  const out = currentGate.fn(inA, inB);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Interactive Logic Gate Sandbox
        </p>
        <div className="inline-flex gap-1">
          {(['AND', 'OR', 'NAND', 'XOR'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGate(g)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold border cursor-pointer ${
                gate === g
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4">
        <div className="flex sm:flex-col gap-2">
          <button
            type="button"
            onClick={() => setInA(inA === 1 ? 0 : 1)}
            className={`px-3 py-2 rounded-md font-mono text-xs font-semibold border cursor-pointer ${
              inA === 1
                ? 'bg-emerald-700 border-emerald-700 text-white'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            Input A = {inA}
          </button>
          <button
            type="button"
            onClick={() => setInB(inB === 1 ? 0 : 1)}
            className={`px-3 py-2 rounded-md font-mono text-xs font-semibold border cursor-pointer ${
              inB === 1
                ? 'bg-emerald-700 border-emerald-700 text-white'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            Input B = {inB}
          </button>
        </div>

        <div className="text-center font-mono">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Gate</span>
          <span className="text-lg font-bold text-indigo-700 dark:text-indigo-300">{gate}</span>
        </div>

        <div className="text-center rounded-md border border-slate-200 dark:border-slate-800 p-3">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Output Q</span>
          <span
            className={`font-mono text-xl font-bold tabular-nums ${
              out === 1 ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {out} ({out === 1 ? 'HIGH / TRUE' : 'LOW / FALSE'})
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">{currentGate.rule}</p>
    </div>
  );
};
