import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type HumanitiesDiagramId = Extract<
  DiagramId,
  | 'supply-demand-equilibrium'
  | 'elasticity-simulator'
  | 'cost-curves-lab'
  | 'circular-flow-ni'
  | 'crs-timeline-explorer'
  | 'arms-checks-explorer'
  | 'civic-agencies-matcher'
>;

export function isHumanitiesDiagram(id: DiagramId): id is HumanitiesDiagramId {
  return (
    id === 'supply-demand-equilibrium' ||
    id === 'elasticity-simulator' ||
    id === 'cost-curves-lab' ||
    id === 'circular-flow-ni' ||
    id === 'crs-timeline-explorer' ||
    id === 'arms-checks-explorer' ||
    id === 'civic-agencies-matcher'
  );
}

const CRS_ERAS = [
  {
    id: 'patriarchs',
    title: 'Creation, Covenants & Exodus',
    span: 'Genesis – Deuteronomy',
    highlights: [
      'Creation & Imago Dei (Gen 1–2); Fall & Consequences (Gen 3)',
      'Call of Abraham (Gen 12): Faith, Land & Blessing; Sacrifice of Isaac (Gen 22)',
      'Joseph in Egypt (Gen 37–50): Providence, Integrity & Reconciliation',
      'Moses & Exodus (Ex 3–20): Burning Bush, 10 Plagues, Passover, Red Sea, Decalogue',
    ],
    theme: 'God initiates covenant relationship; obedience brings blessing while pride/idolatry leads to alienation.',
  },
  {
    id: 'prophets',
    title: 'Kings & Prophets of Israel',
    span: '1 Samuel – Jeremiah',
    highlights: [
      'Saul, David & Solomon: Rise of Monarchy; 931 BC Kingdom Split (Israel North / Judah South)',
      'Elijah (1 Kgs 17–19): Mount Carmel Contest against Baal; Naboth’s Vineyard (justice)',
      'Amos & Hosea (North): Social justice ("roll down like waters") & Unconditional Hesed love',
      'Isaiah & Jeremiah (South): Holiness, Immanuel & Suffering Servant (Isa 53); New Covenant on hearts (Jer 31:31)',
    ],
    theme: 'True worship demands social justice, mercy, and covenant faithfulness—never empty ritual sacrifices.',
  },
  {
    id: 'gospels',
    title: 'Ministry, Parables & Passion of Jesus',
    span: 'Matthew – John',
    highlights: [
      'Bethlehem Birth, Baptism at Jordan, Wilderness Temptations',
      'Sermon on the Mount (Matt 5–7): Beatitudes, Love of Enemies, Golden Rule',
      'Nature & Healing Miracles + Parables of the Lost (Sheep, Coin, Prodigal Son) & Mercy (Good Samaritan)',
      'Last Supper, Gethsemane, Crucifixion, Resurrection & Great Commission (Matt 28:19–20)',
    ],
    theme: 'Jesus inaugurates the Kingdom of God through sacrificial love, forgiveness, and victory over death.',
  },
  {
    id: 'church',
    title: 'Early Church & Paul’s Journeys',
    span: 'Acts – Epistles',
    highlights: [
      'Pentecost (Acts 2): Outpouring of the Spirit; Peter’s sermon (3,000 converted); 7 Deacons & Stephen',
      'Saul’s Damascus Road Conversion (Acts 9) → Antioch missionary base (Christians first named)',
      '3 Missionary Journeys: Cyprus/Lystra → Philippi (Lydia & Jailer) & Athens → Ephesus → Jerusalem/Rome',
      'Council of Jerusalem (Acts 15): Gentiles saved by grace without circumcision; Fruit of the Spirit (Gal 5:22–23)',
    ],
    theme: 'The Gospel crosses Jewish boundaries to all nations, transforming believers to bear the Fruit of the Spirit.',
  },
];

const ARMS_DATA = [
  {
    id: 'legislature',
    name: 'Legislature',
    nigeriaBody: 'National Assembly (Senate 109 + House of Reps 360) & State Houses of Assembly',
    primaryRole: 'Makes laws, approves annual national budgets (Appropriation Bill), ratifies treaties, and conducts oversight probes.',
    checksOthers: [
      'Checks Executive: Approves ministerial/ambassadorial nominees, investigates ministries, overrides presidential veto (2/3 majority), and holds power of impeachment.',
      'Checks Judiciary: Confirms Chief Justice & Supreme Court appointments; can amend Constitution and approve judicial budgets.',
    ],
  },
  {
    id: 'executive',
    name: 'Executive',
    nigeriaBody: 'President, Vice President, Federal Ministers (FEC), Governors & Civil Service',
    primaryRole: 'Implements/enforces laws, prepares national budgets, commands armed forces, manages foreign policy, and delivers public services.',
    checksOthers: [
      'Checks Legislature: Presidential assent or veto over bills; prepares budget estimates; can convene emergency legislative sessions.',
      'Checks Judiciary: Nominates judges (on NJC recommendation) and exercises Prerogative of Mercy (pardon/commutation of sentences).',
    ],
  },
  {
    id: 'judiciary',
    name: 'Judiciary',
    nigeriaBody: 'Supreme Court (highest), Court of Appeal, Federal/State High Courts, Customary & Sharia Courts',
    primaryRole: 'Interprets the Constitution and statutes, settles disputes impartially, protects Fundamental Human Rights, and punishes offenders.',
    checksOthers: [
      'Checks Legislature: Judicial Review — declares any Act of Assembly inconsistent with the 1999 Constitution null and void.',
      'Checks Executive: Issues writs (Habeas Corpus, Mandamus, Injunction) restraining unlawful detention or ultra vires executive actions.',
    ],
  },
];

const CIVIC_AGENCIES = [
  {
    abbr: 'EFCC',
    full: 'Economic and Financial Crimes Commission',
    focus: 'Corruption',
    mandate: 'Investigates and prosecutes financial fraud, advance-fee fraud (419), money laundering, cybercrime, and public-fund embezzlement.',
    distinction: 'Focuses broadly on economic/financial crimes across both public and private sectors.',
  },
  {
    abbr: 'ICPC',
    full: 'Independent Corrupt Practices and Other Related Offences Commission',
    focus: 'Corruption',
    mandate: 'Probes bribery, abuse of office, nepotism, and systemic corruption specifically within public institutions and civil service ministries.',
    distinction: 'Reviews weak ministry systems to prevent public-sector corruption alongside prosecution.',
  },
  {
    abbr: 'NAPTIP',
    full: 'National Agency for the Prohibition of Trafficking in Persons',
    focus: 'Human Rights',
    mandate: 'Prevents human trafficking, rescues victims of forced labour and child exploitation, prosecutes traffickers, and rehabilitates survivors.',
    distinction: 'Anti-trafficking specialist (distinct from NDLEA drug enforcement!).',
  },
  {
    abbr: 'NDLEA',
    full: 'National Drug Law Enforcement Agency',
    focus: 'Drug Abuse',
    mandate: 'Eliminates illicit cultivation, trafficking, and abuse of narcotics (cannabis, cocaine, tramadol, heroin) at borders and inside communities.',
    distinction: 'Focuses on ILLEGAL narcotics/hard drugs (unlike NAFDAC which regulates legal medicines & food).',
  },
  {
    abbr: 'NAFDAC',
    full: 'National Agency for Food and Drug Administration and Control',
    focus: 'Public Safety',
    mandate: 'Regulates quality and safety of legal pharmaceuticals, packaged foods, bottled water, cosmetics, and medical devices; destroys counterfeit drugs.',
    distinction: 'Issues NAFDAC registration numbers for genuine food and medicines.',
  },
  {
    abbr: 'NHRC',
    full: 'National Human Rights Commission',
    focus: 'Human Rights',
    mandate: 'Monitors, investigates, and protects citizens against human rights abuses, arbitrary detention, and constitutional violations.',
    distinction: 'Works alongside Legal Aid Council and Public Complaints Commission (Ombudsman).',
  },
];

export const HumanitiesDiagram: React.FC<{ diagramId: HumanitiesDiagramId }> = ({ diagramId }) => {
  const [price, setPrice] = useState(50);
  const [demandShift, setDemandShift] = useState<number>(0);
  const [supplyShift, setSupplyShift] = useState<number>(0);

  const [elasPrice2, setElasPrice2] = useState(120);
  const [elasQty2, setElasQty2] = useState(70);

  const [outputQ, setOutputQ] = useState(4);

  const [sectorMode, setSectorMode] = useState<'2sector' | '4sector'>('4sector');
  const [eraIdx, setEraIdx] = useState(0);
  const [armIdx, setArmIdx] = useState(0);
  const [agencyIdx, setAgencyIdx] = useState(0);

  if (diagramId === 'supply-demand-equilibrium') {
    const pe = Math.round((100 + demandShift - supplyShift) / 2);
    const qe = Math.round(100 + demandShift - pe);
    const qd = Math.max(0, 100 + demandShift - price);
    const qs = Math.max(0, price + supplyShift);
    const gap = qs - qd;

    const pToY = (p: number) => 170 - p * 1.45;
    const qToX = (q: number) => 35 + q * 2.0;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Interactive Supply & Demand Equilibrium Explorer
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            Equilibrium: Pe = ₦{pe} · Qe = {qe} units
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 items-center">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
            <svg viewBox="0 0 280 200" className="w-full h-auto" role="img" aria-label="Supply and demand graph">
              <line x1="35" y1="15" x2="35" y2="175" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="35" y1="175" x2="265" y2="175" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="18" y="24" fontSize="9" fill="#64748B">P</text>
              <text x="255" y="190" fontSize="9" fill="#64748B">Q</text>

              <line
                x1={qToX(Math.max(0, 10 + demandShift))}
                y1={pToY(90)}
                x2={qToX(Math.min(110, 90 + demandShift))}
                y2={pToY(10)}
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              <text
                x={qToX(Math.min(110, 90 + demandShift)) + 4}
                y={pToY(10)}
                fontSize="10"
                fill="#0284C7"
                fontWeight="700"
              >
                D
              </text>

              <line
                x1={qToX(Math.max(0, 10 + supplyShift))}
                y1={pToY(10)}
                x2={qToX(Math.min(110, 90 + supplyShift))}
                y2={pToY(90)}
                stroke="#059669"
                strokeWidth="2.5"
              />
              <text
                x={qToX(Math.min(110, 90 + supplyShift)) + 4}
                y={pToY(90) + 4}
                fontSize="10"
                fill="#059669"
                fontWeight="700"
              >
                S
              </text>

              <line
                x1="35"
                y1={pToY(price)}
                x2="255"
                y2={pToY(price)}
                stroke="#D97706"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="40" y={pToY(price) - 4} fontSize="9" fill="#D97706" fontWeight="600">
                P = ₦{price}
              </text>

              <circle cx={qToX(qe)} cy={pToY(pe)} r="4.5" fill="#4338CA" />
              <text x={qToX(qe) + 7} y={pToY(pe) + 3} fontSize="9.5" fill="#4338CA" fontWeight="700">
                E ({qe}, ₦{pe})
              </text>
            </svg>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="sd-price" className="font-medium text-slate-700 dark:text-slate-300">
                  Market Price (P): <span className="font-mono tabular-nums">₦{price}</span>
                </label>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  Qd={qd} · Qs={qs}
                </span>
              </div>
              <input
                id="sd-price"
                type="range"
                min={20}
                max={80}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setDemandShift((d) => (d === 16 ? 0 : 16))}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${
                  demandShift > 0
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {demandShift > 0 ? 'Reset Demand' : 'Shift Demand Right (+)'}
              </button>
              <button
                type="button"
                onClick={() => setSupplyShift((s) => (s === 16 ? 0 : 16))}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg border font-medium cursor-pointer ${
                  supplyShift > 0
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {supplyShift > 0 ? 'Reset Supply' : 'Shift Supply Right (+)'}
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3 text-xs space-y-1">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {gap === 0
                  ? 'MARKET EQUILIBRIUM (Qd = Qs)'
                  : gap > 0
                  ? `EXCESS SUPPLY / SURPLUS of ${gap} units (like a Price Floor above Pe)`
                  : `EXCESS DEMAND / SHORTAGE of ${Math.abs(gap)} units (like a Price Ceiling below Pe)`}
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                {gap === 0
                  ? 'Market clears with zero unsold stock and zero frustrated buyers.'
                  : gap > 0
                  ? 'Price sits above equilibrium; sellers undercut prices downward toward Pe.'
                  : 'Price sits below equilibrium; buyers bid prices upward toward Pe (or queues/rationing occur under legal price ceiling).'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'elasticity-simulator') {
    const p1 = 100;
    const q1 = 100;
    const pctP = ((elasPrice2 - p1) / p1) * 100;
    const pctQ = ((elasQty2 - q1) / q1) * 100;
    const ped = pctP === 0 ? 0 : Math.abs(pctQ / pctP);
    const tr1 = p1 * q1;
    const tr2 = elasPrice2 * elasQty2;
    const trDelta = tr2 - tr1;
    const category =
      pctP === 0
        ? 'No price change'
        : ped > 1.05
        ? 'ELASTIC (PED > 1)'
        : ped < 0.95
        ? 'INELASTIC (PED < 1)'
        : 'UNITARY ELASTIC (PED ≈ 1)';

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            PED & Total Revenue Tester (Baseline: P₁ = ₦100, Q₁ = 100)
          </p>
          <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
            PED = {ped.toFixed(2)} · {category}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="elas-p2" className="text-xs font-medium text-slate-700 dark:text-slate-300 block">
              New Price (P₂): <span className="font-mono tabular-nums">₦{elasPrice2} ({pctP >= 0 ? '+' : ''}{pctP.toFixed(0)}%)</span>
            </label>
            <input
              id="elas-p2"
              type="range"
              min={105}
              max={150}
              step={5}
              value={elasPrice2}
              onChange={(e) => setElasPrice2(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="elas-q2" className="text-xs font-medium text-slate-700 dark:text-slate-300 block">
              New Quantity (Q₂): <span className="font-mono tabular-nums">{elasQty2} units ({pctQ.toFixed(0)}%)</span>
            </label>
            <input
              id="elas-q2"
              type="range"
              min={40}
              max={95}
              step={5}
              value={elasQty2}
              onChange={(e) => setElasQty2(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 grid sm:grid-cols-3 gap-3 text-xs tabular-nums">
          <div>
            <span className="text-slate-400 block">Original Revenue (TR₁)</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">₦{tr1.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-slate-400 block">New Revenue (TR₂)</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">₦{tr2.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Revenue Impact</span>
            <span
              className={`font-mono font-semibold ${
                trDelta >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {trDelta >= 0 ? `+₦${trDelta.toLocaleString()} (Inelastic win)` : `-₦${Math.abs(trDelta).toLocaleString()} (Elastic drop)`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'cost-curves-lab') {
    const tfc = 120;
    const tvcTable = [0, 60, 100, 135, 180, 240, 320, 420];
    const tvc = tvcTable[outputQ];
    const prevTvc = tvcTable[outputQ - 1];
    const tc = tfc + tvc;
    const prevTc = tfc + prevTvc;
    const afc = tfc / outputQ;
    const avc = tvc / outputQ;
    const ac = tc / outputQ;
    const mc = tc - prevTc;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="cost-q-slider" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Short-Run Cost Schedule Explorer — Output Q = <span className="font-mono tabular-nums">{outputQ} units</span>
          </label>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            TFC = ₦{tfc} (Constant!)
          </span>
        </div>

        <input
          id="cost-q-slider"
          type="range"
          min={1}
          max={7}
          value={outputQ}
          onChange={(e) => setOutputQ(Number(e.target.value))}
          className="w-full accent-indigo-700 cursor-pointer"
        />

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs tabular-nums">
          {[
            ['TFC', `₦${tfc}`],
            ['TVC', `₦${tvc}`],
            ['TC = TFC+TVC', `₦${tc}`],
            ['AFC = TFC/Q', `₦${afc.toFixed(1)}`],
            ['AC = TC/Q', `₦${ac.toFixed(1)}`],
            ['MC = ΔTC/ΔQ', `₦${mc}`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-2.5">
              <span className="text-[10px] text-slate-400 block truncate">{k}</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{v}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          Notice how <span className="font-mono font-semibold">AFC = ₦{afc.toFixed(1)}</span> falls steadily as Q rises, while{' '}
          <span className="font-mono font-semibold">MC = ₦{mc}</span> is{' '}
          {mc < ac ? 'below AC (pulling AC downward)' : 'above AC (pulling AC upward — Diminishing Returns!)'} — and AVC = ₦{avc.toFixed(1)}.
        </p>
      </div>
    );
  }

  if (diagramId === 'circular-flow-ni') {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Circular Flow of National Income
          </p>
          <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C] gap-1">
            <button
              type="button"
              onClick={() => setSectorMode('2sector')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                sectorMode === '2sector'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Closed (2-Sector)
            </button>
            <button
              type="button"
              onClick={() => setSectorMode('4sector')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                sectorMode === '4sector'
                  ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Open (4-Sector)
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-3 text-xs sm:text-sm">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-sky-50/70 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20">
              <p className="font-semibold text-sky-800 dark:text-sky-300">Households → Firms</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Supply Factors (Land, Labour, Capital, Enterprise) and spend Consumption (C) on goods & services.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
              <p className="font-semibold text-emerald-800 dark:text-emerald-300">Firms → Households</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Pay Factor Incomes (Rent, Wages, Interest, Profit = Y) and produce Output (O).
              </p>
            </div>
          </div>

          {sectorMode === '2sector' ? (
            <p className="font-mono text-xs text-indigo-700 dark:text-indigo-300 pt-2 border-t border-slate-100 dark:border-slate-800">
              Equilibrium: Y = C + S = C + I  ⇒  Savings (S) = Investment (I)
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="font-semibold text-rose-700 dark:text-rose-400 block">Withdrawals / Leakages (W)</span>
                <span>Savings (S) + Taxation (T) + Imports (M)</span>
              </div>
              <div>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400 block">Injections (J)</span>
                <span>Investment (I) + Gov. Spending (G) + Exports (X)</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (diagramId === 'crs-timeline-explorer') {
    const active = CRS_ERAS[eraIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Biblical Salvation & Apostolic Timeline — Tap an era
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">{active.span}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {CRS_ERAS.map((e, idx) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEraIdx(idx)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer text-left ${
                idx === eraIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {e.title.split('&')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{active.title}</p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
            {active.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="text-xs text-indigo-700 dark:text-indigo-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            Core Theological Lesson: {active.theme}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'arms-checks-explorer') {
    const active = ARMS_DATA[armIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Separation of Powers & Checks and Balances Explorer
          </p>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">1999 Constitution</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {ARMS_DATA.map((a, idx) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setArmIdx(idx)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                idx === armIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2.5 text-xs sm:text-sm">
          <div>
            <span className="text-slate-400 text-[11px] block">Composition in Nigeria</span>
            <p className="font-semibold text-slate-900 dark:text-slate-100">{active.nigeriaBody}</p>
          </div>
          <p className="text-slate-600 dark:text-slate-300">{active.primaryRole}</p>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
            {active.checksOthers.map((c) => (
              <p key={c} className="text-indigo-700 dark:text-indigo-300">
                • {c}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const activeAgency = CIVIC_AGENCIES[agencyIdx];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Nigerian Civic Protection & Anti-Graft Agencies
        </p>
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
          {activeAgency.focus}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CIVIC_AGENCIES.map((ag, idx) => (
          <button
            key={ag.abbr}
            type="button"
            onClick={() => setAgencyIdx(idx)}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
              idx === agencyIdx
                ? 'bg-indigo-700 border-indigo-700 text-white'
                : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {ag.abbr}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-semibold text-slate-900 dark:text-slate-100">
          {activeAgency.abbr} — {activeAgency.full}
        </p>
        <p className="text-slate-600 dark:text-slate-300">{activeAgency.mandate}</p>
        <p className="text-xs text-indigo-700 dark:text-indigo-300 pt-2 border-t border-slate-100 dark:border-slate-800">
          Exam Distinction: {activeAgency.distinction}
        </p>
      </div>
    </div>
  );
};
