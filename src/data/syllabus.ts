export type TopicStatus = 0 | 1 | 2 | 3;

export interface Topic {
  id: string;
  name: string;
  subIndex: number;
  ssLevel: 1 | 2 | 3;
}

export interface Subject {
  index: number;
  name: string;
  shortName: string;
  ss: [Topic[], Topic[], Topic[]];
}

export const STATUS_META: Record<
  TopicStatus,
  {
    label: string;
    selectClass: string;
    dotClass: string;
  }
> = {
  0: {
    label: 'Not started',
    selectClass:
      'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/80',
    dotClass: 'bg-slate-400',
  },
  1: {
    label: 'Studying',
    selectClass:
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    dotClass: 'bg-sky-500',
  },
  2: {
    label: 'Revision',
    selectClass:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    dotClass: 'bg-amber-500',
  },
  3: {
    label: 'Completed',
    selectClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    dotClass: 'bg-emerald-500',
  },
};

const RAW_SYLLABUS: [string, string, string, string][] = [
  [
    'Biology',
    'Introduction to Biology,Characteristics of Living Things,Classification,Cell Structure,Cell Organisation,Nutrition,Photosynthesis,Enzymes,Ecology,Habitat,Adaptation,Food Chains',
    'Transport in Plants and Animals,Circulatory System,Blood,Excretion,Homeostasis,Respiration,Gaseous Exchange,Reproduction,Growth,Hormones,Nervous Coordination,Sense Organs,Support and Movement',
    'Genetics,Heredity,Mendelian Genetics,Variation,Evolution,Natural Selection,Population Studies,Pollution,Conservation,Succession,Microorganisms,Biotechnology',
  ],
  [
    'Chemistry',
    'Introduction,Matter,States of Matter,Mixtures,Separation Techniques,Atomic Structure,Chemical Symbols,Formulae,Equations,Mole Concept,Gas Laws,Periodic Table,Periodicity',
    'Chemical Bonding,Redox,Acids,Bases,Salts,pH,Solubility,Electrolysis,Electrochemical Cells,Reaction Rates,Equilibrium,Energy Changes,Water,Hydrogen,Oxygen,Nitrogen,Halogens,Sulphur,Carbon',
    'Organic Chemistry,Hydrocarbons,Alkanes,Alkenes,Alkynes,Alcohols,Carboxylic Acids,Esters,Polymers,Petroleum,Metals,Extraction,Qualitative Analysis,Quantitative Analysis,Industrial Chemistry',
  ],
  [
    'Physics',
    'Measurements,Scalars,Vectors,Motion,Speed,Velocity,Acceleration,Equations of Motion,Forces,Newton’s Laws,Friction,Work,Energy,Power,Machines,Pressure,Density,Upthrust',
    'Heat,Temperature,Thermal Expansion,Gas Laws,Heat Transfer,Waves,Sound,Light,Reflection,Refraction,Lenses,Optical Instruments,Electrostatics',
    'Current Electricity,Ohm’s Law,Magnetism,Electromagnetic Induction,A.C. Circuits,Atomic Physics,Radioactivity,Quantum Physics,Electronics',
  ],
  [
    'Mathematics',
    'Number Bases,Fractions and Decimals,Indices,Logarithms,Surds,Sets,Algebraic Expressions,Linear Equations,Variation,Ratio and Proportion,Percentages',
    'Quadratic Equations,Simultaneous Equations,Inequalities,Sequences and Series,Geometry,Circle Theorems,Mensuration,Trigonometry,Bearings,Coordinate Geometry',
    'Statistics,Probability,Permutation and Combination,Differentiation,Integration,Vectors,Matrices,Loci,Binary Operations',
  ],
  [
    'English Language',
    'Parts of Speech,Sentence Structure,Tenses,Concord,Punctuation,Vocabulary Development,Comprehension,Summary Writing',
    'Essay Writing,Letter Writing,Speech Writing,Figures of Speech,Oral English: Vowels,Oral English: Consonants,Stress and Intonation,Idioms and Proverbs',
    'Lexis and Structure,Register,Literature: Prose,Literature: Drama,Literature: Poetry,Report and Article Writing,Exam Revision Techniques',
  ],
  [
    'Economics',
    'Basic Concepts,Scarcity and Choice,Economic Systems,Demand,Supply,Price Determination,Elasticity',
    'Production,Factors of Production,Costs and Revenue,Market Structures,National Income,Money and Banking,Inflation',
    'Public Finance,International Trade,Balance of Payments,Economic Development,Population,Agriculture and Industry,ECOWAS and OPEC',
  ],
  [
    'Christian Religious Studies (CRS)',
    'Creation and the Fall,Call of Abraham,Covenant,Moses and the Exodus,Ten Commandments,Joseph in Egypt',
    'Kings of Israel,Prophets: Elijah,Prophets: Amos,Hosea,Isaiah,Jeremiah,Birth and Early Life of Jesus,Teachings of Jesus',
    'Miracles of Jesus,Parables,Passion and Resurrection,Early Church,Life of Paul,Fruit of the Spirit,Christian Living and Morality',
  ],
  [
    'Igbo',
    'Mkpuruokwu (Phonetics),Mkpụrụedemede,Ntụziaka Igbo,Aha na Nnọchiaha',
    'Ngwaa,Ntụgharị,Ọmụmụ Ihe Odide,Ilu na Ọka Okwu,Akụkọ Ifo',
    'Ede Edemede,Asụsụ na Ọdịbọ,Egwu na Ejije,Omenala Igbo,Nkà na Ụzụ Igbo',
  ],
  [
    'Agricultural Science',
    'Introduction to Agriculture,Land and Soil,Soil Formation,Soil Fertility,Farm Tools and Machinery,Crop Classification',
    'Crop Production,Weeds,Pests and Diseases,Farm Animals,Agricultural Ecology,Forestry,Fisheries',
    'Agricultural Economics,Farm Management,Agricultural Extension,Marketing,Agricultural Cooperatives,Agricultural Policy,Farm Records',
  ],
  [
    'Livestock Farming',
    'Introduction to Livestock,Livestock Classification,Animal Anatomy,Breeds and Breeding',
    'Animal Nutrition,Feeds and Feeding,Housing,Pasture Management,Animal Health,Diseases and Parasites',
    'Poultry Production,Cattle,Sheep and Goats,Pigs,Rabbit and Snail Farming,Livestock Products,Livestock Marketing',
  ],
  [
    'Civic Education',
    'Citizenship,Rights and Obligations,Values,National Ethics,Constitution',
    'Democracy,Rule of Law,Political Parties,Elections,Arms of Government',
    'Human Rights,Rule of Law Violations,Corruption,Drug Abuse,Peace and Conflict,Poverty Alleviation,Social Issues',
  ],
  [
    'Digital Technology',
    'Computer Basics,Hardware and Software,Operating Systems,Word Processing,Spreadsheets',
    'Internet and Email,Networking,Databases,Digital Safety,Presentation Software',
    'Programming Basics,Algorithms,Web Design,Artificial Intelligence,Emerging Technologies,Cybersecurity',
  ],
];

export const SUBJECTS: Subject[] = RAW_SYLLABUS.map((row, index) => ({
  index,
  name: row[0],
  shortName: row[0].replace(/ \(.*\)/, ''),
  ss: [1, 2, 3].map((level) =>
    row[level].split(',').map((rawName, topicIdx) => ({
      id: `${index}-${level}-${topicIdx}`,
      name: rawName.trim(),
      subIndex: index,
      ssLevel: level as 1 | 2 | 3,
    }))
  ) as [Topic[], Topic[], Topic[]],
}));

export const ALL_TOPICS: Topic[] = SUBJECTS.flatMap((s) => s.ss.flat());

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);

export function formatTopicLabel(id: string): string {
  const topic = TOPIC_MAP[id];
  if (!topic) return 'Topic';
  return `${SUBJECTS[topic.subIndex].shortName} · ${topic.name}`;
}
