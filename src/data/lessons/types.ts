export type DiagramId =
  | 'scientific-method'
  | 'classification-hierarchy'
  | 'cell-comparison'
  | 'levels-of-organisation'
  | 'photosynthesis-flow'
  | 'enzyme-lock-key'
  | 'food-pyramid'
  | 'heart-circulation'
  | 'nephron-excretion'
  | 'respiration-compare'
  | 'nervous-reflex'
  | 'punnett-genetics'
  | 'succession-stages'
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
  | 'vernier-micrometer'
  | 'projectile-motion'
  | 'machines-efficiency'
  | 'wave-simulator'
  | 'optics-raybox'
  | 'ohms-circuit-lab'
  | 'ac-impedance-lab'
  | 'nuclear-decay-sim'
  | 'quantum-photoelectric'
  | 'number-base-converter'
  | 'quadratic-explorer'
  | 'circle-theorems-lab'
  | 'trig-unit-circle'
  | 'calculus-tangent'
  | 'concord-checker'
  | 'oral-phonetics-lab'
  | 'stress-intonation-lab'
  | 'supply-demand-equilibrium'
  | 'elasticity-simulator'
  | 'cost-curves-lab'
  | 'circular-flow-ni'
  | 'crs-timeline-explorer'
  | 'arms-checks-explorer'
  | 'civic-agencies-matcher'
  | 'igbo-alphabet-harmony'
  | 'soil-profile-npk'
  | 'ruminant-digestion-lab'
  | 'livestock-nutrition-lab'
  | 'computer-architecture-sim'
  | 'network-topology-lab'
  | 'logic-algorithm-sandbox'
  | 'igbo-grammar-conjugator'
  | 'igbo-numbers-omenala'
  | 'agric-crop-rotation'
  | 'agric-farm-tools-accounts'
  | 'econ-market-structures'
  | 'econ-money-inflation-tax'
  | 'crs-prophets-covenant'
  | 'crs-gospels-parables-fruit';

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface LessonCallout {
  kind: 'example' | 'mnemonic' | 'exam-trap';
  title: string;
  body: string;
}

export interface LessonSection {
  title: string;
  paragraphs: string[];
  equation?: string;
  bullets?: { label: string; detail: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: LessonCallout;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface TopicLesson {
  topicId: string;
  definitions?: DefinitionItem[];
  bigIdea: string;
  readMinutes: number;
  diagramId?: DiagramId;
  sections: LessonSection[];
  examTraps: string[];
  recap: string[];
  quiz: QuizQuestion[];
}
