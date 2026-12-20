import { LessonEnrichment } from './chemEnrichSs1';

export const AGRIC_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '8-1-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. WAEC Paper 2 Scheme: Land Tenure Act (1978) & Agro-Allied Linkages',
        paragraphs: [
          'Paper 2 essays consistently test **how Nigerian Land Tenure laws shape farm size and credit access** alongside **agriculture–industry interdependence**. Under the **Land Use Decree (Act) of 1978**, all land in each state is vested in the **State Governor** in trust for the people: **Certificate of Occupancy (C of O)** covers urban land (Governor); **Customary Right of Occupancy** covers rural agricultural land (Local Government Chairman).',
        ],
        equation: '1 hectare (ha) = 10,000 m² = 2.47 acres   |   Land Use Act (1978): Max rural grazing = 5,000 ha; arable = 500 ha',
        table: {
          headers: ['Agro-Allied Industry', 'Raw Material Supplied by Agriculture', 'Output Returned to Farmers'],
          rows: [
            ['Textile / Garment', 'Cotton lint, kenaf, wool', 'Bags/sacks, work clothing'],
            ['Brewery / Starch / Flour', 'Maize, sorghum, barley, cassava, wheat', 'Spent grain for livestock feed!'],
            ['Feed Mill', 'Maize, soybean meal, groundnut cake, bone meal', 'Balanced poultry/fish/pig feeds'],
            ['Oil Mill / Soap', 'Palm fruit, groundnut, coconut, shea butter', 'Palm kernel cake (PKC) animal feed'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Solving Smallholder Land Fragmentation (10 Marks)',
          body: 'Why Communal & Inheritance Tenure Hinders Mechanisation:\n1. Repeated sharing among heirs splits farms into tiny scattered strips (**fragmentation**).\n2. Farmers lack formal **C of O title deeds** to use land as bank **collateral** for loans.\n3. Insecurity of tenancy discourages planting **perennial tree crops** (cocoa, oil palm) or irrigation.\n4. Remedy: Land consolidation, cooperative farming, and speedy issuance of statutory titles.',
        },
      },
    ],
    examTraps: [
      'A **tenancy** or **gift** tenure often forbids permanent tree planting (e.g. cocoa/palm), so commercial investors prefer **leasehold**, **freehold (purchase)**, or statutory allocation.',
    ],
  },
  '8-1-1': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Bulk Density',
        definition: 'The oven-dry mass of a unit volume of undisturbed soil (including pore spaces), expressed in g/cm³; sandy soils usually have higher bulk density (~1.6) than clayey/loamy soils (~1.1–1.3).',
      },
    ],
    sections: [
      {
        title: '4. Soil Lab Calculations (Water, Air, Humus % & pH Correction)',
        paragraphs: [
          'WAEC Paper 3 Practical **frequently requires calculating soil water %, organic matter (humus) %, and air %** from oven-drying and ignition experiments! Always divide by the **original fresh soil mass** (for water %) or **oven-dry soil mass** (for humus %) cleanly, and recall **liming materials** used to raise acidic soil pH: *quicklime (CaO), slaked lime (Ca(OH)₂), limestone (CaCO₃), dolomite, and wood ash*.',
        ],
        equation: '% Soil Water = [(Fresh − Dry)/Fresh] × 100   |   % Humus = [(Dry − Heated)/Dry] × 100   |   Porosity = [1 − (Bulk/Particle)] × 100',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Practical Calculation: Soil Water & Humus Percentage',
          body: 'Experiment Data:\n• Mass of empty crucible = 20 g\n• Crucible + fresh garden soil = 70 g  (so Fresh soil = 70 − 20 = **50 g**)\n• After oven-drying at 105 °C = 60 g  (so Dry soil = 60 − 20 = **40 g**)\n• After strong ignition (burning humus) = 56 g  (so Burned soil = 56 − 20 = **36 g**)\n\nStep 1 (Water lost): 50 − 40 = 10 g → % Water = (10 / 50) × 100% = **20%**.\nStep 2 (Humus burned): 40 − 36 = 4 g → % Humus (of dry soil) = (4 / 40) × 100% = **10%**.\n(Of fresh soil = 4/50 × 100% = 8% — always state your denominator clearly!)',
        },
      },
    ],
    examTraps: [
      'The **three forms of soil water** are: (1) *Hygroscopic* (tightly bound, unavailable), (2) ***Capillary*** (held in micropores, **available to plants!**), and (3) *Gravitational* (drains rapidly downward, mostly unavailable).',
    ],
  },
  '8-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Chemical Weathering Equations & Five Soil-Forming Factors',
        paragraphs: [
          'Remember Hans Jenny’s **five soil-forming factors**: **Parent Material, Climate (rainfall & temp), Topography/Relief, Biotic/Living Organisms, and Time** (*CLORPT*). On steep slopes, **erosion** keeps soils shallow and immature; on flat valley bottoms, **deposition** builds deep, fertile alluvial soils.',
        ],
        equation: 'CLORPT: Soil = f(Climate, Living Organisms, Relief/Topography, Parent Material, Time)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Chemical Weathering Reactions',
          body: '1. **Carbonation**: CO₂ + H₂O → H₂CO₃ (weak carbonic acid dissolves limestone CaCO₃ → Ca(HCO₃)₂).\n2. **Hydrolysis**: Water ions split silicate minerals (e.g. feldspar → soft clay **kaolin**).\n3. **Oxidation**: Fe²⁺ reacts with O₂ to form **rusty red/yellow Fe³⁺ oxides** (explains red tropical soils!).\n4. **Hydration**: Water binds directly into mineral crystals (e.g. haematite → limonite, causing swelling).\n5. **Solution**: Rain dissolves soluble rock salts (NaCl, gypsum) and carries them away.',
        },
      },
    ],
    examTraps: [
      'Do NOT mix up **Hydration** (water molecule enters crystal intact) with **Hydrolysis** (water splits chemically into H⁺/OH⁻ and alters the mineral permanently)!',
    ],
  },
  '8-1-3': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. NPK Fertilizer Ratio Calculations & Deficiency Diagnostic Key',
        paragraphs: [
          'WAEC Paper 2 & Paper 3 **love calculating exact kg of N, P₂O₅, or K₂O inside a 50 kg bag of NPK fertilizer** (e.g. **NPK 15-15-15** or **NPK 20-10-10**)! The three numbers always stand for **% Nitrogen (N) : % Phosphorus (P₂O₅) : % Potassium (K₂O)** — the remaining percentage is inert *filler/carrier material*.',
        ],
        equation: 'Nutrient mass (kg) = (Grade % / 100) × Bag Weight (kg)   |   Bags needed = Total Fertilizer Needed / Bag Weight',
        table: {
          headers: ['Nutrient', 'Key Role in Crop', 'Classic Deficiency Symptom'],
          rows: [
            ['**Nitrogen (N)**', 'Leafy growth, chlorophyll, protein', '**Chlorosis** (yellowing starting on **older lower leaves**), stunting'],
            ['**Phosphorus (P)**', 'Roots, flowering, ATP energy, seed set', '**Purplish/reddish** leaves & poor weak root development'],
            ['**Potassium (K)**', 'Stalk strength, stomata, disease resistance', '**Scorched/brown margins** on older leaves, lodging (falling over)'],
            ['**Magnesium (Mg)**', 'Central atom of chlorophyll ring', '**Interveinal chlorosis** (yellow between green veins)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked WAEC Fertilizer Calculation (NPK 20-10-10)',
          body: 'Problem: A maize farmer needs **60 kg of N per hectare** on a **2-hectare** farm using **NPK 20-10-10** sold in **50 kg bags**. How many bags must she buy, and how much P₂O₅ is applied?\nStep 1 (Total N needed): 60 kg/ha × 2 ha = **120 kg N**.\nStep 2 (N inside ONE 50 kg bag): (20/100) × 50 kg = **10 kg N per bag**.\nStep 3 (Bags needed): 120 kg ÷ 10 kg/bag = **12 bags** (total weight = 600 kg).\nStep 4 (Bonus P₂O₅ applied): (10/100) × 600 kg = **60 kg P₂O₅** (30 kg/ha).',
        },
      },
    ],
    examTraps: [
      'Never apply **ammonium fertilizers** (e.g. (NH₄)₂SO₄) at the exact same time as **lime (CaCO₃/CaO)** — alkaline lime converts NH₄⁺ into **ammonia gas (NH₃)**, losing nitrogen straight to the air!',
    ],
  },
  '8-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Primary vs Secondary Tillage, Sprayers & Work-Rate Calculations',
        paragraphs: [
          'Distinguish **Primary Tillage** (deep first breaking of soil — *disc plough, mouldboard plough, chisel plough*) from **Secondary Tillage** (breaking clods into fine seedbed tilth — *disc harrow, spike-tooth harrow, ridger, cultivator*). In West Africa’s stony/stump-filled soils, the **disc plough** beats the **mouldboard plough** because rolling discs ride safely over hidden roots and rocks without snapping!',
        ],
        equation: 'Field Capacity (ha/hr) = (Width [m] × Speed [km/h] × Field Efficiency) / 10',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Tractor Ploughing Time',
          body: 'Problem: A tractor pulls a 2 m wide harrow at 5 km/h with 80% (0.80) field efficiency. How long will it take to harrow a 4-hectare farm?\nStep 1 (Effective capacity): (2 × 5 × 0.80) / 10 = **0.8 ha/hour**.\nStep 2 (Total time): 4 ha ÷ 0.8 ha/hr = **5 hours**.\n(Bonus tool check: **Spade** has flat blade for digging straight trenches; **Shovel** has curved/scooped blade for lifting loose sand, soil, or manure!)',
        },
      },
    ],
    examTraps: [
      'Always **wash, dry, oil/grease metal blades**, and store farm tools in a dry shed — never leave iron implements damp on bare earth (prevents rusting).',
    ],
  },
  '8-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Germination Percentage, Seed Rate & Crop Botany Scheme',
        paragraphs: [
          'Before planting hectares of expensive seed, farmers test a sample batch in a moist Petri dish or rag-doll roll to measure **Germination Percentage (%)**. Adjust seed rate upward if germination % is low so your farm still hits target plant population!',
        ],
        equation: 'Germination % = (Seeds Germinated / Total Seeds Tested) × 100%   |   Seed Rate (kg/ha) = (Target Plants × 1000-seed wt) / (Germ% × Purity%)',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Practical Calculation: Germination Test',
          body: 'Problem: A farmer places **200 maize seeds** on damp cotton wool. After 5 days, **164 seeds** sprout. Calculate the germination percentage and judge whether the seed lot is acceptable.\nGermination % = (164 / 200) × 100% = **82%**.\n(Rule of thumb: **≥ 80%** is generally good/certified seed; below 70% means poor viability — buy fresh seed or increase seeding rate!)\n• Germination tip: **Epigeal** (*cotyledons pushed ABOVE soil* — cowpea, bean, groundnut, melon); **Hypogeal** (*cotyledons stay BELOW soil* — maize, rice, wheat, guinea corn!).',
        },
      },
    ],
    examTraps: [
      '**Cassava** and **yam** are botanically *perennials*, though harvested as **annuals** after 6–18 months on commercial farms — read whether the question asks *botanical lifecycle* or *cropping cycle*!',
    ],
  },
};
