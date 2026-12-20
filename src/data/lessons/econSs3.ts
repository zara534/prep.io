import { TopicLesson } from './types';

export const ECON_SS3: TopicLesson[] = [
  {
    topicId: '5-3-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Public Finance & Fiscal Policy',
        definition:
          'Public Finance studies government revenue generation, public expenditure, national budgeting, and public debt management. Fiscal Policy deliberately adjusts government taxes (T) and spending (G) to steer employment, growth, and price stability.',
      },
      {
        term: 'Direct vs Indirect Taxation',
        definition:
          'Direct taxes (Personal Income Tax, Company Income Tax, Capital Gains Tax) are levied directly on income/wealth—impact and incidence fall on the SAME taxpayer. Indirect taxes (VAT, Excise Duty, Customs Tariff) are levied on goods/services—sellers pay upfront yet shift the final incidence onto buyers via higher prices.',
      },
      {
        term: 'Progressive, Proportional & Regressive Taxes',
        definition:
          'Progressive: tax RATE (%) rises as income rises (PAYE income tax—reduces inequality). Proportional: constant % rate across all incomes. Regressive: flat indirect taxes/poll taxes consume a LARGER % of a poor person’s income than a rich person’s!',
      },
    ],
    bigIdea:
      'Think of Tax Incidence like passing a hot potato! With Direct Income Tax, you CANNOT shift it—you pay directly out of your salary. With Indirect VAT or Excise Duty, the shopkeeper pays government upfront yet passes most of the potato into your retail receipt (especially if demand is inelastic!).',
    sections: [
      {
        title: '1. Revenue Sources, Tax Systems & Budgets',
        paragraphs: [
          'Compare Adam Smith’s Canons of Taxation, budget balances, and recurrent vs capital spending:',
        ],
        table: {
          headers: ['Concept', 'Definition & Examples', 'Economic Effect'],
          rows: [
            ['Recurrent Expenditure', 'Day-to-day running bills (civil-servant salaries, fuel, office stationery, debt interest)', 'Maintains existing public operations without adding long-term assets'],
            ['Capital Expenditure', 'Long-term asset creation (highways, railways, power dams, public hospitals, schools)', 'Expands productive capacity & shifts national PPC outward!'],
            ['Surplus Budget (Rev > Exp)', 'Government collects more tax/revenue than it spends', 'Anti-inflationary fiscal tool (mops up excess demand)'],
            ['Deficit Budget (Exp > Rev)', 'Government spends more than revenue, borrowing to close the gap', 'Reflationary/Expansionary tool to stimulate a depressed economy in recession'],
            ['Balanced Budget (Rev = Exp)', 'Planned revenue equals planned expenditure', 'Neutral fiscal stance'],
          ],
        },
      },
      {
        title: '2. Adam Smith’s Canons of Good Taxation & Public Debt',
        paragraphs: [
          'Governments judge taxes against clear principles and manage borrowing responsibly:',
        ],
        bullets: [
          {
            label: 'Adam Smith’s Four Classic Canons (CECE)',
            detail: 'Certainty (taxpayer knows exact amount, due date & method), Equity/Fairness (ability to pay—progressive), Convenience (easy timing like PAYE monthly deduction), and Economy (collection cost must stay tiny compared to yield!).',
          },
          {
            label: 'Internal vs External Public Debt',
            detail: 'Internal debt owed to domestic citizens/banks transfers purchasing power internally; External debt owed to foreign creditors drains future export foreign exchange when repaid!',
          },
          {
            label: 'Debt Servicing vs Debt Burden',
            detail: 'Paying annual principal + interest reduces budget space left for schools and clinics unless borrowed funds financed self-liquidating capital projects.',
          },
        ],
      },
      {
        title: '3. Watch Out for Regressive VAT & Tax Incidence Traps!',
        paragraphs: [
          'Students frequently misclassify VAT/excise duties as "proportional" because the rate (e.g. 7.5%) looks uniform:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Flat Consumption Taxes Are REGRESSIVE in Burden!',
          body: 'Suppose VAT on basic food/soap is ₦1,500 for both a cleaner earning ₦30,000 (5% of income!) and a director earning ₦300,000 (0.5% of income!). Because lower-income households spend a far bigger share of income on consumption, indirect sales/excise taxes are REGRESSIVE relative to income!',
        },
      },
    ],
    examTraps: [
      'VAT, excise duty, and customs tariffs are INDIRECT taxes whose burden falls heavily on consumers—and act REGRESSIVELY against lower incomes.',
      'Government should run a BUDGET DEFICIT during a slump/unemployment, and a BUDGET SURPLUS during demand-pull inflation!',
      'Recurrent expenditure pays wages and maintenance; Capital expenditure builds durable highways, ports, and factories.',
    ],
    recap: [
      'Fiscal policy uses government spending (G) and taxes (T) to stabilise the economy.',
      'Direct taxes stay on the earner; indirect taxes can be shifted partly/mostly onto buyers depending on elasticity.',
      'Progressive taxes narrow income inequality; indirect consumption taxes tend to be regressive.',
      'Budget Surplus fights inflation; Budget Deficit stimulates output/jobs during recession.',
    ],
    quiz: [
      {
        id: '5-3-0-q1',
        question: 'Which tax takes a HIGHER percentage of income from a low-income worker than from a billionaire?',
        options: ['Progressive income tax', 'Capital gains tax', 'Regressive tax (e.g. flat sales/poll tax)', 'Graduated inheritance tax'],
        correctIndex: 2,
        explanation: 'In a regressive tax, the effective tax burden relative to income falls as income rises.',
      },
      {
        id: '5-3-0-q2',
        question: 'Which item represents government CAPITAL EXPENDITURE rather than recurrent expenditure?',
        options: [
          'Monthly salaries of ministry clerks',
          'Building a new federal highway bridge and hydroelectric power dam',
          'Stationery and diesel for office generators',
          'Annual interest coupons on treasury bills',
        ],
        correctIndex: 1,
        explanation: 'Capital expenditure creates lasting physical assets that increase long-run economic capacity.',
      },
      {
        id: '5-3-0-q3',
        question: 'According to Adam Smith’s Canon of ECONOMY in taxation:',
        options: [
          'Only rich merchants should pay tax',
          'The administrative cost of collecting a tax should be very small relative to total revenue raised',
          'Tax rates must change every Tuesday',
          'Taxpayers should pay in agricultural crops',
        ],
        correctIndex: 1,
        explanation: 'An economical tax avoids wasteful bureaucracy eating up the collected revenue.',
      },
      {
        id: '5-3-0-q4',
        question: 'Why are Personal Income Tax (PAYE) and Company Income Tax classified as DIRECT taxes?',
        options: [
          'They are paid at retail supermarkets',
          'Both formal impact and final incidence rest directly on the person/firm earning the income',
          'Buyers pay them on imported shoes',
          'They are strictly optional',
        ],
        correctIndex: 1,
        explanation: 'Direct taxes are assessed directly on earners and cannot readily be shifted onto retail buyers.',
      },
      {
        id: '5-3-0-q5',
        question: 'To combat high unemployment and a severe economic recession using Fiscal Policy, a government should adopt a:',
        options: [
          'Surplus budget (raise taxes and slash spending)',
          'Deficit budget (cut taxes and expand capital infrastructure spending)',
          'Zero-investment freeze',
          '100% excise tax on bread',
        ],
        correctIndex: 1,
        explanation: 'Expansionary deficit budgeting injects net demand into a sluggish economy to revive jobs.',
      },
      {
        id: '5-3-0-q6',
        question: 'How does External Public Debt impose a heavier real macroeconomic burden than Internal Public Debt?',
        options: [
          'Domestic citizens charge higher taxes',
          'Repaying principal and interest externally transfers real goods and scarce foreign exchange OUT of the country',
          'Internal loans never mature',
          'External debt pays zero interest',
        ],
        correctIndex: 1,
        explanation: 'Internal debt repayments redistribute within the nation, whereas external debt drains domestic foreign currency reserves abroad.',
      },
      {
        id: '5-3-0-q7',
        question: 'Value Added Tax (VAT) and Excise Duties on local beverages are classic examples of:',
        options: ['Direct progressive taxes', 'Indirect taxes', 'Capital expenditure', 'Recurrent subsidies'],
        correctIndex: 1,
        explanation: 'Taxes levied on spending/production of goods and services that pass into retail prices are indirect taxes.',
      },
      {
        id: '5-3-0-q8',
        question: 'Pay-As-You-Earn (PAYE) monthly deduction directly from an employee’s salary strongly satisfies which Canon of Taxation?',
        options: ['Regressivity', 'Convenience and Certainty', 'Secrecy', 'External burden'],
        correctIndex: 1,
        explanation: 'Withholding small monthly portions automatically upon payday makes tax compliance easy and predictable.',
      },
    ],
  },
  {
    topicId: '5-3-1',
    readMinutes: 11,
    definitions: [
      {
        term: 'Law of Comparative Advantage (David Ricardo)',
        definition:
          'Even if one country can produce EVERY good more cheaply in absolute terms (Absolute Advantage), BOTH nations still gain from trade if each specialises in the good with the LOWER domestic OPPORTUNITY COST!',
      },
      {
        term: 'Terms of Trade (ToT)',
        definition:
          'The ratio of a country’s Export Price Index to its Import Price Index: ToT = (Index of Export Prices ÷ Index of Import Prices) × 100. Values > 100 show favourable price movement vs base year.',
      },
      {
        term: 'Trade Protectionism Tools',
        definition:
          'Government barriers shielding local industries: Tariffs (customs duties raising import prices), Quotas (hard physical volume limits), Embargoes (total legal ban), Exchange Controls, and Export Subsidies.',
      },
    ],
    bigIdea:
      'Think of a brilliant lawyer who ALSO types faster than her secretary! She holds ABSOLUTE advantage in both law and typing—yet she earns far more by specialising in Law (lowest opportunity cost!) and letting the secretary type! That exact logic—Comparative Advantage—explains why nations trade profitably!',
    sections: [
      {
        title: '1. Worked Comparative Advantage Example (WAEC Essential)',
        paragraphs: [
          'Suppose 1 worker-year in Country A produces 40 Cocoa OR 20 Textiles, while in Country B 1 worker-year produces 10 Cocoa OR 10 Textiles:',
        ],
        table: {
          headers: ['Country', 'Cocoa Output', 'Textiles Output', 'Domestic Opportunity Cost'],
          rows: [
            ['Country A (Absolute Advantage in BOTH!)', '40 bags', '20 bales', '1 Textile = 2 Cocoa;  1 Cocoa = 0.5 Textile (CHEAPER Cocoa!)'],
            ['Country B', '10 bags', '10 bales', '1 Textile = 1 Cocoa (CHEAPER Textiles!);  1 Cocoa = 1 Textile'],
            ['Specialisation Outcome', 'Country A specialises in COCOA', 'Country B specialises in TEXTILES', 'Mutually beneficial trade ratio: 1 Textile trades between 1 and 2 Cocoa!'],
          ],
        },
      },
      {
        title: '2. Terms of Trade & Internal vs International Trade',
        paragraphs: [
          'Measure export purchasing power cleanly and note why cross-border trade adds extra complexities:',
        ],
        equation: 'Terms of Trade (ToT) = (Export Price Index ÷ Import Price Index) × 100',
        bullets: [
          {
            label: 'Worked ToT Calculation',
            detail: 'If Export Price Index = 135 and Import Price Index = 108, then ToT = (135 / 108) × 100 = 125 (Favourable improvement of +25% since the base year: each unit of exports buys 25% more imports!).',
          },
          {
            label: 'Why International Trade Differs from Internal Trade',
            detail: 'Cross-border trade involves different currencies & exchange rates, sovereign tariffs/quotas, lower international labour mobility, language/legal differences, and transport/insurance paperwork.',
          },
          {
            label: 'Valid Arguments for Infant-Industry Protection',
            detail: 'Shield young domestic factories temporarily until they achieve economies of scale, prevent dumping (selling below cost abroad), protect strategic food/defence security, and preserve scarce foreign exchange.',
          },
        ],
      },
      {
        title: '3. Watch Out for Tariff vs Quota vs Terms of Trade!',
        paragraphs: [
          'Examiners love testing who pockets the revenue from import restrictions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Tariff Raises Revenue; Embargo Bans Completely!',
          body: '• TARIFF = Tax on imports (raises customs revenue for government!).\n• QUOTA = Physical ceiling on quantity imported (limits volume strictly without necessarily raising direct tariff cash for customs).\n• EMBARGO = Complete legal prohibition of trade in an item or with a nation!\n• And remember: Favourable Terms of Trade (>100) only measures PRICE ratios—a country’s Balance of Trade can still sit in deficit if import VOLUMES stay huge!',
        },
      },
    ],
    examTraps: [
      'Even if Country X is less efficient in EVERYTHING (no absolute advantage), it ALWAYS retains a Comparative Advantage in at least one good (unless domestic cost ratios are identical)!',
      'Terms of Trade formula divides EXPORT index by IMPORT index (Export on TOP, Import on BOTTOM!), × 100.',
      'Dumping means exporting goods below home production cost/home price to destroy foreign competitors.',
    ],
    recap: [
      'Absolute advantage compares raw productivity; Comparative advantage compares lowest opportunity cost (Ricardo).',
      'Terms of Trade = (Export Price Index / Import Price Index) × 100.',
      'International trade widens markets, boosts specialisation, and spreads technology, yet requires managing exchange rates and trade barriers.',
      'Protectionist tools include Tariffs, Quotas, Embargoes, Subsidies, and Exchange Controls.',
    ],
    quiz: [
      {
        id: '5-3-1-q1',
        question: 'If a country’s Export Price Index is 140 and its Import Price Index is 112 (base year = 100), calculate its Terms of Trade.',
        options: ['80', '112', '125', '140'],
        correctIndex: 2,
        explanation: 'Terms of Trade = (140 / 112) × 100 = 1.25 × 100 = 125 (favourable movement).',
      },
      {
        id: '5-3-1-q2',
        question: 'According to David Ricardo’s Law of Comparative Advantage, two nations benefit from trade when each exports the commodity in which it has:',
        options: [
          'The highest tax rate',
          'The lowest domestic opportunity cost of production',
          'Identical cost ratios across all products',
          'An absolute embargo',
        ],
        correctIndex: 1,
        explanation: 'Comparative advantage depends on producing at a lower opportunity cost relative to the trading partner.',
      },
      {
        id: '5-3-1-q3',
        question: 'One worker-day in Ghana makes 20 kg cocoa or 10 m cloth. In Ivory Coast, 1 worker-day makes 12 kg cocoa or 12 m cloth. Which country has Comparative Advantage in CLOTH?',
        options: [
          'Ghana (cost: 2 kg cocoa per m cloth)',
          'Ivory Coast (cost: 1 kg cocoa per m cloth)',
          'Neither country',
          'Both countries equally',
        ],
        correctIndex: 1,
        explanation: 'In Ghana 1 m cloth costs 2 kg cocoa; in Ivory Coast 1 m cloth costs only 1 kg cocoa—so Ivory Coast holds lower opportunity cost in cloth!',
      },
      {
        id: '5-3-1-q4',
        question: 'What is "Dumping" in international trade?',
        options: [
          'Storing unsold grain in rural silos',
          'Selling goods in a foreign market at prices below domestic price or production cost to capture market share',
          'Imposing a 5% import tariff',
          'Devaluing local currency',
        ],
        correctIndex: 1,
        explanation: 'Foreign producers dump underpriced goods abroad to undercut and wipe out local infant competitors.',
      },
      {
        id: '5-3-1-q5',
        question: 'Which trade barrier imposes a strict PHYSICAL LIMIT on the number of tonnes or units that may enter a country each year?',
        options: ['Ad valorem tariff', 'Import quota', 'Export subsidy', 'Exchange depreciation'],
        correctIndex: 1,
        explanation: 'An import quota restricts the physical quantity or value ceiling allowed inside borders.',
      },
      {
        id: '5-3-1-q6',
        question: 'What is the "Infant Industry Argument" for temporary tariff protection?',
        options: [
          'Baby-food factories must pay zero wages',
          'Newly established local industries need temporary shielding from giant foreign rivals until they scale up efficiency',
          'Imported machinery should be banned permanently',
          'Countries should halt all exports forever',
        ],
        correctIndex: 1,
        explanation: 'Young domestic industries lack initial economies of scale and need temporary breathing room to mature competitively.',
      },
      {
        id: '5-3-1-q7',
        question: 'Which feature makes International Trade uniquely more complex than Domestic (Internal) Trade?',
        options: [
          'Use of retail shops',
          'Presence of multiple national currencies, exchange rates, and sovereign customs barriers',
          'Presence of buyers and sellers',
          'Need for warehousing',
        ],
        correctIndex: 1,
        explanation: 'Crossing borders introduces foreign-exchange conversion, sovereign tariffs/quotas, and separate legal jurisdictions.',
      },
      {
        id: '5-3-1-q8',
        question: 'If Nation A’s Terms of Trade deteriorates from 105 down to 85 because global crude-oil/cocoa export prices crash, what does this mean?',
        options: [
          'Exports now buy MORE imports per tonne',
          'Nation A must export a larger volume of goods to afford the same basket of imports',
          'Imports are completely free',
          'Domestic currency automatically appreciates 100%',
        ],
        correctIndex: 1,
        explanation: 'A falling ToT (<100) indicates export prices dropped relative to import prices, weakening import purchasing power.',
      },
    ],
  },
  {
    topicId: '5-3-2',
    readMinutes: 10,
    definitions: [
      {
        term: 'Balance of Trade vs Balance of Payments (BoP)',
        definition:
          'Balance of Trade (Visible Balance) compares ONLY merchandise Exports minus Imports of physical goods. Balance of Payments is the COMPLETE accounting record of ALL economic transactions (Current, Capital/Financial, and Reserve accounts) between residents and the rest of the world over one year.',
      },
      {
        term: 'Current Account Components',
        definition:
          'Records Visible Trade (goods), Invisible Trade (services: shipping, banking, tourism, insurance), Primary Factor Income (profits/remittances), and Current Transfers (aid/grants).',
      },
      {
        term: 'Currency Devaluation vs Depreciation',
        definition:
          'Devaluation is an OFFICIAL government/central-bank downward adjustment of currency value under a FIXED exchange rate; Depreciation is a MARKET-driven fall under a FLOATING exchange rate. Both make exports cheaper abroad and imports costlier at home!',
      },
    ],
    bigIdea:
      'Think of Balance of Payments like a household’s full annual bank ledger—every foreign inflow (export earnings, diaspora remittances, foreign investment coming IN) counts as a CREDIT (+), while every outflow (imported cars, foreign tuition, shipping fees going OUT) counts as a DEBIT (−)! Because double-entry bookkeeping tracks reserves too, a BoP "deficit" specifically means Autonomous Outflows exceed Inflows, draining CBN foreign reserves!',
    sections: [
      {
        title: '1. Structure of the Balance of Payments Accounts',
        paragraphs: [
          'Distinguish clearly between Merchandise Trade, Current Account invisibles, and Capital/Financial flows:',
        ],
        table: {
          headers: ['Account Section', 'Key Items Included', 'Credit (+) vs Debit (−) Example'],
          rows: [
            ['1. Current Account: Visible Trade', 'Physical merchandise goods (crude oil, cocoa, machinery, rice)', 'Exporting cocoa (+); Importing tractors (−)'],
            ['2. Current Account: Invisible Trade', 'Cross-border SERVICES (freight shipping, banking, tourism, consulting, insurance)', 'Foreign tourists spending in Lagos (+); Hiring foreign ships (−)'],
            ['3. Current Account: Income & Transfers', 'Dividends, diaspora remittances, foreign grants/aid', 'Nigerian nurse abroad sending money home (+); Foreign firm repatriating profits (−)'],
            ['4. Capital & Financial Account', 'Foreign Direct Investment (FDI), portfolio shares, international loans', 'Building a new foreign factory in Ogun (+); Repaying World Bank loan principal (−)'],
            ['5. Official Reserve Assets', 'CBN holdings of USD, Gold, IMF Special Drawing Rights (SDRs)', 'Covers deficit gaps in the autonomous accounts'],
          ],
        },
      },
      {
        title: '2. Remedies for a Persistent BoP Deficit',
        paragraphs: [
          'When a nation runs chronic deficits draining reserves, policy tools target exports, imports, and exchange rates:',
        ],
        bullets: [
          {
            label: 'Expenditure-Switching (Devaluation + Trade Policy)',
            detail: 'Currency devaluation makes domestic exports CHEAPER for foreigners and imports EXPENSIVE locally—improving the trade balance PROVIDED Export + Import demand elasticities exceed 1 (Marshall–Lerner Condition)! Pair with import quotas, tariffs, and export promotion.',
          },
          {
            label: 'Expenditure-Reducing (Deflationary Policy)',
            detail: 'Tighten domestic credit (higher interest rates) and cut excess fiscal deficits so citizens buy fewer foreign imports.',
          },
          {
            label: 'Short-Term Reserve Bridge',
            detail: 'Draw down external reserves or borrow short-term balance-of-payments support from the IMF while structural reforms diversify exports.',
          },
        ],
      },
      {
        title: '3. Watch Out for Visible vs Invisible Items & IMF vs World Bank!',
        paragraphs: [
          'Two frequent exam distinctions clear up easy marks every year:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Invisible Trade & Bretton Woods Twins!',
          body: '• INVISIBLE TRADE does NOT mean illegal smuggling! It means legitimate non-tangible SERVICES (shipping, tourism, insurance, aviation tickets, software licensing) inside the Current Account!\n• IMF provides SHORT-TERM loans for Balance of Payments crises & exchange stability; WORLD BANK (IBRD) provides LONG-TERM development loans for dams, roads, schools & poverty reduction!',
        },
      },
    ],
    examTraps: [
      'A country can have a Balance of Trade SURPLUS (goods exports > goods imports) yet STILL suffer a Current Account DEFICIT if invisible shipping/insurance/profit outflows are larger!',
      'Devaluation applies to an official FIXED peg cut; Depreciation applies to a market-driven FLOATING rate drop.',
      'Devaluation worsens a deficit instead of helping if foreign demand for exports and home demand for imports are highly INELASTIC.',
    ],
    recap: [
      'Balance of Trade tracks only physical goods; Balance of Payments records all Current, Capital/Financial, and Reserve transactions.',
      'Current Account = Visible goods + Invisible services + Net income + Transfers.',
      'Devaluation makes exports cheaper abroad and imports costlier at home, helping correct BoP deficits when elasticities are favourable.',
      'Fixed exchange rates rely on Central Bank reserve intervention; Floating rates adjust freely via currency demand and supply.',
    ],
    quiz: [
      {
        id: '5-3-2-q1',
        question: 'In a given year, a country exports ₦800B in physical goods, imports ₦650B in physical goods, earns ₦50B in tourism services, and pays ₦260B to foreign shipping & insurance companies. Calculate its Balance of Trade (Visible Balance) AND Current Account service-adjusted balance:',
        options: [
          'Balance of Trade = +₦150B; Overall = −₦60B',
          'Balance of Trade = −₦150B; Overall = +₦60B',
          'Balance of Trade = +₦150B; Overall = +₦150B',
          'Balance of Trade = −₦60B; Overall = −₦60B',
        ],
        correctIndex: 0,
        explanation: 'Visible Trade = 800 − 650 = +₦150B surplus; Invisible Services = 50 − 260 = −₦210B deficit; Combined = +150 − 210 = −₦60B.',
      },
      {
        id: '5-3-2-q2',
        question: 'Which transaction counts as an INVISIBLE EXPORT (Credit) in Nigeria’s Current Account?',
        options: [
          'Exporting 50,000 tonnes of raw cocoa beans',
          'Importing German factory turbines',
          'British tourists paying hotel and safari bills in Nigeria',
          'Illegal border smuggling',
        ],
        correctIndex: 2,
        explanation: 'Services sold to non-residents (tourism, banking, insurance, shipping) earn foreign exchange as invisible exports.',
      },
      {
        id: '5-3-2-q3',
        question: 'How does currency Devaluation help eliminate a persistent Balance of Payments deficit?',
        options: [
          'It makes imports half-price for local shoppers',
          'It lowers export prices in foreign currency (boosting export volume) while making imports dearer locally (curbing import volume)',
          'It wipes out all tariffs',
          'It turns loans into gifts',
        ],
        correctIndex: 1,
        explanation: 'Making local goods more price-competitive globally shifts spending away from foreign imports toward domestic exports.',
      },
      {
        id: '5-3-2-q4',
        question: 'What is the precise technical difference between Currency Devaluation and Currency Depreciation?',
        options: [
          'Devaluation is an official reduction under a FIXED exchange rate, whereas Depreciation is a market-driven fall under a FLOATING rate',
          'Depreciation raises currency value while devaluation lowers it',
          'Devaluation applies only to gold coins',
          'There is no difference',
        ],
        correctIndex: 0,
        explanation: 'Policy pegs are officially devalued/revalued; floating currencies appreciate/depreciate through foreign-exchange supply and demand.',
      },
      {
        id: '5-3-2-q5',
        question: 'In which sub-account of the Balance of Payments is a multinational firm building a new ₦40B assembly plant inside Ogun State recorded?',
        options: [
          'Visible Trade Account',
          'Invisible Services Account',
          'Capital and Financial Account (Foreign Direct Investment inflow)',
          'Transfer Payments',
        ],
        correctIndex: 2,
        explanation: 'Long-term cross-border physical capital ownership (FDI) enters as a credit in the Financial/Capital account.',
      },
      {
        id: '5-3-2-q6',
        question: 'Which international institution specialises primarily in offering SHORT-TERM liquidity credits to countries facing acute Balance of Payments & exchange crises?',
        options: ['World Health Organization', 'International Monetary Fund (IMF)', 'ECOWAS Court', 'OPEC'],
        correctIndex: 1,
        explanation: 'The IMF stabilises international exchange rates and extends short/medium-term BoP crisis loans.',
      },
      {
        id: '5-3-2-q7',
        question: 'Why might currency devaluation FAIL to cure a trade deficit in the short run?',
        options: [
          'Because exports and vital fuel/medicine imports may have highly INELASTIC demand',
          'Because exports become free',
          'Because floating rates fix gold prices',
          'Because tariffs immediately rise to 500%',
        ],
        correctIndex: 0,
        explanation: 'By the Marshall–Lerner condition, if export and import elasticities are very low (sum < 1), devaluation raises import bills more than export earnings.',
      },
      {
        id: '5-3-2-q8',
        question: 'Under a purely FLOATING (Flexible) Exchange Rate system, what determines the price of 1 US Dollar in Naira?',
        options: [
          'United Nations decree',
          'Pure market forces of Demand for and Supply of foreign exchange without central-bank pegging',
          'Fixed gold weight',
          'OPEC oil quotas alone',
        ],
        correctIndex: 1,
        explanation: 'Floating rates adjust continuously to clear foreign-exchange demand and supply.',
      },
    ],
  },
  {
    topicId: '5-3-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Economic Growth vs Economic Development',
        definition:
          'Economic Growth is a quantitative rise in real output (Real GDP) over time. Economic Development is broader: sustained Growth PLUS structural transformation, poverty reduction, literacy, healthcare, sanitation, life expectancy, and equitable income distribution (measured via HDI).',
      },
      {
        term: 'Human Development Index (HDI)',
        definition:
          'UNDP composite development measure combining three dimensions: Longevity (life expectancy at birth), Knowledge (adult literacy & schooling years), and Decent Standard of Living (Real GNI per capita).',
      },
      {
        term: 'Vicious Circle of Poverty',
        definition:
          'Low Income → Low Saving → Low Capital Investment → Low Productivity → Low Income again! Breaking this trap requires human capital investment, infrastructure, stable institutions, and productive diversification.',
      },
    ],
    bigIdea:
      'Imagine a country discovers oil and GDP doubles—yet schools leak, hospitals lack medicine, and 70% of citizens stay poor! That nation experienced Economic GROWTH WITHOUT Economic DEVELOPMENT! Real Development transforms ordinary people’s health, education, jobs, and freedom alongside rising output.',
    sections: [
      {
        title: '1. Economic Growth vs Economic Development & Developing-Country Traits',
        paragraphs: [
          'Contrast quantitative output expansion with multi-dimensional structural transformation:',
        ],
        table: {
          headers: ['Feature', 'Economic Growth', 'Economic Development'],
          rows: [
            ['Nature of Change', 'Quantitative increase in Real GDP / Per Capita output', 'Quantitative growth + qualitative social, institutional & structural change'],
            ['Primary Indicator', 'Annual % Real GDP growth rate', 'Human Development Index (HDI), literacy, infant mortality, poverty rate'],
            ['Scope', 'Can happen in a single enclave sector (e.g. crude oil boom) leaving citizens poor', 'Raises broad living standards, diversifies industry & reduces extreme inequality'],
            ['Common Features of Developing Nations', 'High primary/agro dependence, rapid population growth, weak infrastructure, low capital accumulation', 'Goal is transitioning toward diversified industrial & service productivity'],
          ],
        },
      },
      {
        title: '2. Rostow’s Stages & Breaking Obstacles to Development',
        paragraphs: [
          'Development economists identify predictable growth phases and structural bottlenecks:',
        ],
        bullets: [
          {
            label: 'W.W. Rostow’s 5 Stages of Economic Growth',
            detail: '(1) Traditional Society (subsistence agriculture) → (2) Preconditions for Take-Off (infrastructure/transport & education begin) → (3) Take-Off (investment surges above 10% of GDP, leading industries boom) → (4) Drive to Maturity (diversified modern tech) → (5) Age of High Mass Consumption.',
          },
          {
            label: 'Key Obstacles to Development in West Africa',
            detail: 'Monoculture export dependence (over-reliance on crude oil or cocoa alone), poor electricity & roads, brain drain of skilled professionals, corruption, low domestic savings, and heavy debt-service burdens.',
          },
          {
            label: 'Core Strategies to Accelerate Development',
            detail: 'Human-capital investment (STEM education & healthcare), economic diversification into agro-processing & manufacturing, rule of law, reliable power/rail infrastructure, and rural microcredit.',
          },
        ],
      },
      {
        title: '3. Watch Out for the Three Pillars of HDI!',
        paragraphs: [
          'Exams routinely ask which dimensions appear in the UNDP Human Development Index:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'HDI = Health + Education + Income!',
          body: 'Remember the 3 exact HDI pillars: (1) Life Expectancy at birth (Health), (2) Mean & Expected Years of Schooling (Education), and (3) Gross National Income per capita adjusted for purchasing power (Living Standard). It does NOT directly measure military strength or currency exchange rate!',
        },
      },
    ],
    examTraps: [
      'Economic growth is NECESSARY for sustained development, yet growth ALONE without better health, schooling, and job breadth is NOT economic development!',
      'In the Vicious Circle of Poverty, Low Income causes Low Saving → Low Investment → Low Productivity → Low Income.',
      'Rostow’s pivotal third stage where self-sustaining industrial expansion sparks is called the "Take-Off" stage.',
    ],
    recap: [
      'Growth = rising Real GDP; Development = Growth + rising literacy, health, institutional strength, and falling poverty.',
      'HDI evaluates development via Life Expectancy, Education, and Real Per Capita Income.',
      'Rostow’s 5 stages progress from Traditional Society through Take-Off to High Mass Consumption.',
      'Diversifying away from raw commodity dependence and investing in human capital break the vicious circle of poverty.',
    ],
    quiz: [
      {
        id: '5-3-3-q1',
        question: 'Which statement best captures the distinction between Economic Growth and Economic Development?',
        options: [
          'Growth means rising inflation while development means falling GDP',
          'Growth measures a quantitative increase in real national output, whereas Development adds broad improvements in health, literacy, infrastructure, and living standards',
          'Development ignores GDP completely',
          'They are strictly identical synonyms',
        ],
        correctIndex: 1,
        explanation: 'Development encompasses quantitative output growth alongside structural and human well-being transformation.',
      },
      {
        id: '5-3-3-q2',
        question: 'Which three indicators make up the United Nations Human Development Index (HDI)?',
        options: [
          'Exports, Military size, Gold reserves',
          'Life expectancy (Health), Education/Schooling years, and Real GNI per capita',
          'Population density, Inflation, Exchange rate',
          'Tax rates, Imports, Road length',
        ],
        correctIndex: 1,
        explanation: 'HDI tracks Health (life expectancy), Knowledge (schooling), and Standard of Living (real per capita income).',
      },
      {
        id: '5-3-3-q3',
        question: 'In the "Vicious Circle of Poverty" on the supply side, what directly links Low Saving to Low Productivity?',
        options: [
          'High technological innovation',
          'Low Capital Formation / Investment in machinery and skills',
          'Excessive exports of software',
          'Zero population growth',
        ],
        correctIndex: 1,
        explanation: 'Low income leaves tiny savings, starving the economy of capital investment, keeping worker productivity and wages depressed.',
      },
      {
        id: '5-3-3-q4',
        question: 'According to W.W. Rostow’s 5-stage growth model, during which decisive stage does productive investment surge past 10% of national income and self-sustaining industrial growth begin?',
        options: ['Traditional society', 'Preconditions stage', 'The Take-Off stage', 'High mass consumption'],
        correctIndex: 2,
        explanation: 'Rostow’s third stage—Take-Off—marks the decisive transition to sustained modern investment and growth.',
      },
      {
        id: '5-3-3-q5',
        question: 'Why does over-reliance on exporting a SINGLE raw commodity (like crude oil or cocoa) slow sustainable development?',
        options: [
          'Raw goods never earn money',
          'It exposes government budgets and foreign reserves to wild global price crashes while creating too few skilled domestic jobs',
          'Diversification increases unemployment',
          'Oil prices never fluctuate',
        ],
        correctIndex: 1,
        explanation: 'Monoculture economies suffer severe volatility whenever global commodity prices dip and miss value-added manufacturing jobs.',
      },
      {
        id: '5-3-3-q6',
        question: 'What is meant by "Brain Drain" as an obstacle to economic development?',
        options: [
          'Schools teaching too many science subjects',
          'Emigration of highly educated doctors, engineers, and researchers to wealthier foreign economies',
          'Heavy investment in rural clinics',
          'Automation of wheat harvests',
        ],
        correctIndex: 1,
        explanation: 'Losing trained specialists deprives developing economies of scarce human capital needed for domestic growth.',
      },
      {
        id: '5-3-3-q7',
        question: 'When Country Z’s Real GDP rises by 6% annually from mining enclaves while rural malnutrition and illiteracy worsen, Country Z is experiencing:',
        options: [
          'Inclusive economic development',
          'Economic growth without true economic development',
          'Optimum population',
          'Deflationary recession',
        ],
        correctIndex: 1,
        explanation: 'Enclave GDP expansion without improved healthcare, education, or poverty reduction is growth without development.',
      },
      {
        id: '5-3-3-q8',
        question: 'Which policy most effectively builds long-term HUMAN CAPITAL for development?',
        options: [
          'Borrowing short-term funds to subsidise luxury imports',
          'Expanding universal quality education, technical/vocational skills, and primary healthcare',
          'Raising poll taxes on students',
          'Closing rural banks',
        ],
        correctIndex: 1,
        explanation: 'Education, skills, and health directly elevate worker creativity, productivity, and lifetime earnings.',
      },
    ],
  },
  {
    topicId: '5-3-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Optimum Population vs Overpopulation vs Underpopulation',
        definition:
          'Optimum Population is the ideal population size that combines with available land, capital, and technology to yield the HIGHEST income/output per head! Above optimum = Overpopulation (falling output per head); below optimum = Underpopulation (insufficient labour to tap resources).',
      },
      {
        term: 'Malthusian Population Theory (1798)',
        definition:
          'Thomas Malthus warned that Population grows GEOMETRICALLY (1, 2, 4, 8, 16…) while Food production grows only ARITHMETICALLY (1, 2, 3, 4, 5…), leading to famine/misery unless checked by Preventive Checks (moral restraint) or Positive Checks (famine, war, plague).',
      },
      {
        term: 'Dependency Ratio & Natural Increase',
        definition:
          'Dependency Ratio = [(Population aged 0–14 + 65+) ÷ Working-age Population (15–64)] × 100. Natural Increase Rate = Crude Birth Rate − Crude Death Rate; Net Growth adds Net Migration (Immigrants − Emigrants).',
      },
    ],
    bigIdea:
      'Nigeria is NOT "overpopulated" just because it has over 200 million people—Overpopulation depends strictly on PEOPLE RELATIVE TO PRODUCTIVE RESOURCES & CAPITAL! If expanding technology and factories allow 200 million citizens to generate higher output per head than 100 million did, the Optimum Population itself has shifted UPWARD!',
    sections: [
      {
        title: '1. Population Concepts, Formulas & Pyramids',
        paragraphs: [
          'Contrast population equilibrium terms, demographic formulas, and age-pyramid shapes:',
        ],
        table: {
          headers: ['Term / Formula', 'Meaning / Equation', 'Economic Implication'],
          rows: [
            ['Optimum Population', 'Size where Output (Income) per head is MAXIMUM', 'Deviating either up or down lowers living standard per worker'],
            ['Malthusian Ratios', 'Population: Geometric (×2); Food: Arithmetic (+1)', 'Missed the Green Revolution, mechanised farming & birth control'],
            ['Crude Birth/Death Rate', '(Annual Births or Deaths ÷ Mid-year Population) × 1,000', 'Quoted per 1,000 people! (Natural growth = CBR − CDR)'],
            ['Dependency Ratio', '[(Under 15 + Over 64) ÷ Aged 15–64] × 100', 'High youth dependency (broad pyramid base) demands heavy schools/hospitals'],
            ['Ageing Population', 'Narrow base, wide top (low birth rate + long life)', 'Rising pension & eldercare pressure; shrinking active workforce'],
          ],
        },
      },
      {
        title: '2. Census Purpose & Common Obstacles in Developing Countries',
        paragraphs: [
          'A population census is the periodic official headcount of every resident inside national borders (typically every 10 years):',
        ],
        bullets: [
          {
            label: 'Why Governments Conduct Censuses',
            detail: 'Allocating parliamentary constituencies & revenue shares, planning schools/hospitals/housing, projecting future labour supply, and computing per capita GDP accurately.',
          },
          {
            label: 'Why Censuses Are Often Inaccurate or Contested',
            detail: 'Politicisation (inflating numbers for revenue/seats), high cost & poor rural access, illiteracy & tax-collection suspicion, nomadic populations, and double counting or omissions.',
          },
          {
            label: 'Worked Dependency Ratio Example',
            detail: 'Suppose Country K has 42M children (0–14), 50M workers (15–64), and 8M elderly (65+). Dependants = 42 + 8 = 50M. Dependency Ratio = (50 / 50) × 100 = 100% (1 dependant supported by every 1 worker!).',
          },
        ],
      },
      {
        title: '3. Watch Out for Density vs Overpopulation!',
        paragraphs: [
          'Never equate dense cities automatically with overpopulation:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Singapore vs Desert Countries: Resources Decide Optimum!',
          body: 'Singapore has extreme population density per km² yet enjoys sky-high living standards because massive capital, tech, and skills support its workforce! Conversely, a sparse agricultural region with primitive tools and eroded soil can be severely OVERPOPULATED if adding workers lowers output per head!',
        },
      },
    ],
    examTraps: [
      'Optimum population is NOT fixed forever—better technology, capital investment, and education RAISE the optimum size!',
      'In Malthus’s theory: Population = GEOMETRIC progression (1, 2, 4, 8…), Food = ARITHMETIC progression (1, 2, 3, 4…)—never swap them!',
      'Youthful populations feature a BROAD pyramid base (heavy education/job-creation demand); Ageing populations feature a NARROW base and wide top (heavy pension/healthcare demand).',
    ],
    recap: [
      'Optimum population maximises real income/output per head given existing capital and technology.',
      'Malthus contrasted geometric population growth with arithmetic food growth, citing preventive vs positive checks—though underestimated agricultural innovation.',
      'Dependency Ratio compares non-working ages (0–14 & 65+) against working-age adults (15–64).',
      'Censuses guide public planning and allocation yet face political inflation, cost, and logistical barriers.',
    ],
    quiz: [
      {
        id: '5-3-4-q1',
        question: 'In Economics, "Optimum Population" is defined strictly as the population size that:',
        options: [
          'Fits inside the capital city without traffic',
          'Maximises real output and income per head given existing resources and technology',
          'Has zero children under age 15',
          'Minimises government tax revenue',
        ],
        correctIndex: 1,
        explanation: 'Optimum population achieves peak average productivity and living standard per citizen.',
      },
      {
        id: '5-3-4-q2',
        question: 'According to Thomas Malthus (1798), how do Population and Food Supply tend to grow when unchecked?',
        options: [
          'Both grow geometrically',
          'Population grows geometrically (1, 2, 4, 8…), while Food grows arithmetically (1, 2, 3, 4…)',
          'Food grows geometrically while population grows arithmetically',
          'Population shrinks every decade',
        ],
        correctIndex: 1,
        explanation: 'Malthus argued exponential population growth inevitably outpaces linear food expansion unless checked.',
      },
      {
        id: '5-3-4-q3',
        question: 'A country has 36 million people aged 0–14, 60 million aged 15–64, and 4 million aged 65+. Calculate its Dependency Ratio.',
        options: ['40%', '60%', '66.7%', '150%'],
        correctIndex: 2,
        explanation: 'Dependants = 36 + 4 = 40M. Dependency Ratio = (40 / 60) × 100 = 66.7%.',
      },
      {
        id: '5-3-4-q4',
        question: 'Which historical development largely disproved Malthus’s bleak famine forecast in Europe and North America?',
        options: [
          'Abolition of farming',
          'The Agricultural & Industrial Revolutions (mechanisation, fertilisers, high-yield seeds) plus family planning',
          'Closing all schools',
          'Doubling birth rates',
        ],
        correctIndex: 1,
        explanation: 'Rapid scientific agriculture and contraception boosted food per head far faster than Malthus anticipated.',
      },
      {
        id: '5-3-4-q5',
        question: 'What economic challenge typically accompanies a rapidly AGEING population (such as Japan or parts of Western Europe)?',
        options: [
          'Shortage of primary-school classrooms',
          'Rising pension/eldercare fiscal strain alongside a shrinking labour force',
          'Exploding youth unemployment',
          'Falling life expectancy',
        ],
        correctIndex: 1,
        explanation: 'Fewer young workers supporting more retirees pressures pension funds and reduces labour-force dynamism.',
      },
      {
        id: '5-3-4-q6',
        question: 'Under Malthusian theory, what are "Positive Checks" (as opposed to Preventive Checks)?',
        options: [
          'Delayed marriage and moral restraint',
          'Nature’s harsh checks that raise death rates: famine, war, epidemics, and extreme misery',
          'Higher university scholarships',
          'Modern family planning clinics',
        ],
        correctIndex: 1,
        explanation: 'Preventive checks lower the birth rate voluntarily; Positive checks cut numbers by raising mortality.',
      },
      {
        id: '5-3-4-q7',
        question: 'Why does a broad-based "Youthful Population" pyramid require distinct fiscal priorities?',
        options: [
          'Government must cut school funding completely',
          'Heavy investment in primary/secondary schools, maternal health, and rapid annual job creation for new entrants',
          'Zero demand for housing',
          'Immediate labour shortage in 10 years',
        ],
        correctIndex: 1,
        explanation: 'A high proportion of children strains education and healthcare budgets today while requiring millions of jobs soon.',
      },
      {
        id: '5-3-4-q8',
        question: 'Which factor frequently distorts the accuracy of national population censuses in developing nations?',
        options: [
          'Using trained enumerators',
          'Politicisation of regional counts tied to fiscal revenue sharing and parliamentary seats',
          'Counting residents on the same weekend',
          'Publishing census maps',
        ],
        correctIndex: 1,
        explanation: 'Linking federal allocations and political representation directly to headcounts creates incentives to inflate regional figures.',
      },
    ],
  },
  {
    topicId: '5-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Roles of Agriculture & Agro-Industrial Linkage',
        definition:
          'Agriculture supplies food security, industrial raw materials (cotton, cocoa, rubber, palm oil), rural employment, foreign exchange, and domestic market demand for factory goods.',
      },
      {
        term: 'Import Substitution vs Export Promotion Industrialisation',
        definition:
          'Import Substitution (ISI) produces formerly imported consumer goods domestically behind protective tariffs. Export Promotion (EOI) builds competitive domestic factories focused on exporting processed goods to global markets.',
      },
      {
        term: 'Localisation of Industries vs Indigenisation Policy',
        definition:
          'Localisation is the geographic clustering of firms in the same industry in one town (Alfred Weber: transport weights, raw materials, power, skilled pool, external economies). Indigenisation transfers equity ownership/control from foreign investors to citizens (e.g. Nigerian Enterprises Promotion Decree).',
      },
    ],
    bigIdea:
      'Agriculture and Industry aren’t rivals—they are twin engines! Farms feed factory workers and supply raw cocoa/cotton to agro-factories, while Industry supplies tractors, fertilisers, and silos right back to farms. And notice why steel mills sit near coal/iron mines (weight-losing inputs!) while bakeries & soft-drink bottlers sit near cities (weight-gaining water/perishables!).',
    sections: [
      {
        title: '1. Agriculture Bottlenecks vs Industrialisation Strategies',
        paragraphs: [
          'Compare West Africa’s farm challenges alongside industrial location and development strategies:',
        ],
        table: {
          headers: ['Strategy / Concept', 'How It Works', 'Key Benefits & Risks'],
          rows: [
            ['Import Substitution (ISI)', 'Replace imported soap, textiles, sugar with local plants behind tariff walls', 'Saves forex & creates jobs, yet risks lazy monopoly firms if tariffs stay forever'],
            ['Export Promotion (EOI)', 'Tax breaks & infrastructure hubs (Export Processing Zones) targeting global buyers', 'Drives global efficiency & large-scale foreign exchange earnings'],
            ['Indigenisation vs Nationalisation', 'Indigenisation sells equity to private CITIZENS; Nationalisation takes firms into STATE ownership', 'Promotes local control, yet requires local capital & management depth'],
            ['Agricultural Mechanisation & Extension', 'Tractors, irrigation, improved seeds, credit & rural feeder roads', 'Breaks subsistence trap; hampered by fragmented land tenure & lack of storage'],
          ],
        },
      },
      {
        title: '2. Factors Governing Industrial Location (Localisation)',
        paragraphs: [
          'Why do cement plants hug limestone quarries while banks cluster in Lagos Marina?',
        ],
        bullets: [
          {
            label: 'Weight-Losing vs Weight-Gaining Industries',
            detail: 'Cement, sawmills, and iron-smelting lose huge waste weight during processing → locate NEAR RAW MATERIALS! Soft drinks, beer, and bakeries add heavy water or spoil quickly → locate NEAR CONSUMERS/MARKETS!',
          },
          {
            label: 'Infrastructure, Power & Skilled Labour',
            detail: 'Reliable electricity, good highways/ports, and nearby technical institutes explain why manufacturing clusters concentrate in industrial zones like Ikeja, Agbara, Kano, and Aba.',
          },
          {
            label: 'Dangers of Over-Localisation',
            detail: 'Urban congestion, air/water pollution, soaring house rents, traffic gridlock, and extreme vulnerability if that one industry suffers a downturn ("structural regional unemployment").',
          },
        ],
      },
      {
        title: '3. Watch Out for Indigenisation vs Privatisation vs Commercialisation!',
        paragraphs: [
          'These three "-isation" public-enterprise reforms are heavily tested together:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Three Distinct "-isation" Policies!',
          body: '• INDIGENISATION = Shifting ownership/control from FOREIGNERS to NIGERIAN CITIZENS.\n• PRIVATISATION = Selling STATE-OWNED government enterprises to PRIVATE investors.\n• COMMERCIALISATION = Keeping government ownership while ordering management to drop subsidies, charge market rates, and operate profitably (e.g. "run like a business"!).',
        },
      },
    ],
    examTraps: [
      'Indigenisation targets FOREIGN → LOCAL citizen ownership; Privatisation targets GOVERNMENT → PRIVATE ownership!',
      'Weight-losing raw materials (cement from limestone, timber sawmills) pull factories to the RAW-MATERIAL source; perishable or water-heavy products (bakeries, soft-drink bottlers) pull factories to the MARKET.',
      'Traditional fragmented land-tenure customs (small scattered plots) are a major barrier preventing large-scale tractor mechanisation.',
    ],
    recap: [
      'Agriculture provides food, raw inputs, employment, and export revenue—modernisation requires storage, rural roads, credit, and land reform.',
      'Industrialisation strategies include Import Substitution (replacing imports behind tariffs) and Export Promotion (targeting foreign markets).',
      'Localisation depends on raw materials, markets, power, transport, and external economies, though excess clustering breeds congestion.',
      'Distinguish Indigenisation (local vs foreign), Privatisation (private vs state), and Commercialisation (state-owned yet profit-run).',
    ],
    quiz: [
      {
        id: '5-3-5-q1',
        question: 'Why are cement factories almost always located directly beside limestone quarries rather than inside distant city centres?',
        options: [
          'Limestone is weight-losing and bulky, so processing near the quarry slashes heavy raw-material haulage costs',
          'Cities prohibit cement buildings',
          'Quarries have infinite retail shoppers',
          'Limestone spoils in 2 hours',
        ],
        correctIndex: 0,
        explanation: 'Weight-losing extractive industries locate near raw material sources to avoid hauling rock waste over long distances.',
      },
      {
        id: '5-3-5-q2',
        question: 'What distinguishes PRIVATISATION from COMMERCIALISATION of a public enterprise?',
        options: [
          'Privatisation hands ownership to foreigners while commercialisation bans profit',
          'Privatisation transfers ownership to private buyers, whereas Commercialisation retains state ownership while mandating self-sustaining profit operation',
          'They are exact synonyms',
          'Privatisation applies only to farms',
        ],
        correctIndex: 1,
        explanation: 'Commercialisation changes management incentives without selling state equity; privatisation transfers equity ownership to private investors.',
      },
      {
        id: '5-3-5-q3',
        question: 'Which policy aims specifically to reduce reliance on foreign manufactured goods by setting up local factories behind protective tariffs?',
        options: ['Export promotion', 'Import substitution industrialisation (ISI)', 'Structural deflation', 'Dumping'],
        correctIndex: 1,
        explanation: 'Import substitution builds domestic substitutes for previously imported consumer goods.',
      },
      {
        id: '5-3-5-q4',
        question: 'How does INDIGENISATION differ from Nationalisation?',
        options: [
          'Indigenisation shifts shares from foreigners to local private citizens; Nationalisation converts private firms into state-owned property',
          'Nationalisation sells state firms to citizens',
          'Indigenisation bans local banks',
          'Both mean selling land to overseas firms',
        ],
        correctIndex: 0,
        explanation: 'Indigenisation promotes indigenous citizen participation in enterprises, whereas nationalisation establishes government ownership.',
      },
      {
        id: '5-3-5-q5',
        question: 'Why is the traditional fragmented land tenure system an obstacle to agricultural mechanisation in West Africa?',
        options: [
          'Tractors cannot run on tropical soil',
          'Small, scattered family plots make operating combine harvesters uneconomical and block collateral-backed bank loans',
          'Farmers refuse higher yields',
          'Fertiliser dissolves plots',
        ],
        correctIndex: 1,
        explanation: 'Tiny fragmented holdings fail economies of scale for heavy machines and lack formal title deeds needed for commercial farm credit.',
      },
      {
        id: '5-3-5-q6',
        question: 'Which problem directly threatens cities suffering OVER-LOCALISATION of manufacturing industries?',
        options: [
          'Zero skilled mechanics anywhere',
          'Severe housing shortages, traffic congestion, pollution, and regional vulnerability to sector slumps',
          'Lack of external economies',
          'Total absence of workers',
        ],
        correctIndex: 1,
        explanation: 'Excessive industrial concentration strains urban housing, utilities, and environment and creates single-sector vulnerability.',
      },
      {
        id: '5-3-5-q7',
        question: 'Why do soft-drink bottling plants and bread bakeries typically locate close to dense urban MARKETS?',
        options: [
          'They add heavy water or produce highly perishable goods best sold rapidly near customers',
          'Glass bottles come from mountains',
          'Cities waive all VAT',
          'Flour cannot travel by truck',
        ],
        correctIndex: 0,
        explanation: 'Perishable and weight-gaining final products are cheaper and fresher when manufactured near final consumers.',
      },
      {
        id: '5-3-5-q8',
        question: 'How does expanding manufacturing industry directly support the agricultural sector?',
        options: [
          'By banning rural roads',
          'By absorbing farm raw materials (cotton, cocoa, palm oil) for value-added processing and supplying tractors, fertilisers, and silos',
          'By raising food import tariffs to zero',
          'By eliminating storage facilities',
        ],
        correctIndex: 1,
        explanation: 'Strong agro-industrial linkages provide steady markets for crops and modern machinery inputs to raise farm productivity.',
      },
    ],
  },
  {
    topicId: '5-3-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'ECOWAS (Economic Community of West African States)',
        definition:
          'Regional economic bloc established on 28 May 1975 via the Treaty of Lagos (headquarters in Abuja, Nigeria) to promote free movement of people/goods, customs union, monetary cooperation, and regional peace.',
      },
      {
        term: 'OPEC (Organization of the Petroleum Exporting Countries)',
        definition:
          'International oil cartel founded in September 1960 in Baghdad by 5 founding producers (Iran, Iraq, Kuwait, Saudi Arabia, Venezuela; Nigeria joined in 1971; HQ in Vienna) to coordinate production quotas and stabilise crude oil prices.',
      },
      {
        term: 'Customs Union vs Common Market',
        definition:
          'Free Trade Area drops internal tariffs yet keeps separate external tariffs; Customs Union adds a COMMON External Tariff (CET) on non-members; Common Market adds free movement of LABOUR & CAPITAL; Economic Union harmonises currency & fiscal policy.',
      },
    ],
    bigIdea:
      'Compare ECOWAS and OPEC clearly: ECOWAS is a GEOGRAPHIC REGIONAL UNION of West African neighbours trying to build one shared West African market with visa-free travel and common external tariffs; OPEC is a SINGLE-COMMODITY PRODUCER CARTEL across continents coordinating daily crude oil barrels to defend stable oil prices!',
    sections: [
      {
        title: '1. ECOWAS vs OPEC Quick-Reference Comparison',
        paragraphs: [
          'Keep founding dates, headquarters, core mandates, and achievements distinct:',
        ],
        table: {
          headers: ['Feature', 'ECOWAS', 'OPEC'],
          rows: [
            ['Founded & Location', '28 May 1975 — Treaty of Lagos (HQ: Abuja, Nigeria)', '14 Sept 1960 — Baghdad Conference (HQ: Vienna, Austria; Nigeria joined 1971)'],
            ['Membership Basis', 'Geographic region (West African countries)', 'Major net crude-oil exporting nations worldwide'],
            ['Primary Aims', 'Eliminate internal trade barriers, Common External Tariff (CET), free movement of citizens/capital, peace & monetary union', 'Coordinate production quotas, stabilise world oil prices, ensure fair producer returns & steady buyer supply'],
            ['Key Achievements', 'ECOWAS Visa-Free Passport & Brown Card insurance; CET; ECOMOG regional peacekeeping; West African Gas Pipeline', 'Transferred oil-pricing control from multinationals to producing states; boosted oil revenues via OPEC Fund for International Development'],
            ['Major Challenges', 'Colonial Anglophone/Francophone currency divides (CFA vs Naira/Cedi), poor cross-border rail/roads, smuggling & political coups', 'Quota cheating by members, rising non-OPEC shale/solar competition, and global energy transition'],
          ],
        },
      },
      {
        title: '2. Stages of Regional Economic Integration (Free Trade → Economic Union)',
        paragraphs: [
          'Exam papers regularly ask candidates to rank the four ascending stages of economic integration:',
        ],
        bullets: [
          {
            label: 'Stage 1: Free Trade Area',
            detail: 'Zero tariffs between members, while each member sets its OWN tariffs against outside countries (e.g. AfCFTA initial phase).',
          },
          {
            label: 'Stage 2: Customs Union',
            detail: 'Free internal trade PLUS a uniform Common External Tariff (CET) against non-members.',
          },
          {
            label: 'Stage 3: Common Market',
            detail: 'Customs Union PLUS free movement of factors of production—workers (labour) and capital invest anywhere across borders!',
          },
          {
            label: 'Stage 4: Economic / Monetary Union',
            detail: 'Common Market PLUS a single shared currency, common central bank, and harmonised tax/economic policies (ECOWAS long-term Eco goal; Eurozone).',
          },
        ],
      },
      {
        title: '3. Watch Out for Other Key Development Agencies (AfDB, ECA, World Bank)!',
        paragraphs: [
          'Do not confuse regional development banks and policy bodies in West African syllabus questions:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Key Institutional Distinctions!',
          body: '• AfDB (African Development Bank, HQ Abidjan): Finances African infrastructure, power, agriculture & poverty-reduction projects.\n• UNECA (UN Economic Commission for Africa, HQ Addis Ababa): Conducts continental policy research and fosters regional economic integration.\n• AfCFTA (African Continental Free Trade Area, HQ Accra): Continent-wide single market reducing intra-African tariffs across the African Union.',
        },
      },
    ],
    examTraps: [
      'ECOWAS headquarters is ABUJA (though founded via the 1975 Treaty of Lagos); OPEC headquarters is VIENNA, Austria (though founded in Baghdad, 1960)!',
      'OPEC controls prices indirectly by setting crude-oil PRODUCTION QUOTAS—not by banning domestic petrol stations.',
      'A Customs Union requires a Common External Tariff (CET), whereas a simple Free Trade Area allows members different external tariffs.',
    ],
    recap: [
      'ECOWAS (1975 Treaty of Lagos; HQ Abuja) promotes regional trade, visa-free citizen mobility, CET, and regional stability across West Africa.',
      'OPEC (1960 Baghdad; Nigeria joined 1971; HQ Vienna) manages oil output quotas to prevent wild crude price collapses.',
      'Integration rises through Free Trade Area → Customs Union (+CET) → Common Market (+labour/capital mobility) → Economic Union (+shared currency).',
      'AfDB (Abidjan) finances continental infrastructure; AfCFTA (Accra) builds Africa-wide tariff-free trade.',
    ],
    quiz: [
      {
        id: '5-3-6-q1',
        question: 'When and through which historic treaty was ECOWAS formally established?',
        options: [
          '1960 Baghdad Agreement',
          '28 May 1975 via the Treaty of Lagos',
          '1945 Bretton Woods Charter',
          '1991 Abuja Oil Pact',
        ],
        correctIndex: 1,
        explanation: 'Fifteen West African heads of state signed the Treaty of Lagos on 28 May 1975 creating ECOWAS.',
      },
      {
        id: '5-3-6-q2',
        question: 'How does a CUSTOMS UNION advance beyond a basic Free Trade Area?',
        options: [
          'It creates a single currency immediately',
          'Member states adopt a uniform Common External Tariff (CET) against imports from non-member countries',
          'Members reintroduce internal customs duties',
          'Only agricultural goods are traded',
        ],
        correctIndex: 1,
        explanation: 'While a Free Trade Area removes internal tariffs only, a Customs Union adds a shared Common External Tariff toward outsiders.',
      },
      {
        id: '5-3-6-q3',
        question: 'What is OPEC’s primary mechanism for stabilising international crude oil prices during a global market glut?',
        options: [
          'Printing US Dollars',
          'Assigning coordinated daily crude-oil production quotas to restrict excess supply',
          'Setting prices for bread and rice',
          'Banning all maritime tankers permanently',
        ],
        correctIndex: 1,
        explanation: 'As a producer cartel, OPEC trims supply via member production quotas to keep prices within a target band.',
      },
      {
        id: '5-3-6-q4',
        question: 'Which challenge persistently slows full economic & monetary integration within ECOWAS?',
        options: [
          'Complete absence of seaports in West Africa',
          'Non-convertible national currencies (CFA franc vs Naira/Cedi), weak cross-border rail/roads, and smuggling',
          'Identical colonial legal codes everywhere',
          'Excessive industrial surpluses',
        ],
        correctIndex: 1,
        explanation: 'Multiple non-convertible currencies, linguistic/colonial divides, and infrastructural gaps hinder seamless trade and the planned single currency.',
      },
      {
        id: '5-3-6-q5',
        question: 'In which city is the permanent headquarters of OPEC located, and in what year did Nigeria join?',
        options: [
          'Abuja; joined 1960',
          'Vienna (Austria); Nigeria joined 1971',
          'Lagos; joined 1975',
          'Baghdad; joined 1980',
        ],
        correctIndex: 1,
        explanation: 'OPEC was founded in Baghdad in 1960, moved its headquarters to Vienna, and Nigeria became its 11th member in 1971.',
      },
      {
        id: '5-3-6-q6',
        question: 'Which tangible benefit allows citizens of ECOWAS states to travel across member borders for up to 90 days without a prior visa?',
        options: [
          'OPEC Quota Card',
          'ECOWAS Protocol on Free Movement of Persons and the ECOWAS Travel Certificate/Passport',
          'IMF Special Drawing Rights',
          'Treaty of Vienna',
        ],
        correctIndex: 1,
        explanation: 'The ECOWAS Protocol on Free Movement grants visa-free 90-day regional mobility with the ECOWAS passport.',
      },
      {
        id: '5-3-6-q7',
        question: 'What major internal threat often weakens OPEC’s ability to defend oil prices?',
        options: [
          'Quota cheating (members secretly pumping above agreed limits) and rising non-OPEC shale/renewable supply',
          'Too much demand for oil',
          'Zero crude reserves',
          'Over-production of cocoa',
        ],
        correctIndex: 0,
        explanation: 'Like all cartels, member countries face temptations to over-pump quotas while rival non-OPEC producers capture market share.',
      },
      {
        id: '5-3-6-q8',
        question: 'Which continental institution focuses specifically on providing long-term development loans for roads, power grids, and agriculture across Africa?',
        options: ['African Development Bank (AfDB)', 'OPEC', 'World Trade Court', 'Commonwealth Games Federation'],
        correctIndex: 0,
        explanation: 'The AfDB mobilises multilateral development finance for physical infrastructure, energy, and socio-economic projects across Africa.',
      },
    ],
  },
];
