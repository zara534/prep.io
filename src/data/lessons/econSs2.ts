import { TopicLesson } from './types';

export const ECON_SS2: TopicLesson[] = [
  {
    topicId: '5-2-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Production & Utility Creation',
        definition:
          'Production is the transformation of inputs into goods and services that satisfy human wants—thereby creating FORM, PLACE, TIME, and POSSESSION utility. Production is ONLY complete when goods reach the final consumer!',
      },
      {
        term: 'Division of Labour & Specialisation',
        definition:
          'Breaking a production process into separate repetitive stages assigned to different workers (Adam Smith’s pin-factory insight), dramatically multiplying output per worker.',
      },
      {
        term: 'Economies vs Diseconomies of Scale',
        definition:
          'Economies of scale occur when expanding firm size lowers Long-Run Average Cost (LRAC); Diseconomies occur when over-expansion raises LRAC due to communication breakdown, bureaucracy, and management loss of control.',
      },
    ],
    bigIdea:
      'Making bread sitting inside a bakery isn’t finished production yet—getting it transported (Place utility) and sold into a hungry student’s hands completes Production! Breaking jobs up via Division of Labour explodes output, yet if a factory grows TOO massive without control, Diseconomies of Scale kick in and push average cost right back up!',
    sections: [
      {
        title: '1. Stages of Production & Types of Economies of Scale',
        paragraphs: [
          'Understand both the three sectoral stages and how large-scale production lowers unit costs:',
        ],
        table: {
          headers: ['Category', 'Meaning & Examples', 'Exam Key Point'],
          rows: [
            ['Primary Production', 'Extracting raw materials from nature (farming, mining, fishing, forestry)', 'Dominates developing economies early on'],
            ['Secondary Production', 'Manufacturing & construction turning raw inputs into goods (refining, baking, car assembly)', 'Creates Form Utility'],
            ['Tertiary Production', 'Services delivering goods & value (banking, teaching, haulage, retail, healthcare)', 'Creates Place, Time & Possession Utility'],
            ['Internal Economies of Scale', 'Unit cost drops from growth INSIDE the firm (Technical, Managerial, Marketing, Financial, Risk-bearing)', 'Shifts firm DOWN along its LRAC curve'],
            ['External Economies of Scale', 'Unit cost drops from growth of the ENTIRE industry nearby (shared skilled pool, roads, research hubs)', 'Shifts the entire LRAC curve DOWNWARD'],
          ],
        },
      },
      {
        title: '2. Division of Labour: Pros, Cons & Limits',
        paragraphs: [
          'Adam Smith famously observed ten workers splitting pin-making tasks outproduced solo artisans thousands of times over:',
        ],
        bullets: [
          {
            label: 'Advantages',
            detail: 'Practice builds speed & skill, zero time lost switching tools, suits workers to best tasks, simplifies mechanisation/automation.',
          },
          {
            label: 'Disadvantages',
            detail: 'Monotony/boredom lowers morale, loss of all-round craft pride, extreme interdependence (one striking team halts the entire factory!), risk of structural unemployment if task is automated.',
          },
          {
            label: 'Adam Smith’s Famous Limit',
            detail: '"Division of labour is limited by the EXTENT OF THE MARKET"—you cannot split shoe-making across 15 specialists in a tiny village buying only 10 pairs a month!',
          },
        ],
      },
      {
        title: '3. Watch Out for Internal vs External Economies of Scale!',
        paragraphs: [
          'Examiners test whether you can spot who triggers the cost saving:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Inside the Firm vs Across the Cluster!',
          body: '• Buying a giant automated bottling line or borrowing at cheaper interest because YOUR firm expanded = INTERNAL Economy of Scale.\n• Saving transport costs because 50 leather factories clustered in Aba attract specialised suppliers and paved roads = EXTERNAL Economy of Scale (localisation benefit)!',
        },
      },
    ],
    examTraps: [
      'Production is NOT finished at the factory gate—it ends only when goods/services reach the final consumer!',
      'Division of labour is strictly limited by the SIZE/EXTENT OF THE MARKET and availability of capital.',
      'Technical and financial cost savings from expanding your own plant are INTERNAL economies; shared industry-wide savings are EXTERNAL economies.',
    ],
    recap: [
      'Production creates utility across Primary (extractive), Secondary (manufacturing), and Tertiary (services) sectors.',
      'Division of labour boosts productivity, enables mechanisation, yet creates monotony and interdependence risks.',
      'Internal economies lower LRAC as a firm grows; External economies lower costs for every firm in a growing industry.',
      'Diseconomies of scale happen when excessive scale creates coordination delays and rising unit costs.',
    ],
    quiz: [
      {
        id: '5-2-0-q1',
        question: 'In Economics, at what exact point is the process of production considered complete?',
        options: [
          'When raw materials leave the farm',
          'When finished goods leave the factory floor',
          'When the goods and services reach the final consumer',
          'When taxes are paid on machinery',
        ],
        correctIndex: 2,
        explanation: 'Production creates utility and is only complete when the final consumer receives the good or service.',
      },
      {
        id: '5-2-0-q2',
        question: 'Which factor most strongly limits how far Division of Labour can be practised?',
        options: ['Height of factory walls', 'Size / extent of the market', 'Colour of machinery', 'Number of holidays'],
        correctIndex: 1,
        explanation: 'As Adam Smith showed, heavy specialisation is only profitable when market demand is large enough to absorb high output.',
      },
      {
        id: '5-2-0-q3',
        question: 'A giant cement manufacturer secures bulk-purchase discounts and lower bank loan rates because of its huge size. This is an example of:',
        options: [
          'External diseconomies of scale',
          'Internal economies of scale (Marketing & Financial)',
          'Diseconomies of scope',
          'Primary production',
        ],
        correctIndex: 1,
        explanation: 'Cost advantages arising directly from a firm’s own large scale are internal economies of scale.',
      },
      {
        id: '5-2-0-q4',
        question: 'Which economic sector includes commercial banking, warehousing, teaching, and logistics transport?',
        options: ['Primary production', 'Secondary production', 'Tertiary production', 'Direct subsistence only'],
        correctIndex: 2,
        explanation: 'Tertiary production provides commercial, personal, and distribution services.',
      },
      {
        id: '5-2-0-q5',
        question: 'Why does a huge corporation sometimes suffer RISING average costs when it expands beyond optimal size (Diseconomies of Scale)?',
        options: [
          'Workers become too skilled',
          'Communication bottlenecks, red-tape bureaucracy, and weaker managerial supervision',
          'Raw materials become free',
          'Transport distances fall to zero',
        ],
        correctIndex: 1,
        explanation: 'Beyond optimal scale, layers of bureaucracy slow decisions and reduce coordination efficiency.',
      },
      {
        id: '5-2-0-q6',
        question: 'Warehousing crops from harvest season until dry-season scarcity creates which specific type of utility?',
        options: ['Form utility', 'Time utility', 'Place utility', 'Nominal utility'],
        correctIndex: 1,
        explanation: 'Storing goods until a later period when they are needed creates Time Utility.',
      },
      {
        id: '5-2-0-q7',
        question: 'Which is a recognised DISADVANTAGE of strict division of labour?',
        options: [
          'Higher output per worker',
          'Extreme interdependence—a breakdown at one workstation halts the entire line',
          'Faster mastery of tasks',
          'Easier use of specialised tools',
        ],
        correctIndex: 1,
        explanation: 'Because each worker handles one narrow stage, disruption anywhere stalls the whole factory.',
      },
      {
        id: '5-2-0-q8',
        question: 'When 40 footwear workshops cluster in the same city and attract dedicated leather wholesalers and vocational trainers that lower costs for all 40 firms, this illustrates:',
        options: ['Internal economies', 'External economies of scale', 'Internal diseconomies', 'Monopoly'],
        correctIndex: 1,
        explanation: 'Industry-wide concentration benefits shared by all nearby firms represent external economies of scale.',
      },
    ],
  },
  {
    topicId: '5-2-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Four Factors of Production & Their Rewards',
        definition:
          'Land (all natural gifts/minerals → RENT), Labour (human physical/mental effort → WAGES/SALARIES), Capital (man-made wealth used to produce further wealth → INTEREST), and Entrepreneur (organiser & risk-bearer → PROFIT).',
      },
      {
        term: 'Mobility of Labour',
        definition:
          'The ease with which workers move between jobs (OCCUPATIONAL mobility—teacher becoming accountant) or between locations (GEOGRAPHICAL mobility—engineer moving from Kano to Port Harcourt).',
      },
      {
        term: 'Fixed vs Circulating Capital & Capital Formation',
        definition:
          'Fixed capital is durable machinery/buildings used repeatedly; Circulating (working) capital consists of raw materials and cash used up in one cycle. Capital formation (accumulation) is net investment funded by saving.',
      },
    ],
    bigIdea:
      'Think of a bakery: the plot of land & groundwater are LAND (paid Rent), the bakers are LABOUR (paid Wages), the ovens, flour stock & vans are CAPITAL (earning Interest), and the owner risking their savings to coordinate everyone is the ENTREPRENEUR (keeping Profit or absorbing Loss)!',
    sections: [
      {
        title: '1. Comparing the Four Factors of Production',
        paragraphs: [
          'Lock down every factor’s economic definition, reward, and unique characteristics:',
        ],
        table: {
          headers: ['Factor', 'Reward', 'Key Economic Features'],
          rows: [
            ['Land', 'Rent', 'Free gift of nature; geographically IMMOBILE; fixed total supply; subject to diminishing returns'],
            ['Labour', 'Wages / Salaries', 'Perishable (cannot store unworked hours); mobile; requires human investment/training'],
            ['Capital', 'Interest', 'Man-made resource created by deferred consumption (saving); depreciates with wear'],
            ['Entrepreneur', 'Profit (residual, can be negative!)', 'Organises other 3 factors, innovates, and bears uninsurable business RISK'],
          ],
        },
      },
      {
        title: '2. Factors Determining Efficiency & Mobility of Labour',
        paragraphs: [
          'Governments raise productivity by tackling barriers that trap labour in low-output regions or dying trades:',
        ],
        bullets: [
          {
            label: 'Improving Efficiency of Labour',
            detail: 'Education & vocational training, good health/nutrition, modern capital tools, fair wages & incentives, and peaceful working conditions.',
          },
          {
            label: 'Barriers to Geographical Mobility',
            detail: 'Transport/housing costs, family ties, language/cultural barriers, immigration/visa restrictions.',
          },
          {
            label: 'Barriers to Occupational Mobility',
            detail: 'Long professional training requirements (a tailor cannot become a neurosurgeon overnight!), trade union licensing restrictions, and age.',
          },
        ],
      },
      {
        title: '3. Watch Out for Money vs Economic Capital!',
        paragraphs: [
          'In everyday speech, "capital" means cash—but in Economics exam papers, be precise:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Machines vs Currency Notes!',
          body: '• Physical Capital (Real Capital) = tractors, looms, factory buildings, computers, raw cotton—things that DIRECTLY produce goods! Pure paper money held in a vault is Financial Capital, NOT a direct physical factor until spent on productive machinery.\n• Also distinguish Social Overhead Capital (public roads, power grids, ports) from Private Business Capital!',
        },
      },
    ],
    examTraps: [
      'Land in Economics includes forests, rivers, crude oil deposits, fish in the sea, and sunshine—NOT just soil surface!',
      'While Rent, Wages, and Interest are contractually fixed payments, Profit (Entrepreneur’s reward) is RESIDUAL and can even be NEGATIVE (a loss).',
      'Occupational mobility = changing JOBS; Geographical mobility = changing PLACES.',
    ],
    recap: [
      'Land → Rent; Labour → Wages; Capital → Interest; Entrepreneur → Profit.',
      'Land is geographically fixed and nature-given; Entrepreneurs bear non-insurable uncertainty.',
      'Capital accumulation depends on national saving out of income rather than pure consumption.',
      'Labour mobility divides into Occupational (between trades) and Geographical (between places).',
    ],
    quiz: [
      {
        id: '5-2-1-q1',
        question: 'Which pairing correctly matches all four factors of production with their factor rewards?',
        options: [
          'Land–Interest, Labour–Profit, Capital–Rent, Entrepreneur–Wages',
          'Land–Rent, Labour–Wages, Capital–Interest, Entrepreneur–Profit',
          'Land–Profit, Labour–Wages, Capital–Dividends, Entrepreneur–Rent',
          'Land–Taxes, Labour–Salaries, Capital–Royalty, Entrepreneur–Interest',
        ],
        correctIndex: 1,
        explanation: 'The canonical pairings are Land→Rent, Labour→Wages, Capital→Interest, and Entrepreneur→Profit.',
      },
      {
        id: '5-2-1-q2',
        question: 'In Economics, why does "Land" differ fundamentally from "Capital"?',
        options: [
          'Land is man-made while capital is a free gift',
          'Land is a nature-given resource fixed in total supply, whereas capital is man-made and reproducible',
          'Capital never depreciates',
          'Land earns interest',
        ],
        correctIndex: 1,
        explanation: 'Land consists of natural gifts with fixed overall supply and zero production cost originally; capital must be produced via investment.',
      },
      {
        id: '5-2-1-q3',
        question: 'A bank cashier retrains in coding and becomes a software developer in the same city. This illustrates:',
        options: [
          'Geographical mobility of labour',
          'Occupational mobility of labour',
          'Capital consumption',
          'Diminishing marginal returns',
        ],
        correctIndex: 1,
        explanation: 'Switching from one profession/occupation to another is occupational mobility.',
      },
      {
        id: '5-2-1-q4',
        question: 'Why is the Entrepreneur’s reward unique compared to Wages, Rent, and Interest?',
        options: [
          'It is guaranteed in advance by law',
          'It is residual—only paid after all other factors, and may be zero or negative (a loss)',
          'It is paid before production starts',
          'Only governments earn profit',
        ],
        correctIndex: 1,
        explanation: 'Because the entrepreneur bears uninsurable market risk, profit is not guaranteed.',
      },
      {
        id: '5-2-1-q5',
        question: 'Which item represents CIRCULATING (working) capital for a textile factory?',
        options: [
          'Heavy weaving looms lasting 15 years',
          'The concrete factory warehouse',
          'Raw cotton bales and electricity used up in production',
          'The founder’s university degree',
        ],
        correctIndex: 2,
        explanation: 'Circulating capital consists of single-use raw materials and operating stocks transformed during one production cycle.',
      },
      {
        id: '5-2-1-q6',
        question: 'What is the primary source of Capital Formation (Capital Accumulation) in an economy?',
        options: [
          'Spending 100% of national income on imported food',
          'Saving part of current income and channelling it into productive investment',
          'Destroying old machinery',
          'Banning commercial banks',
        ],
        correctIndex: 1,
        explanation: 'Forgoing immediate consumption through saving releases resources to build capital goods.',
      },
      {
        id: '5-2-1-q7',
        question: 'Why is unskilled manual labour generally more occupationally mobile than a qualified medical doctor?',
        options: [
          'Unskilled jobs require minimal specialised years of licensing training',
          'Doctors earn less money',
          'Manual workers own land',
          'Doctors cannot move between cities',
        ],
        correctIndex: 0,
        explanation: 'Long specialised education creates high barriers against switching quickly out of or into specialist professions.',
      },
      {
        id: '5-2-1-q8',
        question: 'Public highways, seaports, bridges, and national electricity grids belong to:',
        options: ['Social overhead capital', 'Circulating capital', 'Inferior goods', 'Occupational rent'],
        correctIndex: 0,
        explanation: 'Foundational public infrastructure supporting all private businesses is called social overhead capital.',
      },
    ],
  },
  {
    topicId: '5-2-2',
    readMinutes: 11,
    diagramId: 'cost-curves-lab',
    definitions: [
      {
        term: 'Total, Fixed & Variable Costs (TC = TFC + TVC)',
        definition:
          'Total Fixed Cost (TFC) stays constant regardless of output in the short run (rent, machinery lease—even at Q = 0!). Total Variable Cost (TVC) rises with output (raw materials, casual labour). TC = TFC + TVC.',
      },
      {
        term: 'Average Cost (AC) & Marginal Cost (MC)',
        definition:
          'AC = TC / Q = AFC + AVC. Marginal Cost (MC) = ΔTC / ΔQ (= ΔTVC / ΔQ) is the extra cost of producing ONE additional unit. Crucially, the MC curve ALWAYS cuts BOTH AVC and AC at their MINIMUM points from below!',
      },
      {
        term: 'Total, Average & Marginal Revenue + Profit Maximisation',
        definition:
          'TR = P × Q, AR = TR / Q = Price, MR = ΔTR / ΔQ. Every profit-maximising firm expands output until Marginal Revenue equals Marginal Cost (MR = MC, with MC rising).',
      },
    ],
    bigIdea:
      'Think of Marginal Cost (MC) like your score on the NEXT test and Average Cost (AC) like your semester GPA! If your next test score (MC) is LOWER than your current GPA (AC), it pulls your average DOWN; if MC is HIGHER than AC, it pulls your average UP—so MC MUST pass through AC’s very bottom! Explore live numbers in the Cost Schedule simulator above.',
    sections: [
      {
        title: '1. Complete Short-Run Cost & Revenue Formula Table',
        paragraphs: [
          'Every table-filling calculation in WAEC/JAMB relies on these exact algebraic identities:',
        ],
        table: {
          headers: ['Symbol & Name', 'Exact Formula', 'Curve Behaviour'],
          rows: [
            ['TFC (Total Fixed Cost)', 'TC at Q = 0 (constant for all Q > 0)', 'Horizontal line (never zero in short run)'],
            ['TVC (Total Variable Cost)', 'TC − TFC', 'Starts at (0, 0), rises slowly then steeply'],
            ['AFC (Average Fixed Cost)', 'TFC ÷ Q', 'Continuously falls (rectangular hyperbola)—never reaches zero!'],
            ['AC / ATC (Average Total Cost)', 'TC ÷ Q = AFC + AVC', 'U-shaped; falls while MC < AC, hits minimum at MC = AC, then rises'],
            ['MC (Marginal Cost)', '(TCₙ − TCₙ₋₁) ÷ (Qₙ − Qₙ₋₁)', 'U-shaped; falls then rises steeply due to Diminishing Returns'],
            ['AR & MR (Revenue)', 'AR = TR/Q = P;  MR = ΔTR/ΔQ', 'Profit Max at MR = MC (Supernormal Profit if AR > AC!)'],
          ],
        },
      },
      {
        title: '2. Worked Cost Schedule & Diminishing Marginal Returns',
        paragraphs: [
          'Suppose TFC = ₦100. At Q = 3, TC = ₦220; at Q = 4, TC = ₦280:',
        ],
        bullets: [
          {
            label: 'At Q = 3',
            detail: 'TVC = 220 − 100 = ₦120; AFC = 100/3 ≈ ₦33.33; AC = 220/3 ≈ ₦73.33.',
          },
          {
            label: 'At Q = 4',
            detail: 'TVC = 280 − 100 = ₦180; AC = 280/4 = ₦70.00; Marginal Cost MC = (280 − 220)/(4 − 3) = ₦60!',
          },
          {
            label: 'Why Does MC Eventually Shoot Upward?',
            detail: 'The Law of Diminishing Marginal Returns: adding extra workers to a FIXED factory space eventually yields smaller extra output (MP falls), forcing marginal cost per unit (MC) to climb steeply!',
          },
        ],
      },
      {
        title: '3. Watch Out for Explicit vs Implicit Cost (Economic vs Accounting Profit)!',
        paragraphs: [
          'Economists include the owner’s forgone salary and forgone rent when measuring true profit:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Normal Profit Is Zero Economic Profit!',
          body: '• Accounting Profit = TR − Explicit Costs (cash bills paid).\n• Economic Cost = Explicit Costs + Implicit Costs (owner’s forgone salary/rent = Normal Profit!).\n• Therefore, when TR = Total Economic Cost (AR = AC), the firm is earning NORMAL PROFIT (just enough to stay in business, so Economic Profit = 0)! Supernormal profit occurs ONLY when AR > AC!',
        },
      },
    ],
    examTraps: [
      'Even when output Q = 0 in the short run, TC = TFC (never zero!), because rent and loan leases still stand.',
      'MC depends ONLY on Variable Cost (ΔTC = ΔTVC)—a change in Fixed Cost does NOT change Marginal Cost!',
      'At the point where MC = AC, AC is at its exact MINIMUM value (not rising, not falling).',
    ],
    recap: [
      'TC = TFC + TVC; AC = AFC + AVC; MC = ΔTC / ΔQ.',
      'AFC declines steadily as Q increases; AVC, AC, and MC are U-shaped in the short run.',
      'MC cuts both AVC and AC from below right at their minimum points.',
      'Firms maximise profit at MR = MC (with MC rising); AR = AC earns Normal Profit, AR > AC earns Supernormal Profit.',
    ],
    quiz: [
      {
        id: '5-2-2-q1',
        question: 'A shoe workshop pays ₦500 fixed rent per week. At output Q = 5 pairs, Total Cost is ₦1,200; at Q = 6 pairs, Total Cost is ₦1,350. What is the Marginal Cost of the 6th pair?',
        options: ['₦150', '₦225', '₦700', '₦850'],
        correctIndex: 0,
        explanation: 'MC = TC₆ − TC₅ = ₦1,350 − ₦1,200 = ₦150.',
      },
      {
        id: '5-2-2-q2',
        question: 'Which cost curve declines continuously as output increases and never slopes upward?',
        options: ['Marginal Cost (MC)', 'Average Variable Cost (AVC)', 'Average Fixed Cost (AFC)', 'Average Total Cost (AC)'],
        correctIndex: 2,
        explanation: 'Since TFC is fixed, dividing TFC by larger and larger Q makes AFC fall steadily without ever reversing.',
      },
      {
        id: '5-2-2-q3',
        question: 'At Q = 0 units in the short run, if TFC = ₦400, what is Total Cost (TC)?',
        options: ['₦0', '₦200', '₦400', 'Undefined'],
        correctIndex: 2,
        explanation: 'At Q = 0, TVC = 0, so TC = TFC + 0 = ₦400.',
      },
      {
        id: '5-2-2-q4',
        question: 'Where does the Marginal Cost (MC) curve ALWAYS intersect the Average Total Cost (AC) curve?',
        options: [
          'At the vertical price axis',
          'At the exact MINIMUM point of the AC curve from below',
          'At the maximum point of AC',
          'Only when TFC = 0',
        ],
        correctIndex: 1,
        explanation: 'Whenever MC < AC, AC falls; whenever MC > AC, AC rises—forcing MC to cross AC precisely at AC’s minimum.',
      },
      {
        id: '5-2-2-q5',
        question: 'Why does the Marginal Cost curve eventually turn steeply upward in the short run?',
        options: [
          'Fixed costs keep doubling',
          'Law of Diminishing Marginal Returns to the variable factor',
          'Tax rates rise at 100%',
          'Electricity fails above Q = 10',
        ],
        correctIndex: 1,
        explanation: 'As marginal product falls from overcrowding fixed inputs, each extra unit requires more variable input, driving MC upward.',
      },
      {
        id: '5-2-2-q6',
        question: 'Which fundamental rule identifies the profit-maximising output level for ANY firm (competitive or monopoly)?',
        options: ['TR = TC', 'AR = AFC', 'MR = MC (with MC cutting MR from below)', 'P = TFC'],
        correctIndex: 2,
        explanation: 'As long as an extra unit adds more to revenue than cost (MR > MC), output should expand; profit peaks where MR = MC.',
      },
      {
        id: '5-2-2-q7',
        question: 'If a firm’s factory rent (Fixed Cost) rises by ₦200 per week, what happens to its Marginal Cost (MC)?',
        options: [
          'MC rises by ₦200',
          'MC falls by ₦200',
          'MC remains completely UNCHANGED because ΔTFC = 0',
          'MC doubles',
        ],
        correctIndex: 2,
        explanation: 'Marginal cost measures change in TC per unit output; fixed costs stay constant as Q changes, leaving MC unaffected.',
      },
      {
        id: '5-2-2-q8',
        question: 'When a firm earns AR = AC (zero economic profit), what is the economist’s verdict?',
        options: [
          'The firm must declare bankruptcy immediately',
          'The firm is earning Normal Profit (covering all explicit and implicit opportunity costs)',
          'Supernormal profits are at a maximum',
          'Marginal revenue is zero',
        ],
        correctIndex: 1,
        explanation: 'In Economics, normal profit is embedded inside total economic cost (AC), so AR = AC indicates normal profit.',
      },
    ],
  },
  {
    topicId: '5-2-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Perfect Competition',
        definition:
          'An idealised market with MANY small firms selling IDENTICAL (homogeneous) products, FREE entry/exit, and perfect knowledge—so each firm is a PRICE TAKER facing a horizontal demand curve (P = AR = MR).',
      },
      {
        term: 'Monopoly & Price Discrimination',
        definition:
          'A single seller controlling a unique good with NO close substitutes and high barriers to entry—so the firm IS the industry, acting as a PRICE MAKER with a downward-sloping demand curve where MR lies BELOW AR. Price discrimination charges different groups different prices for identical goods.',
      },
      {
        term: 'Monopolistic Competition & Oligopoly',
        definition:
          'Monopolistic competition blends MANY firms with DIFFERENTIATED products (branding, packaging, advertising) and free entry. Oligopoly features a FEW dominant giants (telecoms, cement, airlines) marked by mutual interdependence and kinked-demand price rigidity.',
      },
    ],
    bigIdea:
      'Ask two diagnostic questions to identify ANY market structure on sight: "Can a seller raise price without losing ALL buyers?" and "Can new rivals easily enter tomorrow?" Under Perfect Competition: No & Yes (zero long-run supernormal profit!). Under Monopoly: Yes & No (supernormal profit survives into the long run!).',
    sections: [
      {
        title: '1. Master Market Structure Comparison Table',
        paragraphs: [
          'Compare all four core market models across firm count, product nature, barriers, and long-run profit:',
        ],
        table: {
          headers: ['Feature', 'Perfect Competition', 'Monopolistic Comp.', 'Oligopoly', 'Pure Monopoly'],
          rows: [
            ['Number of Firms', 'Very many tiny firms', 'Many medium/small firms', 'A few giant firms (2 = Duopoly)', 'ONE single seller'],
            ['Product Type', 'Homogeneous (identical)', 'Differentiated (brands)', 'Identical or differentiated', 'Unique (no close substitutes)'],
            ['Entry / Exit Barriers', 'Free entry & exit', 'Very low barriers', 'High barriers (scale/capital)', 'Blocked / Absolute barriers'],
            ['Demand Curve & MR', 'Horizontal: P = AR = MR', 'Downward sloping; MR < AR', 'Kinked (price rigidity)', 'Steep downward; MR < AR'],
            ['Long-Run Economic Profit', 'NORMAL profit only (P = MC = AC)', 'NORMAL profit only (zero economic profit)', 'Often supernormal via collusion/barriers', 'SUPERNORMAL profit persists!'],
          ],
        },
      },
      {
        title: '2. Sources of Monopoly & Conditions for Price Discrimination',
        paragraphs: [
          'Examiners regularly test why monopolies exist and when a monopolist can legally charge two different prices:',
        ],
        bullets: [
          {
            label: 'Sources of Monopoly Power',
            detail: 'Legal patents & copyrights, exclusive ownership of strategic mineral mines, government statutory franchise/licence, and Natural Monopoly (massive infrastructure where 1 grid is far cheaper than 2!).',
          },
          {
            label: '3 Conditions for Successful Price Discrimination',
            detail: '(1) Seller has monopoly/market power; (2) Seller can SEGREGATE markets cleanly so cheap-tier buyers CANNOT resell to high-tier buyers (zero arbitrage!); (3) Different consumer groups have DIFFERENT Price Elasticities (charge higher price to inelastic business travellers, cheaper price to elastic students!).',
          },
          {
            label: 'Monopsony',
            detail: 'Remember the buyer-side twin: Monopoly = single SELLER; Monopsony = single BUYER (e.g. a lone Cocoa Marketing Board buying from thousands of farmers).',
          },
        ],
      },
      {
        title: '3. Watch Out for P = AR = MR vs AR > MR!',
        paragraphs: [
          'Spot instantly whether an exam question describes a price taker or an imperfect competitor:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Horizontal Line vs Sloping Line!',
          body: '• Under PERFECT COMPETITION, market price never drops when one tiny farmer sells more → P = AR = MR (single horizontal line)!\n• Under MONOPOLY & MONOPOLISTIC COMPETITION, selling an extra unit forces the price down on ALL units → MR curve ALWAYS lies BELOW the AR (Demand) curve!',
        },
      },
    ],
    examTraps: [
      'A monopolist CANNOT simultaneously dictate BOTH highest price AND highest output—choosing a higher price forces quantity demanded down along its downward demand curve!',
      'Under Perfect Competition AND Monopolistic Competition, free entry drives economic profits down to NORMAL PROFIT in the Long Run.',
      'Price discrimination fails instantly if buyers in the low-price market can resell goods into the high-price market.',
    ],
    recap: [
      'Perfect competition features many firms, identical goods, free entry, and horizontal P = AR = MR.',
      'Monopoly has one firm, blocked entry, MR < AR, and can retain long-run supernormal profits.',
      'Monopolistic competition relies heavily on product differentiation and non-price competition (advertising/branding).',
      'Oligopoly features few interdependent firms, cartels/collusion risks, and price rigidity.',
    ],
    quiz: [
      {
        id: '5-2-3-q1',
        question: 'In which market structure is an individual firm strictly a PRICE TAKER with a horizontal demand curve where P = AR = MR?',
        options: ['Pure Monopoly', 'Oligopoly', 'Perfect Competition', 'Monopsony'],
        correctIndex: 2,
        explanation: 'Tiny identical firms cannot influence market price, so each accepts the market price as constant (P = AR = MR).',
      },
      {
        id: '5-2-3-q2',
        question: 'Why do supernormal (abnormal) profits disappear in the Long Run under BOTH Perfect Competition and Monopolistic Competition?',
        options: [
          'Governments confiscate all profits',
          'Free entry attracts new rival firms until market share/price drops to P = AC (normal profit)',
          'Costs drop to zero',
          'Advertising becomes illegal',
        ],
        correctIndex: 1,
        explanation: 'Whenever supernormal profits appear and entry barriers are absent, new entrants flood in and compete profits down to normal.',
      },
      {
        id: '5-2-3-q3',
        question: 'Which condition is ESSENTIAL for a monopolist to practise profitable Price Discrimination between two customer groups?',
        options: [
          'Both groups must have identical price elasticity of demand',
          'Buyers in the lower-price market must NOT be able to resell to the higher-price market',
          'Perfect competition must prevail',
          'The product must have 500 identical substitutes',
        ],
        correctIndex: 1,
        explanation: 'Market separation preventing arbitrage/resale AND differing elasticities between groups are mandatory for price discrimination.',
      },
      {
        id: '5-2-3-q4',
        question: 'Which market structure is best illustrated by Nigeria’s mobile telecommunications sector (a handful of dominant networks competing via data bundles and ads)?',
        options: ['Perfect Competition', 'Oligopoly', 'Pure Monopoly', 'Barter Market'],
        correctIndex: 1,
        explanation: 'A market dominated by a few mutually interdependent giant firms is an oligopoly.',
      },
      {
        id: '5-2-3-q5',
        question: 'What term describes a market with only a SINGLE BUYER facing many competing sellers?',
        options: ['Duopoly', 'Monopsony', 'Monopolistic competition', 'Oligopoly'],
        correctIndex: 1,
        explanation: 'Monopoly = single seller; Monopsony = single buyer.',
      },
      {
        id: '5-2-3-q6',
        question: 'For a pure Monopolist whose demand curve slopes downward, where does the Marginal Revenue (MR) curve lie relative to Average Revenue (AR)?',
        options: [
          'Identical to AR',
          'Above AR at all positive outputs',
          'Strictly BELOW AR at all positive outputs',
          'Vertical at the origin',
        ],
        correctIndex: 2,
        explanation: 'Cutting price to sell one more unit reduces revenue on all previous units too, pushing MR below price (AR).',
      },
      {
        id: '5-2-3-q7',
        question: 'When does a "Natural Monopoly" occur?',
        options: [
          'When a government arrests all small traders',
          'When economies of scale are so huge that a single grid/firm supplies the entire market at lower unit cost than two competing firms',
          'Only in rural vegetable stalls',
          'Whenever demand is vertical',
        ],
        correctIndex: 1,
        explanation: 'Utilities like water pipes or power transmission have massive fixed network costs, making single-firm supply cheaper.',
      },
      {
        id: '5-2-3-q8',
        question: 'Heavy spending on packaging, brand loyalty, and advertising to stand out among many sellers is the hallmark of:',
        options: ['Perfect Competition', 'Monopolistic Competition', 'Pure Monopoly', 'Central Planning'],
        correctIndex: 1,
        explanation: 'Monopolistically competitive firms sell differentiated rather than identical products, relying on non-price branding.',
      },
    ],
  },
  {
    topicId: '5-2-4',
    readMinutes: 11,
    diagramId: 'circular-flow-ni',
    definitions: [
      {
        term: 'GDP vs GNP',
        definition:
          'Gross Domestic Product (GDP) measures total monetary value of all final goods & services produced WITHIN a country’s borders in one year (by locals + foreigners). Gross National Product (GNP) measures output owned by CITIZENS regardless of location: GNP = GDP + Net Factor Income from Abroad (NFIA).',
      },
      {
        term: 'NNP & National Income (Factor Cost)',
        definition:
          'NNP = GNP − Depreciation (Capital Consumption). National Income at Factor Cost (NI) = NNP(market price) − Indirect Taxes + Subsidies.',
      },
      {
        term: 'Three Measurement Methods & Double Counting',
        definition:
          'Output (Value-Added) Method, Income Method (Rent + Wages + Interest + Profit), and Expenditure Method [Y = C + I + G + (X − M)] MUST yield the exact same National Income! Exclude transfer payments & intermediate goods to avoid Double Counting.',
      },
    ],
    bigIdea:
      'Imagine counting bread, flour, AND wheat separately in GDP—you would count the exact same wheat three times! To avoid Double Counting, count ONLY Final Goods (or add Value Added at each stage)—and remember GDP tracks LOCATION ("inside Nigeria"), while GNP tracks NATIONALITY ("owned by Nigerians anywhere")! Explore the 4-Sector Circular Flow diagram above.',
    sections: [
      {
        title: '1. National Income Accounting Conversions & Identities',
        paragraphs: [
          'Memorise these exact bridging equations tested regularly in WAEC/JAMB calculations:',
        ],
        table: {
          headers: ['Conversion / Method', 'Exact Identity', 'Key Rule'],
          rows: [
            ['GDP → GNP', 'GNP = GDP + (Income earned abroad by citizens − Income paid abroad to foreigners)', 'NFIA can be positive OR negative!'],
            ['Gross → Net (NNP)', 'NNP = GNP − Depreciation (Capital consumption)', 'Accounts for wear and tear on machinery'],
            ['Market Price → Factor Cost', 'National Income = NNP(mp) − Indirect Taxes + Subsidies', 'Removes tax distortion and restores subsidies'],
            ['Expenditure Method', 'GDP(mp) = C + I + G + (X − M)', 'Consumption + Investment + Gov Spending + Net Exports'],
            ['Per Capita Income', 'National Income ÷ Total Population', 'Standard (though imperfect) indicator of living standards'],
          ],
        },
      },
      {
        title: '2. What Is Excluded (Double Counting & Non-Market Errors)',
        paragraphs: [
          'Not every naira moving around the economy enters National Income:',
        ],
        bullets: [
          {
            label: 'Transfer Payments (EXCLUDE!)',
            detail: 'Pensions, student scholarships, pocket money, unemployment benefits, and gifts shift money WITHOUT creating current production—exclude them!',
          },
          {
            label: 'Intermediate Goods & Second-Hand Resales (EXCLUDE!)',
            detail: 'Buying a 5-year-old used car or counting raw steel inside an already-counted new car causes double counting (only current dealer commission/repair adds new value).',
          },
          {
            label: 'Limitations of GDP as a Welfare Measure',
            detail: 'Nominal GDP ignores inflation (use REAL GDP!), misses subsistence home farming & unpaid housework, hides income inequality, and ignores environmental pollution!',
          },
        ],
      },
      {
        title: '3. Watch Out for GDP vs GNP and Injections vs Leakages!',
        paragraphs: [
          'Check both circular-flow equilibrium and GDP/GNP boundaries carefully:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Top National Income Traps!',
          body: '1. Profit earned by a foreign telecom company INSIDE Nigeria counts in NIGERIA’S GDP (domestic border!)—and is subtracted when computing Nigeria’s GNP!\n2. In the Open Circular Flow, Injections = Investment (I) + Gov. Spending (G) + Exports (X), whereas Leakages/Withdrawals = Savings (S) + Taxes (T) + Imports (M). When I + G + X > S + T + M, National Income EXPANDS!',
        },
      },
    ],
    examTraps: [
      'Transfer payments (pensions, bursaries, gifts) and intermediate inputs MUST be excluded from National Income!',
      'To go from Market Price to Factor Cost: SUBTRACT Indirect Taxes and ADD Subsidies (never backwards!).',
      'Higher total GDP does NOT automatically mean citizens are richer if population grew even faster—check REAL Per Capita Income!',
    ],
    recap: [
      'Output (value-added), Income, and Expenditure [C + I + G + (X − M)] methods give identical National Income.',
      'GNP = GDP + Net Factor Income from Abroad; NNP = GNP − Depreciation.',
      'Exclude intermediate goods, second-hand resales, and transfer payments to prevent double counting.',
      'Real Per Capita Income adjusts for both inflation and population size, though still omits non-market output and inequality.',
    ],
    quiz: [
      {
        id: '5-2-4-q1',
        question: 'In an economy during 2025: Consumption C = ₦500B, Gross Investment I = ₦150B, Government Spending G = ₦200B, Exports X = ₦120B, Imports M = ₦90B. Calculate GDP at market prices.',
        options: ['₦780B', '₦880B', '₦970B', '₦1,060B'],
        correctIndex: 1,
        explanation: 'GDP = C + I + G + (X − M) = 500 + 150 + 200 + (120 − 90) = 850 + 30 = ₦880B.',
      },
      {
        id: '5-2-4-q2',
        question: 'How is Gross National Product (GNP) derived from Gross Domestic Product (GDP)?',
        options: [
          'GNP = GDP − Depreciation',
          'GNP = GDP + Net Factor Income from Abroad',
          'GNP = GDP − Exports + Imports',
          'GNP = GDP + Indirect Taxes',
        ],
        correctIndex: 1,
        explanation: 'Adding citizens’ earnings abroad and subtracting foreigners’ earnings inside the domestic economy converts GDP to GNP.',
      },
      {
        id: '5-2-4-q3',
        question: 'Which item MUST be excluded when calculating National Income by the Income Method to avoid Double Counting?',
        options: [
          'Factory workers’ monthly salaries',
          'Company profits',
          'Old-age pensions and student bursaries (transfer payments)',
          'Landlords’ rental income',
        ],
        correctIndex: 2,
        explanation: 'Transfer payments redistribute existing income without rewarding current productive output.',
      },
      {
        id: '5-2-4-q4',
        question: 'How do you convert Net National Product at Market Prices (NNPmp) to National Income at Factor Cost (NI)?',
        options: [
          'Add Indirect Taxes and subtract Subsidies',
          'Subtract Indirect Taxes and add Subsidies',
          'Multiply by Total Population',
          'Add Depreciation twice',
        ],
        correctIndex: 1,
        explanation: 'Market prices include indirect taxes (subtract them) and were lowered by subsidies (add them back) to recover factor incomes.',
      },
      {
        id: '5-2-4-q5',
        question: 'Which three items represent WITHDRAWALS (Leakages) from the Circular Flow of National Income?',
        options: [
          'Investment, Exports, Government Spending',
          'Savings, Taxation, Imports',
          'Wages, Rent, Profit',
          'Subsidies, Pensions, Loans',
        ],
        correctIndex: 1,
        explanation: 'Savings (S), Taxation (T), and Imports (M) pull spending out of the domestic income stream.',
      },
      {
        id: '5-2-4-q6',
        question: 'Why does counting the full market value of wheat, flour, AND baked bread distort GDP upward?',
        options: [
          'Bread is an inferior good',
          'Double counting counts intermediate goods (wheat and flour) multiple times inside final bread',
          'Imports were omitted',
          'Inflation was negative',
        ],
        correctIndex: 1,
        explanation: 'Final bread’s price already embeds the value of wheat and flour; count only final sales or stage-by-stage value added.',
      },
      {
        id: '5-2-4-q7',
        question: 'If National Income doubles from ₦10T to ₦20T while prices double AND population remains constant, what happens to REAL living standards?',
        options: [
          'Real income doubles',
          'Real income remains unchanged because inflation absorbed the entire nominal rise',
          'Real income quadruples',
          'Per capita nominal income halves',
        ],
        correctIndex: 1,
        explanation: 'Doubling prices leaves Real GDP unchanged despite nominal growth.',
      },
      {
        id: '5-2-4-q8',
        question: 'Earnings generated inside Lagos by a foreign-owned telecommunications company belong in:',
        options: [
          'Nigeria’s GDP, because it was produced within Nigeria’s geographic borders',
          'Nigeria’s GNP only',
          'Neither GDP nor GNP anywhere',
          'Transfer payments',
        ],
        correctIndex: 0,
        explanation: 'GDP captures all output produced domestically within national territory regardless of firm nationality.',
      },
    ],
  },
  {
    topicId: '5-2-5',
    readMinutes: 10,
    definitions: [
      {
        term: 'Money: Functions & Barter Limitations',
        definition:
          'Money is anything generally accepted as a medium of exchange and settlement of debts. It solves Barter’s main flaw (double coincidence of wants) by serving four functions: Medium of Exchange, Unit of Account (Measure of Value), Store of Value, and Standard of Deferred Payment.',
      },
      {
        term: 'Commercial Banks & Credit Creation',
        definition:
          'Profit-seeking retail banks accept public deposits and grant loans. Given cash reserve ratio r, initial deposit D creates total potential credit/money = D × (1 / r) — the Deposit Multiplier!',
      },
      {
        term: 'Central Bank (CBN) Monetary Policy Tools',
        definition:
          'The apex non-profit monetary authority acts as Banker to Government, Bankers’ Bank, Lender of Last Resort, and currency issuer—controlling money supply via Open Market Operations (OMO), Bank Rate (MPR), Cash Reserve Ratio (CRR), and Moral Suasion.',
      },
    ],
    bigIdea:
      'Think of Commercial Banks as "money amplifiers" and the Central Bank (CBN) as the "throttle controller"! Every ₦100,000 deposited lets commercial banks lend out a portion repeatedly (1/r), multiplying deposits—so when inflation runs hot, the CBN pulls money OUT by SELLING treasury bills (OMO), RAISING the Bank Rate, and HIKING the Cash Reserve Ratio!',
    sections: [
      {
        title: '1. Commercial Banks vs Central Bank Functions',
        paragraphs: [
          'Never mix up retail banking operations with apex central banking powers:',
        ],
        table: {
          headers: ['Institution', 'Primary Aim', 'Core Functions'],
          rows: [
            ['Commercial Banks (e.g. Zenith, FirstBank, GTBank)', 'Profit maximisation for shareholders', 'Accept demand/savings/fixed deposits; grant loans & overdrafts; discount bills; run cheque/transfer payment clearing'],
            ['Central Bank (e.g. CBN)', 'Price & financial stability (non-profit)', 'Sole legal-tender currency issuer; Banker to Government & Commercial Banks; Lender of Last Resort; manages external reserves & Monetary Policy'],
            ['Development & Merchant Banks', 'Long-term industrial/agricultural/wholesale finance', 'Provide medium/long-term capital (e.g. Bank of Industry, Bank of Agriculture) unlike short-term commercial lending'],
          ],
        },
      },
      {
        title: '2. Credit Creation Multiplier & Money Supply (M₁ vs M₂)',
        paragraphs: [
          'Learn how to calculate maximum credit expansion and classify narrow vs broad money:',
        ],
        equation: 'Total Deposits Created = Initial Deposit ÷ Cash Reserve Ratio (r)',
        bullets: [
          {
            label: 'Worked Credit Creation Example',
            detail: 'Suppose Cash Reserve Ratio r = 10% (0.10) and someone deposits ₦50,000 cash. Money Multiplier = 1 / 0.10 = 10. Maximum total deposits = ₦50,000 × 10 = ₦500,000 (of which ₦450,000 is newly created bank credit!).',
          },
          {
            label: 'Gresham’s Law',
            detail: '"Bad money drives out good"—if overvalued debased coins and high-silver coins circulate at the same face value, people spend the cheap coins and hoard/melt the precious ones!',
          },
        ],
      },
      {
        title: '3. How Central Bank Contracts vs Expands Credit (OMO Direction!)',
        paragraphs: [
          'Students frequently flip the Buy vs Sell rule in Open Market Operations:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Sell to Siphon Money; Buy to Inject Money!',
          body: '• To FIGHT INFLATION (Contract Money Supply): CBN SELLS government securities (treasury bills) to banks/public → banks hand CASH to CBN → less cash left to lend; AND CBN RAISES Bank Rate & Cash Reserve Ratio!\n• To FIGHT RECESSION (Expand Money Supply): CBN BUYS back securities → pumps CASH into banks; AND LOWERS Bank Rate & Reserve Ratio!',
        },
      },
    ],
    examTraps: [
      'CBN fights inflation by SELLING treasury bills in Open Market Operations (taking cash out), NOT buying them!',
      'Legal tender (fiat paper money) is backed by law and public trust, NOT redeemable in gold—unlike historical commodity money.',
      'Lowering the Cash Reserve Ratio INCREASES banks’ lending multiplier; raising CRR SHRINKS credit creation.',
    ],
    recap: [
      'Money solves barter’s double-coincidence problem via four roles: Medium of exchange, Measure of value, Store of value, Deferred payment.',
      'Desirable money traits: Portability, Divisibility, Durability, Homogeneity, Recognisability, and Relative Scarcity.',
      'Commercial banks create deposit money capped by Cash Reserve Ratio: Multiplier = 1 / r.',
      'Central bank steers credit via OMO, Bank Rate (MPR), Reserve Ratios, Selective Credit Controls, and Moral Suasion.',
    ],
    quiz: [
      {
        id: '5-2-5-q1',
        question: 'Which core function of money directly enables credit purchases, hire purchase, and future loan repayments?',
        options: [
          'Medium of exchange',
          'Standard of deferred payment',
          'Store of physical bulk',
          'Unit of barter',
        ],
        correctIndex: 1,
        explanation: 'A standard of deferred payment lets contracts fix future debt repayments reliably in monetary units.',
      },
      {
        id: '5-2-5-q2',
        question: 'What was the single biggest operational weakness of the Trade-by-Barter system?',
        options: [
          'Lack of Central Bank buildings',
          'Need for a double coincidence of wants (each party must want exact goods the other offers)',
          'Excessive use of paper notes',
          'Digital hacking',
        ],
        correctIndex: 1,
        explanation: 'Finding someone holding what you want who simultaneously wants what you hold makes barter slow and impractical.',
      },
      {
        id: '5-2-5-q3',
        question: 'If the statutory Cash Reserve Ratio (r) is 20% (0.20) and a commercial bank receives a fresh cash deposit of ₦100,000, what is the maximum total deposits the banking system can support?',
        options: ['₦120,000', '₦200,000', '₦500,000', '₦2,000,000'],
        correctIndex: 2,
        explanation: 'Money Multiplier = 1 / 0.20 = 5. Total deposits = ₦100,000 × 5 = ₦500,000.',
      },
      {
        id: '5-2-5-q4',
        question: 'To mop up excess liquidity and curb severe inflation using Open Market Operations (OMO), the Central Bank should:',
        options: [
          'Buy treasury bills from the public and lower interest rates',
          'Sell government treasury bills to commercial banks and the public',
          'Cut the Cash Reserve Ratio to zero',
          'Print unlimited banknotes',
        ],
        correctIndex: 1,
        explanation: 'Selling government securities withdraws cash reserves from commercial banks, tightening credit.',
      },
      {
        id: '5-2-5-q5',
        question: 'What does it mean that the Central Bank acts as "Lender of Last Resort"?',
        options: [
          'It lends directly to every university student',
          'It provides emergency liquidity to solvent commercial banks facing temporary cash runs when no other source can',
          'It cancels all private debts annually',
          'It prints free loans for political parties',
        ],
        correctIndex: 1,
        explanation: 'By advancing emergency funds against sound collateral, the Central Bank prevents banking system panic.',
      },
      {
        id: '5-2-5-q6',
        question: 'Which statement explains Gresham’s Law?',
        options: [
          'Supply always creates its own demand',
          'Bad (overvalued/debased) money drives good (intrinsic-value) money out of circulation',
          'Paper notes last longer than metal coins',
          'Raising reserve ratios doubles inflation',
        ],
        correctIndex: 1,
        explanation: 'People hoard higher-purity coins for melting/saving and pass lower-intrinsic coins in everyday spending.',
      },
      {
        id: '5-2-5-q7',
        question: 'Which characteristic of good money guarantees that a ₦1,000 note buys the exact same face value in Sokoto as in Calabar?',
        options: ['Homogeneity / Uniformity', 'Perishability', 'Bulkiness', 'Unlimited supply'],
        correctIndex: 0,
        explanation: 'Homogeneity means identical units of currency carry uniform quality, appearance, and value everywhere.',
      },
      {
        id: '5-2-5-q8',
        question: 'Unlike commercial banks, why do Development Banks (like the Bank of Industry) focus on long-term financing?',
        options: [
          'They refuse to deal in Naira',
          'Factories and farms need multi-year repayment timelines unsuitable for short-term demand deposits',
          'Commercial banks are banned from lending',
          'They never charge interest',
        ],
        correctIndex: 1,
        explanation: 'Commercial banks hold liquid short-term deposits and prefer short loans, whereas industrial capital projects need patient multi-year credit.',
      },
    ],
  },
  {
    topicId: '5-2-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Inflation',
        definition:
          'A persistent, sustained rise in the GENERAL price level of goods and services across an economy over time—eroding the purchasing power (real value) of money. Measured via the Consumer Price Index (CPI).',
      },
      {
        term: 'Demand-Pull vs Cost-Push Inflation',
        definition:
          'Demand-Pull arises when aggregate spending outstrips productive capacity ("too much money chasing too few goods"). Cost-Push stems from rising production costs (wages, diesel/fuel hikes, imported inputs, naira depreciation) forcing firms to raise prices.',
      },
      {
        term: 'Deflation, Disinflation & Stagflation',
        definition:
          'Deflation = persistent FALL in general prices; Disinflation = slowing DOWN of the inflation rate (e.g. 25% → 14%); Stagflation = toxic combination of STAGNANT growth / high unemployment WITH rising inflation!',
      },
    ],
    bigIdea:
      'One mango stall hiking prices in June is NOT inflation—inflation means prices keep climbing broadly everywhere! If consumers rush shops with extra printed cash, that’s DEMAND-PULL; if diesel prices triple and push transport & bread prices up together, that’s COST-PUSH!',
    sections: [
      {
        title: '1. Major Types of Inflation & Who Wins vs Loses',
        paragraphs: [
          'Recognise the exact causes, redistributive effects, and severity scale of inflation:',
        ],
        table: {
          headers: ['Concept', 'Cause / Meaning', 'Winners vs Losers'],
          rows: [
            ['Creeping vs Galloping vs Hyperinflation', 'Mild (2–4%/yr) vs Rapid (double/triple digits) vs Runaway collapse of money', 'Mild growth can accompany creeping inflation; Hyperinflation destroys savings & trust'],
            ['Demand-Pull Inflation', 'Excess aggregate demand (budget deficits, rapid money supply growth, war spending)', 'Triggered from the BUYER side above full employment'],
            ['Cost-Push Inflation', 'Soaring wages, energy/transport prices, or imported raw-material shocks', 'Triggered from the PRODUCER cost side'],
            ['Debtors vs Creditors', 'Money loses real value between loan date and repayment date', 'DEBTORS WIN (repay in cheaper naira!); CREDITORS & Fixed-Income Pensioners LOSE!'],
          ],
        },
      },
      {
        title: '2. Policy Remedies to Control Inflation',
        paragraphs: [
          'Policymakers fight inflation on three fronts simultaneously:',
        ],
        bullets: [
          {
            label: 'Monetary Policy (Central Bank)',
            detail: 'Raise Bank Rate (MPR) to make borrowing costlier, raise Cash Reserve Ratio (CRR), sell treasury bills via OMO to shrink money supply.',
          },
          {
            label: 'Fiscal Policy (Government Budget)',
            detail: 'Cut non-essential public spending, increase direct taxes to trim disposable demand, and run a BUDGET SURPLUS rather than deficit financing.',
          },
          {
            label: 'Supply-Side / Physical Measures',
            detail: 'Boost local food/industrial production (fix roads, power, storage), remove hoarding bottlenecks, and strengthen agricultural productivity.',
          },
        ],
      },
      {
        title: '3. Watch Out for Disinflation vs Deflation & Debtors vs Creditors!',
        paragraphs: [
          'Keep these two classic exam traps crystal clear:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Guaranteed Exam Question Traps!',
          body: '1. DISINFLATION means prices are still rising, just SLOWER (e.g. inflation cools from 28% to 16%). DEFLATION means prices are actually FALLING (negative inflation, e.g. −3%)!\n2. Unanticipated inflation HELPS BORROWERS (debtors) and HURTS LENDERS (creditors) and fixed-pension retirees—because the fixed sum repaid buys far less real goods than when lent!',
        },
      },
    ],
    examTraps: [
      'A one-time seasonal spike in yam prices alone is NOT inflation—inflation is a SUSTAINED general rise measured by CPI.',
      'During inflation, DEBTORS gain and CREDITORS (lenders) lose; during deflation, creditors gain and debtors lose.',
      'Stagflation combines high inflation with stagnant output and high unemployment.',
    ],
    recap: [
      'Inflation is a persistent broad rise in general price levels, cutting purchasing power of money.',
      'Demand-pull comes from excess aggregate spending; Cost-push comes from rising production input costs.',
      'Fixed-income earners and creditors lose during inflation; debtors and real-asset owners gain.',
      'Control uses tight monetary policy (higher rates, OMO sales), fiscal contraction (budget surplus), and higher domestic supply.',
    ],
    quiz: [
      {
        id: '5-2-6-q1',
        question: 'Which scenario strictly illustrates COST-PUSH inflation?',
        options: [
          'Central bank doubles cash handouts before an election',
          'A sharp hike in diesel fuel and imported spare parts forces factories and haulage firms to raise retail prices',
          'Consumers suddenly spend all bank savings on holiday trips',
          'Bumper harvest lowers garri prices by 40%',
        ],
        correctIndex: 1,
        explanation: 'Rising production and energy input costs pass through into higher final prices from the supply side (cost-push).',
      },
      {
        id: '5-2-6-q2',
        question: 'During a period of rapid unanticipated inflation, which group typically GAINS in real terms?',
        options: [
          'Fixed-income civil servants and retired pensioners',
          'Commercial bank depositors holding zero-interest cash',
          'Borrowers (debtors) repaying fixed long-term naira loans',
          'Creditors who lent money at low fixed interest',
        ],
        correctIndex: 2,
        explanation: 'Debtors repay fixed nominal sums using currency worth much less in real purchasing power.',
      },
      {
        id: '5-2-6-q3',
        question: 'If annual inflation drops from 24% last year to 15% this year (still positive), economists call this:',
        options: ['Deflation', 'Disinflation', 'Stagflation', 'Hyperinflation'],
        correctIndex: 1,
        explanation: 'Disinflation is a slowdown in the rate of price increases; prices are still climbing, only more slowly.',
      },
      {
        id: '5-2-6-q4',
        question: 'Which tool is a FISCAL measure (rather than Monetary) used to curb demand-pull inflation?',
        options: [
          'Selling treasury bills via OMO',
          'Raising the Cash Reserve Ratio',
          'Reducing government recurrent expenditure and increasing direct taxation (running a budget surplus)',
          'Increasing the Bank Rate (MPR)',
        ],
        correctIndex: 2,
        explanation: 'Fiscal policy uses government taxation and public spending decisions, whereas OMO/MPR/CRR belong to Central Bank monetary policy.',
      },
      {
        id: '5-2-6-q5',
        question: 'What is "Stagflation"?',
        options: [
          'Falling prices paired with booming full employment',
          'Simultaneous stagnant economic growth/high unemployment AND high inflation',
          'Zero population growth',
          'Exchange rate stability',
        ],
        correctIndex: 1,
        explanation: 'Stagflation combines economic stagnation + inflation (commonly triggered by severe cost-push supply shocks).',
      },
      {
        id: '5-2-6-q6',
        question: 'Which official statistical index is commonly used to measure consumer inflation rates?',
        options: ['Gini Coefficient', 'Consumer Price Index (CPI)', 'Liquidity Ratio', 'Dependency Ratio'],
        correctIndex: 1,
        explanation: 'The Consumer Price Index tracks changes in the cost of a representative household basket of goods and services.',
      },
      {
        id: '5-2-6-q7',
        question: 'Why does Hyperinflation destroy a currency’s ability to serve as a Store of Value?',
        options: [
          'Coins become heavier',
          'Prices soar daily so cash loses purchasing power rapidly, driving citizens to barter or foreign currency',
          'Banks close on Sundays',
          'Exports automatically quadruple',
        ],
        correctIndex: 1,
        explanation: 'Runaway price explosions erode the real value of saved banknotes almost immediately.',
      },
      {
        id: '5-2-6-q8',
        question: 'Why is boosting local agricultural output and transport infrastructure a vital long-run remedy for inflation?',
        options: [
          'It cuts money demand to zero',
          'Increasing domestic supply expands real output so more goods meet existing demand, lowering price pressure',
          'It causes stagflation',
          'It doubles indirect taxes',
        ],
        correctIndex: 1,
        explanation: 'Expanding productive supply directly remedies "too few goods" chasing money.',
      },
    ],
  },
];
