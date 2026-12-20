import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type BalancedDiagramId = Extract<
  DiagramId,
  | 'igbo-grammar-conjugator'
  | 'igbo-numbers-omenala'
  | 'agric-crop-rotation'
  | 'agric-farm-tools-accounts'
  | 'econ-market-structures'
  | 'econ-money-inflation-tax'
  | 'crs-prophets-covenant'
  | 'crs-gospels-parables-fruit'
>;

export function isBalancedDiagram(id: DiagramId): id is BalancedDiagramId {
  return (
    id === 'igbo-grammar-conjugator' ||
    id === 'igbo-numbers-omenala' ||
    id === 'agric-crop-rotation' ||
    id === 'agric-farm-tools-accounts' ||
    id === 'econ-market-structures' ||
    id === 'econ-money-inflation-tax' ||
    id === 'crs-prophets-covenant' ||
    id === 'crs-gospels-parables-fruit'
  );
}

/* ---------------- IGBO 1: Pronouns & Verb Conjugator ---------------- */
const IGBO_PRONOUNS = [
  { code: 'm', subject: 'M / Mụ', gloss: 'I / Me (1st sing.)', rule: 'Singular pronoun placed after simple verb root with prefix (e.g. e-ri-ri m).' },
  { code: 'gi', subject: 'Gị / Ị / I', gloss: 'You (2nd sing.)', rule: 'Uses "Ị" for light (-ATR: a, ị, ọ, ụ) verbs and "I" for heavy (+ATR: e, i, o, u) verbs.' },
  { code: 'ya', subject: 'Ya / Ọ / O', gloss: 'He / She / It (3rd sing.)', rule: 'Uses "Ọ" with light roots (Ọ gara) and "O" with heavy roots (O riri).' },
  { code: 'anyi', subject: 'Anyị', gloss: 'We / Us (1st pl.)', rule: 'Always keeps the same form regardless of vowel harmony set.' },
  { code: 'unu', subject: 'Unu', gloss: 'You all (2nd pl.)', rule: 'Always takes no harmony shift; stands before the verb phrase.' },
  { code: 'ha', subject: 'Ha', gloss: 'They / Them (3rd pl.)', rule: 'Stands before the verb phrase (e.g. Ha na-agụ akwụkwọ).' },
];

const IGBO_VERBS = [
  { root: 'ri', gloss: 'eat', set: 'heavy' as const, past: 'riri', cont: 'na-eri', future: 'ga-eri', neg: 'erighị' },
  { root: 'ga', gloss: 'go', set: 'light' as const, past: 'gara', cont: 'na-aga', future: 'ga-aga', neg: 'agaghị' },
  { root: 'de', gloss: 'write', set: 'heavy' as const, past: 'dere', cont: 'na-ede', future: 'ga-ede', neg: 'edeghị' },
  { root: 'gụ', gloss: 'read', set: 'light' as const, past: 'gụrụ', cont: 'na-agụ', future: 'ga-agụ', neg: 'agụghị' },
];

/* ---------------- IGBO 2: Numbers (1-999) & Omenala ---------------- */
const IGBO_UNITS = ['', 'otu', 'abụọ', 'atọ', 'anọ', 'ise', 'isii', 'asaa', 'asatọ', 'itoolu'];

function toIgboNumber(n: number): string {
  if (n <= 0) return 'efu (0)';
  if (n === 1000) return 'puku';
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  const tens = Math.floor(rem / 10);
  const units = rem % 10;

  const parts: string[] = [];
  if (hundreds === 1) parts.push('narị');
  else if (hundreds > 1) parts.push(`narị ${IGBO_UNITS[hundreds]}`);

  if (tens === 1) parts.push('iri');
  else if (tens > 1) parts.push(`iri ${IGBO_UNITS[tens]}`);

  if (units > 0) parts.push(IGBO_UNITS[units]);

  return parts.join(' na ');
}

const OMENALA_CARDS = [
  {
    title: 'Ịwa Ọjị (Breaking Kola Nut)',
    rule: 'Ọjị Igbo (4+ lobes) brings peace & hospitality.',
    detail: 'Eldest host prays in Igbo; “Onye wetara ọjị wetara ndụ”. Kola is NEVER broken by a woman in traditional assembly and is shared from oldest to youngest. (“Ọjị anaghị anụ Bekee!”)',
  },
  {
    title: 'Ịgba Nkwụ (Traditional Marriage)',
    rule: 'Palm-wine carrying confirms family consent.',
    detail: 'Bride searches for her groom, kneels, and hands him a cup of palm wine. Groom drinks and they receive parental blessings (Ngọzi nne na nna) and bride-price settlement (Ime ego).',
  },
  {
    title: 'Nze na Ọzọ (Title Taking)',
    rule: 'Symbol of honesty, truth, and social standing.',
    detail: 'Holders wear anklets (ụkwụ n’aka) or carry staff (ọfọ) as custodians of truth (eziokwu) and peace. Cannot tell lies or steal.',
  },
  {
    title: 'Ịri Ji Ọhụrụ (New Yam Festival)',
    rule: 'Thanksgiving to Chukwu & Ala (Earth deity).',
    detail: 'Marks the start of yam harvest (Ji = king of crops). Eldest priest offers roasted yam first before the community eats new yam together.',
  },
];

/* ---------------- AGRIC 1: 4-Year Crop Rotation ---------------- */
const ROTATION_CROPS = [
  { name: 'Yam', group: 'Deep Feeder', role: 'Heavy tuber feeder; thrives on fresh rich topsoil.' },
  { name: 'Maize', group: 'Shallow Feeder', role: 'Cereal; uses leftover shallow nutrients after yam.' },
  { name: 'Cowpea / Groundnut', group: 'Legume (N-Fixer)', role: 'Root-nodule Rhizobium fixes atmospheric N₂ back into soil!' },
  { name: 'Cassava', group: 'Hardy Root', role: 'Tolerates low fertility & deepens root aeration before cycle restarts.' },
];

/* ---------------- AGRIC 2: Farm Tools & Maintenance ---------------- */
const FARM_TOOLS = [
  { tool: 'Cutlass (Machete)', use: 'Clearing bush, slashing weeds, harvesting', care: 'Sharpen blade, wash mud, oil metal to prevent rust, hang dry.' },
  { tool: 'Hoe (West African)', use: 'Making ridges/mounds, weeding, loosening topsoil', care: 'Check wooden handle wedge, scrape soil, oil iron blade.' },
  { tool: 'Knapsack Sprayer', use: 'Applying herbicides, insecticides, foliar feeds', care: 'Flush tank with clean water 3× after spraying; clear nozzle.' },
  { tool: 'Secateurs / Pruner', use: 'Pruning cocoa, citrus, coffee & ornamental twigs', care: 'Oil pivot bolt, keep blades razor sharp & closed when stored.' },
  { tool: 'Tractor (Disc Plough)', use: 'Primary tillage — cuts & inverts hard soil slices', care: 'Check oil/coolant/tyre pressure daily; grease bearings & discs.' },
];

/* ---------------- ECON 1: Market Structures ---------------- */
const MARKET_STRUCTURES = [
  {
    key: 'perfect',
    name: 'Perfect Competition',
    firms: 'Very many tiny firms',
    product: 'Homogeneous (identical)',
    priceControl: 'Price taker (P = AR = MR)',
    barriers: 'Free entry & exit',
    example: 'Gari/tomato stalls in open village market',
    note: 'Long-run profit is NORMAL only (supernormal profit attracts new entrants until P = AC).',
  },
  {
    key: 'monopoly',
    name: 'Monopoly',
    firms: 'Single dominant seller',
    product: 'Unique (no close substitute)',
    priceControl: 'Price maker (AR > MR)',
    barriers: 'Very high (law, capital, patent)',
    example: 'Electricity transmission grid / railway',
    note: 'Downward-sloping demand curve; can earn supernormal profit even in the long run.',
  },
  {
    key: 'monopolistic',
    name: 'Monopolistic Comp.',
    firms: 'Many firms',
    product: 'Differentiated (branding/taste)',
    priceControl: 'Some price power (advertising!)',
    barriers: 'Low entry & exit barriers',
    example: 'Fast-food spots, soap brands, barbers',
    note: 'Heavy non-price competition (packaging, adverts, loyalty); normal profit in long run.',
  },
  {
    key: 'oligopoly',
    name: 'Oligopoly',
    firms: 'Few giant firms',
    product: 'Standardised or differentiated',
    priceControl: 'Interdependent (kinked demand!)',
    barriers: 'High capital & brand barriers',
    example: 'MTN / Airtel / Glo telecoms, cement makers',
    note: 'Firms watch rivals closely — price cuts get matched, price hikes lose customers fast.',
  },
];

/* ---------------- ECON 2: CBN Monetary Policy ---------------- */
const CBN_TOOLS = [
  { tool: 'MPR (Monetary Policy Rate)', fightInflation: 'RAISE rate → borrowing expensive → less spending', fightRecession: 'LOWER rate → cheaper loans → stimulates investment' },
  { tool: 'CRR (Cash Reserve Ratio)', fightInflation: 'RAISE ratio → banks lock more cash at CBN → less lending', fightRecession: 'LOWER ratio → banks lend more freely to firms' },
  { tool: 'OMO (Open Market Ops)', fightInflation: 'SELL treasury bills → drains excess cash from banks', fightRecession: 'BUY treasury bills → injects fresh liquidity into banks' },
];

/* ---------------- CRS 1: OT Covenants & Prophets ---------------- */
const OT_COVENANTS = [
  {
    name: 'Abrahamic Covenant',
    ref: 'Gen 12:1–3; 17:1–14',
    sign: 'Circumcision',
    message: 'God promises Abraham land (Canaan), countless descendants, and blessing to all nations through faith and obedience.',
  },
  {
    name: 'Sinai / Mosaic Covenant',
    ref: 'Exod 19–24',
    sign: 'Sabbath & Blood sprinkled',
    message: 'Conditional covenant at Mt Sinai: Israel keeps the Ten Commandments (Decalogue) to remain God’s treasured kingdom of priests.',
  },
  {
    name: 'New Covenant (Jeremiah)',
    ref: 'Jer 31:31–34',
    sign: 'Law written on the heart',
    message: 'Unconditional forgiveness of sins and personal knowledge of God — fulfilled in Jesus Christ at the Last Supper.',
  },
];

const OT_PROPHETS = [
  {
    name: 'Elijah',
    ref: '1 Kgs 17–21',
    target: 'Ahab, Jezebel & Baal prophets',
    message: 'Mt Carmel contest proves Yahweh alone is God; rebukes Naboth’s vineyard murder and royal injustice.',
  },
  {
    name: 'Amos',
    ref: 'Amos 2; 5; 8',
    target: 'Northern Kingdom (Israel)',
    message: 'Prophet of social justice: condemns bribery, rigged scales, luxury & oppression (“Let justice roll down like waters”).',
  },
  {
    name: 'Hosea',
    ref: 'Hosea 1–3; 11',
    target: 'Unfaithful Israel',
    message: 'Marriage to Gomer symbolises God’s steadfast love (hesed) welcoming back unfaithful Israel after repentance.',
  },
  {
    name: 'Isaiah',
    ref: 'Isa 1; 6; 53',
    target: 'Judah (Jerusalem)',
    message: 'Holiness of God (“Here am I, send me”), warning against empty ritual, and Messianic Suffering Servant prophecies.',
  },
  {
    name: 'Jeremiah',
    ref: 'Jer 1; 7; 31',
    target: 'Judah before Babylonian Exile',
    message: 'The “weeping prophet”: condemns false temple trust, calls for inner repentance, and promises the New Covenant.',
  },
];

/* ---------------- CRS 2: NT Parables, Miracles & Fruit ---------------- */
const NT_ITEMS = {
  parables: [
    { title: 'The Sower', ref: 'Matt 13:1–23', meaning: 'Four soils represent how hearts receive God’s Word (hard, shallow, thorny, fertile).' },
    { title: 'Good Samaritan', ref: 'Luke 10:25–37', meaning: 'True neighbourliness crosses ethnic and religious barriers with practical mercy.' },
    { title: 'Prodigal Son', ref: 'Luke 15:11–32', meaning: 'God’s unconditional joy over a repentant sinner; warns against the elder brother’s jealousy.' },
    { title: 'Talents', ref: 'Matt 25:14–30', meaning: 'Faithful stewardship multiplies God-given gifts; laziness leads to accountability.' },
  ],
  miracles: [
    { title: 'Water into Wine (Cana)', ref: 'John 2:1–11', meaning: 'First sign revealing Jesus’ glory and joy at the beginning of His public ministry.' },
    { title: 'Feeding of the 5,000', ref: 'Mark 6:30–44', meaning: 'Nature miracle proving Jesus’ compassion and power to supply abundantly from little.' },
    { title: 'Calming the Storm', ref: 'Mark 4:35–41', meaning: 'Demonstrates Jesus’ divine authority over creation and rebukes weak faith.' },
    { title: 'Raising of Lazarus', ref: 'John 11:1–44', meaning: 'Peak sign before Passion: “I am the resurrection and the life.”' },
  ],
  fruit: [
    { title: 'Love, Joy, Peace', ref: 'Gal 5:22', meaning: 'Inner God-ward & relational foundation replacing hatred, despair, and strife.' },
    { title: 'Patience, Kindness, Goodness', ref: 'Gal 5:22', meaning: 'Enduring grace under provocation and practical generosity toward others.' },
    { title: 'Faithfulness, Gentleness, Self-Control', ref: 'Gal 5:23', meaning: 'Reliability, strength under control, and victory over works of the flesh.' },
  ],
};

export const BalancedDiagram: React.FC<{ diagramId: BalancedDiagramId }> = ({ diagramId }) => {
  // Igbo 1
  const [pronIdx, setPronIdx] = useState(2);
  const [verbIdx, setVerbIdx] = useState(0);
  const [tense, setTense] = useState<'past' | 'cont' | 'future' | 'neg'>('past');

  // Igbo 2
  const [igboTab, setIgboTab] = useState<'numbers' | 'omenala'>('numbers');
  const [igboNum, setIgboNum] = useState(245);
  const [omenalaIdx, setOmenalaIdx] = useState(0);

  // Agric 1
  const [rotYear, setRotYear] = useState(0);

  // Agric 2
  const [agricTab, setAgricTab] = useState<'depr' | 'tools'>('depr');
  const [assetCost, setAssetCost] = useState(500000);
  const [salvageVal, setSalvageVal] = useState(50000);
  const [usefulLife, setUsefulLife] = useState(5);
  const [toolIdx, setToolIdx] = useState(0);

  // Econ 1
  const [econTab, setEconTab] = useState<'markets' | 'product'>('markets');
  const [mktIdx, setMktIdx] = useState(0);
  const [workers, setWorkers] = useState(4);

  // Econ 2
  const [econ2Tab, setEcon2Tab] = useState<'tax' | 'cbn'>('tax');
  const [taxType, setTaxType] = useState<'progressive' | 'proportional' | 'regressive'>('progressive');
  const [cbnMode, setCbnMode] = useState<'inflation' | 'recession'>('inflation');

  // CRS 1
  const [crs1Tab, setCrs1Tab] = useState<'prophets' | 'covenants'>('prophets');
  const [prophetIdx, setProphetIdx] = useState(1);
  const [covIdx, setCovIdx] = useState(0);

  // CRS 2
  const [ntTab, setNtTab] = useState<'parables' | 'miracles' | 'fruit'>('parables');

  if (diagramId === 'igbo-grammar-conjugator') {
    const p = IGBO_PRONOUNS[pronIdx];
    const v = IGBO_VERBS[verbIdx];
    const isLight = v.set === 'light';
    const subjForm =
      p.code === 'gi' ? (isLight ? 'Ị' : 'I') : p.code === 'ya' ? (isLight ? 'Ọ' : 'O') : p.code === 'm' ? (isLight ? 'A' : 'E') : p.subject;
    const form = v[tense];
    const displaySentence =
      p.code === 'm' && tense === 'past'
        ? `${v.set === 'light' ? 'A' : 'E'}${form} m`
        : p.code === 'm' && tense === 'cont'
        ? `Ana m ${v.cont.replace('na-', '')}`
        : p.code === 'm' && tense === 'future'
        ? `Aga m ${v.future.replace('ga-', '')}`
        : p.code === 'm' && tense === 'neg'
        ? `${form} m`
        : `${subjForm} ${form}`;
    const glossTense =
      tense === 'past' ? 'ate/went/wrote/read' : tense === 'cont' ? 'am/is/are doing' : tense === 'future' ? 'will do' : 'did not do';

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Igbo Pronoun & Verb Harmony Builder
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
            {isLight ? 'Otu A (-ATR: a, ị, ọ, ụ)' : 'Otu E (+ATR: e, i, o, u)'}
          </span>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block mb-1">1. Pronoun (Nnọchiaha)</span>
            <div className="grid grid-cols-3 gap-1">
              {IGBO_PRONOUNS.map((pr, idx) => (
                <button
                  key={pr.code}
                  type="button"
                  onClick={() => setPronIdx(idx)}
                  className={`min-h-[34px] px-1.5 rounded-md border font-medium cursor-pointer ${
                    idx === pronIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {pr.subject.split(' / ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block mb-1">2. Verb Root (Ngwaa)</span>
            <div className="grid grid-cols-2 gap-1">
              {IGBO_VERBS.map((vb, idx) => (
                <button
                  key={vb.root}
                  type="button"
                  onClick={() => setVerbIdx(idx)}
                  className={`min-h-[34px] px-2 rounded-md border font-medium cursor-pointer ${
                    idx === verbIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  -{vb.root} ({vb.gloss})
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block mb-1">3. Tense / Negation</span>
            <div className="grid grid-cols-2 gap-1">
              {(
                [
                  ['past', 'Past (-rV)'],
                  ['cont', 'Present (na-)'],
                  ['future', 'Future (ga-)'],
                  ['neg', 'Neg (-ghị)'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTense(k)}
                  className={`min-h-[34px] px-1.5 rounded-md border font-medium cursor-pointer ${
                    tense === k
                      ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
          <p className="font-display text-lg font-bold text-indigo-800 dark:text-indigo-200">
            {displaySentence}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {p.gloss} — “{v.gloss}” ({glossTense}) · {p.rule}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'igbo-numbers-omenala') {
    const om = OMENALA_CARDS[omenalaIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Igbo Numbers (1–1,000) & Omenala Igbo Explorer
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setIgboTab('numbers')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                igboTab === 'numbers' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Ọnụọgụgụ
            </button>
            <button
              type="button"
              onClick={() => setIgboTab('omenala')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                igboTab === 'omenala' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Omenala Igbo
            </button>
          </div>
        </div>

        {igboTab === 'numbers' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="igbo-num-slider" className="text-slate-600 dark:text-slate-300 font-medium">
                Slide to count any number
              </label>
              <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                {igboNum}
              </span>
            </div>
            <input
              id="igbo-num-slider"
              type="range"
              min={1}
              max={1000}
              value={igboNum}
              onChange={(e) => setIgboNum(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {[7, 15, 42, 100, 250, 568, 1000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setIgboNum(val)}
                  className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] font-mono text-xs text-slate-700 dark:text-slate-300 hover:border-indigo-400 cursor-pointer tabular-nums"
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4">
              <p className="text-xs text-slate-400">Standard Igbo (SPILC)</p>
              <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5 capitalize">
                {toIgboNumber(igboNum)}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {OMENALA_CARDS.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setOmenalaIdx(idx)}
                  className={`min-h-[38px] px-2 py-1.5 rounded-lg border text-xs font-medium cursor-pointer text-left ${
                    idx === omenalaIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {card.title.split(' (')[0]}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{om.title}</p>
              <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">{om.rule}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{om.detail}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (diagramId === 'agric-crop-rotation') {
    const plots = ['Plot A', 'Plot B', 'Plot C', 'Plot D'];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive 4-Year Crop Rotation Planner — Shift seasons
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            {[0, 1, 2, 3].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setRotYear(yr)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold cursor-pointer ${
                  rotYear === yr ? 'bg-white dark:bg-emerald-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Yr {yr + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {plots.map((plot, pIdx) => {
            const crop = ROTATION_CROPS[(pIdx + rotYear) % 4];
            const isLegume = crop.group.includes('Legume');
            return (
              <div
                key={plot}
                className={`rounded-lg border p-3 space-y-1 ${
                  isLegume
                    ? 'border-emerald-500/60 bg-emerald-50/80 dark:bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C]'
                }`}
              >
                <p className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase">{plot}</p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{crop.name}</p>
                <p className={`text-[11px] font-medium ${isLegume ? 'text-emerald-700 dark:text-emerald-300' : 'text-indigo-700 dark:text-indigo-300'}`}>
                  {crop.group}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">{crop.role}</p>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          Rule: Never follow a deep feeder with another deep feeder; always place a <strong>legume</strong> inside every cycle to rebuild soil nitrates and break crop-specific pest & disease lifecycles.
        </p>
      </div>
    );
  }

  if (diagramId === 'agric-farm-tools-accounts') {
    const annualDepr = usefulLife > 0 ? Math.max(0, (assetCost - salvageVal) / usefulLife) : 0;
    const t = FARM_TOOLS[toolIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Farm Asset Depreciation Lab & Tools Care Guide
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setAgricTab('depr')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                agricTab === 'depr' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Depreciation
            </button>
            <button
              type="button"
              onClick={() => setAgricTab('tools')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                agricTab === 'tools' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tools & Care
            </button>
          </div>
        </div>

        {agricTab === 'depr' ? (
          <div className="space-y-3">
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-300 font-medium block">Cost (₦): {assetCost.toLocaleString()}</span>
                <input
                  type="range"
                  min={100000}
                  max={2000000}
                  step={50000}
                  value={assetCost}
                  onChange={(e) => setAssetCost(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-300 font-medium block">Salvage (₦): {salvageVal.toLocaleString()}</span>
                <input
                  type="range"
                  min={0}
                  max={Math.min(500000, assetCost - 10000)}
                  step={10000}
                  value={Math.min(salvageVal, Math.max(0, assetCost - 10000))}
                  onChange={(e) => setSalvageVal(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-300 font-medium block">Life: {usefulLife} yrs</span>
                <input
                  type="range"
                  min={2}
                  max={15}
                  value={usefulLife}
                  onChange={(e) => setUsefulLife(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] text-slate-400">Straight-Line: (Cost − Salvage) ÷ Useful Life</p>
                <p className="font-display text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  ₦{Math.round(annualDepr).toLocaleString()} / year
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Total Depr.: ₦{Math.max(0, assetCost - salvageVal).toLocaleString()}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {FARM_TOOLS.map((ft, idx) => (
                <button
                  key={ft.tool}
                  type="button"
                  onClick={() => setToolIdx(idx)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                    idx === toolIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {ft.tool}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5 text-xs sm:text-sm">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{t.tool}</p>
              <p className="text-slate-600 dark:text-slate-300"><strong>Primary Use:</strong> {t.use}</p>
              <p className="text-emerald-700 dark:text-emerald-400"><strong>Maintenance:</strong> {t.care}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (diagramId === 'econ-market-structures') {
    const m = MARKET_STRUCTURES[mktIdx];
    const tpSeries = [0, 10, 26, 45, 60, 70, 75, 75, 70];
    const tp = tpSeries[workers];
    const mp = workers === 0 ? 0 : tpSeries[workers] - tpSeries[workers - 1];
    const ap = workers === 0 ? 0 : Number((tp / workers).toFixed(1));
    const stage =
      workers === 0 ? 'No output yet' : workers <= 3 ? 'Increasing Returns' : workers <= 6 ? 'Diminishing Returns' : 'Negative Returns (Crowding!)';

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Market Structures & Diminishing Returns Lab
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setEconTab('markets')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                econTab === 'markets' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Markets
            </button>
            <button
              type="button"
              onClick={() => setEconTab('product')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                econTab === 'product' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              TP / AP / MP
            </button>
          </div>
        </div>

        {econTab === 'markets' ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {MARKET_STRUCTURES.map((ms, idx) => (
                <button
                  key={ms.key}
                  type="button"
                  onClick={() => setMktIdx(idx)}
                  className={`min-h-[38px] px-2 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                    idx === mktIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {ms.name}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs">
              <div className="grid sm:grid-cols-2 gap-2">
                <p><span className="text-slate-400">Firms:</span> <strong className="text-slate-900 dark:text-slate-100">{m.firms}</strong></p>
                <p><span className="text-slate-400">Product:</span> <strong className="text-slate-900 dark:text-slate-100">{m.product}</strong></p>
                <p><span className="text-slate-400">Pricing:</span> <strong className="text-indigo-700 dark:text-indigo-300">{m.priceControl}</strong></p>
                <p><span className="text-slate-400">Entry:</span> <strong className="text-slate-900 dark:text-slate-100">{m.barriers}</strong></p>
              </div>
              <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                <strong>Example:</strong> {m.example}. {m.note}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="econ-workers-slider" className="font-medium text-slate-600 dark:text-slate-300">
                Workers on Fixed Plot: <strong className="font-mono tabular-nums">{workers}</strong>
              </label>
              <span className={`font-mono font-semibold ${mp < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {stage}
              </span>
            </div>
            <input
              id="econ-workers-slider"
              type="range"
              min={1}
              max={8}
              value={workers}
              onChange={(e) => setWorkers(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
                <span className="text-[11px] text-slate-400 block">Total Product</span>
                <span className="font-mono text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">{tp}</span>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
                <span className="text-[11px] text-slate-400 block">Avg Product</span>
                <span className="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">{ap}</span>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
                <span className="text-[11px] text-slate-400 block">Marginal Product</span>
                <span className={`font-mono text-lg font-bold tabular-nums ${mp < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                  {mp > 0 ? `+${mp}` : mp}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (diagramId === 'econ-money-inflation-tax') {
    const incomes = [
      { label: '₦100k', val: 100 },
      { label: '₦300k', val: 300 },
      { label: '₦600k', val: 600 },
      { label: '₦1M', val: 1000 },
    ];
    const rates =
      taxType === 'progressive'
        ? [5, 12, 18, 25]
        : taxType === 'proportional'
        ? [15, 15, 15, 15]
        : [25, 15, 10, 6];
    const taxDesc =
      taxType === 'progressive'
        ? 'Tax % RISES as income rises (e.g. PAYE income tax) — narrows inequality.'
        : taxType === 'proportional'
        ? 'Everyone pays the SAME fixed % rate (e.g. Company Income Tax).'
        : 'Tax % FALLS as income rises (e.g. flat VAT hurts low earners more proportionally).';

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Tax Incidence Chart & CBN Monetary Policy Simulator
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setEcon2Tab('tax')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                econ2Tab === 'tax' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tax Types
            </button>
            <button
              type="button"
              onClick={() => setEcon2Tab('cbn')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                econ2Tab === 'cbn' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              CBN Tools
            </button>
          </div>
        </div>

        {econ2Tab === 'tax' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(['progressive', 'proportional', 'regressive'] as const).map((tt) => (
                <button
                  key={tt}
                  type="button"
                  onClick={() => setTaxType(tt)}
                  className={`min-h-[34px] px-3 rounded-md border text-xs font-medium capitalize cursor-pointer ${
                    taxType === tt
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tt}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
              <div className="grid grid-cols-4 gap-3 items-end h-[110px]">
                {incomes.map((inc, idx) => (
                  <div key={inc.label} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                      {rates[idx]}%
                    </span>
                    <div
                      className={`w-full max-w-[44px] rounded-t-md transition-[height] duration-200 ${
                        taxType === 'regressive' ? 'bg-rose-500' : taxType === 'proportional' ? 'bg-amber-500' : 'bg-emerald-600'
                      }`}
                      style={{ height: `${Math.max(12, rates[idx] * 2.8)}px` }}
                    />
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{inc.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                {taxDesc}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
              <button
                type="button"
                onClick={() => setCbnMode('inflation')}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  cbnMode === 'inflation' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Fight Inflation
              </button>
              <button
                type="button"
                onClick={() => setCbnMode('recession')}
                className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  cbnMode === 'recession' ? 'bg-emerald-700 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Fight Recession
              </button>
            </div>
            <div className="space-y-2">
              {CBN_TOOLS.map((item) => (
                <div key={item.tool} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3 text-xs">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.tool}</p>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                    {cbnMode === 'inflation' ? item.fightInflation : item.fightRecession}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (diagramId === 'crs-prophets-covenant') {
    const pr = OT_PROPHETS[prophetIdx];
    const cov = OT_COVENANTS[covIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Old Testament Prophets & Covenants Explorer
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
            <button
              type="button"
              onClick={() => setCrs1Tab('prophets')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                crs1Tab === 'prophets' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Prophets
            </button>
            <button
              type="button"
              onClick={() => setCrs1Tab('covenants')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                crs1Tab === 'covenants' ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Covenants
            </button>
          </div>
        </div>

        {crs1Tab === 'prophets' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {OT_PROPHETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setProphetIdx(idx)}
                  className={`min-h-[34px] px-3 rounded-md border text-xs font-medium cursor-pointer ${
                    idx === prophetIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{pr.name}</p>
                <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">{pr.ref}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Audience: {pr.target}</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{pr.message}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid sm:grid-cols-3 gap-1.5">
              {OT_COVENANTS.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCovIdx(idx)}
                  className={`min-h-[38px] px-2.5 rounded-md border text-xs font-medium cursor-pointer ${
                    idx === covIdx
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-1.5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{cov.name}</p>
                <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">{cov.ref}</span>
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">Sign: {cov.sign}</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{cov.message}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // crs-gospels-parables-fruit
  const rows = NT_ITEMS[ntTab];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Gospels & Epistles Mapper — Parables, Miracles & Fruit
        </p>
        <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-0.5">
          {(
            [
              ['parables', 'Parables'],
              ['miracles', 'Miracles'],
              ['fruit', 'Fruit'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setNtTab(k)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                ntTab === k ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-2">
        {rows.map((row) => (
          <div
            key={row.title}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 space-y-1"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                {row.title}
              </p>
              <span className="font-mono text-[10px] text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                {row.ref}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{row.meaning}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
