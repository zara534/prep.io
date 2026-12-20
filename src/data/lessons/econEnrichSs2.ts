import { LessonEnrichment } from './chemEnrichSs1';

export const ECON_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '5-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Total, Average & Marginal Product + Three Stages of Production',
        paragraphs: [
          'The **Law of Diminishing Returns** applies strictly in the **SHORT run** (where at least one factor, e.g. land or machinery, is fixed). Adding extra units of labour eventually reduces Marginal Product (MP). Rational firms always operate inside **Stage II** (where AP is falling, MP is positive but falling, and TP rises toward its maximum).',
        ],
        equation: 'AP = TP / L   |   MP = ΔTP / ΔL   |   TP peaks exactly where MP = 0   |   AP peaks where MP = AP',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: TP, AP, MP Schedule & Diminishing Returns',
          body: 'Workers (L) → Total Product (TP):\n• L=1: TP=10  → AP=10,  MP=10\n• L=2: TP=24  → AP=12,  MP=14\n• L=3: TP=39  → AP=13,  MP=15  (MP peaks here!)\n• L=4: TP=52  → AP=13,  MP=13  (Diminishing returns begins at L=4; MP=AP!)\n• L=5: TP=60  → AP=12,  MP=8\n• L=6: TP=60  → AP=10,  MP=0   (TP is maximum!)\n• L=7: TP=56  → AP=8,   MP=−4  (Stage III: negative returns!)',
        },
      },
    ],
    examTraps: [
      '**Internal Economies of Scale** come from growth of an *individual firm*; **External Economies of Scale** benefit *all firms* clustered in an industrial area.',
    ],
  },
  '5-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Four Factors, Rewards, Economic Rent & Capital Formation',
        paragraphs: [
          'Memorise each factor’s exact economic reward: **Land → Rent**, **Labour → Wages/Salaries**, **Capital → Interest**, **Entrepreneurship → Profit**. Notice that in Economics, “Capital” means *man-made wealth used to produce further wealth* (machines, factories, raw materials) — NOT mere paper money sitting in a wallet!',
          '**Geographical mobility** is the ease of moving labour between places; **occupational mobility** is the ease of switching jobs/skills. Economic Rent is the surplus earned by a factor *above* its **transfer earnings** (the minimum needed to keep it in its present use).',
        ],
        equation: 'Actual Earnings = Transfer Earnings + Economic Rent',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Transfer Earnings vs Economic Rent',
          body: 'Problem: A surgeon earns ₦900,000/month. If she quit surgery, her best alternative job pays ₦350,000/month. Calculate her transfer earnings and economic rent.\n• Transfer Earnings (minimum to keep her in surgery) = **₦350,000**\n• Economic Rent (surplus above next-best alternative) = ₦900,000 − ₦350,000 = **₦550,000**.\n(Note: a factor in **perfectly inelastic** supply earns 100% economic rent!)',
        },
      },
    ],
    examTraps: [
      'A purely **natural** resource (crude oil underground, virgin land) is **Land**; once processed/built into a tractor or factory, it becomes **Capital**!',
    ],
  },
  '5-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Short-Run Cost Table, Profit Maximisation & Break-Even Calculations',
        paragraphs: [
          'In the short run, **Fixed Cost (TFC)** never changes with output (even when Q = 0!), while **Variable Cost (TVC)** starts at 0 and rises with output. Every firm maximises profit (or minimises loss) at the output where **Marginal Cost = Marginal Revenue (MC = MR)**, provided MC is rising. Accounting profit deducts *explicit* costs only; Economic profit deducts *explicit + implicit* (opportunity) costs!',
        ],
        equation: 'TC = TFC + TVC   |   ATC = AFC + AVC = TC/Q   |   MC = ΔTC/ΔQ   |   Profit π = TR − TC   |   Max π: MC = MR',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Complete Cost Schedule Calculation',
          body: 'Given TFC = ₦100:\n• Q=0: TVC=0,   TC=100,  AFC=—,   AVC=—,  ATC=—,   MC=—\n• Q=1: TVC=40,  TC=140,  AFC=100, AVC=40, ATC=140, MC=40\n• Q=2: TVC=70,  TC=170,  AFC=50,  AVC=35, ATC=85,  MC=30\n• Q=3: TVC=110, TC=210,  AFC=33.3,AVC=36.7,ATC=70, MC=40\n• Q=4: TVC=180, TC=280,  AFC=25,  AVC=45, ATC=70,  MC=70  (MC = ATC at minimum ATC!)\nCheck: At Q=2, AFC + AVC = 50 + 35 = 85 = ATC ✓! Notice MC always cuts both AVC and ATC at their lowest points!',
        },
      },
    ],
    examTraps: [
      'Even at **Q = 0**, Total Cost equals **TFC** (not zero!), and AFC **continuously falls** as output rises (rectangular hyperbola) without ever hitting zero!',
    ],
  },
  '5-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Perfect Competition vs Monopoly Profit & Price-Discrimination Math',
        paragraphs: [
          'Under **Perfect Competition**, each firm is a **price taker** facing a horizontal demand curve: **P = AR = MR**. In the long run, free entry drives abnormal profits down to **normal profit (P = MC = minimum ATC)**. Under **Pure Monopoly**, the firm faces the downward-sloping market demand curve, so **MR lies BELOW AR (P > MR)**, allowing sustained **supernormal profit** in both short and long runs.',
        ],
        equation: 'Perfect Comp: P = AR = MR = MC   |   Monopoly: P = AR > MR = MC   |   Price Discrim: Charge higher P in INELASTIC market',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Monopoly vs Perfect Competition Comparison',
          body: 'Problem: A firm sells 10 units at ₦20 each, and 11 units at ₦19 each. Calculate Total Revenue and Marginal Revenue of the 11th unit.\n• TR₁₀ = 10 × ₦20 = ₦200\n• TR₁₁ = 11 × ₦19 = ₦209\n• MR₁₁ = TR₁₁ − TR₁₀ = ₦209 − ₦200 = **₦9**.\nNotice that Price (AR) = ₦19, while MR = ₦9 → **AR > MR**, proving the firm has **monopoly / imperfect-market power**!',
        },
      },
    ],
    examTraps: [
      'For successful **price discrimination**, a monopolist needs: (1) market power, (2) separated markets with zero resale, and (3) **different price elasticities of demand** between the markets!',
    ],
  },
  '5-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. GDP, GNP, NNP Conversions & Keynesian Multiplier Calculations',
        paragraphs: [
          'Master the three national income bridges: (1) **Domestic → National**: add Net Factor Income from Abroad (NFIA = factor income earned abroad − factor income paid to foreigners); (2) **Gross → Net**: subtract Depreciation (capital consumption allowance); (3) **Market Price → Factor Cost**: subtract Indirect Taxes and add Subsidies.',
          'For **Keynesian Multiplier (k)**: k = 1 / (1 − MPC) = 1 / MPS, where MPC + MPS = 1. Every ₦1 jump in autonomous investment/government spending multiplies total national income by **k**!',
        ],
        equation: 'GNP = GDP + NFIA   |   NNP = GNP − Depr.   |   NI = NNP_mp − Indirect Tax + Subsidy   |   k = 1/MPS = 1/(1−MPC)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: GDP-to-NI Bridge & Multiplier Effect',
          body: 'Problem A: Given GDP_mp = ₦500bn, Income from abroad = ₦40bn, Income paid abroad = ₦25bn, Depreciation = ₦30bn, Indirect Taxes = ₦50bn, Subsidies = ₦10bn. Find National Income (NNP_fc).\nStep 1 (GNP_mp): 500 + (40 − 25) = **₦515bn**.\nStep 2 (NNP_mp): 515 − 30 = **₦485bn**.\nStep 3 (NNP_fc = NI): 485 − 50 + 10 = **₦445bn**.\n\nProblem B: If MPC = 0.8 and government raises spending by ₦20bn, find the total rise in National Income.\nMPS = 1 − 0.8 = 0.2 → Multiplier k = 1/0.2 = **5**.\nΔY = k × ΔG = 5 × ₦20bn = **₦100bn**.',
        },
      },
    ],
    examTraps: [
      '**Transfer payments** (pensions, scholarships, pocket money, unemployment benefits) and **second-hand sales** are EXCLUDED from GDP to prevent double-counting!',
    ],
  },
  '5-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Money Supply, Credit Creation Multiplier & Quantity Theory of Money',
        paragraphs: [
          'Commercial banks create credit whenever a customer deposits cash, keeping only the **cash reserve ratio (r)** and lending the rest repeatedly through the banking system. The maximum total deposits created from a new initial deposit D is **D × (1/r)**, and the **net credit created** is Total Deposits − D.',
          'Irving Fisher’s **Quantity Theory of Money (MV = PT)** links money supply (M) and velocity of circulation (V) to price level (P) and real output/transactions (T).',
        ],
        equation: 'Credit Multiplier = 1 / r   |   Total Deposits = D / r   |   Net Credit = (D/r) − D   |   MV = PT',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Bank Credit Creation & Cash Reserve Ratio',
          body: 'Problem: A customer deposits ₦200,000 in a bank where the Central Bank sets the Cash Reserve Ratio (r) at 20% (0.20). Find (i) credit multiplier, (ii) total deposits created, and (iii) net credit (new loans) created.\n(i) Multiplier = 1 / 0.20 = **5**.\n(ii) Total Deposits = ₦200,000 × 5 = **₦1,000,000**.\n(iii) Net Credit Created = ₦1,000,000 − ₦200,000 = **₦800,000**.\n(To *contract* inflation, the Central Bank **SELLS** securities in OMO and **RAISES** r and the Bank Rate!)',
        },
      },
    ],
    examTraps: [
      'When fighting inflation via Open Market Operations (OMO), the Central Bank **SELLS** treasury bills (draining cash out of commercial banks), NOT buys them!',
    ],
  },
  '5-2-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. CPI / Price Index Calculation, Real vs Nominal Value & Inflation Effects',
        paragraphs: [
          'Inflation is measured using a **Consumer Price Index (CPI)** comparing current basket cost to a base year (base index = **100**). Note the crucial distinction: **Inflation** = rising prices; **Disinflation** = *slower* rate of rising prices (still positive!); **Deflation** = *falling* price level (negative inflation!).',
          'During inflation, **debtors (borrowers) WIN** (they repay fixed debts with less-valuable money) while **creditors (lenders) and fixed-income earners (pensioners, salaried workers) LOSE**.',
        ],
        equation: 'Price Index = (Price_current / Price_base) × 100   |   Inflation Rate = [(CPI₂ − CPI₁) / CPI₁] × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Price Index & Inflation Rate Calculation',
          body: 'Problem: A household’s fixed market basket cost ₦25,000 in 2024 (base year) and ₦30,000 in 2025. Find the 2025 Price Index and the inflation rate.\nStep 1 (CPI 2025): (30,000 / 25,000) × 100 = **120**.\nStep 2 (Inflation rate): (120 − 100) / 100 × 100% = **20%**.\n(If a worker’s salary rose from ₦100,000 to ₦115,000 = +15%, while inflation was +20%, her **real income FELL by ~5%**!)',
        },
      },
    ],
    examTraps: [
      '**Demand-pull** inflation comes from “too much money chasing too few goods”; **Cost-push** inflation stems from higher input/wage/fuel/exchange costs shifting AS left!',
    ],
  },
};
