import { LessonEnrichment } from './chemEnrichSs1';

export const ECON_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '5-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Scale of Preference',
        definition: 'A list of wants arranged strictly in order of descending relative importance, helping individuals, firms, and governments allocate scarce resources rationally.',
      },
    ],
    sections: [
      {
        title: '4. Lionel Robbins’ Definition, Opportunity Cost & Scale-of-Preference Drills',
        paragraphs: [
          'Lionel Robbins (1932) defines economics as “a science which studies human behaviour as a relationship between ends and scarce means which have alternative uses.” Every WAEC question on basic concepts traces back to four linked pillars: **Wants** (unlimited), **Scarcity** (limited supply relative to wants), **Choice** (selecting from a scale of preference), and **Opportunity Cost** (the next-best alternative forgone).',
          'Never confuse **Opportunity Cost** (real cost — the physical item you gave up!) with **Money Cost** (accounting expenditure — the Naira amount you paid). Also distinguish **Positive Economics** (“what is” — testable facts like inflation rate) from **Normative Economics** (“what ought to be” — value judgements like “fuel subsidies should rise”).',
        ],
        equation: 'Scarcity → Scale of Preference → Choice → Opportunity Cost (next-best alternative forgone)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Scale of Preference & True Opportunity Cost',
          body: 'Problem: Tunde has ₦15,000 and lists his wants in order of priority:\n1. Textbook — ₦10,000\n2. Calculator — ₦5,000\n3. Pair of shoes — ₦9,000\n4. Headphones — ₦4,000\n\nQuestion: Which items will he buy, and what is the opportunity cost of his purchase?\nStep 1 (Allocate from top of scale): Textbook (₦10,000) + Calculator (₦5,000) = ₦15,000 (budget exhausted!).\nStep 2 (Identify next-best alternative forgone): The highest-ranked unsatisfied item is **the pair of shoes** (NOT both shoes and headphones, and NOT ₦15,000!).\nAnswer: Opportunity cost = **the pair of shoes**.',
        },
      },
    ],
    examTraps: [
      'A **Free Good** (like fresh air or sunlight) has zero opportunity cost and unlimited supply; **Economic Goods** are scarce and command a price.',
    ],
  },
  '5-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. PPC Calculations, Marginal Opportunity Cost & Growth Shifts',
        paragraphs: [
          'The Production Possibility Curve (PPC / PPF) shows maximum output combinations of two goods using all available resources and technology. Points **on** the curve are productively efficient; points **inside** indicate unemployment or inefficiency; points **outside** are currently unattainable unless the economy achieves economic growth (more resources, better technology, or improved human capital).',
          'A **concave (bowed-out)** PPC demonstrates the **Law of Increasing Opportunity Cost** (resources are not equally suited to both goods). A **straight-line** PPC demonstrates constant opportunity cost.',
        ],
        equation: 'Opportunity Cost of gaining ΔX = |ΔY lost| / ΔX gained   |   Outward PPC Shift = Economic Growth',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: PPC Table & Increasing Opportunity Cost',
          body: 'Schedule (Guns vs Butter):\n• Combo A: 0 Guns, 20 Butter\n• Combo B: 1 Gun, 18 Butter\n• Combo C: 2 Guns, 14 Butter\n• Combo D: 3 Guns, 8 Butter\n• Combo E: 4 Guns, 0 Butter\n\nCalculate the opportunity cost of producing the 2nd, 3rd, and 4th Gun:\n• From B → C (2nd Gun): 18 − 14 = **4 units of Butter**\n• From C → D (3rd Gun): 14 − 8 = **6 units of Butter**\n• From D → E (4th Gun): 8 − 0 = **8 units of Butter**\nConclusion: Because the butter forgone rises (2 → 4 → 6 → 8), the PPC is **concave (bowed outward)** from the origin!',
        },
      },
    ],
    examTraps: [
      'Moving from a point INSIDE the PPC to a point ON the PPC is **efficiency recovery** (reducing unemployment), NOT outward economic growth!',
    ],
  },
  '5-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Comparing Capitalism, Socialism & Mixed Economy Resource Allocation',
        paragraphs: [
          'Every economic system answers three core questions — *What to produce? How to produce? For whom to produce?* — using a different control mechanism. Under **Capitalism (Free Market)**, the **price mechanism (invisible hand)** allocates resources with private ownership and profit motive. Under **Socialism (Command)**, a central planning authority owns major resources and aims for equity. In practice, almost every modern nation (including Nigeria) operates a **Mixed Economy** balancing private enterprise with public regulation and welfare services.',
        ],
        equation: 'Price Mechanism (Capitalism)  vs  Central Plan (Socialism)  vs  Market + State (Mixed)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Classifying Public vs Merit Goods',
          body: '• **Public Good** (e.g. national defence, street lighting): Non-excludable & non-rival → private firms won’t supply it because of the **free-rider problem**, so government provides it.\n• **Merit Good** (e.g. primary education, vaccination): Under-consumed in a free market due to positive externalities → government subsidises it.\n• **Demerit Good** (e.g. tobacco, alcohol): Over-consumed due to negative externalities → government taxes or regulates it.',
        },
      },
    ],
    examTraps: [
      'Under **Consumer Sovereignty**, buyers steer what firms produce through their spending votes — it exists strongest in a **Capitalist** system, NOT Socialism.',
    ],
  },
  '5-1-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Change in Quantity Demanded vs Change in Demand & Linear Equations',
        paragraphs: [
          'The #1 demand trap in WAEC/JAMB: a change in the **commodity’s own price** causes a **movement along** the same demand curve (*extension/expansion* when price falls; *contraction* when price rises). Any **non-price factor** (income, taste, population, price of substitutes/complements, future price expectations) causes an entire **shift** of the curve (rightward = increase; leftward = decrease).',
          'For normal goods, higher income shifts demand right. For **inferior goods**, higher income shifts demand LEFT. **Giffen goods** (extreme staple foods for low-income households) and **Veblen/ostentatious goods** (luxury status symbols) display exceptional upward-sloping demand curves.',
        ],
        equation: 'Linear Demand Function: Qd = a − bP   (negative slope −b confirms inverse price–quantity law)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Cross-Good Shift & Demand Equation',
          body: 'Problem A: Given Qd = 40 − 2P, build the quantity demanded at P = ₦5, ₦10, and ₦15.\n• At P = ₦5: Qd = 40 − 2(5) = **30 units**\n• At P = ₦10: Qd = 40 − 2(10) = **20 units**\n• At P = ₦15: Qd = 40 − 2(15) = **10 units**\n(Slope = −2 means every ₦1 price rise reduces Qd by 2 units!)\n\nProblem B: If the price of **tea** rises, what happens to the demand curve of **coffee** (substitute) vs **sugar** (complement)?\n• Coffee (substitute): buyers switch to coffee → demand **shifts RIGHT**.\n• Sugar (complement): fewer cups of tea made → demand for sugar **shifts LEFT**.',
        },
      },
    ],
    examTraps: [
      'A price rise for **good X** causes a **contraction** along X’s demand curve — NEVER write “the demand curve of X shifted left”!',
    ],
  },
  '5-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Supply Function Calculations, Joint/Competitive Supply & Shifters',
        paragraphs: [
          'By the Law of Supply, price and quantity supplied move positively (Qs = c + dP). Changes in own price cause a **movement** along the supply curve; changes in **cost of production**, **technology**, **indirect taxes**, **subsidies**, **weather**, or **number of sellers** cause a **shift** of the entire supply curve.',
          'Indirect taxes raise unit cost and shift supply **LEFT (upward)**; government subsidies lower unit cost and shift supply **RIGHT (downward)**.',
        ],
        equation: 'Linear Supply Function: Qs = c + dP   (positive slope +d confirms direct price–supply law)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Joint Supply vs Competitive Supply',
          body: '• **Joint Supply**: Two outputs from ONE source (e.g. beef & leather hides; petrol & kerosene; palm oil & palm kernel). If the price of beef rises, farmers slaughter more cattle → supply of **leather hides rises (shifts right)** automatically!\n• **Competitive Supply**: Two outputs competing for the SAME input/land (e.g. maize vs cassava on one farm; fuel ethanol vs food corn). If maize price rises, farmers plant more maize → supply of **cassava falls (shifts left)**!',
        },
      },
    ],
    examTraps: [
      'Distinguish **Total Stock** (all units available in warehouses/farms) from **Effective Supply** (the exact quantity sellers offer for sale at a specific price and time).',
    ],
  },
  '5-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Full Equilibrium, Excess Demand/Supply & Price Control Calculations',
        paragraphs: [
          'Market equilibrium occurs where **Qd = Qs**, clearing both shortages and surpluses. If a government sets a **Maximum Price (Price Ceiling)** BELOW equilibrium (e.g. rent control, fuel cap), it creates persistent **Excess Demand (shortage)** and black markets. If it sets a **Minimum Price (Price Floor)** ABOVE equilibrium (e.g. minimum wage, farm support), it creates persistent **Excess Supply (surplus)** or unemployment.',
        ],
        equation: 'Equilibrium: Qd = Qs   |   Shortage = Qd − Qs (at P < Pe)   |   Surplus = Qs − Qd (at P > Pe)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Equilibrium, Price Ceiling & Shortage',
          body: 'Problem: Given Qd = 120 − 4P and Qs = 20 + 6P:\n(i) Find equilibrium price (Pe) and quantity (Qe).\n(ii) If government fixes a maximum price of ₦8, calculate the resulting shortage or surplus.\n\nStep 1 (Equilibrium: Qd = Qs): 120 − 4P = 20 + 6P → 100 = 10P → **Pe = ₦10**.\nStep 2 (Substitute into either equation): Qe = 120 − 4(10) = **80 units**.\n(Check Qs = 20 + 6(10) = 80 ✓.)\nStep 3 (At fixed price P = ₦8 < ₦10):\n• Qd = 120 − 4(8) = 88 units\n• Qs = 20 + 6(8) = 68 units\nResult: Since Qd > Qs, there is a **shortage (excess demand) of 20 units** (88 − 68).',
        },
      },
    ],
    examTraps: [
      'A price **ceiling** is only effective (binding) when set **BELOW** equilibrium; a price **floor** is only effective when set **ABOVE** equilibrium!',
    ],
  },
  '5-1-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. PED, PES, YED, XED Formulas & Total Revenue / Tax Incidence Rules',
        paragraphs: [
          'Always compute elasticity as **(% Δ Quantity) ÷ (% Δ Price or Income)**. Use **Total Revenue (TR = P × Q)** to verify PED intuitively: when demand is **inelastic (|PED| < 1)**, price and TR move in the **same direction** (raise P → TR rises!). When demand is **elastic (|PED| > 1)**, price and TR move in **opposite directions** (cut P → TR rises!).',
          'For **Income Elasticity (YED)**: YED > 0 = normal good (> 1 luxury; 0–1 necessity); YED < 0 = inferior good. For **Cross Elasticity (XED)**: XED > 0 = substitutes; XED < 0 = complements.',
        ],
        equation: 'PED = %ΔQd / %ΔP   |   YED = %ΔQd / %ΔY   |   XED = %ΔQx / %ΔPy   |   TR = P × Q',
        table: {
          headers: ['Elasticity Value', 'Classification', 'Tax Incidence (Who Pays More?)'],
          rows: [
            ['|PED| < 1 (or 0)', 'Inelastic (perfectly inelastic = 0)', 'CONSUMERS bear the larger share of indirect tax'],
            ['|PED| > 1 (or ∞)', 'Elastic (perfectly elastic = ∞)', 'PRODUCERS bear the larger share of indirect tax'],
            ['|PED| = 1', 'Unitary elastic', 'Burden shared evenly; TR stays constant as P changes'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: PED Calculation & Total Revenue Check',
          body: 'Problem: When price of bread rose from ₦400 to ₦500, quantity demanded fell from 100 to 90 loaves. Calculate PED, classify demand, and check Total Revenue.\nStep 1 (% change in Qd): (90 − 100) / 100 × 100% = **−10%**.\nStep 2 (% change in P): (500 − 400) / 400 × 100% = **+25%**.\nStep 3 (PED): |−10% ÷ 25%| = **0.4** (< 1 → **Inelastic**).\nStep 4 (Total Revenue check):\n• Old TR = ₦400 × 100 = ₦40,000\n• New TR = ₦500 × 90 = **₦45,000** (TR rose when price rose — confirms inelastic ✓!).',
        },
      },
    ],
    examTraps: [
      'When calculating percentage change in standard WAEC Economics, divide ΔQ by the **ORIGINAL** quantity Q₁ and ΔP by the **ORIGINAL** price P₁ (not the new value!).',
    ],
  },
};
