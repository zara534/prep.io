import { LessonEnrichment } from './chemEnrichSs1';

export const ECON_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '5-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Tax Rate Systems, Average vs Marginal Tax Rate & Budget Balances',
        paragraphs: [
          'Classify tax systems by what happens to the **percentage of income paid** as income rises: **Progressive** (tax % rises — e.g. PAYE personal income tax), **Proportional** (flat tax % stays constant across incomes), **Regressive** (tax % FALLS as income rises — e.g. flat-rate indirect taxes like VAT or poll tax, because poor households spend a larger share of income!).',
          'For national budgets: **Surplus Budget** (Revenue > Expenditure — used to fight inflation); **Deficit Budget** (Expenditure > Revenue — used to stimulate growth during recession); **Balanced Budget** (Revenue = Expenditure).',
        ],
        equation: 'Average Tax Rate (ATR) = (Tax / Income)×100%   |   Marginal Tax Rate (MTR) = (ΔTax / ΔIncome)×100%',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Identifying Progressive vs Regressive Tax',
          body: 'Problem: Worker A earns ₦50,000 and pays ₦5,000 VAT on goods. Worker B earns ₦200,000 and pays ₦10,000 VAT on goods. Classify the tax.\n• Worker A tax share = (5,000 / 50,000) × 100% = **10%**\n• Worker B tax share = (10,000 / 200,000) × 100% = **5%**\nResult: Although Worker B pays more *money*, the *percentage* of income paid falls from 10% to 5% → **REGRESSIVE tax!**',
        },
      },
    ],
    examTraps: [
      'A tax is **Direct** when the payer cannot shift the burden (e.g. income tax, company tax); **Indirect** when the burden can be shifted onto buyers via higher prices (e.g. VAT, excise & customs duties).',
    ],
  },
  '5-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Absolute vs Comparative Advantage & Terms of Trade Math',
        paragraphs: [
          'David Ricardo proved that even if Country A is more efficient at producing BOTH goods (**Absolute Advantage**), trade STILL benefits both nations as long as their **opportunity cost ratios differ** (**Comparative Advantage**). Each country should specialise in the good where it has the **lowest domestic opportunity cost**!',
          'The **Terms of Trade (ToT)** index compares export prices to import prices. A rise above 100 is **favourable** (each unit of export buys more imports); a fall below 100 is **unfavourable**.',
        ],
        equation: 'Terms of Trade (ToT) = (Export Price Index / Import Price Index) × 100',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Comparative Advantage & ToT Calculation',
          body: 'Output per worker:\n• Country X: 20 Cocoa OR 10 Cloth\n• Country Y: 12 Cocoa OR 12 Cloth\nStep 1 (Compare Opportunity Costs):\n• Country X: 1 Cloth costs 20/10 = **2 Cocoa**;  1 Cocoa costs 10/20 = **0.5 Cloth**.\n• Country Y: 1 Cloth costs 12/12 = **1 Cocoa**;  1 Cocoa costs 12/12 = **1 Cloth**.\nStep 2 (Specialise at LOWEST cost):\n• Country X specialises in **Cocoa** (0.5 < 1 Cloth).\n• Country Y specialises in **Cloth** (1 < 2 Cocoa).\n\nTerms of Trade Check: If Export Price Index = 110 and Import Price Index = 125:\nToT = (110 / 125) × 100 = **88** (< 100 → **Unfavourable Terms of Trade**).',
        },
      },
    ],
    examTraps: [
      'Remember a **Tariff** is a tax on imports (raises government revenue), while a **Quota** is a physical quantitative limit on imports (generates no direct tariff revenue unless licences are auctioned).',
    ],
  },
  '5-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Balance of Trade vs Current Account vs Overall Balance of Payments',
        paragraphs: [
          'Do NOT mix up **Balance of Trade (BoT)** and **Balance of Payments (BoP)**. BoT covers ONLY *visible* physical goods (exports − imports). The **Current Account** adds *invisible* services (shipping, tourism, banking, insurance), net investment income, and current transfers. The **Capital/Financial Account** records FDI, portfolio investment, loans, and debt flows.',
          'Accounting-wise, the **overall BoP always balances** (with central bank official reserve changes closing any gap), whereas **autonomous deficits** happen when autonomous outflows exceed inflows.',
        ],
        equation: 'BoT = Visible Exports − Visible Imports   |   Current Acc = BoT + Invisibles + Net Income + Transfers',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Calculating BoT & Current Account Balance',
          body: 'Given (in $ million):\nVisible Exports = 800, Visible Imports = 950, Invisible Exports = 200, Invisible Imports = 120, Net Transfers = +50.\n• **Balance of Trade** = 800 − 950 = **−$150m (deficit)**.\n• **Invisibles Balance** = 200 − 120 = **+$80m (surplus)**.\n• **Current Account Balance** = −150 + 80 + 50 = **−$20m (deficit)**.',
        },
      },
    ],
    examTraps: [
      '**IMF** provides short-term loans to correct Balance of Payments crises; the **World Bank (IBRD)** funds long-term physical infrastructure and poverty-reduction projects!',
    ],
  },
  '5-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Economic Growth vs Development, Per Capita Income & HDI Pillars',
        paragraphs: [
          '**Economic Growth** is purely quantitative — a sustained rise in real GDP or real GDP per capita. **Economic Development** is broader and qualitative — combining growth with rising literacy, healthcare, life expectancy, equitable income distribution, and modern institutional infrastructure.',
          'The UN **Human Development Index (HDI)** scores countries from 0 to 1 across exactly three pillars: (1) **Long and healthy life** (life expectancy at birth), (2) **Knowledge** (mean & expected years of schooling), and (3) **Decent standard of living** (GNI per capita, PPP).',
        ],
        equation: 'Per Capita Income = Real GDP / Total Population   |   Growth Rate = [(GDP₂ − GDP₁)/GDP₁] × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Why Real GDP Growth Alone Can Miss Development',
          body: 'Problem: A country’s Real GDP grew by 4% in a year, while its population grew by 5%. What happened to average living standards (Per Capita Income)?\nApprox. % change in Per Capita Income ≈ GDP growth − Population growth = 4% − 5% = **−1% (declined!)**.\nEven though total output expanded, each citizen is slightly worse off on average unless output growth outpaces population growth!',
        },
      },
    ],
    examTraps: [
      'A country can have high **GDP per capita** (e.g. from oil exports) yet low **HDI** if wealth is concentrated and literacy/healthcare lag behind!',
    ],
  },
  '5-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Population Growth, Dependency Ratio, Density & Malthusian Theory',
        paragraphs: [
          'WAEC tests four fast demographic formulas every year: Natural Growth Rate, Total Growth Rate (including net migration), Population Density, and Dependency Ratio. **Optimum Population** is the exact size that yields the highest **output (income) per head** given current resources and technology — NOT the smallest population!',
          'Thomas Malthus argued that population grows **geometrically** (1, 2, 4, 8, 16) while food supply grows only **arithmetically** (1, 2, 3, 4, 5), risking famine unless checked by preventive checks (moral restraint, delayed marriage) or positive checks (war, famine, disease).',
        ],
        equation: 'Density = Pop / Area   |   Growth Rate = (CBR − CDR) + Net Migration   |   Dep. Ratio = [(0–14) + (65+)] / (15–64) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Population Growth & Dependency Ratio',
          body: 'Problem: A town of 200,000 people has 70,000 children (0–14), 120,000 working-age adults (15–64), and 10,000 elderly (65+). In one year, CBR = 32 per 1,000, CDR = 12 per 1,000, and net migration = +5 per 1,000.\n• **Dependency Ratio** = (70,000 + 10,000) / 120,000 × 100% = 80,000 / 120,000 × 100% = **66.7%** (approx. 2 dependants per 3 workers).\n• **Annual Population Growth Rate** = (32 − 12 + 5) / 1,000 = 25 / 1,000 = **2.5%**.\n• **New Population after 1 year** = 200,000 + (0.025 × 200,000) = **205,000**.',
        },
      },
    ],
    examTraps: [
      'High **population density** does NOT automatically mean **overpopulation** (e.g. Singapore has very high density yet high income per head, whereas a sparse desert nation can still be overpopulated relative to resources!).',
    ],
  },
  '5-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Localisation of Industry & Privatisation vs Commercialisation vs Indigenisation',
        paragraphs: [
          'Distinguish these three core Nigerian policy terms cleanly: **Indigenisation** transfers ownership/equity from *foreigners to citizens*; **Privatisation** sells government-owned enterprises to *private investors*; **Commercialisation** keeps an enterprise *state-owned* while restructuring it to run profitably without government subventions.',
          'Firms cluster (**localisation of industry**) near raw materials (weight-losing industries like cement/sugar), near markets (perishable/fragile goods like bakeries/drinks), or near power/transport hubs to enjoy external economies of scale.',
        ],
        equation: 'Import Substitution (replace imports locally)  vs  Export Promotion (manufacture goods to earn forex)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Classifying Agro-Based Policies',
          body: '• **Marketing Boards**: Stabilised producer prices and stored export crops (cocoa, groundnuts, palm oil), though criticised for paying farmers below world prices.\n• **Weight-losing industry** (e.g. limestone → cement): Locate **near raw material source** to cut transport costs.\n• **Weight-gaining industry** (e.g. bottled soft drinks adding water): Locate **near final market**.',
        },
      },
    ],
    examTraps: [
      'In **Commercialisation**, the government STILL owns the firm; in **Privatisation**, ownership transfers to private shareholders!',
    ],
  },
  '5-3-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. ECOWAS, OPEC & Five Stages of Economic Integration',
        paragraphs: [
          'Memorise the founding facts of Nigeria’s two marquee regional/commodity blocs: **ECOWAS** (founded **May 28, 1975** in Lagos, HQ **Abuja**, aims at West African economic integration & free movement) and **OPEC** (founded **September 1960** in Baghdad, HQ **Vienna, Austria**; Nigeria joined **1971** — a petroleum cartel coordinating production quotas to stabilise global oil prices).',
        ],
        equation: 'Integration Ladder: Free Trade Area → Customs Union → Common Market → Economic Union → Political Union',
        table: {
          headers: ['Stage of Integration', 'Internal Tariffs', 'Common External Tariff', 'Free Labour/Capital Movement', 'Single Currency/Policy'],
          rows: [
            ['Free Trade Area', 'Removed', 'No', 'No', 'No'],
            ['Customs Union', 'Removed', 'YES', 'No', 'No'],
            ['Common Market', 'Removed', 'YES', 'YES', 'No'],
            ['Economic Union', 'Removed', 'YES', 'YES', 'YES'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Distinguishing OPEC vs AfDB vs AfCFTA',
          body: '• **OPEC**: Oil-exporting **producer cartel** controlling output quotas to stabilise crude prices (NOT a regional trade bloc!).\n• **AfDB (African Development Bank)**: Finances infrastructure, energy, and development loans across Africa.\n• **ECOWAS**: Sub-regional West African economic bloc promoting tariff reduction, common passport, and regional security (ECOMOG).',
        },
      },
    ],
    examTraps: [
      'OPEC was founded in **Baghdad (1960)**, NOT Vienna — its *headquarters* is in Vienna, Austria, and Nigeria joined in **1971**!',
    ],
  },
};
