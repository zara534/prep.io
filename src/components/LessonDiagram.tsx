import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';
import { ChemistryDiagram, isChemistryDiagram } from './ChemistryDiagrams';
import { isPhysicsDiagram, PhysicsDiagram } from './PhysicsDiagrams';
import { isMathEnglishDiagram, MathEnglishDiagram } from './MathEnglishDiagrams';
import { HumanitiesDiagram, isHumanitiesDiagram } from './HumanitiesDiagrams';
import { isPhase7Diagram, Phase7Diagram } from './Phase7Diagrams';
import { BalancedDiagram, isBalancedDiagram } from './BalancedDiagrams';

interface LessonDiagramProps {
  diagramId: DiagramId;
}

const SCIENTIFIC_STEPS = [
  {
    step: '01',
    name: 'Observation',
    desc: 'Notice a pattern using your senses or instruments.',
    example: 'Bean seedlings near the bright window look green and sturdy; seedlings in the cupboard look pale and spindly.',
  },
  {
    step: '02',
    name: 'Hypothesis',
    desc: 'Propose a clear, testable explanation.',
    example: '"Sunlight is necessary for chlorophyll formation and healthy seedling growth."',
  },
  {
    step: '03',
    name: 'Experiment',
    desc: 'Run a Test group alongside an identical Control group — changing only ONE variable.',
    example: 'Pot A (Test: sunlight) vs Pot B (Control: darkness), given equal water and soil.',
  },
  {
    step: '04',
    name: 'Data & Result',
    desc: 'Record measurements objectively without forcing an outcome.',
    example: 'After 7 days, Pot A has broad green leaves; Pot B is yellow and weak.',
  },
  {
    step: '05',
    name: 'Conclusion',
    desc: 'Accept, refine, or reject your hypothesis based on the data.',
    example: 'Hypothesis confirmed: light is needed for green pigment and sturdy growth.',
  },
];

const TAXONOMY_RANKS = [
  { rank: 'Kingdom', human: 'Animalia', maize: 'Plantae', note: 'Broadest major group of life (e.g. all animals vs all plants).' },
  { rank: 'Phylum / Division', human: 'Chordata', maize: 'Angiospermophyta', note: 'Phylum in animals (backbones); Division in plants.' },
  { rank: 'Class', human: 'Mammalia', maize: 'Monocotyledoneae', note: 'Warm-blooded milk feeders vs 1-cotyledon plants.' },
  { rank: 'Order', human: 'Primates', maize: 'Poales', note: 'Grasping hands & large brains vs grass-like flowering plants.' },
  { rank: 'Family', human: 'Hominidae', maize: 'Poaceae', note: 'Great apes/humans vs true grass family.' },
  { rank: 'Genus', human: 'Homo', maize: 'Zea', note: 'First word of scientific name — always Capitalized!' },
  { rank: 'Species', human: 'sapiens', maize: 'mays', note: 'Most specific rank; members interbreed to produce fertile offspring.' },
];

const CELL_ORGANELLES = [
  {
    id: 'nucleus',
    label: 'Nucleus',
    inPlant: true,
    inAnimal: true,
    role: 'Stores DNA and controls growth, metabolism, and cell division.',
  },
  {
    id: 'mito',
    label: 'Mitochondrion',
    inPlant: true,
    inAnimal: true,
    role: 'Site of aerobic respiration — turns glucose into ATP energy.',
  },
  {
    id: 'chloro',
    label: 'Chloroplast',
    inPlant: true,
    inAnimal: false,
    role: 'Plant-only organelle holding chlorophyll to capture sunlight for photosynthesis.',
  },
  {
    id: 'wall',
    label: 'Cell Wall',
    inPlant: true,
    inAnimal: false,
    role: 'Rigid cellulose outer box (plants only) preventing cells from bursting in pure water.',
  },
  {
    id: 'vacuole',
    label: 'Large Vacuole',
    inPlant: true,
    inAnimal: false,
    role: 'Stores cell sap and keeps plant cells firm (turgid). Animal vacuoles are tiny & temporary.',
  },
  {
    id: 'centriole',
    label: 'Centrioles',
    inPlant: false,
    inAnimal: true,
    role: 'Animal-only pair of cylinders that organize spindle fibres during cell division.',
  },
];

const ORG_LEVELS = [
  {
    level: 'Cell',
    animal: 'Smooth muscle cell',
    plant: 'Palisade mesophyll cell',
    detail: 'Single specialised unit adapted for one clear task.',
  },
  {
    level: 'Tissue',
    animal: 'Muscle tissue / Blood',
    plant: 'Xylem / Epidermis',
    detail: 'Many similar cells teaming up for a shared job.',
  },
  {
    level: 'Organ',
    animal: 'Stomach / Heart / Skin',
    plant: 'Leaf / Root / Flower',
    detail: 'Multiple different tissues combining into one working structure.',
  },
  {
    level: 'System',
    animal: 'Digestive system',
    plant: 'Shoot system',
    detail: 'Several organs collaborating on a major life function.',
  },
  {
    level: 'Organism',
    animal: 'Human / Goat',
    plant: 'Maize plant',
    detail: 'Complete independent living being.',
  },
];

const PYRAMID_LEVELS = [
  {
    level: 'Tertiary Consumers (Top Carnivores)',
    example: 'Hawk / Lion',
    energy: 10,
    widthPct: 34,
    barClass: 'bg-rose-500/85 dark:bg-rose-500/75',
  },
  {
    level: 'Secondary Consumers (Carnivores)',
    example: 'Lizard / Toad',
    energy: 100,
    widthPct: 52,
    barClass: 'bg-amber-500/85 dark:bg-amber-500/75',
  },
  {
    level: 'Primary Consumers (Herbivores)',
    example: 'Grasshopper / Goat',
    energy: 1000,
    widthPct: 72,
    barClass: 'bg-sky-600/85 dark:bg-sky-500/75',
  },
  {
    level: 'Producers (Autotrophs)',
    example: 'Green Grass / Maize',
    energy: 10000,
    widthPct: 96,
    barClass: 'bg-emerald-600/85 dark:bg-emerald-500/75',
  },
];

const HEART_CHAMBERS = [
  {
    id: 'ra',
    label: 'Right Atrium',
    oxygen: 'Deoxygenated',
    receivesFrom: 'Vena Cava (from whole body)',
    pumpsTo: 'Right Ventricle (via Tricuspid valve)',
    note: 'Thinner wall; collects used, CO₂-rich blood returning from your muscles and organs.',
  },
  {
    id: 'rv',
    label: 'Right Ventricle',
    oxygen: 'Deoxygenated',
    receivesFrom: 'Right Atrium',
    pumpsTo: 'Lungs (via Pulmonary Artery)',
    note: 'Moderate muscular wall — only needs enough pressure to push blood a short distance to the lungs.',
  },
  {
    id: 'la',
    label: 'Left Atrium',
    oxygen: 'Oxygenated',
    receivesFrom: 'Pulmonary Vein (fresh from lungs)',
    pumpsTo: 'Left Ventricle (via Bicuspid / Mitral valve)',
    note: 'Receives bright red, oxygen-loaded blood returning from the alveoli of the lungs.',
  },
  {
    id: 'lv',
    label: 'Left Ventricle',
    oxygen: 'Oxygenated',
    receivesFrom: 'Left Atrium',
    pumpsTo: 'Whole Body (via Aorta)',
    note: 'Thickest muscular wall in the entire heart! Must generate high pressure to push blood from head to toe.',
  },
];

const NEPHRON_STEPS = [
  {
    step: '01',
    part: 'Glomerulus & Bowman’s Capsule',
    process: 'Ultrafiltration',
    detail: 'High blood pressure forces water, urea, glucose, and salts out of the blood into Bowman’s capsule. Big blood cells and plasma proteins stay behind.',
  },
  {
    step: '02',
    part: 'Proximal Convoluted Tubule',
    process: 'Selective Reabsorption',
    detail: '100% of glucose, amino acids, and useful salts are actively pulled back into the blood so the body never wastes food.',
  },
  {
    step: '03',
    part: 'Loop of Henle',
    process: 'Water & Salt Balance',
    detail: 'Creates a salty concentration gradient in the kidney medulla so water can be conserved when you are dehydrated.',
  },
  {
    step: '04',
    part: 'Collecting Duct (ADH)',
    process: 'Osmoregulation & Urine Out',
    detail: 'If blood water is low, ADH hormone makes the duct permeable so more water returns to blood, producing small dark urine.',
  },
];

const REFLEX_STEPS = [
  {
    step: '01',
    part: 'Receptor (Skin)',
    role: 'Detects hot pin or flame and converts heat/pain into an electrical nerve impulse.',
  },
  {
    step: '02',
    part: 'Sensory Neurone',
    role: 'Carries the electrical impulse from the finger along the dorsal root into the spinal cord.',
  },
  {
    step: '03',
    part: 'Relay Neurone (Spinal Cord)',
    role: 'Instant grey-matter shortcut! Bypasses the conscious brain first so you react in milliseconds.',
  },
  {
    step: '04',
    part: 'Motor Neurone',
    role: 'Leaves via the ventral root and rushes the command impulse straight to your arm muscle.',
  },
  {
    step: '05',
    part: 'Effector (Biceps Muscle)',
    role: 'Contracts immediately to jerk your hand away before serious tissue damage happens.',
  },
];

const SUCCESSION_STAGES = [
  {
    stage: '1. Pioneer Stage',
    species: 'Lichens & Mosses (or Algae)',
    change: 'Colonise bare rock, weather the rock surface, and leave the first thin layer of organic humus.',
  },
  {
    stage: '2. Herbaceous Stage',
    species: 'Grasses & Small Weeds',
    change: 'Shallow roots hold soil together; dead grass thickens topsoil and traps moisture.',
  },
  {
    stage: '3. Shrub Stage',
    species: 'Woody Bushes & Ferns',
    change: 'Shade out early grasses, deepen roots, and attract insects, birds, and burrowing animals.',
  },
  {
    stage: '4. Climax Community',
    species: 'Tall Hardwood Forest / Savanna',
    change: 'Stable, self-sustaining ecosystem in equilibrium with climate — very little further species turnover.',
  },
];

export const LessonDiagram: React.FC<LessonDiagramProps> = ({ diagramId }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [rankIdx, setRankIdx] = useState(0);
  const [cellMode, setCellMode] = useState<'plant' | 'animal'>('plant');
  const [activeOrganelle, setActiveOrganelle] = useState('nucleus');
  const [orgIdx, setOrgIdx] = useState(0);
  const [photoStage, setPhotoStage] = useState<'light' | 'dark'>('light');
  const [enzymeTemp, setEnzymeTemp] = useState(37);
  const [pyramidIdx, setPyramidIdx] = useState(3);
  const [chamberIdx, setChamberIdx] = useState(3);
  const [nephronIdx, setNephronIdx] = useState(0);
  const [respMode, setRespMode] = useState<'aerobic' | 'muscle' | 'yeast'>('aerobic');
  const [reflexIdx, setReflexIdx] = useState(0);
  const [parent1, setParent1] = useState<'TT' | 'Tt' | 'tt'>('Tt');
  const [parent2, setParent2] = useState<'TT' | 'Tt' | 'tt'>('Tt');
  const [succIdx, setSuccIdx] = useState(0);

  if (isChemistryDiagram(diagramId)) {
    return <ChemistryDiagram diagramId={diagramId} />;
  }

  if (isPhysicsDiagram(diagramId)) {
    return <PhysicsDiagram diagramId={diagramId} />;
  }

  if (isMathEnglishDiagram(diagramId)) {
    return <MathEnglishDiagram diagramId={diagramId} />;
  }

  if (isHumanitiesDiagram(diagramId)) {
    return <HumanitiesDiagram diagramId={diagramId} />;
  }

  if (isPhase7Diagram(diagramId)) {
    return <Phase7Diagram diagramId={diagramId} />;
  }

  if (isBalancedDiagram(diagramId)) {
    return <BalancedDiagram diagramId={diagramId} />;
  }

  if (diagramId === 'scientific-method') {
    const current = SCIENTIFIC_STEPS[stepIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Lab Flow — Tap each step
          </p>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Step {stepIdx + 1} of {SCIENTIFIC_STEPS.length}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {SCIENTIFIC_STEPS.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`min-h-[40px] px-1.5 py-2 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer ${
                idx === stepIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              <span className="font-mono block text-[10px] opacity-75">{s.step}</span>
              <span className="truncate block">{s.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {current.step}. {current.name}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            {current.desc}
          </p>
          <p className="text-xs text-indigo-700 dark:text-indigo-300 mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
            Example: {current.example}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'classification-hierarchy') {
    const activeRank = TAXONOMY_RANKS[rankIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Taxonomic Ladder (Broadest → Most Specific)
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
            KPCOFGS
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TAXONOMY_RANKS.map((r, idx) => (
            <button
              key={r.rank}
              type="button"
              onClick={() => setRankIdx(idx)}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                idx === rankIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {r.rank}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Rank {rankIdx + 1}: {activeRank.rank}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {activeRank.note}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Human</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                {activeRank.human}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Maize</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                {activeRank.maize}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'cell-comparison') {
    const selectedOrg =
      CELL_ORGANELLES.find((o) => o.id === activeOrganelle) ?? CELL_ORGANELLES[0];

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Cell Explorer — Switch cell & tap any part
          </p>

          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setCellMode('plant')}
              className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                cellMode === 'plant'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Plant Cell
            </button>
            <button
              type="button"
              onClick={() => setCellMode('animal')}
              className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                cellMode === 'animal'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Animal Cell
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 items-center">
          <div className="flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
            <svg viewBox="0 0 260 190" className="w-full max-w-[260px] h-auto" role="img" aria-label={`${cellMode} cell diagram`}>
              {cellMode === 'plant' ? (
                <>
                  {/* Cellulose Cell Wall */}
                  <rect
                    x="18"
                    y="14"
                    width="224"
                    height="162"
                    rx="18"
                    fill="none"
                    stroke={activeOrganelle === 'wall' ? '#4338CA' : '#16A34A'}
                    strokeWidth={activeOrganelle === 'wall' ? '7' : '5'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('wall')}
                  />
                  {/* Cell Membrane + Cytoplasm */}
                  <rect
                    x="26"
                    y="22"
                    width="208"
                    height="146"
                    rx="12"
                    fill="#ECFDF5"
                    fillOpacity="0.45"
                    stroke="#059669"
                    strokeWidth="2"
                  />
                  {/* Large Central Vacuole */}
                  <ellipse
                    cx="152"
                    cy="95"
                    rx="58"
                    ry="44"
                    fill={activeOrganelle === 'vacuole' ? '#BAE6FD' : '#E0F2FE'}
                    stroke={activeOrganelle === 'vacuole' ? '#0284C7' : '#38BDF8'}
                    strokeWidth="2.5"
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('vacuole')}
                  />
                  <text x="152" y="99" textAnchor="middle" fontSize="10" fill="#0369A1" fontWeight="600">
                    Vacuole
                  </text>
                  {/* Nucleus */}
                  <circle
                    cx="68"
                    cy="70"
                    r="23"
                    fill={activeOrganelle === 'nucleus' ? '#C7D2FE' : '#E0E7FF'}
                    stroke="#4338CA"
                    strokeWidth="2.5"
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('nucleus')}
                  />
                  <text x="68" y="73" textAnchor="middle" fontSize="9.5" fill="#312E81" fontWeight="600">
                    Nucleus
                  </text>
                  {/* Chloroplasts */}
                  <ellipse
                    cx="64"
                    cy="132"
                    rx="17"
                    ry="9"
                    fill={activeOrganelle === 'chloro' ? '#15803D' : '#22C55E'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('chloro')}
                  />
                  <ellipse
                    cx="198"
                    cy="44"
                    rx="16"
                    ry="8"
                    fill={activeOrganelle === 'chloro' ? '#15803D' : '#22C55E'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('chloro')}
                  />
                  {/* Mitochondrion */}
                  <ellipse
                    cx="110"
                    cy="146"
                    rx="15"
                    ry="8"
                    fill={activeOrganelle === 'mito' ? '#EA580C' : '#F97316'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('mito')}
                  />
                </>
              ) : (
                <>
                  {/* Flexible Animal Cell Membrane */}
                  <path
                    d="M42,95 C40,42 84,22 135,24 C188,26 226,56 222,102 C218,148 175,170 126,166 C74,162 44,142 42,95 Z"
                    fill="#EFF6FF"
                    fillOpacity="0.45"
                    stroke="#2563EB"
                    strokeWidth="3"
                  />
                  {/* Nucleus */}
                  <circle
                    cx="130"
                    cy="94"
                    r="28"
                    fill={activeOrganelle === 'nucleus' ? '#C7D2FE' : '#E0E7FF'}
                    stroke="#4338CA"
                    strokeWidth="2.5"
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('nucleus')}
                  />
                  <text x="130" y="98" textAnchor="middle" fontSize="10" fill="#312E81" fontWeight="600">
                    Nucleus
                  </text>
                  {/* Mitochondria */}
                  <ellipse
                    cx="78"
                    cy="66"
                    rx="16"
                    ry="8.5"
                    fill={activeOrganelle === 'mito' ? '#EA580C' : '#F97316'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('mito')}
                  />
                  <ellipse
                    cx="182"
                    cy="126"
                    rx="16"
                    ry="8.5"
                    fill={activeOrganelle === 'mito' ? '#EA580C' : '#F97316'}
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('mito')}
                  />
                  {/* Centrioles */}
                  <g
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('centriole')}
                  >
                    <rect
                      x="174"
                      y="52"
                      width="14"
                      height="6"
                      rx="2"
                      fill={activeOrganelle === 'centriole' ? '#7C3AED' : '#A855F7'}
                    />
                    <rect
                      x="182"
                      y="60"
                      width="6"
                      height="14"
                      rx="2"
                      fill={activeOrganelle === 'centriole' ? '#7C3AED' : '#A855F7'}
                    />
                  </g>
                  {/* Tiny temporary vacuole */}
                  <circle
                    cx="82"
                    cy="128"
                    r="10"
                    fill={activeOrganelle === 'vacuole' ? '#BAE6FD' : '#E0F2FE'}
                    stroke="#0284C7"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => setActiveOrganelle('vacuole')}
                  />
                </>
              )}
            </svg>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CELL_ORGANELLES.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setActiveOrganelle(org.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    activeOrganelle === org.id
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {org.label}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {selectedOrg.label}
                </p>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {selectedOrg.inPlant && selectedOrg.inAnimal
                    ? 'Both cells'
                    : selectedOrg.inPlant
                    ? 'Plant only'
                    : 'Animal only'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                {selectedOrg.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'levels-of-organisation') {
    const active = ORG_LEVELS[orgIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Complexity Scale — Tap a level to compare Plant & Animal examples
        </p>

        <div className="grid grid-cols-5 gap-1.5">
          {ORG_LEVELS.map((item, idx) => (
            <button
              key={item.level}
              type="button"
              onClick={() => setOrgIdx(idx)}
              className={`min-h-[38px] px-1.5 py-2 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer ${
                idx === orgIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.level}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Level {orgIdx + 1}: {active.level}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{active.detail}</p>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Animal example</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{active.animal}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Plant example</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{active.plant}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'photosynthesis-flow') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Inside the Chloroplast — Compare Both Stages
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setPhotoStage('light')}
              className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                photoStage === 'light'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              1. Light Stage
            </button>
            <button
              type="button"
              onClick={() => setPhotoStage('dark')}
              className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                photoStage === 'dark'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              2. Dark Stage
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-3">
          {photoStage === 'light' ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Light-Dependent Stage (Grana / Thylakoids)
                </p>
                <span className="font-mono text-xs text-amber-700 dark:text-amber-300">
                  Needs Light
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Chlorophyll absorbs sunlight and splits water molecules (photolysis):{' '}
                <span className="font-mono text-xs">2H₂O → 4H⁺ + 4e⁻ + O₂↑</span>.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block">Inputs</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Sunlight + Water (H₂O)
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Outputs</span>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    O₂ gas + ATP + NADPH
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Dark Stage / Calvin Cycle (Stroma)
                </p>
                <span className="font-mono text-xs text-emerald-700 dark:text-emerald-300">
                  Enzyme-driven
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Enzymes use ATP & NADPH from Stage 1 to reduce Carbon(IV) oxide into energy-rich
                Glucose (<span className="font-mono text-xs">C₆H₁₂O₆</span>).
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block">Inputs</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    CO₂ + ATP + NADPH
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Outputs</span>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    Glucose (stored as Starch)
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (diagramId === 'enzyme-lock-key') {
    let statusLabel = 'OPTIMAL ACTIVITY';
    let statusDetail =
      'Peak speed! Substrate fits cleanly into the intact active site like a key in a lock.';
    let statusColor = 'text-emerald-700 dark:text-emerald-400';

    if (enzymeTemp < 15) {
      statusLabel = 'INACTIVE (COLD)';
      statusDetail =
        'Too cold — molecules move sluggishly. The active site is intact, so warming wakes the enzyme right back up.';
      statusColor = 'text-sky-700 dark:text-sky-400';
    } else if (enzymeTemp < 30) {
      statusLabel = 'RISING ACTIVITY';
      statusDetail = 'As temperature rises, substrate and enzyme collide faster.';
      statusColor = 'text-indigo-700 dark:text-indigo-300';
    } else if (enzymeTemp > 50) {
      statusLabel = 'DENATURED (PERMANENT)';
      statusDetail =
        'Too hot! Excessive heat shakes the protein bonds apart, warping the active site permanently.';
      statusColor = 'text-rose-700 dark:text-rose-400';
    } else if (enzymeTemp > 42) {
      statusLabel = 'DENATURING';
      statusDetail = 'Active site is starting to lose shape — reaction rate plunges rapidly.';
      statusColor = 'text-amber-700 dark:text-amber-400';
    }

    const ratePct =
      enzymeTemp <= 37
        ? Math.max(8, Math.round((enzymeTemp / 37) * 100))
        : Math.max(0, Math.round(((60 - enzymeTemp) / 23) * 100));

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="enzyme-temp-slider"
            className="text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            Temperature Simulator: <span className="font-mono tabular-nums">{enzymeTemp}°C</span>
          </label>
          <span className={`font-mono text-xs font-semibold ${statusColor}`}>
            {statusLabel}
          </span>
        </div>

        <input
          id="enzyme-temp-slider"
          type="range"
          min={0}
          max={75}
          value={enzymeTemp}
          onChange={(e) => setEnzymeTemp(Number(e.target.value))}
          className="w-full accent-indigo-700 cursor-pointer"
        />

        <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
          <span>0°C (Ice)</span>
          <span>37°C (Optimum)</span>
          <span>75°C (Boiled)</span>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Reaction Rate</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {ratePct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-[width] duration-200 ${
                enzymeTemp > 50
                  ? 'bg-rose-600'
                  : enzymeTemp < 15
                  ? 'bg-sky-500'
                  : 'bg-emerald-600'
              }`}
              style={{ width: `${ratePct}%` }}
            />
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1">
            {statusDetail}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'heart-circulation') {
    const active = HEART_CHAMBERS[chamberIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive 4-Chamber Heart — Tap any chamber
          </p>
          <span
            className={`font-mono text-xs font-semibold ${
              active.oxygen === 'Oxygenated'
                ? 'text-rose-700 dark:text-rose-400'
                : 'text-sky-700 dark:text-sky-400'
            }`}
          >
            {active.oxygen}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          {HEART_CHAMBERS.map((ch, idx) => {
            const selected = idx === chamberIdx;
            const isOxy = ch.oxygen === 'Oxygenated';
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChamberIdx(idx)}
                className={`min-h-[58px] p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  selected
                    ? isOxy
                      ? 'border-rose-600 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200'
                      : 'border-sky-600 bg-sky-50 dark:bg-sky-500/15 text-sky-900 dark:text-sky-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-xs font-semibold block">{ch.label}</span>
                <span className="text-[11px] opacity-75">{ch.oxygen}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <div className="grid sm:grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-slate-400 block text-[11px]">Receives from</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {active.receivesFrom}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Pumps into</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {active.pumpsTo}
              </span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">{active.note}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'nephron-excretion') {
    const active = NEPHRON_STEPS[nephronIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Nephron Filter — Follow one drop of fluid
          </p>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Stage {nephronIdx + 1} of {NEPHRON_STEPS.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {NEPHRON_STEPS.map((st, idx) => (
            <button
              key={st.step}
              type="button"
              onClick={() => setNephronIdx(idx)}
              className={`min-h-[42px] px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                idx === nephronIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="font-mono text-[10px] block opacity-75">{st.step}</span>
              <span className="text-xs font-medium block truncate">{st.process}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {active.part} · {active.process}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {active.detail}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'respiration-compare') {
    const modes = {
      aerobic: {
        title: 'Aerobic Respiration (With Oxygen)',
        equation: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP (high energy)',
        site: 'Cytoplasm + Mitochondria',
        note: 'Complete breakdown of glucose — powers normal walking, thinking, and steady running.',
      },
      muscle: {
        title: 'Anaerobic in Animal Muscle (Oxygen Debt)',
        equation: 'C₆H₁₂O₆ → 2 C₃H₆O₃ (Lactic Acid) + 2 ATP',
        site: 'Cytoplasm only',
        note: 'Happens during intense sprinting when lungs cannot deliver O₂ fast enough. Lactic acid causes muscle cramps until repaid with deep panting.',
      },
      yeast: {
        title: 'Anaerobic in Yeast & Plants (Fermentation)',
        equation: 'C₆H₁₂O₆ → 2 C₂H₅OH (Ethanol) + 2CO₂ + 2 ATP',
        site: 'Cytoplasm only',
        note: 'Used in bread-making (CO₂ makes dough rise) and brewing (ethanol).',
      },
    };
    const active = modes[respMode];

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Respiration Pathway Switcher
          </p>
          <div className="inline-flex flex-wrap p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            {(
              [
                ['aerobic', 'Aerobic'],
                ['muscle', 'Muscle'],
                ['yeast', 'Yeast'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRespMode(key)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  respMode === key
                    ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{active.title}</p>
          <p className="font-mono text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-500/10 rounded-md px-3 py-2 overflow-x-auto">
            {active.equation}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Location: {active.site}</p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{active.note}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'nervous-reflex') {
    const active = REFLEX_STEPS[reflexIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Reflex Arc Simulator (Hot Object) — Trace the impulse
          </p>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {reflexIdx + 1}/{REFLEX_STEPS.length}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {REFLEX_STEPS.map((st, idx) => (
            <button
              key={st.step}
              type="button"
              onClick={() => setReflexIdx(idx)}
              className={`min-h-[40px] px-1.5 py-2 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer ${
                idx === reflexIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span className="font-mono block text-[10px] opacity-75">{st.step}</span>
              <span className="truncate block">{st.part.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{active.part}</p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{active.role}</p>
        </div>
      </div>
    );
  }

  if (diagramId === 'punnett-genetics') {
    const g1 = [parent1[0], parent1[1]];
    const g2 = [parent2[0], parent2[1]];
    const grid = g1.map((a) =>
      g2.map((b) => [a, b].sort((x, y) => (x === y ? 0 : x === 'T' ? -1 : 1)).join(''))
    );
    const flat = grid.flat();
    const tallCount = flat.filter((g) => g.includes('T')).length;
    const dwarfCount = flat.length - tallCount;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Punnett Square (T = Tall, t = Dwarf)
          </p>
          <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
            Phenotype: {tallCount} Tall : {dwarfCount} Dwarf
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block mb-1">Parent 1</span>
            <div className="grid grid-cols-3 gap-1">
              {(['TT', 'Tt', 'tt'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setParent1(g)}
                  className={`min-h-[34px] rounded-md font-mono font-semibold border cursor-pointer ${
                    parent1 === g
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block mb-1">Parent 2</span>
            <div className="grid grid-cols-3 gap-1">
              {(['TT', 'Tt', 'tt'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setParent2(g)}
                  className={`min-h-[34px] rounded-md font-mono font-semibold border cursor-pointer ${
                    parent2 === g
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-xs mx-auto grid grid-cols-3 gap-1.5 text-center font-mono text-xs">
          <div className="p-2 text-slate-400">×</div>
          <div className="p-2 rounded-md bg-slate-200/70 dark:bg-slate-800 font-semibold">{g2[0]}</div>
          <div className="p-2 rounded-md bg-slate-200/70 dark:bg-slate-800 font-semibold">{g2[1]}</div>

          <div className="p-2 rounded-md bg-slate-200/70 dark:bg-slate-800 font-semibold">{g1[0]}</div>
          {grid[0].map((cell, i) => (
            <div
              key={i}
              className={`p-2 rounded-md border font-semibold ${
                cell.includes('T')
                  ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'border-amber-300 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
              }`}
            >
              {cell}
            </div>
          ))}

          <div className="p-2 rounded-md bg-slate-200/70 dark:bg-slate-800 font-semibold">{g1[1]}</div>
          {grid[1].map((cell, i) => (
            <div
              key={i}
              className={`p-2 rounded-md border font-semibold ${
                cell.includes('T')
                  ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'border-amber-300 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramId === 'succession-stages') {
    const active = SUCCESSION_STAGES[succIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Ecological Succession Timeline — Tap each stage
          </p>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Stage {succIdx + 1} of {SUCCESSION_STAGES.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {SUCCESSION_STAGES.map((st, idx) => (
            <button
              key={st.stage}
              type="button"
              onClick={() => setSuccIdx(idx)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                idx === succIdx
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {st.stage}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {active.stage} · {active.species}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {active.change}
          </p>
        </div>
      </div>
    );
  }

  // food-pyramid
  const activeTier = PYRAMID_LEVELS[pyramidIdx];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Energy Pyramid (10% Rule) — Tap any tier
        </p>
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
          {activeTier.energy.toLocaleString()} J
        </span>
      </div>

      <div className="flex flex-col items-center gap-2 py-1">
        {PYRAMID_LEVELS.map((tier, idx) => {
          const isSelected = idx === pyramidIdx;
          return (
            <button
              key={tier.level}
              type="button"
              onClick={() => setPyramidIdx(idx)}
              style={{ width: `${tier.widthPct}%` }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-white text-xs font-medium flex items-center justify-between gap-2 transition-transform cursor-pointer ${
                tier.barClass
              } ${isSelected ? 'ring-2 ring-slate-900 dark:ring-white scale-[1.01]' : 'opacity-85 hover:opacity-100'}`}
            >
              <span className="truncate">{tier.example}</span>
              <span className="font-mono shrink-0 tabular-nums">{tier.energy} J</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 text-xs sm:text-sm">
        <p className="font-semibold text-slate-900 dark:text-slate-100">{activeTier.level}</p>
        <p className="text-slate-600 dark:text-slate-300 mt-1">
          Example: {activeTier.example} · Available energy:{' '}
          <span className="font-mono font-semibold tabular-nums">
            {activeTier.energy.toLocaleString()} J
          </span>{' '}
          (about 90% of energy is lost as heat at every step upward).
        </p>
      </div>
    </div>
  );
};
