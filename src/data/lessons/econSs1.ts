import { TopicLesson } from './types';

export const ECON_SS1: TopicLesson[] = [
  {
    topicId: '5-1-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Economics (Lionel Robbins, 1932)',
        definition:
          'The social science that studies human behaviour as a relationship between unlimited ends (wants) and scarce means (resources) which have alternative uses.',
      },
      {
        term: 'Scarcity & Choice',
        definition:
          'Scarcity is the permanent insufficiency of productive resources relative to unlimited human wants. Because we cannot have everything at once, individuals, firms, and governments must make Choice.',
      },
      {
        term: 'Scale of Preference & Opportunity Cost',
        definition:
          'A Scale of Preference is a ranked list of unsatisfied wants arranged in descending order of priority/importance. Opportunity Cost (Real Cost) is the NEXT BEST ALTERNATIVE forgone when a choice is made.',
      },
    ],
    bigIdea:
      'Think of Economics as the science of smart trade-offs! You have ₦2,000 in your pocket (scarce means) and want both a Chemistry textbook (₦2,000) and a football ticket (₦2,000). Ranking textbook #1 and ticket #2 is your Scale of Preference—and buying the textbook means the football ticket you gave up is your Opportunity Cost!',
    sections: [
      {
        title: '1. The Five Pillars of Basic Economic Concepts',
        paragraphs: [
          'Every single economic decision—whether by a student, a farmer, or a finance minister—follows this exact causal chain:',
        ],
        table: {
          headers: ['Concept', 'Precise Textbook Meaning', 'Key Distinction'],
          rows: [
            ['Human Wants', 'Insatiable desires for goods, services, and comfort', 'Unlimited and keep multiplying as society advances'],
            ['Scarcity', 'Limited resources compared to unlimited wants', 'True even in rich countries like the USA (NOT the same as poverty or temporary shortage!)'],
            ['Scale of Preference', 'Ranking wants from most urgent to least urgent', 'Helps individuals maximise satisfaction (rational allocation)'],
            ['Choice', 'Selecting the top item(s) given budget limits', 'Directly forced by scarcity and alternative resource uses'],
            ['Opportunity Cost', 'The single NEXT BEST alternative sacrificed', 'Measured in real goods/services forgone, NOT the sum of ALL rejected options!'],
          ],
        },
      },
      {
        title: '2. Economics as a Science vs Arts & Micro vs Macro',
        paragraphs: [
          'WAEC/JAMB tests both the methodology of Economics and its two main branches:',
        ],
        bullets: [
          {
            label: 'Why Economics Is a Social Science (Not Exact Natural Science)',
            detail: 'It uses scientific observation, hypotheses, and models, yet deals with unpredictable human beings rather than controlled test-tube chemicals—so laws hold "ceteris paribus" (other things being equal).',
          },
          {
            label: 'Microeconomics vs Macroeconomics',
            detail: 'Microeconomics zooms into individual households, single firm costs, and price of garri; Macroeconomics zooms out to national GDP, inflation, unemployment, and exchange rates.',
          },
          {
            label: 'Positive vs Normative Statements',
            detail: 'Positive economics deals with testable facts ("Inflation rose to 24%"); Normative economics states value judgements ("Government SHOULD raise minimum wage").',
          },
        ],
      },
      {
        title: '3. Watch Out for Money Cost vs Opportunity Cost!',
        paragraphs: [
          'Examiners love contrasting how an accountant measures cost versus how an economist measures cost:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Money Cost Is NOT Opportunity Cost!',
          body: 'If you have ₦5,000 and choose a Textbook over a Shirt (ranked 2nd) and Shoes (ranked 3rd): Money Cost = ₦5,000, whereas Opportunity Cost = ONLY the Shirt (the SINGLE next-best alternative forgone—never Shirt + Shoes combined!). And if a government spends ₦50B on a highway instead of a hospital, the opportunity cost is the forgone hospital!',
        },
      },
    ],
    examTraps: [
      'Scarcity is NOT a temporary shortage in the market—even billionaires and wealthy nations face scarcity!',
      'Opportunity cost is ONLY the SINGLE next-best alternative forgone, NOT all other unchosen items added together.',
      'Free goods (clean ambient air, sunlight) have zero opportunity cost because they are not scarce; Economic goods require scarce resources and carry a price/opportunity cost.',
    ],
    recap: [
      'Robbins defines Economics via unlimited wants, scarce means, and alternative uses.',
      'Chain of choice: Wants + Scarcity → Scale of Preference → Choice → Opportunity Cost.',
      'Microeconomics studies individual units; Macroeconomics studies aggregate economy-wide indicators.',
      'Positive statements state facts; Normative statements express "ought/should" opinions.',
    ],
    quiz: [
      {
        id: '5-1-0-q1',
        question: 'Which definition of Economics highlights unlimited ends and scarce means with alternative uses?',
        options: ['Adam Smith’s definition', 'Alfred Marshall’s definition', 'Lionel Robbins’ definition', 'John Maynard Keynes’ definition'],
        correctIndex: 2,
        explanation: 'Professor Lionel Robbins (1932) formulated the scarcity-based definition linking unlimited wants, scarce means, and alternative uses.',
      },
      {
        id: '5-1-0-q2',
        question: 'Tolu has ₦3,000 and lists her needs in order: (1) Calculator ₦3,000, (2) Novel ₦3,000, (3) Wristwatch ₦3,000. If she buys the calculator, what is her opportunity cost?',
        options: ['₦3,000 cash', 'Both the novel and the wristwatch', 'The novel only', 'Zero, because she wanted the calculator'],
        correctIndex: 2,
        explanation: 'Opportunity cost is the single next-best alternative sacrificed—the Novel (2nd on her scale of preference).',
      },
      {
        id: '5-1-0-q3',
        question: 'Why does arranging wants in a Scale of Preference help a consumer or firm?',
        options: [
          'It eliminates scarcity completely',
          'It doubles monthly income',
          'It enables rational choice that maximises satisfaction from limited resources',
          'It converts economic goods into free goods',
        ],
        correctIndex: 2,
        explanation: 'Ranking priorities ensures limited resources satisfy the most pressing needs first.',
      },
      {
        id: '5-1-0-q4',
        question: 'Which of the following is a NORMATIVE economic statement?',
        options: [
          'Nigeria’s petrol price rose by 15% last quarter.',
          'When supply rises with demand constant, equilibrium price falls.',
          'The government ought to spend more on rural healthcare than stadiums.',
          'Unemployment stands at 12% in the survey.',
        ],
        correctIndex: 2,
        explanation: 'Normative statements express moral or policy opinions ("ought to", "should") that cannot be proved true/false purely by data.',
      },
      {
        id: '5-1-0-q5',
        question: 'Why is scarcity considered a universal economic problem even in wealthy countries?',
        options: [
          'Rich countries lack factories',
          'Human wants expand faster than productive resources anywhere on Earth',
          'Currency notes run out every December',
          'Only poor nations trade internationally',
        ],
        correctIndex: 1,
        explanation: 'Because human wants are endless while land, labour, and capital remain finite, every society faces scarcity.',
      },
      {
        id: '5-1-0-q6',
        question: 'Which topic falls squarely under MACROECONOMICS?',
        options: [
          'Pricing policy of a local bakery',
          'A household’s monthly tomato budget',
          'National inflation rate and Gross Domestic Product (GDP)',
          'Wage rate of secondary school clerks in one school',
        ],
        correctIndex: 2,
        explanation: 'Macroeconomics analyses aggregate economy-wide variables like GDP, inflation, and monetary policy.',
      },
      {
        id: '5-1-0-q7',
        question: 'What does the Latin phrase "ceteris paribus" mean in economic analysis?',
        options: [
          'Supply always equals demand',
          'All other relevant factors remaining constant',
          'Prices rise during festivals',
          'Government controls all markets',
        ],
        correctIndex: 1,
        explanation: 'Economists hold other variables constant ("ceteris paribus") to isolate the effect of one factor like price.',
      },
      {
        id: '5-1-0-q8',
        question: 'When the federal government uses its limited budget to build an airport instead of a railway, the railway represents:',
        options: ['Money cost', 'Variable cost', 'Social dividend', 'Opportunity cost (real cost)'],
        correctIndex: 3,
        explanation: 'The next-best public project sacrificed (the railway) is the society’s opportunity cost.',
      },
    ],
  },
  {
    topicId: '5-1-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Production Possibility Curve (PPC / PPF)',
        definition:
          'A concave curve showing all maximum combinations of two goods (e.g. Maize vs Tractors) an economy can produce when all available resources and technology are FULLY and EFFICIENTLY employed.',
      },
      {
        term: 'Three Fundamental Economic Problems',
        definition:
          'Every society must solve: (1) WHAT to produce & in what quantities (allocation), (2) HOW to produce (labour- vs capital-intensive technique), and (3) FOR WHOM to produce (distribution of income).',
      },
      {
        term: 'Economic Efficiency vs Growth on the PPC',
        definition:
          'Points ON the curve = productive efficiency (full employment); Points INSIDE = resource unemployment or inefficiency; Points OUTSIDE = currently unattainable unless technology or resources grow (outward PPC shift).',
      },
    ],
    bigIdea:
      'Think of the PPC like your 24-hour study budget between Physics and Economics! Studying right ON the line means zero wasted hours; sitting INSIDE the curve means scrolling social media and wasting capacity; scoring OUTSIDE the curve becomes possible ONLY if you upgrade your study tools (Economic Growth shifting the frontier outward)!',
    sections: [
      {
        title: '1. Reading Every Point on a PPC / PPF Diagram',
        paragraphs: [
          'Exams routinely show a PPC graph with points A/B (on curve), U (inside), and X (outside). Read their exact economic meanings:',
        ],
        table: {
          headers: ['Position Relative to PPC', 'Economic Meaning', 'Opportunity Cost of Moving?'],
          rows: [
            ['Point ON the curve (A or B)', 'Full employment & productive efficiency', 'Moving A → B requires sacrificing some of Good Y to gain more Good X!'],
            ['Point INSIDE the curve (U)', 'Unemployment or underutilisation of resources', 'Moving U → curve gains MORE of BOTH goods with ZERO sacrifice!'],
            ['Point OUTSIDE the curve (X)', 'Currently unattainable with existing resources/tech', 'Reachable only via capital accumulation, better tech, or resource discovery'],
            ['Outward Shift of entire PPC', 'Economic Growth (e.g. new tech, larger skilled labour force)', 'Allows higher output of both consumer & capital goods'],
            ['Inward Shift of PPC', 'Shrinkage of productive capacity (war, natural disaster, brain drain)', 'Economy produces fewer goods overall'],
          ],
        },
      },
      {
        title: '2. Why Is the PPC Bowed Outward (Concave to the Origin)?',
        paragraphs: [
          'A realistic PPC bends outward rather than forming a straight line because of INCREASING opportunity cost:',
        ],
        bullets: [
          {
            label: 'Law of Increasing Opportunity Cost',
            detail: 'Resources are NOT equally suited to every product. Moving the first workers from farming to software gives cheap gains, but forcing master farmers to build microchips sacrifices huge maize output per extra computer!',
          },
          {
            label: 'When Would a PPC Be a Straight Line?',
            detail: 'Only if resources were 100% perfectly adaptable between both goods, yielding CONSTANT opportunity cost.',
          },
          {
            label: 'Consumer Goods vs Capital Goods Trade-Off',
            detail: 'An economy investing more heavily in Capital Goods (machines, factories, education) today grows its future PPC faster than one spending everything on immediate Consumer Goods.',
          },
        ],
      },
      {
        title: '3. Solving the "What, How, For Whom" Problems',
        paragraphs: [
          'Because scarcity forces choices at the national level, societies answer these three core questions differently depending on their economic system:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Who Solves the Three Problems?',
          body: '• WHAT to produce? → Decided by consumer demand ("dollar votes") in capitalism, or state planners in socialism.\n• HOW to produce? → Least-cost mix: Labour-intensive where labour is cheap, Capital-intensive where machines are cheaper.\n• FOR WHOM to produce? → People with purchasing power (market system) vs distribution by state need/equity.',
        },
      },
    ],
    examTraps: [
      'A point INSIDE the PPC does NOT represent economic growth—it shows unemployed or wasted resources!',
      'Moving from a point INSIDE the curve up onto the curve has ZERO opportunity cost of either good (you gain more without giving anything up).',
      'A curved (concave) PPC demonstrates INCREASING opportunity cost, not decreasing cost.',
    ],
    recap: [
      'The PPC shows maximum feasible output combinations given fixed resources and technology.',
      'On curve = efficient; Inside curve = unemployment/inefficiency; Outside curve = unattainable now.',
      'Concave PPC reflects increasing opportunity cost because resources are specialised.',
      'Technological innovation, capital investment, and skilled labour growth shift the PPC outward.',
    ],
    quiz: [
      {
        id: '5-1-1-q1',
        question: 'On a Production Possibility Curve (PPC), what does a point lying strictly INSIDE the curve indicate?',
        options: [
          'Economic growth',
          'Full employment of all factors',
          'Unattainable output level',
          'Unemployment or inefficient use of existing resources',
        ],
        correctIndex: 3,
        explanation: 'Any point beneath the frontier indicates the economy is producing below capacity due to idle or misallocated resources.',
      },
      {
        id: '5-1-1-q2',
        question: 'Why is a typical Production Possibility Frontier bowed outward (concave to the origin)?',
        options: [
          'Resources are equally productive in every industry',
          'Opportunity cost increases as more resources shift into one good',
          'Technology declines over time',
          'Prices never change',
        ],
        correctIndex: 1,
        explanation: 'Specialised inputs lose productivity when forced into another industry, causing increasing opportunity costs.',
      },
      {
        id: '5-1-1-q3',
        question: 'Which event will shift an economy’s entire PPC OUTWARD?',
        options: [
          'Reducing unemployment from 15% to 5%',
          'A prolonged civil war destroying factories',
          'Major technological breakthrough and expansion of skilled labour',
          'Moving along the curve from tractors to maize',
        ],
        correctIndex: 2,
        explanation: 'New technology and expanded resources increase productive capacity (moving along or from inside the curve does NOT shift the frontier itself).',
      },
      {
        id: '5-1-1-q4',
        question: 'When an economy moves from a point ON the PPC producing 40 bags of rice and 10 cars to another point ON the PPC producing 28 bags of rice and 12 cars, what is the opportunity cost of the 2 extra cars?',
        options: ['12 bags of rice', '6 bags of rice', '28 bags of rice', 'Zero'],
        correctIndex: 0,
        explanation: 'To produce 2 extra cars (10 → 12), rice production had to drop from 40 to 28—sacrificing 12 bags of rice.',
      },
      {
        id: '5-1-1-q5',
        question: 'Which fundamental economic question addresses the choice between labour-intensive and capital-intensive production methods?',
        options: ['What to produce?', 'How to produce?', 'For whom to produce?', 'Where to export?'],
        correctIndex: 1,
        explanation: '"How to produce?" selects the lowest-cost combination of labour, machines, and techniques.',
      },
      {
        id: '5-1-1-q6',
        question: 'If an economy is operating INSIDE its PPC, what is the opportunity cost of increasing output of food without cutting clothing output?',
        options: ['Infinite', 'Equal to half the clothing stock', 'Zero', 'Equal to total taxes'],
        correctIndex: 2,
        explanation: 'Idle resources can be put to work to raise food production with zero sacrifice of clothing.',
      },
      {
        id: '5-1-1-q7',
        question: 'Which point on a PPC represents productive efficiency and full employment?',
        options: ['Any point inside the curve', 'Any point directly ON the curve', 'Only the origin (0, 0)', 'Any point far outside the curve'],
        correctIndex: 1,
        explanation: 'Every point lying along the boundary represents maximum attainable output from existing resources.',
      },
      {
        id: '5-1-1-q8',
        question: 'An economy that devotes a larger share of current resources to Capital Goods (machinery & infrastructure) rather than immediate Consumer Goods will experience:',
        options: [
          'An inward collapse of its PPC next decade',
          'Faster outward shift of future PPC (higher long-run growth)',
          'Instant elimination of all scarcity',
          'Constant straight-line PPC',
        ],
        correctIndex: 1,
        explanation: 'Expanding capital stock builds future productive capacity, accelerating long-run economic growth.',
      },
    ],
  },
  {
    topicId: '5-1-2',
    readMinutes: 8,
    definitions: [
      {
        term: 'Capitalism (Free Market / Laissez-Faire)',
        definition:
          'An economic system featuring private ownership of means of production, freedom of enterprise, profit motive, competition, and resource allocation via the Price Mechanism with minimal state interference.',
      },
      {
        term: 'Socialism (Command / Centrally Planned Economy)',
        definition:
          'An economic system where the state owns and controls productive land and capital, allocating output via a Central Planning Authority aimed at social welfare and income equality rather than private profit.',
      },
      {
        term: 'Mixed Economy',
        definition:
          'A hybrid system combining private enterprise (market pricing) with active public-sector intervention, state-owned utilities, taxation, and welfare regulation—characteristic of Nigeria, Ghana, the UK, and most modern nations.',
      },
    ],
    bigIdea:
      'Compare economic systems by asking two questions: "Who owns the factories?" and "Who sets prices?" In Capitalism: private owners + supply & demand. In Socialism: government + planning board. In a Mixed Economy (like Nigeria): private businesses run shops and banks while government builds highways, regulates monopolies, and provides public healthcare!',
    sections: [
      {
        title: '1. Comparing the Three Major Economic Systems',
        table: {
          headers: ['Criterion', 'Capitalism (Free Market)', 'Socialism (Command)', 'Mixed Economy'],
          rows: [
            ['Resource Ownership', 'Private individuals & corporations', 'State / Government on behalf of society', 'Coexistence of Private + Public sectors'],
            ['Primary Driving Motive', 'Private profit & self-interest', 'Social welfare & equitable distribution', 'Private profit balanced with public welfare'],
            ['Price & Allocation Engine', 'Price mechanism (Demand & Supply)', 'Central Planning Board / Quotas', 'Market pricing + Targeted price controls/taxes'],
            ['Consumer Choice', 'High variety & strong consumer sovereignty', 'Limited standardised varieties', 'Wide choice with safety & merit-good support'],
            ['Major Weakness', 'Wide income inequality, monopolies, ignores public goods', 'Bureaucratic waste, shortages, low worker incentive', 'Risk of corruption or inefficient state enterprises'],
          ],
        },
        paragraphs: [
          'Notice how each system trades off efficiency, innovation, and social equity:',
        ],
      },
      {
        title: '2. Why Pure Capitalism Needs Government Intervention (Market Failure)',
        paragraphs: [
          'Even strongly capitalist countries maintain mixed elements because pure unregulated markets fail in four key areas:',
        ],
        bullets: [
          {
            label: '1. Public Goods (Streetlights, National Defence)',
            detail: 'Non-excludable and non-rival goods allow "free riders"—so private firms won’t build streetlights or armies for profit.',
          },
          {
            label: '2. Externalities (Factory Pollution vs Education)',
            detail: 'Private factories ignore smoke damage (negative externality) unless taxed/regulated; vaccines and basic schooling create social spillovers needing public subsidy.',
          },
          {
            label: '3. Income Inequality & Natural Monopolies',
            detail: 'Without progressive taxes, social safety nets, and antitrust rules, wealth concentrates dangerously and monopoly utilities overcharge consumers.',
          },
        ],
      },
      {
        title: '3. Watch Out for Consumer Sovereignty!',
        paragraphs: [
          'Exam questions frequently ask which system grants "consumer sovereignty" (where "the consumer is king"):',
        ],
        callout: {
          kind: 'example',
          title: 'Consumer Sovereignty = Free Market Capitalism!',
          body: 'In a free market economy, firms only survive if they produce what buyers willingly spend money on—so consumer spending ("naira/dollar votes") dictates WHAT gets produced! In pure socialism, central planners decide output targets first.',
        },
      },
    ],
    examTraps: [
      'Even the USA is technically a Mixed Economy (with public schools, Medicare, defence, and Federal Reserve regulation)—pure 100% laissez-faire does not exist anywhere today!',
      'Consumer sovereignty and competition are hallmarks of Capitalism, whereas equitable distribution and absence of private profit belong to Socialism.',
      'Karl Marx is associated with scientific Socialism/Communism, whereas Adam Smith ("Wealth of Nations", "invisible hand") championed free-market Capitalism.',
    ],
    recap: [
      'Capitalism relies on private ownership, profit motive, competition, and the price mechanism.',
      'Socialism relies on collective/state ownership and central planning for egalitarian welfare.',
      'Mixed economies blend private initiative with government regulation, taxation, and public infrastructure.',
      'Market failures (public goods, externalities, monopolies, inequality) explain why governments intervene.',
    ],
    quiz: [
      {
        id: '5-1-2-q1',
        question: 'Which feature strictly characterises a Capitalist (Free Market) economic system?',
        options: [
          'Central planning board fixes all retail prices',
          'State ownership of all agricultural land and factories',
          'Private ownership of resources driven by profit and the price mechanism',
          'Abolition of private property',
        ],
        correctIndex: 2,
        explanation: 'Capitalism centres on private property rights, profit incentive, and market-determined prices.',
      },
      {
        id: '5-1-2-q2',
        question: 'Who is famously known as the father of modern Economics and champion of the laissez-faire "invisible hand"?',
        options: ['Karl Marx', 'Adam Smith', 'Thomas Malthus', 'John Maynard Keynes'],
        correctIndex: 1,
        explanation: 'Adam Smith’s 1776 "The Wealth of Nations" explained how self-interest in competitive markets guides resource allocation.',
      },
      {
        id: '5-1-2-q3',
        question: 'Why does Nigeria operate a Mixed Economy rather than pure Socialism or pure Capitalism?',
        options: [
          'Private firms are banned from banking and telecoms',
          'Private enterprises drive trade and commerce while government provides infrastructure, security, and regulation',
          'Currency is not used in rural towns',
          'Only foreign companies may own land',
        ],
        correctIndex: 1,
        explanation: 'A mixed economy combines private sector markets alongside state-owned institutions, public goods, and regulatory oversight.',
      },
      {
        id: '5-1-2-q4',
        question: 'What is a major disadvantage of a purely Centrally Planned (Socialist) economy?',
        options: [
          'Extreme billionaire wealth concentration',
          'Lack of consumer sovereignty, bureaucratic inefficiency, and lower individual work incentives',
          'Uncontrolled advertising wars',
          'Complete absence of public schools',
        ],
        correctIndex: 1,
        explanation: 'Heavy central planning struggles to match real-time consumer preferences and dampens entrepreneurial innovation.',
      },
      {
        id: '5-1-2-q5',
        question: 'What does "consumer sovereignty" mean in a market economy?',
        options: [
          'Consumers set taxes on corporations',
          'Consumer spending preferences ultimately dictate what firms choose to produce',
          'Every citizen gets free government rations',
          'Sellers force buyers to accept fixed prices',
        ],
        correctIndex: 1,
        explanation: 'Because firms chase profit, consumers steer production by choosing what to buy or reject.',
      },
      {
        id: '5-1-2-q6',
        question: 'Why will private profit-driven firms under Capitalism usually fail to provide street lighting or national defence?',
        options: [
          'They are public goods—non-excludable, so non-payers can "free ride"',
          'Electricity cannot run at night',
          'Streetlights have negative demand',
          'Defence requires no labour',
        ],
        correctIndex: 0,
        explanation: 'When non-payers cannot be blocked from enjoying a good (non-excludability), private businesses cannot charge users profitably.',
      },
      {
        id: '5-1-2-q7',
        question: 'Which economist is most closely linked with Socialist critique of private capital ownership?',
        options: ['Adam Smith', 'David Ricardo', 'Karl Marx', 'Milton Friedman'],
        correctIndex: 2,
        explanation: 'Karl Marx advocated public/collective ownership of the means of production to eliminate class exploitation.',
      },
      {
        id: '5-1-2-q8',
        question: 'In a Mixed Economy, how does government typically curb negative externalities like river pollution from a private factory?',
        options: [
          'Paying the factory a cash bonus per tonne of waste',
          'Imposing environmental taxes, fines, or strict emissions regulations',
          'Abolishing all private retail shops',
          'Printing extra currency notes',
        ],
        correctIndex: 1,
        explanation: 'Taxes and environmental standards internalise external social costs into the firm’s private decisions.',
      },
    ],
  },
  {
    topicId: '5-1-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Effective Demand & Law of Demand',
        definition:
          'Effective demand is a desire backed by ABILITY and WILLINGNESS to pay at a given price and time. The Law of Demand states that, ceteris paribus, the higher the price, the lower the quantity demanded (and vice versa).',
      },
      {
        term: 'Change in Quantity Demanded vs Change in Demand',
        definition:
          'Change in QUANTITY demanded is a MOVEMENT ALONG the same demand curve caused ONLY by a change in the good’s OWN price. Change in DEMAND is a SHIFT of the entire curve left or right caused by NON-PRICE factors (income, tastes, population, related goods).',
      },
      {
        term: 'Related & Exceptional Goods',
        definition:
          'Substitutes (Tea & Coffee) move together: higher P(Tea) raises D(Coffee). Complements (Car & Petrol) move oppositely: higher P(Petrol) lowers D(Cars). Exceptional upward-sloping demand occurs for Giffen goods, Veblen (ostentatious) goods, and speculative inflation panic.',
      },
    ],
    bigIdea:
      'Wanting a new phone WITHOUT having money is just a WISH—only backing that wish with naira makes it EFFECTIVE DEMAND! And remember the single most tested graph distinction in Economics: OWN PRICE slides a dot along the existing curve; EVERYTHING ELSE (income, taste, weather, rival price) shifts the ENTIRE demand curve left or right!',
    sections: [
      {
        title: '1. Movement Along vs Shift of the Demand Curve',
        paragraphs: [
          'Never confuse "Extension/Contraction" with "Increase/Decrease" in Demand:',
        ],
        table: {
          headers: ['Concept', 'Cause', 'Graphical Effect'],
          rows: [
            ['Extension of Demand', 'FALL in the good’s OWN price', 'Downward movement along the SAME demand curve'],
            ['Contraction of Demand', 'RISE in the good’s OWN price', 'Upward movement along the SAME demand curve'],
            ['Increase in Demand', 'Favourable NON-PRICE factor (higher income for normal good, higher price of substitute, lower price of complement, rising population)', 'Entire curve SHIFTS RIGHT (D → D₁)'],
            ['Decrease in Demand', 'Unfavourable NON-PRICE factor (fall in income for normal good, fall in substitute price, unfavourable fashion)', 'Entire curve SHIFTS LEFT (D → D₂)'],
          ],
        },
      },
      {
        title: '2. Types of Demand & Exceptional Demand Curves',
        paragraphs: [
          'Examine how goods interact and why rare exceptions slope upward instead of downward:',
        ],
        bullets: [
          {
            label: 'Normal vs Inferior vs Giffen Goods',
            detail: 'Normal good: higher income → higher demand. Inferior good (e.g. cheap used shoes): higher income → LOWER demand. Giffen good: extreme staple inferior good (e.g. basic bread/garri for very poor households) where higher price paradoxically raises quantity bought because buyers can no longer afford meat!',
          },
          {
            label: 'Veblen (Ostentatious) Goods',
            detail: 'Luxury status items (designer watches, diamonds) bought for prestige—higher price signals higher exclusivity!',
          },
          {
            label: 'Derived, Joint (Complementary) & Competitive Demand',
            detail: 'Derived demand: hiring bricklayers or buying flour because houses/bread are demanded. Joint/Complementary: printer + ink, petrol + car. Competitive: Milo vs Bournvita (substitutes).',
          },
        ],
      },
      {
        title: '3. Watch Out for Substitute vs Complement Shifts!',
        paragraphs: [
          'Trace cross-price shocks carefully step by step before choosing left vs right shift:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two-Step Cross-Price Test!',
          body: '• Suppose Price of BEEF doubles → People buy LESS beef and switch to CHICKEN → Demand curve for CHICKEN SHIFTS RIGHT! (Substitutes move in the SAME direction: ↑P_beef ⇒ ↑D_chicken).\n• Suppose Price of PETROL triples → Running cars becomes costly → Demand curve for PETROL CARS SHIFTS LEFT! (Complements move in OPPOSITE directions: ↑P_petrol ⇒ ↓D_cars).',
        },
      },
    ],
    examTraps: [
      'A change in a commodity’s OWN price NEVER shifts its demand curve—it causes a movement ALONG the existing curve!',
      'Every Giffen good is an inferior good, NOT every inferior good is a Giffen good.',
      'Desire without ability to pay is mere want, NOT effective demand.',
    ],
    recap: [
      'Effective demand = willingness + purchasing power at a given price and time.',
      'Law of demand states an inverse relationship between price and quantity demanded (downward-sloping curve).',
      'Own-price changes move along the curve; non-price determinants (income, tastes, substitute/complement prices, expectations) shift the curve.',
      'Derived demand arises from demand for a final product; Giffen and ostentatious goods produce abnormal upward-sloping segments.',
    ],
    quiz: [
      {
        id: '5-1-3-q1',
        question: 'Which statement accurately defines "effective demand" in Economics?',
        options: [
          'Any strong human wish regardless of income',
          'Desire for a commodity backed by the ability and willingness to pay at a given price',
          'Total goods stored inside a warehouse',
          'Government price control on food staples',
        ],
        correctIndex: 1,
        explanation: 'Effective demand requires BOTH willingness to buy and financial purchasing power.',
      },
      {
        id: '5-1-3-q2',
        question: 'What happens to the demand curve for Coffee if the price of Tea (a close substitute) rises sharply?',
        options: [
          'Movement upward along the Coffee demand curve',
          'Entire demand curve for Coffee shifts to the right (Increase in demand)',
          'Entire demand curve for Coffee shifts to the left',
          'Demand for Coffee drops to zero',
        ],
        correctIndex: 1,
        explanation: 'As Tea becomes costlier, consumers switch to Coffee at every Coffee price—shifting Coffee’s demand curve rightward.',
      },
      {
        id: '5-1-3-q3',
        question: 'A fall in the OWN price of mangoes (with all other factors constant) causes:',
        options: [
          'A rightward shift of the mango demand curve',
          'A leftward shift of the mango demand curve',
          'A downward movement (extension) along the existing mango demand curve',
          'An exception to the law of supply',
        ],
        correctIndex: 2,
        explanation: 'Changes in a good’s own price strictly move along the same demand curve rather than shifting it.',
      },
      {
        id: '5-1-3-q4',
        question: 'Which pair illustrates DERIVED demand?',
        options: [
          'Tea and Sugar',
          'Petrol and Motorbikes',
          'Demand for raw timber driven by booming demand for wooden furniture',
          'Gold rings bought for social status',
        ],
        correctIndex: 2,
        explanation: 'Factors or raw materials (timber, bricklayers) are demanded only because the final output (furniture, houses) is demanded.',
      },
      {
        id: '5-1-3-q5',
        question: 'If consumers’ real incomes rise across the city, what happens to the demand for an INFERIOR good (such as cheap low-grade sandals)?',
        options: [
          'Demand curve shifts right',
          'Demand curve shifts left (falls)',
          'Price automatically becomes infinite',
          'It turns into a Veblen good',
        ],
        correctIndex: 1,
        explanation: 'Higher income enables buyers to trade up to higher-quality alternatives, lowering demand for inferior goods.',
      },
      {
        id: '5-1-3-q6',
        question: 'Which commodity violates the normal Law of Demand because ultra-rich consumers purchase MORE of it specifically because its high price signals prestige?',
        options: ['Normal good', 'Complementary good', 'Ostentatious / Veblen good', 'Derived good'],
        correctIndex: 2,
        explanation: 'Articles of ostentation (luxury jewellery, designer prestige goods) exhibit higher demand at higher prices for status appeal.',
      },
      {
        id: '5-1-3-q7',
        question: 'Car tyres and vehicles share which demand relationship?',
        options: ['Competitive demand', 'Joint / Complementary demand', 'Negative demand', 'Giffen demand'],
        correctIndex: 1,
        explanation: 'Joint/complementary goods are consumed together so higher price of one depresses demand for its partner.',
      },
      {
        id: '5-1-3-q8',
        question: 'Under the Law of Demand, a normal demand curve slopes:',
        options: [
          'Upward from left to right',
          'Vertically at fixed quantity',
          'Downward from left to right (negative slope)',
          'Horizontally along the price axis',
        ],
        correctIndex: 2,
        explanation: 'Inverse relationship between price (P) and quantity demanded (Qd) produces a downward-sloping curve.',
      },
    ],
  },
  {
    topicId: '5-1-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Effective Supply & Law of Supply',
        definition:
          'Effective supply is the quantity of a commodity producers are WILLING and ABLE to offer for sale at various prices over a given period (NOT total warehouse stock!). The Law of Supply states that, ceteris paribus, higher prices induce greater quantity supplied (positive/upward slope).',
      },
      {
        term: 'Movement Along vs Shift of Supply Curve',
        definition:
          'OWN price causes movement ALONG the same supply curve; non-price factors—Input/Wage Costs, Technology, Taxes/Subsidies, Weather, Number of Firms—shift the ENTIRE supply curve left (decrease) or right (increase).',
      },
      {
        term: 'Joint vs Competitive Supply',
        definition:
          'Joint supply arises when producing one good automatically yields a by-product (Beef & Leather hides; Palm oil & Palm kernel). Competitive supply occurs when one resource can produce alternatives (land used for Maize vs Yam; Milk for Cheese vs Butter).',
      },
    ],
    bigIdea:
      'Step into the shoes of a farmer or factory owner: higher selling prices promise juicier profits, so you happily offer MORE units for sale (upward-sloping Supply)! Anything that cuts your production bill (better machines, government subsidies, cheaper electricity) shifts Supply RIGHT; anything that squeezes costs up (new taxes, higher wages, drought) shifts Supply LEFT!',
    sections: [
      {
        title: '1. Supply Curve Movers vs Shifters',
        paragraphs: [
          'Check every shock through the producer’s profit lens:',
        ],
        table: {
          headers: ['Factor / Shock', 'Effect on Supply Curve', 'Why It Happens'],
          rows: [
            ['Good’s OWN price rises', 'Upward MOVEMENT along S curve', 'Higher price boosts marginal profit per unit'],
            ['Improved technology / mechanisation', 'Shifts Supply RIGHT (↑S)', 'Produces more units at lower cost per unit'],
            ['Higher raw-material cost or minimum wage', 'Shifts Supply LEFT (↓S)', 'Raises marginal production cost, shrinking profit'],
            ['Indirect Tax (excise duty) imposed on firm', 'Shifts Supply LEFT (↓S)', 'Acts like an extra cost per unit produced'],
            ['Government Subsidy paid to farmers', 'Shifts Supply RIGHT (↑S)', 'Lowers effective cost per unit, encouraging output'],
          ],
        },
      },
      {
        title: '2. Special Types & Exceptions to the Law of Supply',
        paragraphs: [
          'Three distinct market patterns tested frequently in West African exams:',
        ],
        bullets: [
          {
            label: 'Joint Supply vs Competitive Supply',
            detail: 'Joint: slaughtering more cattle for Beef automatically increases supply of Cowhide leather (both move together!). Competitive: shifting farmland from Yam to Maize cuts Maize? No—raises Maize supply while cutting Yam supply!',
          },
          {
            label: 'Fixed / Perfectly Inelastic Supply (Vertical Curve)',
            detail: 'Original paintings by a deceased artist, antique artefacts, and fixed city land have zero ability to increase quantity when price surges.',
          },
          {
            label: 'Backward-Bending Supply Curve of Labour',
            detail: 'Beyond very high hourly wages, workers may choose MORE leisure time instead of working extra hours—causing labour hours supplied to bend backward!',
          },
        ],
      },
      {
        title: '3. Watch Out for "Supply vs Total Stock" & Subsidy Confusion!',
        paragraphs: [
          'Two subtle pitfalls often trick students in Objective questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Stock ≠ Supply; Subsidy Shifts RIGHT!',
          body: '• Total Stock = everything sitting in silos/warehouses (a farmer may hold back 500 bags waiting for better prices). Supply = ONLY the portion actively brought to market at current price!\n• Subsidy is government cash SUPPORT to producers (shifts Supply RIGHT = cheaper goods), whereas Indirect Tax raises production cost (shifts Supply LEFT)!',
        },
      },
    ],
    examTraps: [
      'A change in a product’s OWN price NEVER shifts the supply curve—it only moves along it!',
      'A government subsidy lowers producers’ cost and shifts Supply RIGHT (not left).',
      'Beef & hides are in JOINT supply (not joint demand!), whereas Cheese & Butter made from one milk pool are in COMPETITIVE supply.',
    ],
    recap: [
      'Law of supply states a direct relationship between own price and quantity supplied (upward slope).',
      'Production cost, technology, taxes, subsidies, weather, and number of producers shift the entire supply curve.',
      'Joint supply yields co-products from one process; competitive supply allocates scarce inputs across rival outputs.',
      'Total stock is stored inventory; effective supply is quantity actually offered for sale at a price.',
    ],
    quiz: [
      {
        id: '5-1-4-q1',
        question: 'Which event will shift the entire supply curve for Rice to the LEFT (decrease in supply)?',
        options: [
          'A rise in the retail price of rice',
          'A generous government fertiliser subsidy to rice farmers',
          'Severe drought destroying irrigation water and raising input costs',
          'Invention of high-yield mechanical rice harvesters',
        ],
        correctIndex: 2,
        explanation: 'Drought and higher input costs reduce output profitable at every price, shifting supply leftward.',
      },
      {
        id: '5-1-4-q2',
        question: 'Mutton (sheep meat) and Wool share which supply relationship?',
        options: ['Competitive supply', 'Joint supply', 'Composite demand', 'Exceptional backward supply'],
        correctIndex: 1,
        explanation: 'Raising sheep produces both meat and wool together—classic joint supply.',
      },
      {
        id: '5-1-4-q3',
        question: 'What is the difference between a merchant’s "Total Stock" and "Effective Supply"?',
        options: [
          'Stock is perishable while supply is metallic',
          'Stock is all goods available in storage, whereas supply is only the quantity willingly offered for sale at a specific price',
          'Supply is always larger than stock',
          'There is zero difference',
        ],
        correctIndex: 1,
        explanation: 'A seller may hoard part of warehouse stock rather than supplying all of it at a low current price.',
      },
      {
        id: '5-1-4-q4',
        question: 'When government imposes a new excise tax per crate on soft-drink bottlers, how does the supply curve respond?',
        options: [
          'Shifts vertically/leftward (higher marginal cost at every output)',
          'Shifts rightward',
          'Moves downward along the same curve',
          'Becomes horizontal',
        ],
        correctIndex: 0,
        explanation: 'Taxes raise firms’ unit costs, shrinking willingness to supply at each price and shifting supply left.',
      },
      {
        id: '5-1-4-q5',
        question: 'Why does the individual supply curve of labour sometimes bend BACKWARD at very high wage rates?',
        options: [
          'Workers forget how to work',
          'High earners value extra leisure time more than additional wages beyond a high income threshold',
          'Firms ban overtime everywhere',
          'Taxes drop to zero',
        ],
        correctIndex: 1,
        explanation: 'Once high wages satisfy core needs, the income effect leads workers to buy more leisure by cutting hours worked.',
      },
      {
        id: '5-1-4-q6',
        question: 'Using the same limited farmland to grow either Cocoa or Oil Palm places those two crops in:',
        options: ['Joint demand', 'Joint supply', 'Competitive supply', 'Complementary demand'],
        correctIndex: 2,
        explanation: 'Allocating limited land to one crop reduces capacity for the alternative crop—competitive supply.',
      },
      {
        id: '5-1-4-q7',
        question: 'For original artworks by a late master painter, the supply curve is:',
        options: [
          'Downward sloping',
          'Horizontal',
          'Vertical (fixed / perfectly inelastic supply)',
          'Negatively curved',
        ],
        correctIndex: 2,
        explanation: 'Fixed quantities that cannot be reproduced regardless of rising price form a vertical supply line.',
      },
      {
        id: '5-1-4-q8',
        question: 'A sudden rise in the OWN price of tomatoes from ₦500 to ₦900 per basket causes farmers to bring more baskets to market. Graphically this is:',
        options: [
          'A rightward shift of the supply curve',
          'An upward movement (extension) along the existing supply curve',
          'A leftward shift of the demand curve',
          'A drop in equilibrium',
        ],
        correctIndex: 1,
        explanation: 'Changes in the product’s own price produce movements along the same supply curve.',
      },
    ],
  },
  {
    topicId: '5-1-5',
    readMinutes: 10,
    diagramId: 'supply-demand-equilibrium',
    definitions: [
      {
        term: 'Market Equilibrium (Pe, Qe)',
        definition:
          'The market-clearing price (Pe) and quantity (Qe) where Quantity Demanded EXACTLY equals Quantity Supplied (Qd = Qs), leaving zero surplus and zero shortage.',
      },
      {
        term: 'Disequilibrium: Surplus vs Shortage',
        definition:
          'Above Pe, Qs > Qd creating Excess Supply (Surplus) that pushes price DOWN. Below Pe, Qd > Qs creating Excess Demand (Shortage) that bids price UP.',
      },
      {
        term: 'Price Ceiling (Maximum Price) vs Price Floor (Minimum Price)',
        definition:
          'A binding Price Ceiling is set BELOW Pe to shield poor consumers (causing persistent SHORTAGES & black markets). A binding Price Floor (e.g. Minimum Wage) is set ABOVE Pe to protect producers/workers (causing persistent SURPLUSES/unemployment).',
      },
    ],
    bigIdea:
      'Think of equilibrium like a tug-of-war at rest! Whenever price sits ABOVE Pe, dusty unsold stock piles up on shop shelves until sellers slash prices back down. Test the Equilibrium Explorer above by dragging the price slider and triggering demand/supply shocks!',
    sections: [
      {
        title: '1. Algebraic Equilibrium Worked Example (WAEC Classic)',
        paragraphs: [
          'Exam boards frequently give linear equations for Demand and Supply and ask you to solve for Pe, Qe, and disequilibrium gaps:',
        ],
        equation: 'Example: Qd = 60 − 2P   and   Qs = 12 + 4P',
        bullets: [
          {
            label: 'Step 1 — Equate Qd = Qs',
            detail: '60 − 2P = 12 + 4P ⇒ 60 − 12 = 4P + 2P ⇒ 48 = 6P ⇒ Equilibrium Price Pe = ₦8.',
          },
          {
            label: 'Step 2 — Plug Pe into either equation for Qe',
            detail: 'Qe = 60 − 2(8) = 60 − 16 = 44 units (check Qs = 12 + 4(8) = 44 ✔).',
          },
          {
            label: 'Step 3 — Test a Price Ceiling at P = ₦5',
            detail: 'Qd = 60 − 2(5) = 50; Qs = 12 + 4(5) = 32 ⇒ Shortage (Excess Demand) = 50 − 32 = 18 units!',
          },
        ],
      },
      {
        title: '2. Comparative Statics: Simultaneous Curve Shifts',
        paragraphs: [
          'Predict how Pe and Qe react when Demand or Supply shifts cleanly:',
        ],
        table: {
          headers: ['Shock Scenario', 'Equilibrium Price (Pe)', 'Equilibrium Quantity (Qe)'],
          rows: [
            ['Demand shifts RIGHT (↑D), Supply unchanged', 'RISES ↑', 'RISES ↑'],
            ['Demand shifts LEFT (↓D), Supply unchanged', 'FALLS ↓', 'FALLS ↓'],
            ['Supply shifts RIGHT (↑S), Demand unchanged', 'FALLS ↓', 'RISES ↑'],
            ['Supply shifts LEFT (↓S), Demand unchanged', 'RISES ↑', 'FALLS ↓'],
          ],
        },
      },
      {
        title: '3. Watch Out for Price Ceiling vs Price Floor Positions!',
        paragraphs: [
          'Why is a Price Ceiling placed BELOW Pe while a Price Floor sits ABOVE Pe? Think of a room:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Ceiling Holds Prices DOWN; Floor Props Prices UP!',
          body: '• A binding PRICE CEILING (maximum legal price, like rent/fuel caps) stops price rising to Pe, so it MUST sit BELOW Pe to bite → creates SHORTAGE, queues, rationing & black-market profiteering!\n• A binding PRICE FLOOR (minimum price, like minimum farm price or minimum wage) stops price falling to Pe, so it MUST sit ABOVE Pe to bite → creates SURPLUS unsold stock (or unemployment in labour markets)!',
        },
      },
    ],
    examTraps: [
      'A maximum legal price (Price Ceiling) set ABOVE Pe is totally non-binding (the market naturally settles below it at Pe)! It only binds when placed BELOW Pe.',
      'Equilibrium price is NOT necessarily "fair" or "low"—it simply clears the market where Qd = Qs.',
      'Increase in Supply lowers Pe and raises Qe; Increase in Demand raises BOTH Pe and Qe.',
    ],
    recap: [
      'Equilibrium satisfies Qd = Qs with zero excess demand or supply.',
      'Excess supply (Qs > Qd) pushes price down; Excess demand (Qd > Qs) pushes price up.',
      'Effective price ceilings sit BELOW Pe (causing shortages/black markets); effective price floors sit ABOVE Pe (causing surpluses).',
      'Solve simultaneous linear Qd and Qs equations by setting Qd = Qs first to extract Pe, then Qe.',
    ],
    quiz: [
      {
        id: '5-1-5-q1',
        question: 'Given the demand function Qd = 80 − 3P and supply function Qs = 20 + 2P, find the equilibrium price Pe and quantity Qe.',
        options: ['Pe = ₦10, Qe = 50', 'Pe = ₦12, Qe = 44', 'Pe = ₦15, Qe = 35', 'Pe = ₦20, Qe = 20'],
        correctIndex: 1,
        explanation: '80 − 3P = 20 + 2P ⇒ 60 = 5P ⇒ Pe = ₦12. Substitute back: Qe = 80 − 3(12) = 44.',
      },
      {
        id: '5-1-5-q2',
        question: 'Using the same equations (Qd = 80 − 3P, Qs = 20 + 2P), if government fixes a maximum legal price (ceiling) at ₦8, what will exist in the market?',
        options: ['Market equilibrium', 'A surplus of 20 units', 'A shortage of 20 units', 'A shortage of 36 units'],
        correctIndex: 2,
        explanation: 'At P = ₦8: Qd = 80 − 24 = 56; Qs = 20 + 16 = 36. Shortage = Qd − Qs = 56 − 36 = 20 units.',
      },
      {
        id: '5-1-5-q3',
        question: 'What happens when a binding Price Floor (Minimum Price) is legislated ABOVE the equilibrium price?',
        options: [
          'Persistent shortage and empty shelves',
          'Persistent surplus (excess supply) above what buyers will purchase',
          'Instant drop in production costs',
          'Zero impact on market quantities',
        ],
        correctIndex: 1,
        explanation: 'Above Pe, suppliers wish to sell more than buyers wish to buy (Qs > Qd), producing a surplus.',
      },
      {
        id: '5-1-5-q4',
        question: 'If a bumper harvest shifts the Supply curve for maize RIGHTWARD while Demand stays unchanged, what happens to equilibrium price and quantity?',
        options: [
          'Price rises and quantity falls',
          'Both price and quantity rise',
          'Price falls and quantity rises',
          'Both price and quantity fall',
        ],
        correctIndex: 2,
        explanation: 'Greater supply creates temporary surplus at old Pe, driving price downward and raising equilibrium quantity.',
      },
      {
        id: '5-1-5-q5',
        question: 'What is a common unintended consequence of a government price ceiling held strictly below market equilibrium?',
        options: [
          'Massive unsold surpluses rotting in farms',
          'Long queues, rationing, and emergence of illegal black markets',
          'Immediate fall in consumer demand',
          'Firms competing by cutting prices further',
        ],
        correctIndex: 1,
        explanation: 'When Qd > Qs at capped prices, rationing and illicit higher-price trading emerge.',
      },
      {
        id: '5-1-5-q6',
        question: 'At any price BELOW market equilibrium Pe, how do market forces restore equilibrium if prices are free to adjust?',
        options: [
          'Excess supply forces sellers to cut prices',
          'Excess demand causes competing buyers to bid prices upward until Qd = Qs',
          'Supply shifts left automatically',
          'Demand drops permanently',
        ],
        correctIndex: 1,
        explanation: 'Shortage encourages buyers to offer higher prices, expanding Qs and contracting Qd until equilibrium returns.',
      },
      {
        id: '5-1-5-q7',
        question: 'Suppose popular celebrities promote a new sneaker (Demand shifts right) while Supply remains fixed. What is the new equilibrium?',
        options: [
          'Higher Pe and higher Qe',
          'Lower Pe and higher Qe',
          'Higher Pe and lower Qe',
          'Unchanged Pe and lower Qe',
        ],
        correctIndex: 0,
        explanation: 'Rightward demand shift along an upward-sloping supply curve raises BOTH price and quantity.',
      },
      {
        id: '5-1-5-q8',
        question: 'A statutory Minimum Wage set ABOVE the equilibrium wage for unskilled workers acts economically as a:',
        options: [
          'Price ceiling creating a shortage of workers',
          'Price floor that may create an excess supply of labour (unemployment)',
          'Subsidy shifting demand right',
          'Neutral tax',
        ],
        correctIndex: 1,
        explanation: 'Minimum wages sit above market-clearing wage (Price Floor), raising job seekers above employer hiring.',
      },
    ],
  },
  {
    topicId: '5-1-6',
    readMinutes: 11,
    diagramId: 'elasticity-simulator',
    definitions: [
      {
        term: 'Price Elasticity of Demand (PED)',
        definition:
          'Measures the degree of responsiveness of quantity demanded to a change in price: PED = (%ΔQd) / (%ΔP). Categorised using |PED|: Elastic (>1), Inelastic (<1), Unitary (=1), Perfectly Inelastic (0), Perfectly Elastic (∞).',
      },
      {
        term: 'Income (YED) & Cross-Price Elasticity (XED)',
        definition:
          'YED = (%ΔQd) / (%ΔY): POSITIVE for Normal goods, NEGATIVE for Inferior goods! XED = (%ΔQd of X) / (%ΔP of Y): POSITIVE for Substitutes, NEGATIVE for Complements!',
      },
      {
        term: 'Total Revenue Test (TR = P × Q)',
        definition:
          'When demand is INELASTIC (<1), raising price INCREASES Total Revenue. When demand is ELASTIC (>1), raising price DECREASES Total Revenue. When UNITARY (=1), TR stays constant!',
      },
    ],
    bigIdea:
      'Think of elasticity like a rubber band vs an iron bar! Essentials with NO close substitutes (insulin, table salt, petrol) have INELASTIC demand (buyers can’t easily quit when price jumps, so raising price increases total revenue!). Goods with lots of substitutes (one brand of biscuits) are ELASTIC—raising price drives shoppers elsewhere and drops revenue! Test this live in the Elasticity Simulator above.',
    sections: [
      {
        title: '1. Complete Elasticity Formulas & Classification',
        paragraphs: [
          'Notice the exact sign rules for YED and XED—do NOT drop the plus/minus signs on those two!',
        ],
        table: {
          headers: ['Elasticity Type', 'Formula', 'Key Value Interpretation'],
          rows: [
            ['Price Elasticity (PED)', '[(Q₂ − Q₁)/Q₁] ÷ [(P₂ − P₁)/P₁] (or Midpoint)', '|PED| > 1 Elastic; < 1 Inelastic; = 1 Unitary; 0 Vertical; ∞ Horizontal'],
            ['Income Elasticity (YED)', '(%ΔQd) ÷ (%ΔIncome)', 'YED > 0 Normal good (Luxury if > 1); YED < 0 Inferior good'],
            ['Cross Elasticity (XED)', '(%ΔQd of Good A) ÷ (%ΔP of Good B)', 'XED > 0 Substitutes; XED < 0 Complements; 0 Unrelated'],
            ['Price Elasticity of Supply (PES)', '(%ΔQs) ÷ (%ΔP)', 'Always positive (upward S); higher in Long Run than Immediate Run'],
          ],
        },
      },
      {
        title: '2. Worked PED + Total Revenue Calculation',
        paragraphs: [
          'The price of a notebook increases from ₦200 to ₦250 (+25%), causing sales to fall from 100 units to 90 units (−10%):',
        ],
        bullets: [
          {
            label: 'Step 1 — Compute |PED|',
            detail: '|PED| = |−10% ÷ +25%| = 0.40 (< 1 ⇒ INELASTIC demand!).',
          },
          {
            label: 'Step 2 — Verify With Total Revenue',
            detail: 'TR₁ = ₦200 × 100 = ₦20,000. TR₂ = ₦250 × 90 = ₦22,500 (+₦2,500 gain!). Because PED < 1, higher price raised Total Revenue!',
          },
          {
            label: 'Main Determinants of PED (SPLAT)',
            detail: 'Substitutes availability (more substitutes = more elastic), Proportion of income spent, Luxury vs Necessity, Addiction/Habit, Time horizon.',
          },
        ],
      },
      {
        title: '3. Elasticity & Who Bears Indirect Taxes (Tax Incidence)!',
        paragraphs: [
          'Governments love taxing inelastic goods like cigarettes and fuel—because consumers absorb most of the burden:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Tax Incidence Rule: Inelastic Side Pays More!',
          body: '• When Demand is INELASTIC and Supply is Elastic → CONSUMERS bear the larger share of an indirect tax!\n• When Demand is ELASTIC and Supply is Inelastic → PRODUCERS bear the larger share!\n• If Demand is Perfectly Inelastic (PED = 0, vertical curve), CONSUMERS pay 100% of the tax!',
        },
      },
    ],
    examTraps: [
      'Never drop the minus sign when interpreting Income (YED) or Cross-Price (XED) elasticity—negative YED proves an INFERIOR good, while negative XED proves COMPLEMENTS!',
      'Along a straight downward-sloping demand curve, PED is NOT constant: it is Elastic (>1) in the upper half, Unitary (=1) at the midpoint, and Inelastic (<1) in the lower half! (Only a rectangular hyperbola has constant unitary PED = 1 everywhere.)',
      'To boost revenue on an ELASTIC good, a seller must LOWER price, not raise it!',
    ],
    recap: [
      'PED = %ΔQd / %ΔP: Elastic (>1), Inelastic (<1), Unitary (=1), Perfectly Inelastic (0), Perfectly Elastic (∞).',
      'Total Revenue Test: raising price raises TR if inelastic (<1), lowers TR if elastic (>1), leaves TR flat if unitary (=1).',
      'YED > 0 = Normal, YED < 0 = Inferior; XED > 0 = Substitutes, XED < 0 = Complements.',
      'Tax burden falls more heavily on whichever side (buyers or sellers) is MORE price-inelastic.',
    ],
    quiz: [
      {
        id: '5-1-6-q1',
        question: 'When the price of cooking oil rises by 20%, quantity demanded drops by only 5%. What is the numerical PED and demand type?',
        options: ['4.0 — Elastic', '0.25 — Inelastic', '1.0 — Unitary elastic', '0.0 — Perfectly inelastic'],
        correctIndex: 1,
        explanation: '|PED| = 5% / 20% = 0.25 (< 1), meaning demand is price inelastic.',
      },
      {
        id: '5-1-6-q2',
        question: 'A cinema finds that demand for its weekend tickets has |PED| = 1.6. To INCREASE total ticket revenue, the manager should:',
        options: [
          'Raise ticket prices sharply',
          'Lower ticket prices slightly so quantity sold rises by more than 1.6× the percentage price cut',
          'Keep shelves empty',
          'Stop advertising',
        ],
        correctIndex: 1,
        explanation: 'For elastic demand (|PED| > 1), price and Total Revenue move in OPPOSITE directions—cutting price raises revenue.',
      },
      {
        id: '5-1-6-q3',
        question: 'If the Cross-Price Elasticity of Demand (XED) between Good M and Good N is −1.8, then Goods M and N are:',
        options: ['Close substitutes', 'Unrelated goods', 'Complements (consumed together)', 'Giffen goods'],
        correctIndex: 2,
        explanation: 'Negative XED means a price rise in one lowers demand for the other—proving they are complements.',
      },
      {
        id: '5-1-6-q4',
        question: 'An Income Elasticity of Demand (YED) of −0.5 proves that a commodity is:',
        options: ['A luxury good', 'An inferior good', 'A normal necessity', 'Perfectly elastic'],
        correctIndex: 1,
        explanation: 'Negative YED means demand decreases as consumer income increases, defining an inferior good.',
      },
      {
        id: '5-1-6-q5',
        question: 'Which curve represents Unitary Price Elasticity of Demand (PED = 1) at every single point along it?',
        options: ['Vertical straight line', 'Horizontal straight line', 'Rectangular hyperbola', 'Upward-sloping straight line'],
        correctIndex: 2,
        explanation: 'Along a rectangular hyperbola (P × Q = constant), Total Revenue never changes at any price, keeping PED = 1 everywhere.',
      },
      {
        id: '5-1-6-q6',
        question: 'Why does a government earn reliable tax revenue from excise duties on petrol and cigarettes without destroying sales volume?',
        options: [
          'Both have perfectly elastic demand',
          'Both have highly INELASTIC demand, so buyers absorb most of the tax burden',
          'Both are inferior goods',
          'Sellers give them away free',
        ],
        correctIndex: 1,
        explanation: 'Because buyers have few substitutes or strong habit/necessity, quantity drops little and consumers bear most of the indirect tax.',
      },
      {
        id: '5-1-6-q7',
        question: 'Which factor makes the Price Elasticity of Supply (PES) higher for manufactured plastic buckets than for fresh cocoa beans?',
        options: [
          'Buckets can be stored and scaled up quickly in factories, whereas cocoa requires years of biological tree growth',
          'Cocoa has infinite supply',
          'Buckets require zero raw materials',
          'Plastic cannot be moulded',
        ],
        correctIndex: 0,
        explanation: 'Short production time, spare capacity, and easy storage yield much higher supply elasticity.',
      },
      {
        id: '5-1-6-q8',
        question: 'On a normal downward-sloping straight-line demand curve, where is PED equal to exactly 1?',
        options: [
          'At the vertical price intercept',
          'At the horizontal quantity intercept',
          'At the exact geometric midpoint of the demand line',
          'Nowhere on a straight line',
        ],
        correctIndex: 2,
        explanation: 'On a linear demand curve, |PED| > 1 above the midpoint, = 1 at the midpoint, and < 1 below the midpoint.',
      },
    ],
  },
];
