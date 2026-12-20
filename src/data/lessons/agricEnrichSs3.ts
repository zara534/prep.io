import { LessonEnrichment } from './chemEnrichSs1';

export const AGRIC_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '8-3-0': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Farm Economics Calculations: Diminishing Returns, Subsidy & Credit',
        paragraphs: [
          'Agricultural Economics directly applies the **Law of Diminishing Returns** to fertilizer/labour input trials. Profit is maximised where **Value of Marginal Product (VMP = MP × Output Price) = Marginal Factor Cost (MFC = Input Price)** — adding extra fertilizer *beyond* that point costs more than the extra grain earned!',
        ],
        equation: 'AP = TP/X   |   MP = ΔTP/ΔX   |   Optimal Input: VMP = MFC   |   Gross Margin = Gross Income − Variable Costs',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Calculation: Optimal Fertilizer Rate',
          body: 'Problem: A bag of urea costs **₦15,000**, and maize sells for **₦500/kg**. Extra bags applied raise yield as follows:\n• 1st bag: +100 kg → VMP = 100 × ₦500 = ₦50,000 (> ₦15k → **apply!**)\n• 2nd bag: +60 kg  → VMP = 60 × ₦500 = ₦30,000  (> ₦15k → **apply!**)\n• 3rd bag: +30 kg  → VMP = 30 × ₦500 = **₦15,000** (= ₦15k → **STOP — OPTIMUM!**)\n• 4th bag: +10 kg  → VMP = 10 × ₦500 = ₦5,000   (< ₦15k → **loss of ₦10,000!**)',
        },
      },
    ],
    examTraps: [
      'A **Subsidy** is a **non-repayable government grant/discount** (e.g. cheaper fertilizer), whereas **Credit (Loan)** MUST be **repaid** with or without interest!',
    ],
  },
  '8-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Farmstead Planning, Risk vs Uncertainty & Gross Margin Budget',
        paragraphs: [
          'Place livestock pens (**poultry/piggery**) **downwind** from the farmhouse so odours blow away, place **water tanks/wells uphill** of latrines/septic pits to stop sewage seepage, and put farm offices/stores near the **main gate** for easy security and delivery! Distinguish **Risk** (measurable probability — e.g. insured fire/hail) from **Uncertainty** (unpredictable — e.g. sudden policy ban or price crash).',
        ],
        equation: 'Net Farm Income = Total Revenue − (TVC + TFC)   |   Gross Margin = Total Revenue − TVC',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Enterprise Gross Margin Comparison',
          body: 'Compare 1 ha Maize vs 1 ha Cassava:\n• **Maize**: Revenue ₦450,000 − Variable Cost ₦210,000 = **₦240,000 Gross Margin**.\n• **Cassava**: Revenue ₦600,000 − Variable Cost ₦300,000 = **₦300,000 Gross Margin**.\nDecision: **Cassava** yields **₦60,000 higher gross margin** per hectare (all else equal)!',
        },
      },
    ],
    examTraps: [
      'Never confuse **Diversification** (growing several crops/animals to spread risk) with **Specialisation** (focusing on one enterprise to enjoy economies of scale and skill!).',
    ],
  },
  '8-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Agricultural Extension Methods & Rogers’ Adopter Categories',
        paragraphs: [
          'Extension links research institutes (**IITA, NCRI, CRIN, NIFOR, NRCRI, NAPRI**) through **ADPs (Agricultural Development Programmes)** straight to farmers. Know all **5 adopter categories** in exact order: **Innovators (2.5%) → Early Adopters (13.5%) → Early Majority (34%) → Late Majority (34%) → Laggards (16%)**!',
        ],
        equation: 'Individual (Farm visit, phone) | Group (Method/Result demo, field day) | Mass (Radio, TV, posters, SMS)',
        table: {
          headers: ['Extension Comparison', 'Key Distinguishing Test Fact'],
          rows: [
            ['**Method Demonstration**', 'Shows farmers ***HOW*** to perform a skill step-by-step (e.g. *how to bud cocoa or vaccinate chicks*) — short!'],
            ['**Result Demonstration**', 'Proves ***THAT*** a new practice works better by comparing old vs new side-by-side until harvest — takes a **full season**!'],
            ['**ADPs / Research Institutes**', 'IITA (Ibadan — tropical food crops), NIFOR (Benin — oil palm), CRIN (Ibadan — cocoa), NCRI (Badeggi — rice/cereals), NRCRI (Umudike — roots/tubers).'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Extension Channel to Objective (10 Marks)',
          body: '• Reaching **100,000 farmers quickly** about a locust outbreak → **Mass method** (Radio/SMS — widest reach, lowest cost/head!).\n• Solving a **private soil/disease crisis** on one farm → **Individual method** (Farm/Home visit — highest trust, highest cost/head!).\n• Convincing sceptical villagers an **improved maize hybrid** beats local seed → **Result demonstration** (seeing harvest proof!).',
        },
      },
    ],
    examTraps: [
      '**Mass media** (radio) reaches the MOST farmers cheaply, while **Individual farm visits** achieve the HIGHEST adoption trust!',
    ],
  },
  '8-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Marketing Margins, Channels & Grading vs Standardisation',
        paragraphs: [
          'Agricultural produce is **bulky, perishable, and seasonal**, which drives post-harvest losses and wide gaps between **farm-gate price** and **retail consumer price**. Know **Bulking** (gathering tiny harvests from scattered smallholders into truckloads) vs **Grading** (sorting by size, colour, moisture, or quality) vs **Standardisation** (setting uniform national/export grades & weights!).',
        ],
        equation: 'Marketing Margin = Retail Price − Farm-Gate Price   |   Farmer’s Share % = (Farm-Gate Price / Retail Price) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Calculation: Marketing Margin & Farmer’s Share',
          body: 'Problem: A farmer sells a basket of tomatoes at the **farm gate for ₦12,000**. Consumers in the city buy the same basket for **₦20,000** after transport and middlemen handling.\n• **Marketing Margin**: ₦20,000 − ₦12,000 = **₦8,000** (40% of retail price).\n• **Farmer’s Share**: (₦12,000 / ₦20,000) × 100% = **60%**.\n(Way to increase farmer’s share: **cooperative marketing**, cold storage, rural feeder roads, and direct farm-to-market hubs!)',
        },
      },
    ],
    examTraps: [
      '**Middlemen** are NOT purely bad — they perform vital services (transport, storage, financing, risk-bearing), though excessive layers widen margins unfairly.',
    ],
  },
  '8-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Cooperative Principles, Voting Rule & Patronage Rebate Math',
        paragraphs: [
          'Unlike a **Public Limited Company (PLC)** where voting follows **number of shares owned**, an Agricultural Cooperative strictly obeys **“One Member, One Vote”** (democratic control) regardless of share capital! Surplus profits are distributed primarily by **patronage rebate** (how much each member bought/sold through the society!), plus a capped fixed interest on shares.',
        ],
        equation: 'Voting: 1 Member = 1 Vote (NOT 1 share = 1 vote!)   |   Rebate = (Member Trade / Total Society Trade) × Distributable Surplus',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Cooperative Patronage Dividend',
          body: 'Problem: A cocoa cooperative earns **₦1,000,000** distributable surplus after reserves, on **₦20,000,000** total member sales. If Mr Okeke sold **₦1,200,000** of cocoa through the society, what is his patronage rebate?\nStep 1 (Share of trade): ₦1,200,000 ÷ ₦20,000,000 = **6% (0.06)**.\nStep 2 (Rebate): 0.06 × ₦1,000,000 = **₦60,000**.\n(Note: *Multipurpose cooperatives* combine credit, input buying, AND produce marketing!)',
        },
      },
    ],
    examTraps: [
      'A **Thrift & Credit Cooperative** pools members’ savings for low-interest loans, while a **Producer/Marketing Cooperative** sells harvest collectively to secure better prices.',
    ],
  },
  '8-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Timeline of Nigerian Agricultural Programmes & Policy Evaluation',
        paragraphs: [
          'Memorise exact launch years and core mandates of Nigeria’s landmark farm programmes — WAEC/JAMB Objective papers test these year-by-year matches relentlessly!',
        ],
        equation: 'OFN (1976) → RBDAs (1976) → Land Use Act (1978) → Green Rev (1980) → DFRRI (1986) → NALDA (1992) → ATA (2011)',
        table: {
          headers: ['Programme / Policy', 'Year', 'Core Objective'],
          rows: [
            ['**OFN (Operation Feed the Nation)**', '1976', 'Obasanjo regime — backyard & mass food production'],
            ['**RBDAs (River Basin Dev. Auth.)**', '1976', 'Irrigation dams, year-round dry-season farming & flood control'],
            ['**Land Use Act / Decree**', '1978', 'Unified state ownership & C of O access for large-scale farming'],
            ['**Green Revolution**', '1980', 'Shagari — modern seeds, fertilizers & farm mechanisation'],
            ['**DFRRI / NALDA**', '1986 / 1992', 'Rural feeder roads, water & light / large-scale farm land clearing'],
            ['**Anchor Borrowers’ / ATA**', '2011–2015+', 'Direct input e-wallet & smallholder credit-to-processor linkage'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Why Many Programmes Underperformed (10 Marks)',
          body: 'Top 5 Reasons:\n1. **Policy discontinuity** — new governments abandoned predecessors’ schemes.\n2. **Corruption & diversion** of subsidized fertilizers and credit to non-farmers.\n3. **Inadequate rural infrastructure** (feeder roads, power, cold chains).\n4. **Poor monitoring & untimely release** of inputs (fertilizer arriving *after* rains!).\n5. **Low extension-officer-to-farmer ratio**.',
        },
      },
    ],
    examTraps: [
      'Do NOT confuse **OFN (1976, military government)** with **Green Revolution (1980, civilian government)** — they are frequent MCQ distractors!',
    ],
  },
  '8-3-6': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Complete Farm Accounting: Depreciation, Profit & Loss & Net Worth',
        paragraphs: [
          'WAEC Paper 2 **guarantees** a Farm Records accounting problem almost every year! Remember three golden rules: (1) **Straight-Line Depreciation** = `(Cost − Salvage Value) ÷ Useful Life`; (2) In a **Profit & Loss Account**, **LEFT (Debit)** records Opening Valuation + Purchases/Expenses, **RIGHT (Credit)** records Sales/Income + Closing Valuation; (3) **Net Worth (Owner’s Equity)** = `Total Assets − Total Liabilities`.',
        ],
        equation: 'Annual Depr. = (Cost − Salvage) / Years   |   Book Value = Cost − (Years × Depr.)   |   Net Worth = Assets − Liabilities',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Farm Accounting Problem (15 Marks)',
          body: 'Problem A (Depreciation): A tractor bought for **₦8,500,000** has a **salvage value of ₦1,500,000** after **7 years**. Find (i) annual depreciation and (ii) book value after 3 years.\n• Annual Depreciation = (8,500,000 − 1,500,000) ÷ 7 = 7,000,000 ÷ 7 = **₦1,000,000/yr**.\n• Total Depr. after 3 yrs = 3 × ₦1,000,000 = ₦3,000,000.\n• Book Value after 3 yrs = ₦8,500,000 − ₦3,000,000 = **₦5,500,000**.\n\nProblem B (Profit & Loss Account):\n• Debit (Left): Opening Valuation ₦200k + Expenses/Feed ₦350k = **₦550k**.\n• Credit (Right): Sales ₦620k + Closing Valuation ₦180k = **₦800k**.\n• Since Credit > Debit: **NET PROFIT** = ₦800k − ₦550k = **₦250,000**!',
        },
      },
    ],
    examTraps: [
      '**Closing Valuation** goes on the **CREDIT (right)** side alongside Sales, while **Opening Valuation** goes on the **DEBIT (left)** side alongside Expenses — swapping them flips profit into a fake loss!',
    ],
  },
};
