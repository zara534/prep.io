import { TopicLesson } from './types';

export const AGRIC_SS3: TopicLesson[] = [
  {
    topicId: '8-3-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Agricultural Economics',
        definition:
          'The application of economic principles (scarcity, choice, opportunity cost, demand/supply, diminishing returns, and factor-product analysis) to agricultural production, resource allocation, pricing, and rural income.',
      },
      {
        term: 'Law of Diminishing Marginal Returns',
        definition:
          'As successive equal units of a variable input (e.g., bags of NPK fertilizer or extra casual labourers) are added onto a fixed input (e.g., 1 hectare of maize land), Total Output (TP) eventually rises at a slower rate—so Marginal Product (MP) falls and can even turn negative!',
      },
      {
        term: 'Agricultural Finance & Credit (Sources & Collateral)',
        definition:
          'Farm credit provides borrowed capital for seeds, tractors, and storage—sourced formally (NACRDB / Bank of Agriculture, Commercial Banks, Microfinance Banks, NIRSAL) or informally (Cooperatives, Esusu/Ajo thrift groups, relatives, money-lenders) alongside agricultural subsidies.',
      },
    ],
    bigIdea:
      'Wait—if 1 bag of Urea fertilizer adds +500 kg of maize on your 1-hectare plot, should you just dump 100 bags of Urea to get 50 tonnes? NO! By bag #5, Marginal Product drops; by bag #8, toxic fertilizer salt BURNS the maize roots and yield actually FALLS! That is the Law of Diminishing Returns in action—meaning profit-maximizing farmers compare Marginal Cost vs Marginal Revenue instead of chasing blind maximum yield!',
    sections: [
      {
        title: '1. Four Factors of Agricultural Production & Diminishing Returns Stages',
        paragraphs: [
          'Connect core economic concepts directly to farm inputs, production stages, and credit sources:',
        ],
        table: {
          headers: ['Production Factor / Concept', 'Farm Example & Reward', 'Economic Significance'],
          rows: [
            ['Land', 'Soil, water, natural vegetation — Reward: RENT', 'Fixed in total supply, immobile, depreciates if eroded without care'],
            ['Labour', 'Family, hired casual & skilled agronomists — Reward: WAGES / SALARIES', 'Mobile human effort; rural-urban youth drift creates peak-season farm labour scarcity'],
            ['Capital', 'Fixed (tractors, barns, dams) & Working/Circulating (seeds, feed, fuel) — Reward: INTEREST', 'Determines farm scale & technology adoption'],
            ['Management (Entrepreneurship)', 'Farm planner/owner coordinating risks & records — Reward: PROFIT (or Loss!)', 'Decides WHAT, HOW, WHEN, and HOW MUCH to produce'],
            ['3 Stages of Production', 'Stage I (MP rising → AP peak); Stage II (MP positive yet falling → Rational zone!); Stage III (MP < 0, TP drops!)', 'A rational farmer operates strictly inside STAGE II where every added input still boosts total output profitably'],
          ],
        },
      },
      {
        title: '2. Agricultural Credit, Subsidies & Price Instability in Farming',
        paragraphs: [
          'Understand why agricultural prices swing wildly—and why banks hesitate lending to smallholders:',
        ],
        bullets: [
          {
            label: 'Why Banks Hesitate to Lend to Farmers',
            detail: '1) Weather/pest uncertainty (drought, floods, locusts); 2) Lack of titled land Certificates of Occupancy (collateral); 3) Long gestation lags (cocoa takes 4–5 years to fruit!); 4) High default rates if borrowers divert farm loans into weddings/funerals!',
          },
          {
            label: 'Agricultural Subsidies vs Credit',
            detail: 'Credit is a repayable LOAN (with interest, e.g., Bank of Agriculture / ACGSF guarantee); Subsidy is a NON-REPAYABLE government grant/discount lowering input price (e.g., subsidized fertilizer or tractor hiring)!',
          },
          {
            label: 'Demand/Supply Cobweb Instability',
            detail: 'Biological lag means high tomato prices this year lure ALL farmers into planting tomatoes next year → glut crashes prices → everyone abandons tomatoes → shortage spikes prices again!',
          },
        ],
      },
      {
        title: '3. Notice Fixed Capital vs Working Capital & Subsidy vs Credit!',
        paragraphs: [
          'WAEC objective exams swap these pairs routinely:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Critical Agric-Econ Pairs!',
          body: '• FIXED CAPITAL: Long-lived durable assets NOT used up in one cycle (tractors, silos, farm buildings, boreholes). WORKING / CIRCULATING CAPITAL: Assets consumed in one single production cycle (fertilizer, feed, seeds, diesel, casual wages)!\n• CREDIT must be REPAID with interest; SUBSIDY is non-repayable government cost support!',
        },
      },
    ],
    examTraps: [
      'A rational commercial farmer operates exclusively in STAGE II of production (between maximum Average Product and maximum Total Product where Marginal Product is positive yet declining)—NEVER Stage III where Marginal Product becomes negative!',
      'Agricultural Credit is a repayable loan; an Agricultural Subsidy is non-repayable government assistance lowering input costs.',
      'Elasticity of demand for staple foods (garri, yam, rice) is typically INELASTIC because people must eat daily even when prices rise slightly.',
    ],
    recap: [
      'Agricultural economics applies scarcity, opportunity cost, demand/supply, and diminishing returns to allocate land, labour, capital, and management.',
      'Diminishing marginal returns split output into three stages; rational farmers produce inside Stage II.',
      'Fixed capital endures across seasons (tractors, barns), while working capital exhausts in one cycle (seeds, feeds, agrochemicals).',
      'Bank of Agriculture (BOA), cooperatives, and credit guarantee schemes address smallholder collateral and risk barriers.',
    ],
    quiz: [
      {
        id: '8-3-0-q1',
        question: 'If a maize farmer keeps adding extra bags of NPK onto a fixed 1-hectare plot until Marginal Product turns negative and Total Harvest drops, which economic law is demonstrated?',
        options: [
          'Law of Comparative Advantage',
          'Law of Diminishing Marginal Returns (Stage III)',
          'Say’s Law of Markets',
          'Gresham’s Law',
        ],
        correctIndex: 1,
        explanation: 'Adding variable inputs past a fixed factor’s capacity causes diminishing marginal returns and eventual negative marginal product.',
      },
      {
        id: '8-3-0-q2',
        question: 'Which item represents "Working / Circulating Capital" on a poultry farm rather than Fixed Capital?',
        options: [
          'Concrete battery-cage building',
          'Day-old chicks, compounded feed bags, vaccines, and electricity bills used up in one batch',
          'Borehole water tank',
          'Delivery pickup truck',
        ],
        correctIndex: 1,
        explanation: 'Working capital is consumed during a single production cycle; fixed capital lasts across multiple years.',
      },
      {
        id: '8-3-0-q3',
        question: 'What distinguishes an Agricultural Subsidy from Agricultural Credit?',
        options: [
          'Credit is free money; subsidy must be repaid with 25% interest',
          'Credit is a loan that must be repaid (usually with interest), whereas a subsidy is a non-repayable government grant/discount on inputs',
          'Only commercial banks give subsidies',
          'Subsidies exist only for cocoa exports',
        ],
        correctIndex: 1,
        explanation: 'Subsidies permanently lower farmer input costs without repayment; credit creates a debt obligation.',
      },
      {
        id: '8-3-0-q4',
        question: 'Which specialist Nigerian development bank was established primarily to provide affordable agricultural loans to farmers and cooperatives?',
        options: [
          'Bank of Agriculture (BOA, formerly NACRDB)',
          'Securities and Exchange Commission',
          'Federal Mortgage Bank only',
          'INEC',
        ],
        correctIndex: 0,
        explanation: 'Bank of Agriculture (BOA) specializes in agricultural and rural development credit.',
      },
      {
        id: '8-3-0-q5',
        question: 'Why is commercial bank interest often high and lending scarce for rural smallholder farmers?',
        options: [
          'Farmers grow money too fast',
          'High weather/pest risk, lack of formal titled land collateral (C of O), long gestation lag, and loan-diversion defaults',
          'Commercial banks are banned from rural towns',
          'Food demand is zero',
        ],
        correctIndex: 1,
        explanation: 'Uninsured climate risk and untitled farmland make smallholders high-risk borrowers for ordinary banks.',
      },
      {
        id: '8-3-0-q6',
        question: 'What is the factor reward earned by Management / Entrepreneurship when farm decisions succeed?',
        options: ['Rent', 'Wages', 'Interest', 'Profit'],
        correctIndex: 3,
        explanation: 'Land earns Rent; Labour earns Wages; Capital earns Interest; Management bears risk and earns Profit (or Loss).',
      },
      {
        id: '8-3-0-q7',
        question: 'In which production stage should a rational farmer operate along a variable-input curve?',
        options: [
          'Stage I only',
          'Stage II (after AP peaks up to where MP reaches zero at maximum TP)',
          'Stage III where MP is negative',
          'Stage zero',
        ],
        correctIndex: 1,
        explanation: 'Stage II is the rational economic zone where optimal marginal revenue meets marginal cost.',
      },
      {
        id: '8-3-0-q8',
        question: 'What causes the classic "Cobweb" price cycle in perishable crops like tomatoes and peppers?',
        options: [
          'Spider infestations inside silos',
          'Biological production lags: high prices one year tempt excessive planting next year, creating gluts that crash prices',
          'Constant steady rainfall all year',
          'Government price floors',
        ],
        correctIndex: 1,
        explanation: 'Farmers base next season’s planting on current prices, overshooting equilibrium back and forth.',
      },
    ],
  },
  {
    topicId: '8-3-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Farm Management',
        definition:
          'The systematic decision-making process of planning, organizing, directing, and controlling scarce farm resources (land, labour, capital, time) to achieve continuous high productivity and maximum sustainable net profit.',
      },
      {
        term: 'Farm Stead & Enterprise Selection',
        definition:
          'Farmstead is the central homestead housing barns, machinery sheds, stores, livestock pens, and dwelling—planned carefully for slope/drainage, wind direction (pens downwind of home!), water access, and theft security.',
      },
      {
        term: 'Farm Budgeting (Partial vs Complete) & Risk Management',
        definition:
          'Partial budgeting evaluates a small change inside an existing farm (e.g., swapping hand-weeding for herbicide); Complete budgeting estimates total costs and returns for a brand-new or fully overhauled farm. Risk tools include crop diversification, agricultural insurance (NAIC), irrigation, and forward contracts.',
      },
    ],
    bigIdea:
      'Imagine putting a smelly piggery UPWIND right beside your farmhouse bedroom, and planting rice at the dry rocky hilltop while putting cashew trees inside a flooded valley swamp! Everything collapses before day one! Good Farm Management thinks like a master chess player: place pens DOWNWIND, build sheds on well-drained gently sloping ground away from flood plains, diversify enterprises (never put 100% money in one crop!), and insure farms through NAIC (Nigerian Agricultural Insurance Corporation)!',
    sections: [
      {
        title: '1. Core Functions, Farmstead Siting Rules & Enterprise Diversification',
        paragraphs: [
          'Review every decision rule a smart farm manager follows before and during production:',
        ],
        table: {
          headers: ['Management Area', 'Golden Planning Rule', 'Reason / Practical Benefit'],
          rows: [
            ['Farmstead Location', 'Well-drained gentle slope (elevated slightly), accessible road, reliable water, central to paddocks', 'Prevents flooding, cuts daily transport fatigue, simplifies supervision'],
            ['Livestock Pen Placement', 'Build piggery/poultry pens DOWNWIND from residential house & offices', 'Carries ammonia/faecal odours and flies AWAY from family living space'],
            ['Partial vs Complete Budget', 'Partial: tests marginal enterprise tweak (extra cost vs extra return). Complete: whole-farm plan', 'Saves time when only modifying one technique (e.g., buying vs hiring tractor)'],
            ['Risk & Uncertainty Tools', 'Diversification (mixed farming), Irrigation, Crop Insurance (NAIC), Contract Farming, Flexible buildings', 'Offsets weather, fire, disease, and price crashes on any single enterprise'],
          ],
        },
      },
      {
        title: '2. Distinguishing Risk vs Uncertainty & Evaluating Farm Decisions',
        paragraphs: [
          'Notice how agricultural economists separate measurable Risk from unpredictable Uncertainty:',
        ],
        bullets: [
          {
            label: 'Risk (Calculable Probability — Insurable!)',
            detail: 'Events with historical statistical frequencies (e.g., hailstorm probability, routine livestock mortality, fire loss) that insurers like NAIC can price and cover.',
          },
          {
            label: 'Uncertainty (Unpredictable — Cannot Assign Exact Odds)',
            detail: 'Sudden war, unprecedented global pandemic lockdown, abrupt government import-ban reversal, or brand-new pest invasion—managed via diversification, liquidity reserves, and flexible machinery.',
          },
          {
            label: 'Gross Margin Analysis (Quick Decision Metric)',
            detail: 'Gross Margin = Gross Income (Total Revenue) − Total Variable Costs (seeds, fertilizer, feed, casual labour). Helps compare maize vs cowpea profitability on the same fixed land!',
          },
        ],
      },
      {
        title: '3. Watch Out for Wind Direction & Fixed vs Variable Costs!',
        paragraphs: [
          'Lock down these two reliable farm-management questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Gross Margin Uses VARIABLE Costs Only (Not Fixed Depreciation)!',
          body: '• Gross Margin = Total Revenue − Total VARIABLE Costs (useful when fixed land/tractor rent stays constant whether you plant maize or soybean!).\n• Net Farm Income = Gross Margin − Fixed Costs (depreciation, permanent manager salaries, land rent)!\n• Never build livestock houses upwind of human residences or dump raw manure upstream of your clean drinking/fish pond intake!',
        },
      },
    ],
    examTraps: [
      'A Partial Budget checks ONLY the additional costs and saved/extra revenue of ONE minor change (e.g., replacing hand-harvesting with a hired sheller)—do NOT include unchanged farm rent in a partial budget.',
      'Livestock pens must be sited DOWNWIND and DOWNSTREAM of residential quarters and clean water intakes.',
      'Mixed farming (growing crops + rearing livestock simultaneously on one farm) reduces financial risk AND recycles crop stalks into feed while turning animal dung into free manure!',
    ],
    recap: [
      'Farm management plans, organizes, staffs, coordinates, and evaluates scarce resources to maximize sustainable profit.',
      'Smart farmstead layout places facilities on gentle well-drained central ground with animal pens downwind and away from water intakes.',
      'Partial budgets test small operational tweaks; complete budgets plan entire farms; Gross Margin subtracts variable costs from revenue.',
      'Diversification (mixed farming), irrigation, flexible assets, and NAIC agricultural insurance cushion farm risks.',
    ],
    quiz: [
      {
        id: '8-3-1-q1',
        question: 'Where should poultry houses and piggery pens be positioned relative to the farm manager’s living house and clean water borehole?',
        options: [
          'Directly upwind and upstream of the dwelling',
          'Downwind of the dwelling and safely away/downstream from clean drinking water sources',
          'Inside the middle of the grain warehouse',
          'At the lowest flooded riverbed',
        ],
        correctIndex: 1,
        explanation: 'Downwind placement carries farm odours and flies away from homes while safeguarding clean water supplies.',
      },
      {
        id: '8-3-1-q2',
        question: 'Which budgeting tool should a farmer use to evaluate ONLY whether buying a small maize sheller saves enough labour to justify its cost, leaving all other farm costs unchanged?',
        options: [
          'Complete whole-farm budget',
          'Partial budget',
          'Balance sheet only',
          'Soil profile chart',
        ],
        correctIndex: 1,
        explanation: 'Partial budgeting focuses strictly on added/reduced costs and revenues of a localized operational change.',
      },
      {
        id: '8-3-1-q3',
        question: 'How is "Gross Margin" calculated when comparing two competing arable crop enterprises (e.g., Maize vs Soybean) on existing farmland?',
        options: [
          'Total Variable Cost minus Fixed Cost',
          'Total Revenue (Gross Income) minus Total Variable Costs',
          'Fixed Depreciation plus Cash-in-Hand',
          'Bank Loan divided by Hectares',
        ],
        correctIndex: 1,
        explanation: 'Gross Margin = Gross Output Value − Total Variable Costs (seeds, fertilizer, casual labour).',
      },
      {
        id: '8-3-1-q4',
        question: 'Which strategy best illustrates "Risk Diversification" on a commercial Nigerian farm?',
        options: [
          'Planting 100% of 500 hectares strictly with one single tomato cultivar',
          'Practising Mixed Farming—combining arable crops (maize, cowpea) with poultry/goat enterprises so one failure does not wipe out total income',
          'Eliminating all farm records',
          'Borrowing short-term loans without repayment plans',
        ],
        correctIndex: 1,
        explanation: 'Diversification across enterprises buffers price crashes, disease outbreaks, or single-crop weather failures.',
      },
      {
        id: '8-3-1-q5',
        question: 'Which Nigerian federal parastatal specifically provides subsidized insurance coverage against floods, drought, fire, and livestock diseases?',
        options: [
          'NAIC (Nigerian Agricultural Insurance Corporation)',
          'NAFDAC',
          'EFCC',
          'INEC',
        ],
        correctIndex: 0,
        explanation: 'NAIC absorbs insurable agricultural risks and eases bank loan confidence.',
      },
      {
        id: '8-3-1-q6',
        question: 'What differentiates "Risk" from "Uncertainty" in agricultural economics?',
        options: [
          'Risk has measurable historical probabilities enabling insurance, whereas uncertainty involves unpredictable shocks without calculable odds',
          'Risk only happens in poultry',
          'Uncertainty is easily insured cheaply',
          'Both mean identical profit',
        ],
        correctIndex: 0,
        explanation: 'Measurable frequency characterizes Risk; unknowable shocks (sudden war, policy upheaval) constitute Uncertainty.',
      },
      {
        id: '8-3-1-q7',
        question: 'Which topographic setting is ideal when laying out a permanent Farmstead (dwelling, barn, machinery shed)?',
        options: [
          'Seasonal flood marshland',
          'Gentle well-drained slightly elevated ground with firm foundation and central road access',
          'Vertical rocky cliff',
          'Far outside the farm boundary',
        ],
        correctIndex: 1,
        explanation: 'Good drainage protects stored grain and animal health while central positioning minimizes transport waste.',
      },
      {
        id: '8-3-1-q8',
        question: 'How does "Contract Farming" reduce marketing uncertainty for smallholder growers?',
        options: [
          'Farmers abandon harvest in the bush',
          'An agro-processor agrees in advance to supply inputs and purchase harvest at an agreed quality and price',
          'Farmers pay double tax',
          'It prohibits crop rotation',
        ],
        correctIndex: 1,
        explanation: 'Guaranteed forward off-take contracts stabilize farmer cash flows and improve quality standards.',
      },
    ],
  },
  {
    topicId: '8-3-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Agricultural Extension',
        definition:
          'An informal out-of-school two-way educational and advisory service that carries proven scientific research discoveries (improved seeds, vaccines, spacing) from research institutes to rural farmers AND relays farmers’ practical field problems back to researchers.',
      },
      {
        term: 'Extension Teaching Methods (Individual, Group & Mass)',
        definition:
          'Individual (farm & home visits, office calls — highest trust, costliest reach); Group (Result & Method Demonstrations, field days, workshops — "seeing is believing!"); Mass Media (radio, TV, posters, extension bulletins, SMS/mobile — widest reach, lowest cost per farmer).',
      },
      {
        term: 'Adoption Curve & Adopter Categories',
        definition:
          'Farmers adopt new innovations at different speeds: Innovators (~2.5%, bold experimenters) → Early Adopters (~13.5%, respected opinion leaders!) → Early Majority (~34%) → Late Majority (~34%) → Laggards (~16%, traditionalists waiting longest).',
      },
    ],
    bigIdea:
      'Imagine scientists inside IITA Ibadan invent a cassava stem giving 3× normal yield—if farmers keep planting old weak stems because nobody explained or showed them, that invention gathers dust in a lab! Agricultural Extension Agents are the bridge builders: they don’t command farmers like policemen—they persuade respectfully using local languages, radio jingles, and live farm demonstrations ("Method Demo" shows HOW to do it; "Result Demo" proves IT WORKS side-by-side)!',
    sections: [
      {
        title: '1. Three Extension Method Categories & Result vs Method Demo',
        paragraphs: [
          'Compare reach, persuasion strength, and exact use cases of every extension teaching channel:',
        ],
        table: {
          headers: ['Extension Category / Tool', 'Core Channels', 'Strengths vs Limitations'],
          rows: [
            ['Individual Methods', 'Farm & home visits, personal phone/office calls', 'Tailored trust for shy/specific farm issues; VERY slow & expensive per farmer'],
            ['Group Methods', 'Method Demonstration, Result Demonstration, Agricultural Shows, Field Days', 'Peer learning & "seeing is believing"; strong persuasion without individual cost'],
            ['Mass Media Methods', 'Local-language Radio/TV, Leaflets, Posters, SMS/Apps', 'Reaches tens of thousands rapidly & cheaply (awareness stage); lacks two-way hands-on feedback'],
            ['Method Demo vs Result Demo', 'Method: shows STEP-BY-STEP HOW (e.g., how to vaccinate or calibrate sprayer). Result: side-by-side plot over months proving improved seed beats local seed!', 'Method takes minutes/hours; Result spans a full growing season!'],
          ],
        },
      },
      {
        title: '2. Nigeria’s Research–Extension Linkage (ADPs & Institutes) + Adopter Types',
        paragraphs: [
          'Trace how innovations travel from labs to villages via Nigeria’s Agricultural Development Programmes (ADPs):',
        ],
        bullets: [
          {
            label: 'Key Research Institutes Feeding Nigerian Extension',
            detail: 'IITA (Ibadan — tropical food crops: cassava, maize, cowpea, yam), CRIN (Cocoa), NIFOR (Oil Palm), NRCRI (Umudike — root crops), NVRI (Vom — animal vaccines), NIHORT (Fruits/Vegetables). State ADPs deploy Village Extension Agents (VEAs) via Training & Visit (T&V)!',
          },
          {
            label: 'Five Innovation-Decision Stages & Adopter Groups',
            detail: 'Awareness → Interest → Evaluation → Trial → Adoption (or Rejection). Opinion-leader Early Adopters convince neighbours far faster than external strangers!',
          },
          {
            label: 'Qualities of an Effective Extension Agent',
            detail: 'Technical mastery, fluency in farmers’ local language & cultural respect, patience/humility (listens first!), honesty, and strong communication skills.',
          },
        ],
      },
      {
        title: '3. Watch Out for Method Demonstration vs Result Demonstration!',
        paragraphs: [
          'This single contrast appears repeatedly in WAEC Agricultural Science papers:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Method Demo ("HOW to do it") vs Result Demo ("PROVES it works")!',
          body: '• METHOD DEMONSTRATION: A short live teaching session demonstrating step-by-step technique ("Watch how to mix herbicide safely or trim hooves")—focuses on SKILL!\n• RESULT DEMONSTRATION: Conducted on a farmer’s actual plot across an entire season comparing New Improved Hybrid vs Traditional Seed side-by-side—focuses on PROOF OF YIELD!',
        },
      },
    ],
    examTraps: [
      'Agricultural Extension is strictly a TWO-WAY street: not only teaching research results to farmers, but carrying farmer field bottlenecks back to research scientists!',
      'Extension agents MUST NOT bully, arrest, or fine conservative "Laggards"—extension relies entirely on voluntary persuasion, proof, and education.',
      'Rural Radio in local languages remains the highest-reach Mass Media tool for creating initial Awareness across scattered farming villages.',
    ],
    recap: [
      'Agricultural extension bridges research institutes (IITA, CRIN, NIFOR, NVRI) and farmers through voluntary out-of-school education.',
      'Methods span Individual (high trust, narrow reach), Group (demonstrations/field days), and Mass Media (wide rapid awareness).',
      'Method demonstrations teach step-by-step skills; Result demonstrations prove field superiority across a growing season.',
      'Farmers adopt along Innovators → Early Adopters → Early Majority → Late Majority → Laggards, requiring empathetic culturally fluent agents.',
    ],
    quiz: [
      {
        id: '8-3-2-q1',
        question: 'Why is Agricultural Extension accurately described as a "two-way educational process"?',
        options: [
          'Agents collect taxes going in and crops coming out',
          'It conveys scientific research innovations to farmers AND feeds farmers’ practical field problems back to researchers',
          'Only universities speak while farmers stay silent',
          'It operates strictly on Mondays and Fridays',
        ],
        correctIndex: 1,
        explanation: 'Feedback from real farms keeps research institutes solving authentic practical bottlenecks.',
      },
      {
        id: '8-3-2-q2',
        question: 'How does a "Method Demonstration" differ from a "Result Demonstration"?',
        options: [
          'Method demo teaches step-by-step how to carry out a farm skill in a short session, whereas Result demo compares new vs old practices on real plots across a season to prove superiority',
          'Result demo uses only radio broadcasts',
          'Method demo lasts 5 years',
          'Both mean identical individual home visits',
        ],
        correctIndex: 0,
        explanation: 'Method = teaching HOW-TO skill; Result = long-term proof of YIELD/PROFIT.',
      },
      {
        id: '8-3-2-q3',
        question: 'Which Mass Media channel reaches the widest rural farming population quickly and affordably to create initial Awareness of a new cassava variety?',
        options: [
          'Personal home visits to every hut',
          'Local-language Radio broadcasts',
          'Academic peer-reviewed English journals',
          'Individual farm office calls',
        ],
        correctIndex: 1,
        explanation: 'Battery/solar radios in indigenous languages overcome illiteracy and remote road barriers rapidly.',
      },
      {
        id: '8-3-2-q4',
        question: 'Which farmer adopter group serves as the respected local "opinion leaders" that extension agents target early to win community trust?',
        options: ['Laggards', 'Early Adopters', 'Non-farmers', 'Urban exporters'],
        correctIndex: 1,
        explanation: 'Respected Early Adopters bridge bold Innovators and cautious neighbours.',
      },
      {
        id: '8-3-2-q5',
        question: 'Which international research institute headquartered in Ibadan, Nigeria leads tropical breakthroughs in Cassava, Yam, Maize, and Cowpea?',
        options: [
          'NVRI (Vom)',
          'IITA (International Institute of Tropical Agriculture)',
          'NIFOR (Benin)',
          'CRIN (Ibadan)',
        ],
        correctIndex: 1,
        explanation: 'IITA focuses on sub-Saharan staple food crops; CRIN handles Cocoa, NIFOR Oil Palm, and NVRI Veterinary Vaccines.',
      },
      {
        id: '8-3-2-q6',
        question: 'Which personal quality makes an Agricultural Extension Agent fail quickly in rural villages despite having a First-Class university degree?',
        options: [
          'Speaking the local language politely',
          'Arrogantly looking down on indigenous farmers’ knowledge instead of listening humbly and respecting local culture',
          'Organizing field days',
          'Demonstrating hand tools clearly',
        ],
        correctIndex: 1,
        explanation: 'Voluntary adult adoption collapses immediately if farmers feel disrespected or lectured condescendingly.',
      },
      {
        id: '8-3-2-q7',
        question: 'Which group extension method brings competing farmers together publicly to display prize yams, livestock, and new machinery?',
        options: ['Farm & Home Visit', 'Agricultural Show / Trade Fair', 'Private Phone Call', 'Soil pH Test'],
        correctIndex: 1,
        explanation: 'Agricultural Shows celebrate excellence, spark healthy pride, and expose farmers to suppliers and improved breeds.',
      },
      {
        id: '8-3-2-q8',
        question: 'What is the correct psychological sequence of an individual farmer’s Innovation-Decision process?',
        options: [
          'Adoption → Trial → Awareness',
          'Awareness → Interest → Evaluation → Trial → Adoption',
          'Rejection → Interest → Awareness',
          'Trial → Awareness → Interest',
        ],
        correctIndex: 1,
        explanation: 'Farmers hear of a practice (Awareness), get curious (Interest), weigh pros/cons (Evaluation), test small-scale (Trial), then adopt fully.',
      },
    ],
  },
  {
    topicId: '8-3-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Agricultural Marketing',
        definition:
          'All business activities involved in moving agricultural produce smoothly from the farm gate to the final consumer—including assembling, grading/standardization, processing, packaging, storage, transportation, risk-bearing, financing, and buying/selling.',
      },
      {
        term: 'Marketing Channels & Middlemen (Wholesalers, Retailers, Brokers)',
        definition:
          'Pathways goods follow from producer to consumer (Direct Farm-to-Consumer vs Indirect through Local Assemblers, Commission Agents, Wholesalers, and Retailers). Middlemen add real place/time/form utility, yet excessive speculative middlemen widen price margins!',
      },
      {
        term: 'Problems of Agricultural Produce Marketing in West Africa',
        definition:
          'Perishability & bulkiness, lack of uniform weights/measures ("mudu/paint-rubber" inconsistencies!), terrible rural feeder roads, inadequate cold/silo storage, fragmented tiny harvests, poor market price information, and hoarding.',
      },
    ],
    bigIdea:
      'Think Marketing just means hawking baskets of tomatoes by the roadside? No! Selling at the farm gate IS the smallest slice—true Agricultural Marketing creates FOUR utilities: 1) Form Utility (turning raw cassava into bagged garri/starch); 2) Time Utility (storing dry maize safely in silos from cheap harvest season into high-price dry season); 3) Place Utility (transporting Kano onions and Benue yams to Lagos supermarkets); and 4) Possession Utility (transferring ownership cleanly via honest grading and sales)!',
    sections: [
      {
        title: '1. Core Functions & Challenges of Agricultural Marketing',
        paragraphs: [
          'Classify agricultural marketing functions and why perishable bulky produce suffers steep price gaps between farm gate and city:',
        ],
        table: {
          headers: ['Marketing Function', 'What Happens & Utility Created', 'Key West African Bottleneck'],
          rows: [
            ['Assembling / Bulking', 'Gathering small scattered bags from dozens of rural plots into full lorry-loads', 'Tiny scattered farms force high transport & middleman collection fees'],
            ['Grading & Standardization', 'Sorting by size, ripeness, moisture (<12%), and weight (kg)', 'Use of irregular local tins/mudus instead of calibrated scales fuels cheating'],
            ['Processing & Packaging', 'Milling rice, pressing oil palm, fermenting cocoa, bagging/tinning (Form Utility)', 'Erratic electricity forces small processors onto costly diesel generators'],
            ['Storage & Warehousing', 'Cold rooms, hermetic bags, silos holding harvest across off-seasons (Time Utility)', 'Massive post-harvest rot of fresh tomatoes, plantains, and yams'],
            ['Transportation & Price Info', 'Trucking from rural farms to urban markets (Place Utility)', 'Muddy feeder roads trap food; farmers lack live city price data and sell cheap!'],
          ],
        },
      },
      {
        title: '2. Role of Middlemen & How Farmers Cut Unfair Exploitation',
        paragraphs: [
          'Evaluate middlemen fairly—neither praising blind profiteering nor ignoring real services:',
        ],
        bullets: [
          {
            label: 'Genuine Services Middlemen Perform',
            detail: 'Provide immediate cash to needy farmers at farm gate, bear spoilage/transit risk, bulk tiny harvests into truckloads, store produce, and link distant urban buyers.',
          },
          {
            label: 'Criticisms / Exploitation by Excess Middlemen',
            detail: 'Hoarding to create artificial scarcity, colluding to depress farm-gate prices ("price-fixing"), and using deceptive local measures ("overfilled buying mudu vs dented selling mudu").',
          },
          {
            label: 'Remedies Strengthening Farmers’ Marketing Power',
            detail: 'Forming Marketing Cooperatives to bulk and sell directly, Commodity Exchanges (e.g., AFEX/NCX), cold-chain hubs, rural feeder roads, and digital SMS/app market-price boards.',
          },
        ],
      },
      {
        title: '3. Remember the Difference Between Grading and Bulking!',
        paragraphs: [
          'Keep these exact marketing vocabulary definitions crystal clear:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Four Utilities of Marketing: Form · Place · Time · Possession!',
          body: '• PROCESSING gives FORM utility (cocoa beans → chocolate powder).\n• TRANSPORT gives PLACE utility (Benue yam → Port Harcourt market).\n• STORAGE gives TIME utility (October maize → May dry-season sale).\n• BUYING & SELLING gives POSSESSION utility (farmer → buyer).\n• GRADING sorts uniform quality/size classes so distant buyers can trade sight-unseen via Commodity Exchanges!',
        },
      },
    ],
    examTraps: [
      'Abolishing ALL middlemen instantly does NOT automatically lower prices—somebody still has to fund assembly trucks, storage warehouses, and transit risk (which Marketing Cooperatives do collectively!).',
      'Standardizing weights (kilograms instead of deceptive variable "mudu" bowls) protects BOTH honest farmers and retail shoppers.',
      'Agricultural produce typically shows wide farm-to-retail price spread because raw produce is bulky (high haulage cost per Naira) and highly perishable.',
    ],
    recap: [
      'Agricultural marketing moves farm produce to consumers through assembling, grading, processing, packaging, storage, transport, risk-bearing, and selling.',
      'It creates Form, Place, Time, and Possession utilities.',
      'West African marketing suffers from poor rural roads, lack of cold/silo storage, non-standardized weights, perishability, and exploitative middleman rings.',
      'Marketing cooperatives, commodity exchanges, rural road networks, and affordable processing strengthen farmer earnings.',
    ],
    quiz: [
      {
        id: '8-3-3-q1',
        question: 'Which economic utility is created specifically by storing dried maize in silos during October harvest glut to sell during dry-season scarcity in May?',
        options: ['Form utility', 'Place utility', 'Time utility', 'Possession utility'],
        correctIndex: 2,
        explanation: 'Storage preserves goods across time until consumer demand and scarcity peak (Time Utility).',
      },
      {
        id: '8-3-3-q2',
        question: 'What marketing function ensures that bags of cocoa or rice are sorted into uniform moisture, size, and purity classes so buyers can bid fairly without opening every bag?',
        options: ['Hoarding', 'Grading and Standardization', 'Bush clearing', 'Broadcasting'],
        correctIndex: 1,
        explanation: 'Uniform grading builds buyer confidence, commands premium export prices, and speeds commodity trading.',
      },
      {
        id: '8-3-3-q3',
        question: 'Why are perishable crops like fresh tomatoes often cheaper at rural farm gates yet five times costlier in Lagos markets?',
        options: [
          'Tomatoes gain gold weight during travel',
          'Poor rural feeder roads, lack of refrigerated crates, high transit spoilage, and multiple middlemen raise delivery costs drastically',
          'Urban shoppers refuse fresh food',
          'Farmers refuse to sell directly to cooperatives',
        ],
        correctIndex: 1,
        explanation: 'High spoilage losses in bumpy baskets and poor transport drive steep farm-to-retail markups.',
      },
      {
        id: '8-3-3-q4',
        question: 'Which legitimate service do ethical agricultural wholesalers/assemblers provide in rural communities?',
        options: [
          'Destroying farm bridges',
          'Assembling small harvests into truckloads, financing transport, and absorbing spoilage risk between farm and city',
          'Printing national currency',
          'Spreading crop pests',
        ],
        correctIndex: 1,
        explanation: 'Without assembly and transport intermediaries, isolated smallholders could not reach distant urban markets individually.',
      },
      {
        id: '8-3-3-q5',
        question: 'How does processing raw cassava into packaged odourless fufu flour or high-quality cassava starch benefit marketing?',
        options: [
          'It creates Form Utility, slashes perishability/bulkiness, extends shelf-life, and raises value-added farmer income',
          'It makes cassava spoil faster',
          'It removes all carbohydrate value',
          'It turns cassava back into fresh roots',
        ],
        correctIndex: 0,
        explanation: 'Processing converts bulky perishable roots into shelf-stable, high-value transportable commodities.',
      },
      {
        id: '8-3-3-q6',
        question: 'What unfair market malpractice occurs when middlemen buy up cheap harvest grain, lock it away, and withhold supply solely to force artificial scarcity spikes?',
        options: ['Grading', 'Hoarding', 'Extension', 'Insurance'],
        correctIndex: 1,
        explanation: 'Speculative hoarding distorts supply deliberately to exploit consumers.',
      },
      {
        id: '8-3-3-q7',
        question: 'Why does using standardized kilogram scales instead of local "mudu" or "olodo" bowls improve agricultural marketing?',
        options: [
          'Bowls look cleaner',
          'Scales prevent deceptive under-weighing/dented tins and establish transparent price comparisons across markets',
          'Kilogram scales cost nothing',
          'Traders can hide weight better',
        ],
        correctIndex: 1,
        explanation: 'Uniform weight units remove cheating and make market price reporting meaningful.',
      },
      {
        id: '8-3-3-q8',
        question: 'Which institution lets smallholders pool harvests to negotiate fairer prices, bypass predatory middlemen, and share storage trucks?',
        options: [
          'Agricultural Marketing Cooperative Society',
          'Secret society',
          'Monopsony hoarding ring',
          'Tax tribunal',
        ],
        correctIndex: 0,
        explanation: 'Collective marketing cooperatives restore bargaining scale and shared transport/storage infrastructure.',
      },
    ],
  },
  {
    topicId: '8-3-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Agricultural Cooperative Society',
        definition:
          'A voluntary, democratically controlled business association formed by farmers pooling resources, purchases, credit, storage, or marketing under shared "One Member, One Vote" ownership to solve problems too big for any single smallholder.',
      },
      {
        term: 'Types of Agricultural Cooperatives',
        definition:
          'Agricultural Producers’ Coop (joint land/tractors/irrigation), Marketing Coop (collective grading, transport & bargaining), Thrift & Credit Coop (low-interest member loans), Consumer/Input-Supply Coop (bulk fertilizer/feed at wholesale discounts), and Multipurpose Coop.',
      },
      {
        term: 'Rochdale Cooperative Principles',
        definition:
          'Open voluntary membership; Democratic control (One Member, One Vote regardless of share capital!); Limited return on shares; Patronage dividend (surplus shared strictly by how much each member USED/SOLD through the coop!); Neutrality & Continuous Member Education.',
      },
    ],
    bigIdea:
      'Think of one lone rice farmer walking into a bank or tractor showroom: "No collateral, no discount—pay full retail price!" Now imagine 80 neighbouring rice farmers forming ONE registered Agricultural Cooperative! Suddenly they rent one combine harvester together, buy 400 bags of NPK straight from the factory at wholesale cost, qualify for Bank of Agriculture group-guaranteed credit, and negotiate straight with city rice mills! Just remember Rochdale’s magic difference from an ordinary company: in a PLC, more shares = more votes; in a Cooperative, every member gets ONE VOTE ONLY!',
    sections: [
      {
        title: '1. Types, Benefits & Contrast with Public Limited Companies',
        paragraphs: [
          'Compare cooperative rules directly with corporate shareholder companies and see why farmer coops succeed or fail:',
        ],
        table: {
          headers: ['Dimension', 'Agricultural Cooperative Society', 'Limited Liability Company (PLC)'],
          rows: [
            ['Primary Goal', 'Mutual service & welfare of members (fair input cost, fair crop price)', 'Maximizing financial dividend per share for external investors'],
            ['Voting Power', 'STRICTLY "One Member, One Vote" regardless of share size!', 'One Share, One Vote (richest shareholder dominates decisions)'],
            ['Profit / Surplus Sharing', 'Patronage Rebate / Bonus proportional to each member’s transactions (sales/savings) with the coop', 'Dividends strictly proportional to capital shares held'],
            ['Key Types in Agric', 'Producer, Marketing, Thrift & Credit, Input-Supply, & Multipurpose Coops', 'Agro-allied corporations & estates'],
          ],
        },
      },
      {
        title: '2. Common Problems Facing Agricultural Cooperatives in Nigeria',
        paragraphs: [
          'Recognize both benefits and practical bottlenecks tested in WAEC essays:',
        ],
        bullets: [
          {
            label: 'Major Challenges',
            detail: 'Illiteracy among rural officers causing sloppy records; embezzlement/corruption by dishonest committee leaders; inadequate working capital; default on member loans; and political interference.',
          },
          {
            label: 'Solutions for Strong Cooperatives',
            detail: 'Compulsory annual auditing by State Cooperative Registrars, member literacy & accounting training, strict loan-recovery discipline, and transparent regular General Meetings.',
          },
        ],
      },
      {
        title: '3. Watch Out for Voting Rule & Dividend Formula!',
        paragraphs: [
          'Never miss this classic Economics/Agric multiple-choice distinction:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'In a Cooperative: Rich Shares ≠ Extra Votes!',
          body: '• Even if Farmer A bought 20 shares in the cooperative and Farmer B bought 1 share, BOTH hold EXACTLY ONE VOTE at the Annual General Meeting ("Democratic Control: One Member, One Vote")!\n• Furthermore, surplus profits ("Patronage Dividend") are distributed primarily according to how much produce each farmer SOLD or BOUGHT through the coop—rewarding active participation!',
        },
      },
    ],
    examTraps: [
      'A Cooperative Society operates on "One Member, One Vote"—NOT proportional to shareholdings!',
      'Multipurpose Agricultural Cooperatives combine credit, bulk input purchasing, tractor sharing, AND crop marketing inside a single community society.',
      'Voluntary open membership (no forced coercion) is a foundational cooperative principle.',
    ],
    recap: [
      'Agricultural cooperatives unite smallholders voluntarily to gain bulk input discounts, group credit, shared machinery, and strong marketing leverage.',
      'Key types include Producer, Marketing, Thrift & Credit, Input-Supply, and Multipurpose cooperatives.',
      'Democratic governance enforces "One Member, One Vote" with patronage rebates tied to member participation.',
      'Strong bookkeeping, honest leadership, member education, and external audits overcome embezzlement and illiteracy risks.',
    ],
    quiz: [
      {
        id: '8-3-4-q1',
        question: 'Which democratic voting rule governs every genuine Agricultural Cooperative Society regardless of how many shares individual members hold?',
        options: [
          'One Naira, One Vote',
          'One Member, One Vote',
          'Only the richest farmer votes',
          'Votes decided by age alone',
        ],
        correctIndex: 1,
        explanation: 'Cooperative democracy ensures equality of voice: every registered member exercises exactly one vote.',
      },
      {
        id: '8-3-4-q2',
        question: 'How is trading surplus ("patronage bonus") primarily distributed among members of a Marketing Cooperative?',
        options: [
          'Donated back to commercial banks',
          'According to the volume of produce/transactions each member actually marketed or bought through the society',
          'Equal cash regardless of zero participation',
          'Kept forever by the Secretary',
        ],
        correctIndex: 1,
        explanation: 'Patronage rebates reward active members proportional to their cooperative business volume.',
      },
      {
        id: '8-3-4-q3',
        question: 'Which cooperative type specializes in pooling members’ regular savings so farmers can access low-interest farm loans without strict bank land collateral?',
        options: [
          'Thrift and Credit Cooperative',
          'Forestry Reserve',
          'Consumer Bakery',
          'Stock Exchange',
        ],
        correctIndex: 0,
        explanation: 'Thrift and Credit Cooperatives mobilize local savings into affordable peer-guaranteed agricultural credit.',
      },
      {
        id: '8-3-4-q4',
        question: 'How do Input-Supply Cooperatives lower fertilizer and seed costs for peasant farmers?',
        options: [
          'By smuggling fake expired chemicals',
          'By pooling orders to purchase bulk quantities straight from manufacturers/wholesalers at steep discounts',
          'By banning NPK completely',
          'By adding middlemen',
        ],
        correctIndex: 1,
        explanation: 'Bulk factory purchasing cuts per-bag retail markups and transport charges.',
      },
      {
        id: '8-3-4-q5',
        question: 'Which common internal weakness most frequently collapses rural Nigerian cooperatives?',
        options: [
          'Too much transparency',
          'Embezzlement by dishonest officials, poor bookkeeping/illiteracy, and member loan defaults',
          'Excessive annual profits',
          'One Member One Vote rule',
        ],
        correctIndex: 1,
        explanation: 'Weak accounting controls and leadership misappropriation erode member trust unless audited strictly.',
      },
      {
        id: '8-3-4-q6',
        question: 'What is a "Multipurpose Agricultural Cooperative"?',
        options: [
          'A society that performs only one minor job',
          'A cooperative combining multiple services—input supply, thrift credit, tractor hiring, and crop marketing—under one umbrella',
          'A private limited oil company',
          'A strictly urban consumer shop',
        ],
        correctIndex: 1,
        explanation: 'Multipurpose coops offer farmers one-stop support from credit and seeds through harvest sale.',
      },
      {
        id: '8-3-4-q7',
        question: 'Which principle distinguishes cooperative membership from mandatory state collectives?',
        options: [
          'Compulsory forced labour',
          'Voluntary and open membership without coercion or political/religious discrimination',
          'Secret initiation oaths',
          'Permanent inheritance lock-in',
        ],
        correctIndex: 1,
        explanation: 'True cooperatives are joined and exited freely by consenting farmers.',
      },
      {
        id: '8-3-4-q8',
        question: 'What external oversight measure helps protect cooperative funds from committee fraud?',
        options: [
          'Banning written receipts',
          'Periodic independent auditing by State Ministry Cooperative Inspectors alongside transparent member training',
          'Never calling General Meetings',
          'Lending cash without documentation',
        ],
        correctIndex: 1,
        explanation: 'Regular audited financial statements and educated members safeguard collective treasuries.',
      },
    ],
  },
  {
    topicId: '8-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Agricultural Policy & Programmes',
        definition:
          'Deliberate government laws, incentives, institutions, and national campaigns designed to attain food self-sufficiency, rural income growth, raw-material supply, and export earnings—notably Nigeria’s OFN (1976), Green Revolution (1980), River Basin Authorities (RBDAs), ADPs, DFRRI, NALDA, and Anchor Borrowers’ Programme.',
      },
      {
        term: 'Price Stabilization Mechanisms (Buffer Stocks, Minimum Price, Marketing Boards)',
        definition:
          'Policy tools smoothing wild harvest price swings: Guaranteed Minimum Price (government buys excess grain at a floor price to protect farmers) and Buffer Stock Silos (buying during surplus harvest, releasing during dry-season scarcity to protect consumers).',
      },
      {
        term: 'Quarantine & Produce Inspection Laws',
        definition:
          'Border/port phytosanitary and veterinary checks (Nigeria Agricultural Quarantine Service — NAQS) preventing foreign plant/animal plagues (e.g., avian flu, exotic fruit flies) from entering—or contaminated Nigerian exports from getting rejected abroad!',
      },
    ],
    bigIdea:
      'Every Nigerian President since the 1970s launched signature farm programmes—and WAEC/JAMB LOVES testing their exact acronyms, years, and missions! Memorize the big landmarks in timeline order: 1) Operation Feed the Nation (OFN — Obasanjo, 1976); 2) Green Revolution (Shagari, 1980); 3) River Basin Development Authorities (RBDAs — irrigation dams!); 4) DFRRI (Babangida, 1986 — rural feeder roads/water); 5) NALDA (1992 — land clearing); 6) Anchor Borrowers’ Programme (CBN, 2015 — smallholder rice/maize outgrower credit)!',
    sections: [
      {
        title: '1. Landmark Nigerian Agricultural Policies & Programmes',
        paragraphs: [
          'Connect each iconic acronym to its exact launch era and primary mandate:',
        ],
        table: {
          headers: ['Programme / Agency', 'Launch Era', 'Core Objective'],
          rows: [
            ['Operation Feed the Nation (OFN)', '1976 (Gen. Obasanjo)', 'Mobilized citizens & students nationwide toward backyard/food-crop self-sufficiency to cut food imports'],
            ['Green Revolution', '1980 (Pres. Shehu Shagari)', 'Accelerated crop/livestock output via tractors, HYV seeds, fertilizers & Agro-Service Centres'],
            ['River Basin Development Authorities (RBDAs)', '1976 / Expanded', 'Constructed dams & large irrigation schemes (Sokoto-Rima, Hadejia-Jama’are, Chad Basin) for dry-season farming'],
            ['ADPs (Agricultural Development Programmes)', '1975 onward (World Bank + States)', 'State-wide extension delivery (T&V), feeder roads, farm service centres & dry-season fadama'],
            ['DFRRI (1986) & NALDA (1992)', '1986 / 1992', 'DFRRI built rural feeder roads, water & electricity; NALDA cleared virgin farm tracts for youth/smallholders'],
            ['ACGSF (1977) & Anchor Borrowers’ (2015)', 'CBN Schemes', 'ACGSF guarantees up to 75% of bank farm loans; Anchor Borrowers links smallholders to large millers/processors ("anchors")'],
          ],
        },
      },
      {
        title: '2. Why Many Government Farm Programmes Underperformed',
        paragraphs: [
          'Analyze recurring implementation failures objectively so you can propose real policy fixes:',
        ],
        bullets: [
          {
            label: 'Policy Inconsistency ("Change Government, Trash Previous Programme!")',
            detail: 'New administrations routinely abandoned half-finished silos, dams, or centres launched by predecessors instead of auditing and improving them.',
          },
          {
            label: 'Hijacking by "Political Farmers" & Input Diversion',
            detail: 'Subsidized fertilizers and tractors went to wealthy urban politicians who resold them at black-market prices instead of genuine rural farmers.',
          },
          {
            label: 'Role of NAQS (Nigeria Agricultural Quarantine Service)',
            detail: 'Inspects imported/exported plants, seeds, livestock, and fish at borders/airports/seaports so destructive foreign diseases stay out and Nigerian exports meet global standards.',
          },
        ],
      },
      {
        title: '3. Watch Out for OFN (1976) vs Green Revolution (1980)!',
        paragraphs: [
          'Keep years, leaders, and primary purposes cleanly separated:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'OFN (1976, Military) → Green Revolution (1980, Civilian)!',
          body: '• OFN (Operation Feed the Nation — 1976): Launched by Obasanjo’s military regime emphasizing popular mass mobilization & school/backyard farming.\n• GREEN REVOLUTION (1980): Launched by President Shagari’s civilian government replacing OFN with mechanized input/credit focus.\n• RBDAs (River Basin Development Authorities): Focused specifically on DAMS & IRRIGATION for year-round cropping!',
        },
      },
    ],
    examTraps: [
      'Operation Feed the Nation (OFN) was launched in 1976 (Obasanjo), while Green Revolution was launched in 1980 (Shagari)—never reverse those two!',
      'DFRRI stands for Directorate of Food, Roads and Rural Infrastructure—specifically targeting rural feeder roads and infrastructure rather than direct grain milling.',
      'Agricultural Quarantine (NAQS) protects domestic farms from imported pests/pathogens at international ports and borders—distinct from NAFDAC (domestic food/drug quality).',
    ],
    recap: [
      'Agricultural policies align pricing, research, infrastructure, credit, and border biosecurity toward food security and export growth.',
      'Key Nigerian programmes include OFN (1976), Green Revolution (1980), RBDAs (irrigation dams), ADPs (state extension), DFRRI (rural roads), NALDA, ACGSF, and Anchor Borrowers.',
      'Guaranteed minimum prices and national strategic grain silos stabilize seasonal price swings.',
      'Long-term policy success requires continuity across administrations, zero diversion to political elites, rural infrastructure, and strict NAQS quarantine.',
    ],
    quiz: [
      {
        id: '8-3-5-q1',
        question: 'Which Nigerian national agricultural mobilization campaign was launched in 1976 by General Olusegun Obasanjo’s administration?',
        options: [
          'Green Revolution',
          'Operation Feed the Nation (OFN)',
          'Anchor Borrowers’ Programme',
          'DFRRI',
        ],
        correctIndex: 1,
        explanation: 'OFN (1976) rallied universities, schools, and citizens nationwide to boost food production.',
      },
      {
        id: '8-3-5-q2',
        question: 'Which specialized institutions were established to harness major dams and rivers for dry-season irrigation farming across Nigeria?',
        options: [
          'Agricultural Quarantine Service (NAQS)',
          'River Basin Development Authorities (RBDAs)',
          'Code of Conduct Bureau',
          'NAFDAC',
        ],
        correctIndex: 1,
        explanation: 'RBDAs (e.g., Sokoto-Rima, Hadejia-Jama’are, Lower Niger, Ogun-Oshun) manage irrigation dams and water basins.',
      },
      {
        id: '8-3-5-q3',
        question: 'What primary mandate does the Nigeria Agricultural Quarantine Service (NAQS) perform at airports, seaports, and land borders?',
        options: [
          'Constructing paved rural highways',
          'Inspecting and certifying imported/exported plants, animals, and aquatic products to block foreign pests and diseases',
          'Issuing bank loans to cooperatives',
          'Setting minimum grain prices',
        ],
        correctIndex: 1,
        explanation: 'Phytosanitary and veterinary quarantine prevents exotic pathogens from devastating national farms.',
      },
      {
        id: '8-3-5-q4',
        question: 'How does a government "Buffer Stock" strategic grain reserve stabilize food prices across seasons?',
        options: [
          'By burning excess maize at harvest',
          'By buying surplus grain during harvest gluts (lifting floor prices) and releasing stored grain during dry-season scarcity (lowering peak prices)',
          'By banning all farms from storing grain',
          'By exporting all rice during famine',
        ],
        correctIndex: 1,
        explanation: 'Strategic reserves protect farmers from harvest crashes and consumers from hungry-season price spikes.',
      },
      {
        id: '8-3-5-q5',
        question: 'Which Nigerian 1986 agency focused specifically on opening rural feeder roads, rural water, and rural electrification to evacuate farm produce?',
        options: [
          'NALDA',
          'DFRRI (Directorate of Food, Roads and Rural Infrastructure)',
          'CRIN',
          'NVRI',
        ],
        correctIndex: 1,
        explanation: 'DFRRI targeted physical rural bottlenecks preventing produce from reaching urban markets.',
      },
      {
        id: '8-3-5-q6',
        question: 'What is the single most destructive governance flaw explaining why promising Nigerian farm programmes often stall after 4–8 years?',
        options: [
          'Too much soil nitrogen',
          'Policy inconsistency/abandonment whenever administrations change, alongside input diversion to "political farmers"',
          'Farmers harvesting crops too quickly',
          'Excessive rural feeder roads',
        ],
        correctIndex: 1,
        explanation: 'Discontinuing functional schemes and corrupt fertilizer/loan diversion waste public agricultural investments.',
      },
      {
        id: '8-3-5-q7',
        question: 'Under the CBN Agricultural Credit Guarantee Scheme Fund (ACGSF), how does government encourage commercial banks to lend to farmers?',
        options: [
          'By forcing banks to give free gifts',
          'By guaranteeing up to 75% of any unrecovered default on approved farm loans, lowering bank risk',
          'By confiscating farmer land immediately',
          'By closing rural bank branches',
        ],
        correctIndex: 1,
        explanation: 'Guaranteeing loan principal reduces commercial lenders’ fear of climate-driven farmer defaults.',
      },
      {
        id: '8-3-5-q8',
        question: 'Which programme replaced OFN in 1980 under President Shehu Shagari’s civilian government?',
        options: ['NALDA', 'The Green Revolution', 'ACGSF', 'Taungya System'],
        correctIndex: 1,
        explanation: 'The Green Revolution (1980) emphasized modern inputs, agro-service centres, and commercial food self-sufficiency.',
      },
    ],
  },
  {
    topicId: '8-3-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Farm Records',
        definition:
          'Systematic written logs of all physical inputs, daily activities, births/deaths, yields, purchases, and cash transactions on a farm—providing factual memory so a farmer knows whether the business is gaining profit or bleeding cash.',
      },
      {
        term: 'Physical Records vs Financial Accounts',
        definition:
          'Physical records track non-monetary operations (Farm Diary, Farm Inventory, Production/Yield Records, Input Records, Breeding/Mortality logs); Financial accounts track money flows (Cashbook, Sales & Purchase Accounts, Balance Sheet / Net Worth Statement, and Profit & Loss Account).',
      },
      {
        term: 'Profit & Loss Account (Income Statement) vs Balance Sheet',
        definition:
          'Profit & Loss compares Total Income + Closing Valuation against Total Expenses + Opening Valuation across a full year (showing Net Profit or Net Loss!); Balance Sheet takes a snapshot of Assets vs Liabilities at ONE date (Net Worth = Total Assets − Total Liabilities).',
      },
    ],
    bigIdea:
      'Think a poultry farmer handling ₦5 million sales every year automatically makes huge profit? Maybe he spent ₦5.3 million on feed, drugs, and diesel and actually LOST ₦300,000 without realizing it until bankruptcy! Farm Records are the dashboard gauges of agribusiness: the Farm Diary tracks daily events, Inventory lists every hoe/pen/bird owned, Depreciation charges wear-and-tear on tractors fairly, and the Profit & Loss Account puts Sales + Closing Stock on the CREDIT (Right) side versus Purchases + Opening Stock on the DEBIT (Left) side!',
    sections: [
      {
        title: '1. Essential Farm Records & Exact Accounting Layout',
        paragraphs: [
          'Master both descriptive record types and WAEC’s exact Profit & Loss / Balance Sheet formulas:',
        ],
        table: {
          headers: ['Record / Account', 'What It Records', 'Key Formula / Purpose'],
          rows: [
            ['Farm Diary', 'Daily log of weather, labour attendance, spraying dates, births, mortalities, visitors', 'Reference memory explaining why yields rose or dropped'],
            ['Farm Inventory', 'Physical list + monetary value of ALL farm assets (land, pens, tractors, stock, cash) at start & end of year', 'Opening & Closing Valuation feed straight into Profit & Loss and Balance Sheet'],
            ['Production / Yield & Input Records', 'Daily egg trays, litres of milk, kg harvested per plot; feed bags, vaccines & fertilizer used', 'Identifies high-yielding pens/crops and spots feed theft or poor FCR'],
            ['Profit & Loss Account', 'Left (Debit): Opening Valuation + All Expenses/Purchases. Right (Credit): Sales/Receipts + Home Consumed + Closing Valuation', 'Net Profit = Total Credits − Total Debits (if Credits > Debits!)'],
            ['Balance Sheet (Net Worth)', 'Assets (Fixed + Current) vs Liabilities (Long-term + Short-term debts) on closing date', 'Net Worth (Owner’s Equity) = Total Assets − Total Liabilities'],
          ],
        },
      },
      {
        title: '2. Straight-Line Depreciation & Farm Accounting Rules (WAEC Calculation!)',
        paragraphs: [
          'Learn the exact depreciation formula and why "Produce Consumed by Farmer’s Family" MUST be credited:',
        ],
        equation: 'Annual Depreciation (Straight-Line) = (Cost Price − Salvage Value) / Useful Lifespan (years)',
        bullets: [
          {
            label: 'Example: Tractor Depreciation Calculation',
            detail: 'A tractor bought for ₦8,500,000 has a scrap/salvage value of ₦500,000 after 10 years. Annual Depreciation = (₦8,500,000 − ₦500,000) ÷ 10 = ₦800,000/year (charged as an annual expense!).',
          },
          {
            label: 'Don’t Omit "Farm Produce Consumed by Family"!',
            detail: 'Eggs, yams, or goats eaten by the farmer’s household had real market value—they go on the CREDIT (Income) side of the Profit & Loss Account alongside cash sales so true farm profitability isn’t understated!',
          },
          {
            label: 'Appreciation vs Depreciation',
            detail: 'Machinery, barns, and ageing fences DEPRECIATE (lose value via wear, tear, obsolescence); growing young heifers/tree plantations and farm land often APPRECIATE (gain value over time)!',
          },
        ],
      },
      {
        title: '3. Profit & Loss Debit (Left) vs Credit (Right) Check!',
        paragraphs: [
          'Memorize which side Opening Valuation vs Closing Valuation sits on—this single slip trips thousands of candidates:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Opening Valuation = DEBIT (Left) | Closing Valuation = CREDIT (Right)!',
          body: '• DEBIT (Expenses / Left Side): Opening Valuation + Feed/Seeds/Labour/Drugs/Rent + Depreciation → PLUS Net Profit if Credit > Debit!\n• CREDIT (Income / Right Side): Farm Sales + Produce Consumed by Family + Closing Valuation → PLUS Net Loss if Debit > Credit!\n• Also remember: Salvage (Scrap) Value is what an old machine is worth when finally retired!',
        },
      },
    ],
    examTraps: [
      'Always subtract Salvage Value BEFORE dividing by Useful Lifespan in Straight-Line Depreciation: (Cost − Salvage) / Years—never divide Cost alone unless Salvage = 0.',
      'Produce consumed free by the farmer’s family MUST be valued and entered on the CREDIT (income) side of the Profit & Loss Account.',
      'Net Worth (Capital / Owner’s Equity) = Total Assets − Total Liabilities on a Balance Sheet; if Liabilities exceed Assets, the farm is technically INSOLVENT!',
    ],
    recap: [
      'Farm records combine physical diaries, inventories, and input/yield logs with financial accounts (cashbook, P&L, Balance Sheet).',
      'Accurate records diagnose profitability, prevent theft, establish creditworthiness for bank loans, and guide tax/expansion choices.',
      'Straight-line depreciation spreads equipment wear fairly: (Original Cost − Salvage Value) ÷ Useful Life.',
      'Profit & Loss credits Sales, Family Consumption, and Closing Valuation against Debits of Opening Valuation and Operating Expenses.',
    ],
    quiz: [
      {
        id: '8-3-6-q1',
        question: 'A poultry farm buys a feed mill for ₦1,200,000 with an expected useful life of 8 years and a scrap (salvage) value of ₦160,000. Using the straight-line method, what is the annual depreciation?',
        options: ['₦150,000', '₦130,000', '₦170,000', '₦105,000'],
        correctIndex: 1,
        explanation: 'Annual Depreciation = (1,200,000 − 160,000) / 8 = 1,040,000 / 8 = ₦130,000 per year.',
      },
      {
        id: '8-3-6-q2',
        question: 'On which side of a farm’s Profit and Loss Account should "Value of Eggs and Yams Consumed by the Farmer’s Family" be recorded?',
        options: [
          'Debit (Expense) side',
          'Credit (Income/Receipt) side alongside cash sales',
          'Ignored completely',
          'Under Liabilities only',
        ],
        correctIndex: 1,
        explanation: 'Home-consumed produce represents real income earned by the farm enterprise and must be credited for accurate net profit.',
      },
      {
        id: '8-3-6-q3',
        question: 'In a Balance Sheet on 31st December, a piggery owns total assets worth ₦6,400,000 and owes total loans/payables (liabilities) of ₦2,150,000. What is the farmer’s Net Worth?',
        options: ['₦8,550,000', '₦4,250,000', '₦2,150,000', '₦6,400,000'],
        correctIndex: 1,
        explanation: 'Net Worth (Owner’s Equity) = Total Assets − Total Liabilities = 6,400,000 − 2,150,000 = ₦4,250,000.',
      },
      {
        id: '8-3-6-q4',
        question: 'Which farm record serves as the daily chronological log of rainfall, vaccination dates, visitor arrivals, births, deaths, and labour tasks?',
        options: [
          'Balance Sheet',
          'Farm Diary',
          'Purchase Invoice',
          'Salvage Schedule',
        ],
        correctIndex: 1,
        explanation: 'The Farm Diary captures daily non-monetary events needed to trace production anomalies.',
      },
      {
        id: '8-3-6-q5',
        question: 'Which asset on a commercial farm is most likely to APPRECIATE rather than depreciate over its first few years?',
        options: [
          'A newly purchased tractor',
          'Young growing dairy heifers or a newly established oil-palm plantation approaching peak maturity',
          'Corrugated zinc roofing sheets',
          'Wheelbarrows',
        ],
        correctIndex: 1,
        explanation: 'Growing biological assets gaining size/productivity and strategic farmland tend to appreciate, unlike wearing machinery.',
      },
      {
        id: '8-3-6-q6',
        question: 'On a standard Farm Profit & Loss Account, where do "Opening Valuation" and "Closing Valuation" appear respectively?',
        options: [
          'Both on Credit side',
          'Opening Valuation on DEBIT (left) side; Closing Valuation on CREDIT (right) side',
          'Opening Valuation on CREDIT side; Closing Valuation on DEBIT side',
          'Neither enters Profit & Loss',
        ],
        correctIndex: 1,
        explanation: 'Opening stock enters as a starting resource cost (Debit), while ending stock counts as remaining output value (Credit).',
      },
      {
        id: '8-3-6-q7',
        question: 'What is "Salvage Value" in farm machinery accounting?',
        options: [
          'Original factory purchase price plus transport',
          'Estimated scrap or resale value left at the end of an asset’s useful working life',
          'Annual fuel expenditure',
          'Bank loan interest rate',
        ],
        correctIndex: 1,
        explanation: 'Salvage/residual value is deducted from initial cost before computing total depreciable wear.',
      },
      {
        id: '8-3-6-q8',
        question: 'Why do commercial banks require audited Farm Records before approving expansion loans?',
        options: [
          'To copy farmers’ secret chicken recipes',
          'To verify true cash flow, profitability, existing debts, and asset collateral proving repayment capacity',
          'To lower interest rates to 0% automatically',
          'To replace farm diaries with soil pH tests',
        ],
        correctIndex: 1,
        explanation: 'Reliable records prove financial viability and reduce credit risk.',
      },
    ],
  },
];
