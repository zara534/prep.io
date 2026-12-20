import { TopicLesson } from './types';

export const BIO_SS2_PART_1: TopicLesson[] = [
  {
    topicId: '0-2-0',
    readMinutes: 9,
    definitions: [
      {
        term: 'Diffusion',
        definition:
          'The net passive movement of molecules or ions from a region of higher concentration to a region of lower concentration down a concentration gradient until equilibrium is reached.',
      },
      {
        term: 'Osmosis',
        definition:
          'The movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution) across a selectively (semi-) permeable membrane.',
      },
      {
        term: 'Plasmolysis & Turgidity',
        definition:
          'Plasmolysis is the shrinkage of cytoplasm away from the plant cell wall when placed in a hypertonic (strong) solution due to osmotic water loss; Turgidity is the firm, swollen state of a plant cell packed with water in a hypotonic solution.',
      },
      {
        term: 'Transpiration & Translocation',
        definition:
          'Transpiration is the loss of water vapour from aerial parts of a plant (mainly through leaf stomata); Translocation is the active transport of manufactured organic food (mainly sucrose and amino acids) through phloem sieve tubes from source leaves to sinks.',
      },
    ],
    bigIdea:
      'Microscopic single cells absorb nutrients straight across their skin, but tall trees and large animals have tiny Surface Area to Volume ratios. They rely on osmosis and active transport at entry points, plus xylem, phloem, and blood vessels to haul cargo long distances.',
    sections: [
      {
        title: '1. Need for Transport & Transport Media Across Organisms',
        paragraphs: [
          'As organisms grow larger, volume expands much faster than outer surface area (SA:V drops). Deep internal cells sit too far from oxygen or food for simple diffusion alone, so transport systems deliver nutrients and clear toxic waste before cells poison themselves.',
          'Different organisms use distinct transport media: Cytoplasm (streaming/cyclosis in Amoeba & Paramecium), Cell Sap (in plant vacuoles and xylem/phloem), Haemolymph (open cavity fluid in grasshoppers), and Blood + Lymph (closed vessels in mammals).',
        ],
        table: {
          headers: ['Solution Around Cell', 'Plant Cell Outcome', 'Animal Red Blood Cell Outcome'],
          rows: [
            ['Hypotonic (distilled water)', 'Water enters → becomes TURGID (cell wall prevents bursting)', 'Water enters → swells and bursts (HAEMOLYSIS)'],
            ['Isotonic (equal solute)', 'No net water movement (remains normal/incipient)', 'No net movement (normal biconcave shape)'],
            ['Hypertonic (strong salt/sugar)', 'Water leaves → cytoplasm pulls off wall (PLASMOLYSIS / wilting)', 'Water leaves → shrinks with spiked edges (CRENATION)'],
          ],
        },
      },
      {
        title: '2. Xylem vs Phloem Structure & Vascular Bundles',
        paragraphs: [
          'In flowering plants, two conducting tissues sit side by side inside vascular bundles (arranged in a ring in dicot stems — xylem inside, phloem outside — and scattered in monocot stems):',
        ],
        table: {
          headers: ['Property', 'Xylem Vessels & Tracheids', 'Phloem Sieve Tubes & Companion Cells'],
          rows: [
            ['Substances carried', 'Water and dissolved mineral ions (NO₃⁻, Mg²⁺, K⁺)', 'Sucrose, amino acids, and some hormones'],
            ['Direction of flow', 'Unidirectional (Roots → Stem → Leaves)', 'Bidirectional (Sources → Roots, buds, fruits, tubers)'],
            ['Cell condition', 'Dead hollow lignified tubes without end walls or cytoplasm', 'Living sieve tube elements (lack nuclei) aided by metabolically active companion cells'],
            ['Driving mechanism', 'Transpiration pull (cohesion-tension), root pressure & capillarity', 'Active loading + osmotic pressure flow (Translocation)'],
          ],
        },
      },
      {
        title: '3. Root Water Uptake, Transpiration & Experiments',
        paragraphs: [
          'Soil water has higher water potential than root hair cell sap, so water enters root hairs by osmosis, crosses cortex cells, and enters root xylem. Meanwhile, scarce soil nitrates enter against concentration gradients by Active Transport (using ATP).',
          'Water climbs tall trees chiefly by Transpiration Pull: evaporation of water vapour from mesophyll cells into leaf air spaces creates suction pulling cohesive water molecules (stuck together by hydrogen bonds) up continuous xylem columns. Transpiration rate increases with high temperature, wind, bright light (opens stomata), and larger leaf area, and decreases with high humidity.',
        ],
        bullets: [
          {
            label: 'Potometer Experiment',
            detail: 'Measures rate of water uptake by timing how fast an air bubble moves along a graduated capillary attached to a freshly cut leafy shoot (cut underwater to prevent air locks!).',
          },
          {
            label: 'Ringing (Girdling) Experiment',
            detail: 'Removing a bark ring (phloem) around a stem leaves xylem intact: leaves stay fresh, while sugar piles up and swells the stem ABOVE the cut — proving phloem transports food!',
          },
        ],
      },
    ],
    examTraps: [
      'Red blood cells HAEMOLYSE (burst) in pure water and CRENATE (shrink) in strong salt; plant cells become TURGID in pure water and PLASMOLYSED in strong salt.',
      'Always cut a potometer stem UNDERWATER so air bubbles do not block the xylem water column!',
      'Phloem transports organic food chiefly as SUCROSE (not glucose or starch).',
    ],
    recap: [
      'Osmosis = water movement from dilute to concentrated solution across a semi-permeable membrane.',
      'Xylem (dead, lignified) conducts water/minerals one-way up via transpiration pull; Phloem (living sieve tubes + companion cells) translocates sucrose both ways.',
      'Potometer tracks water uptake (transpiration); Ringing experiment proves phloem carries food downward.',
    ],
    quiz: [
      {
        id: '0-2-0-q1',
        question: 'What happens to a mammalian red blood cell placed in distilled water, and why?',
        options: [
          'It undergoes plasmolysis because water leaves',
          'It swells and bursts (haemolysis) because water enters by osmosis and it lacks a cell wall',
          'It becomes turgid and stiff',
          'It undergoes crenation',
        ],
        correctIndex: 1,
        explanation: 'Distilled water is hypotonic to blood plasma; without a rigid cell wall, excess osmotic water uptake ruptures the membrane.',
      },
      {
        id: '0-2-0-q2',
        question: 'In flowering plants, manufactured food is mainly translocated through phloem sieve tubes in the form of',
        options: ['glucose', 'starch', 'sucrose', 'cellulose'],
        correctIndex: 2,
        explanation: 'Sucrose is soluble, non-reducing, and chemically stable for safe long-distance transport.',
      },
      {
        id: '0-2-0-q3',
        question: 'Which term describes the shrinkage of cytoplasm away from a plant cell wall immersed in concentrated sugar solution?',
        options: ['Turgidity', 'Haemolysis', 'Plasmolysis', 'Translocation'],
        correctIndex: 2,
        explanation: 'Hypertonic solution draws water out of the vacuole by osmosis, pulling the plasma membrane off the cellulose wall.',
      },
      {
        id: '0-2-0-q4',
        question: 'When cutting a leafy shoot to fix into a potometer, why must the stem be cut diagonally underwater?',
        options: [
          'To wash away phloem sap',
          'To prevent air bubbles from entering xylem vessels and breaking the continuous water column',
          'To close all stomata',
          'To increase root pressure',
        ],
        correctIndex: 1,
        explanation: 'An air lock inside xylem disrupts cohesion-tension and invalidates potometer water-uptake readings.',
      },
      {
        id: '0-2-0-q5',
        question: 'Following removal of a bark ring (phloem) around a dicot stem, why does a swelling form above the cut?',
        options: [
          'Water accumulates from xylem breakdown',
          'Translocated sugars traveling downward accumulate above the interrupted phloem',
          'Sunlight burns the exposed cortex',
          'Active transport stops in leaves',
        ],
        correctIndex: 1,
        explanation: 'Because phloem sits near the bark, ringing halts downward food movement while deeper xylem continues supplying water.',
      },
      {
        id: '0-2-0-q6',
        question: 'Which environmental condition DECREASES the rate of stomatal transpiration?',
        options: ['Strong dry wind', 'High temperature', 'High relative humidity', 'Bright midday sunlight'],
        correctIndex: 2,
        explanation: 'Air nearly saturated with moisture reduces the water vapour diffusion gradient out of leaf stomata.',
      },
      {
        id: '0-2-0-q7',
        question: 'Root hair cells absorb scarce soil nitrate ions even when root concentration already exceeds soil concentration by',
        options: ['osmosis', 'simple diffusion', 'active transport', 'plasmolysis'],
        correctIndex: 2,
        explanation: 'Moving mineral ions against a concentration gradient requires cellular energy (ATP) from respiration.',
      },
      {
        id: '0-2-0-q8',
        question: 'Which living phloem cells possess nuclei and supply metabolic energy to adjacent sieve tube elements?',
        options: ['Tracheids', 'Companion cells', 'Guard cells', 'Sclereids'],
        correctIndex: 1,
        explanation: 'Mature sieve tube elements lack nuclei and rely on companion cells connected via plasmodesmata.',
      },
    ],
  },
  {
    topicId: '0-2-1',
    readMinutes: 9,
    diagramId: 'heart-circulation',
    definitions: [
      {
        term: 'Closed vs Open Circulatory System',
        definition:
          'In an Open system (insects, crustaceans), blood (haemolymph) leaves vessels to bathe organs directly inside body sinuses (haemocoel); in a Closed system (earthworms, vertebrates), blood stays enclosed inside continuous vessels under higher pressure.',
      },
      {
        term: 'Double Circulation',
        definition:
          'A circulatory plan (in birds and mammals) in which blood passes through the heart TWICE during one complete circuit of the body: once through the pulmonary loop (lungs) and once through the systemic loop (body tissues).',
      },
      {
        term: 'Systole & Diastole',
        definition:
          'Systole is the contraction phase of heart chambers pumping blood forward; Diastole is the relaxation phase during which heart chambers refill with returning blood.',
      },
    ],
    bigIdea:
      'Your heart beats roughly 100,000 times a day as a muscular double pump separated down the middle by a septum. The right side handles oxygen-poor blood going to the lungs; the thicker left side blasts fresh oxygen-rich blood through the aorta from head to toe.',
    sections: [
      {
        title: '1. Evolution of Vertebrate Hearts (Single vs Double)',
        paragraphs: [
          'As vertebrates evolved from water onto land, circulatory separation sharpened to supply higher oxygen demand:',
        ],
        table: {
          headers: ['Class', 'Heart Chambers', 'Circulation Pattern'],
          rows: [
            ['Pisces (Fish)', '2 (1 atrium, 1 ventricle)', 'Single circulation: Heart → Gills → Body → Heart (blood pressure drops after gills)'],
            ['Amphibia (Frog/Toad)', '3 (2 atria, 1 shared ventricle)', 'Incomplete double circulation (oxygenated & deoxygenated blood partly mix in single ventricle)'],
            ['Reptilia (Lizard)', '3 (partly divided ventricle)', 'Incomplete double (crocodiles have nearly 4 chambers)'],
            ['Aves & Mammalia', '4 (2 atria, 2 separated ventricles)', 'Complete double circulation — total separation by septum keeps blood pressure & O₂ high'],
          ],
        },
      },
      {
        title: '2. Anatomy of the Mammalian Heart & Cardiac Cycle',
        paragraphs: [
          'Enclosed inside a tough protective pericardium membrane, the heart consists of specialised cardiac muscle that contracts rhythmically on its own (myogenic) starting at the Sinoatrial (SA) Node (pacemaker) in the right atrium wall.',
          'Trace blood flow step-by-step: Vena cava (superior/inferior) brings deoxygenated blood → Right Atrium → through Tricuspid valve (anchored by chordae tendineae to papillary muscles) → Right Ventricle → Pulmonary Semi-lunar valve → Pulmonary Artery → Lungs. Fresh oxygenated blood returns via Pulmonary Vein → Left Atrium → Bicuspid (Mitral) valve → thicker Left Ventricle → Aortic Semi-lunar valve → Aorta → Body.',
          'Heartbeat sounds ("lub-dup"): "LUB" is the snap of atrioventricular (tricuspid & bicuspid) valves shutting at ventricular systole; "DUP" is the snap of semi-lunar valves shutting at ventricular diastole.',
        ],
      },
      {
        title: '3. Arteries, Veins, Capillaries & Major Named Vessels',
        paragraphs: [
          'Structure matches blood pressure along every vessel:',
        ],
        table: {
          headers: ['Vessel', 'Wall & Lumen', 'Function & Special Rule'],
          rows: [
            ['Arteries', 'Thick elastic & smooth muscle wall, narrow lumen, NO valves (except heart exit)', 'Carry blood AWAY from heart under high pressure; stretch & recoil maintains pressure'],
            ['Veins', 'Thinner wall, wide lumen, HAS pocket valves', 'Return low-pressure blood TOWARD heart; valves prevent backflow'],
            ['Capillaries', 'Single layer of squamous endothelium (1 cell thick), narrow lumen', 'Allow rapid exchange of O₂, glucose, CO₂, and urea with tissue fluid'],
          ],
        },
        bullets: [
          {
            label: 'Major Systemic Vessels to Know',
            detail: 'Carotid (head/brain), Subclavian (arms), Mesenteric (gut), Hepatic artery/vein & Hepatic Portal Vein (gut directly → liver), Renal artery/vein (kidneys), Iliac (legs).',
          },
        ],
      },
    ],
    examTraps: [
      'Arteries carry blood AWAY from the heart (so Pulmonary Artery carries DEOXYGENATED blood!). Veins carry blood TOWARD the heart (so Pulmonary Vein carries OXYGENATED blood!).',
      'Coronary arteries branch right off the base of the aorta to nourish the heart muscle itself — blockage causes a heart attack.',
      'The Hepatic Portal Vein is unique because it begins AND ends in capillaries (intestine capillaries → liver capillaries) without visiting the heart in between.',
    ],
    recap: [
      'Mammals have a 4-chambered heart with complete double circulation (pulmonary + systemic loops).',
      'Right side = deoxygenated blood (tricuspid valve); Left side = oxygenated blood (bicuspid/mitral valve; thickest left ventricle wall).',
      'Arteries (thick-walled, away from heart), Veins (thin-walled with pocket valves, toward heart), Capillaries (1 cell thick for exchange).',
      'Heartbeat starts at SA node (pacemaker); "lub" = AV valves shut, "dup" = semi-lunar valves shut.',
    ],
    quiz: [
      {
        id: '0-2-1-q1',
        question: 'Which vessel returns freshly oxygenated blood from the lungs directly into the left atrium?',
        options: ['Aorta', 'Pulmonary artery', 'Pulmonary vein', 'Inferior vena cava'],
        correctIndex: 2,
        explanation: 'The pulmonary vein carries oxygenated blood from alveolar capillaries back to the left atrium.',
      },
      {
        id: '0-2-1-q2',
        question: 'The "lub" first heart sound is produced by the sudden closure of the',
        options: [
          'semi-lunar valves at diastole',
          'tricuspid and bicuspid (atrioventricular) valves at the start of ventricular systole',
          'pocket valves inside limb veins',
          'coronary arteries',
        ],
        correctIndex: 1,
        explanation: 'Ventricular contraction slams the AV valves shut ("lub") to prevent blood flowing back into the atria.',
      },
      {
        id: '0-2-1-q3',
        question: 'Why is the muscular wall of the left ventricle roughly three times thicker than the right ventricle?',
        options: [
          'It holds three times more blood volume',
          'It must generate enough pressure to pump blood throughout the entire systemic body circuit',
          'It receives blood directly from the vena cava',
          'It has no chordae tendineae',
        ],
        correctIndex: 1,
        explanation: 'Right ventricle pumps only a short distance to nearby lungs, whereas left ventricle drives systemic circulation.',
      },
      {
        id: '0-2-1-q4',
        question: 'Which unique blood vessel links capillaries of the small intestine directly to capillaries in the liver?',
        options: ['Renal vein', 'Hepatic portal vein', 'Pulmonary vein', 'Carotid artery'],
        correctIndex: 1,
        explanation: 'The hepatic portal vein delivers absorbed glucose and amino acids to the liver for regulation before entering general circulation.',
      },
      {
        id: '0-2-1-q5',
        question: 'Which natural pacemaker structure initiates each heartbeat rhythm inside the right atrium?',
        options: ['Tricuspid valve', 'Sinoatrial (SA) node', 'Pericardium', 'Aortic arch'],
        correctIndex: 1,
        explanation: 'Cardiac muscle is myogenic; electrical excitation starts spontaneously at the SA node.',
      },
      {
        id: '0-2-1-q6',
        question: 'Which vertebrate group has a two-chambered heart and single circulation?',
        options: ['Fishes', 'Amphibians', 'Birds', 'Mammals'],
        correctIndex: 0,
        explanation: 'Fish possess one atrium and one ventricle driving blood Heart → Gills → Body → Heart.',
      },
      {
        id: '0-2-1-q7',
        question: 'How does capillary wall structure maximise rapid exchange of oxygen and nutrients with tissue fluid?',
        options: [
          'Thick elastic walls resist stretching',
          'Walls are one cell thick (endothelium) with tiny gaps',
          'Pocket valves keep blood still',
          'Smooth muscle contracts strongly',
        ],
        correctIndex: 1,
        explanation: 'Single-cell wall thickness minimises diffusion distance between plasma and body cells.',
      },
      {
        id: '0-2-1-q8',
        question: 'Which pair of blood vessels supplies and drains the mammalian kidneys?',
        options: [
          'Hepatic artery and hepatic vein',
          'Renal artery and renal vein',
          'Mesenteric artery and portal vein',
          'Subclavian artery and jugular vein',
        ],
        correctIndex: 1,
        explanation: '"Renal" always refers to the kidneys (renal artery brings unfiltered blood in; renal vein carries clean blood out).',
      },
    ],
  },
  {
    topicId: '0-2-2',
    readMinutes: 8,
    definitions: [
      {
        term: 'Blood',
        definition:
          'A specialised liquid connective tissue consisting of cellular elements (erythrocytes, leucocytes, and platelets) suspended in pale straw-coloured fluid plasma.',
      },
      {
        term: 'Tissue Fluid & Lymph',
        definition:
          'Tissue fluid is blood plasma (without large plasma proteins or red blood cells) forced out of arterial capillaries to bathe body cells; Lymph is excess tissue fluid drained into lymphatic vessels containing lymphocytes and absorbed fats.',
      },
      {
        term: 'Agglutination',
        definition:
          'The clumping together of red blood cells caused when specific antigens on donor red cell membranes react with matching antibodies in the recipient’s plasma during an incompatible blood transfusion.',
      },
    ],
    bigIdea:
      'Blood is far more than red liquid: 55% is protein-rich yellow plasma carrying food, hormones, and CO₂, while 45% consists of oxygen-hauling red cells, germ-fighting white cells, and emergency clot-sealing platelets.',
    sections: [
      {
        title: '1. Composition & Functions of Blood Components',
        paragraphs: [
          'Centrifuging unclotted blood separates liquid plasma (~55%) from formed blood cells (~45%):',
        ],
        table: {
          headers: ['Component', 'Origin, Lifespan & Structure', 'Exact Functions'],
          rows: [
            ['Plasma (55%)', '~90% water + plasma proteins (albumin, globulins, fibrinogen) + food + urea + salts', 'Carries dissolved food, urea, hormones, heat, and ~85% of CO₂ as hydrogen carbonate (HCO₃⁻) ions'],
            ['Erythrocytes (RBCs)', 'Made in red bone marrow (~120 days lifespan, broken down in liver/spleen); biconcave, NO nucleus in mammals, packed with haemoglobin', 'Binds O₂ reversibly to form bright-red oxyhaemoglobin for delivery to respiring tissues'],
            ['Leucocytes (WBCs)', 'Bone marrow & lymph nodes; HAVE lobed or round nuclei, larger & fewer than RBCs', 'Phagocytes (neutrophils/monocytes) engulf microbes by phagocytosis; Lymphocytes secrete antibodies & antitoxins'],
            ['Platelets (Thrombocytes)', 'Cell fragments pinched off large bone-marrow megakaryocytes; no nucleus', 'Release thrombokinase upon injury to start blood clotting'],
          ],
        },
      },
      {
        title: '2. Mechanism of Blood Clotting (4-Step Cascade)',
        paragraphs: [
          'When a vessel tears, exposed collagen and damaged platelets release the enzyme Thrombokinase (thromboplastin). In the presence of Calcium ions (Ca²⁺) and Vitamin K (needed by liver to make clotting factors), inactive plasma Prothrombin converts into active Thrombin. Thrombin catalyses conversion of soluble plasma Fibrinogen into insoluble Fibrin threads — forming a dense mesh that traps red cells into a protective clot.',
        ],
        equation: 'Prothrombin —(Thrombokinase + Ca²⁺)→ Thrombin   |   Fibrinogen (soluble) —(Thrombin)→ Fibrin mesh (insoluble)',
        callout: {
          kind: 'exam-trap',
          title: 'Plasma vs Serum & Haemophilia',
          body: 'Serum is plasma WITHOUT fibrinogen (liquid left after blood clots). In the genetic X-linked disorder Haemophilia, missing clotting factors prevent fibrin formation so even minor cuts bleed dangerously.',
        },
      },
      {
        title: '3. Lymphatic System, ABO & Rhesus Blood Compatibility',
        paragraphs: [
          'Lymph nodes filter bacteria from lymph and mature lymphocytes; lymphatic valves keep lymph moving toward subclavian veins near the heart. Meanwhile, safe blood transfusion checks both ABO antigens (on RBCs) against plasma antibodies AND the Rhesus (Rh) factor (Rh⁺ has D-antigen; Rh⁻ lacks it). If an Rh⁻ mother carries an Rh⁺ baby, maternal anti-Rh antibodies formed after the first delivery can attack a second Rh⁺ foetus (Erythroblastosis foetalis) unless prevented medically.',
        ],
        table: {
          headers: ['Group', 'RBC Antigen', 'Plasma Antibody', 'Safe Donors'],
          rows: [
            ['A', 'A', 'anti-B', 'A, O'],
            ['B', 'B', 'anti-A', 'B, O'],
            ['AB (Universal Recipient)', 'A & B', 'Neither anti-A nor anti-B', 'A, B, AB, O'],
            ['O (Universal Donor)', 'Neither A nor B', 'Both anti-A & anti-B', 'O only'],
          ],
        },
      },
    ],
    examTraps: [
      'Most CO₂ travels in plasma as HYDROGEN CARBONATE ions (HCO₃⁻); carbon monoxide (CO) poisons blood by forming irreversible CARBOXYHAEMOGLOBIN.',
      'Phagocytes engulf pathogens directly (lobed nucleus); Lymphocytes produce specific antibodies (large round nucleus).',
      'Always distinguish Serum (lacks fibrinogen) from Plasma (retains fibrinogen).',
    ],
    recap: [
      'Blood = Plasma + Erythrocytes (no nucleus, haemoglobin) + Leucocytes (phagocytes & lymphocytes) + Platelets.',
      'Clotting converts soluble fibrinogen → insoluble fibrin mesh using thrombokinase, Ca²⁺, and Vitamin K.',
      'Tissue fluid bathes cells; excess drains as lymph (contains WBCs & fats, no RBCs).',
      'ABO compatibility avoids agglutination; Group O is universal donor, Group AB universal recipient.',
    ],
    quiz: [
      {
        id: '0-2-2-q1',
        question: 'In mammals, mature erythrocytes are biconcave and lack a nucleus mainly to',
        options: [
          'engulf bacteria rapidly',
          'maximise space for haemoglobin and provide a large surface area for oxygen diffusion',
          'store extra urea',
          'trigger fibrin clotting',
        ],
        correctIndex: 1,
        explanation: 'Losing the nucleus lets RBCs pack more haemoglobin and flex smoothly through narrow capillaries.',
      },
      {
        id: '0-2-2-q2',
        question: 'Which reaction occurs at the final step of normal blood clotting?',
        options: [
          'Haemoglobin turns into bilirubin',
          'Soluble fibrinogen is converted into insoluble fibrin threads by thrombin',
          'Platelets dissolve in water',
          'Lymphocytes turn into erythrocytes',
        ],
        correctIndex: 1,
        explanation: 'Insoluble fibrin strands form a fibrous net trapping blood cells to seal the wound.',
      },
      {
        id: '0-2-2-q3',
        question: 'Which pair of blood cells carries out phagocytosis and antibody secretion respectively?',
        options: [
          'Platelets and erythrocytes',
          'Neutrophils (phagocytes) and lymphocytes',
          'Lymphocytes and platelets',
          'Erythrocytes and monocytes',
        ],
        correctIndex: 1,
        explanation: 'Phagocytes ingest microbes directly, whereas B-lymphocytes produce specific antibodies against antigens.',
      },
      {
        id: '0-2-2-q4',
        question: 'How is the majority of carbon(IV) oxide transported from respiring tissues back to the lungs?',
        options: [
          'As bubbles dissolved in fats',
          'As hydrogen carbonate ions (HCO₃⁻) carried in blood plasma',
          'Bound permanently as carboxyhaemoglobin',
          'Inside platelets',
        ],
        correctIndex: 1,
        explanation: 'Carbonic anhydrase inside RBCs converts CO₂ to carbonic acid, which dissociates into HCO₃⁻ carried in plasma.',
      },
      {
        id: '0-2-2-q5',
        question: 'Why does incompatible blood transfusion cause fatal clumping (agglutination)?',
        options: [
          'Antibodies in the recipient’s plasma bind matching antigens on donor red blood cells',
          'Donor platelets eat recipient kidneys',
          'Vitamin K freezes plasma',
          'Red cells lack haemoglobin',
        ],
        correctIndex: 0,
        explanation: 'For example, anti-A antibodies in a Group B recipient clump Group A donor red cells carrying A antigens.',
      },
      {
        id: '0-2-2-q6',
        question: 'Which clear straw fluid remains after blood clots and fibrinogen is removed?',
        options: ['Lymph', 'Tissue fluid', 'Serum', 'Haemolymph'],
        correctIndex: 2,
        explanation: 'Serum equals blood plasma minus fibrinogen and clotting proteins.',
      },
      {
        id: '0-2-2-q7',
        question: 'Where are worn-out human red blood cells broken down after ~120 days, recycling iron and forming bile pigments?',
        options: ['Kidneys and lungs', 'Liver and spleen', 'Pancreas and ileum', 'Heart and skin'],
        correctIndex: 1,
        explanation: 'Macrophages in the liver and spleen break down aged RBCs, saving iron and excreting bilirubin in bile.',
      },
      {
        id: '0-2-2-q8',
        question: 'Which mineral ion and vitamin are both essential for the liver and blood clotting cascade?',
        options: ['Calcium ions (Ca²⁺) and Vitamin K', 'Sodium and Vitamin C', 'Iron and Vitamin D', 'Iodine and Vitamin A'],
        correctIndex: 0,
        explanation: 'Ca²⁺ activates prothrombin conversion while Vitamin K is needed to synthesise clotting factors.',
      },
    ],
  },
  {
    topicId: '0-2-3',
    readMinutes: 9,
    diagramId: 'nephron-excretion',
    definitions: [
      {
        term: 'Excretion',
        definition:
          'The elimination from an organism’s body of toxic or excess metabolic waste products formed inside living cells during chemical metabolism (such as CO₂, urea, uric acid, and excess mineral salts).',
      },
      {
        term: 'Deamination',
        definition:
          'The breakdown of excess amino acids in the mammalian liver by removing the nitrogen-containing amino group (—NH₂) to form ammonia, which is immediately converted into less toxic urea via the ornithine cycle.',
      },
      {
        term: 'Ultrafiltration',
        definition:
          'High-pressure non-selective filtration across the capillary walls of the glomerulus into Bowman’s capsule, forcing small dissolved molecules (water, urea, glucose, amino acids, salts) into the renal tubule while retaining blood cells and plasma proteins.',
      },
    ],
    bigIdea:
      'Your cells constantly produce poisonous waste like urea and CO₂. Excretion cleans blood carefully inside one million kidney nephrons: first pressure-filtering small solutes into Bowman’s capsule, then rescuing 100% of glucose and needed water so only true waste leaves as urine.',
    sections: [
      {
        title: '1. Excretion vs Egestion vs Secretion & Excretory Systems',
        paragraphs: [
          'Always separate these three terms in WAEC theory: Excretion removes cellular metabolic waste (urea, CO₂); Egestion expels undigested faeces from the anus; Secretion releases useful cellular products like hormones, enzymes, or saliva.',
        ],
        table: {
          headers: ['Organism Group', 'Excretory Organ / Structure', 'Primary Waste Products'],
          rows: [
            ['Protozoa (Amoeba, Paramecium)', 'Contractile vacuole & cell membrane', 'Excess osmotic water, ammonia, CO₂'],
            ['Flatworms (Planaria, Tapeworm)', 'Flame cells (protonephridia)', 'Excess water & dissolved nitrogenous waste'],
            ['Annelids (Earthworm)', 'Nephridia (paired coiled tubules per segment)', 'Urea, water, mineral salts'],
            ['Insects (Cockroach, Grasshopper)', 'Malpighian tubules', 'Solid uric acid crystals (saves maximum water!)'],
            ['Mammals', 'Kidneys, Lungs, Skin, Liver', 'Urea/salts/water (urine); CO₂/H₂O; sweat; bile pigments'],
            ['Flowering Plants', 'Stomata, Lenticels, Hydathodes, Bark/Leaves', 'CO₂ (night), O₂ (day), water vapour, tannins, alkaloids, gums, resins, latex'],
          ],
        },
      },
      {
        title: '2. Structure of the Mammalian Kidney & Nephron',
        paragraphs: [
          'A longitudinal section through a mammalian kidney reveals three zones: outer dark red Cortex (holds Bowman’s capsules and convoluted tubules), inner striped Medulla (holds pyramids, Loops of Henle, and collecting ducts), and funnel-shaped Pelvis leading into the Ureter → Urinary Bladder → Urethra.',
          'Urine formation inside each nephron occurs in three precise stages:',
        ],
        bullets: [
          {
            label: '1. Ultrafiltration (Glomerulus → Bowman’s Capsule)',
            detail: 'The incoming afferent arteriole is wider than the outgoing efferent arteriole! That creates high hydrostatic pressure pushing water, urea, glucose, amino acids, and salts into Bowman’s capsule while plasma proteins and RBCs stay in blood.',
          },
          {
            label: '2. Selective Reabsorption (PCT, Loop of Henle, DCT)',
            detail: 'In the Proximal Convoluted Tubule (PCT), 100% of glucose and amino acids plus ~80% of water and useful ions are actively reabsorbed back into peritubular capillaries. The Loop of Henle concentrates medulla salts to conserve water.',
          },
          {
            label: '3. Tubular Secretion & Osmoregulation (DCT & Collecting Duct)',
            detail: 'Excess H⁺, K⁺, and drugs (e.g. penicillin) are actively secreted into the distal tubule, while ADH controls final water reabsorption in the collecting duct.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Glomerular Pressure Is So High',
          body: 'WAEC & JAMB frequently ask why ultrafiltration happens cleanly at the glomerulus: the AFFERENT arteriole entering is WIDER than the EFFERENT arteriole leaving — building intense back-pressure inside the capillary knot!',
        },
      },
    ],
    examTraps: [
      'Urea is FORMED in the LIVER (by deamination of excess amino acids) and EXCRETED by the KIDNEYS — never mix up formation vs excretion!',
      'Healthy glomerular filtrate contains glucose and amino acids, whereas healthy urine contains ZERO glucose and ZERO protein.',
      'Insects excrete solid URIC ACID via Malpighian tubules; mammals excrete soluble UREA via nephrons; bony fish excrete AMMONIA.',
    ],
    recap: [
      'Excretion = cellular metabolic waste removal; Egestion = undigested faeces; Secretion = useful gland products.',
      'Flame cells (flatworms), Nephridia (earthworm), Malpighian tubules (insects), Kidneys (mammals).',
      'Liver makes urea by deaminating surplus amino acids.',
      'Nephron: Ultrafiltration (Bowman’s capsule) → Selective reabsorption (100% glucose in PCT) → Osmoregulation (Loop of Henle + ADH in collecting duct).',
    ],
    quiz: [
      {
        id: '0-2-3-q1',
        question: 'Why is blood pressure inside the renal glomerulus unusually high for ultrafiltration?',
        options: [
          'The renal vein pumps blood backward',
          'The afferent arteriole entering the glomerulus has a wider diameter than the efferent arteriole leaving it',
          'Bowman’s capsule contains muscular valves',
          'Urea raises blood temperature to 50°C',
        ],
        correctIndex: 1,
        explanation: 'A wider inlet and narrower outlet build strong hydrostatic pressure forcing small solutes into Bowman’s capsule.',
      },
      {
        id: '0-2-3-q2',
        question: 'In mammals, excess amino acids are deaminated to produce urea inside the',
        options: ['kidney cortex', 'liver', 'spleen', 'urinary bladder'],
        correctIndex: 1,
        explanation: 'Hepatocytes in the liver strip amino groups to make urea, which travels via blood to the kidneys.',
      },
      {
        id: '0-2-3-q3',
        question: 'Which substances are present in glomerular filtrate inside Bowman’s capsule yet normally absent from healthy human urine?',
        options: [
          'Urea and water',
          'Glucose and amino acids',
          'Sodium ions and uric acid',
          'Plasma proteins and erythrocytes',
        ],
        correctIndex: 1,
        explanation: 'Glucose and amino acids filter into Bowman’s capsule but are 100% selectively reabsorbed in the proximal convoluted tubule.',
      },
      {
        id: '0-2-3-q4',
        question: 'Which excretory structures remove dry uric acid crystals in cockroaches and grasshoppers?',
        options: ['Nephridia', 'Flame cells', 'Malpighian tubules', 'Contractile vacuoles'],
        correctIndex: 2,
        explanation: 'Malpighian tubules empty uric acid crystals into the gut, helping terrestrial insects conserve water.',
      },
      {
        id: '0-2-3-q5',
        question: 'Expelling undigested plant fibre as faeces from the alimentary canal is correctly called',
        options: ['excretion', 'egestion', 'ultrafiltration', 'deamination'],
        correctIndex: 1,
        explanation: 'Undigested residues never entered cells or took part in cellular metabolism.',
      },
      {
        id: '0-2-3-q6',
        question: 'Which organism uses paired coiled tubules called nephridia for excretion?',
        options: ['Amoeba', 'Planaria', 'Earthworm', 'Tilapia'],
        correctIndex: 2,
        explanation: 'Segmented annelids such as earthworms excrete through nephridia.',
      },
      {
        id: '0-2-3-q7',
        question: 'What prevents plasma proteins and red blood cells from entering Bowman’s capsule in a healthy kidney?',
        options: [
          'They are too large to pass through the capillary pores and basement membrane',
          'They are digested in the ureter first',
          'ADH pushes them backward',
          'The Loop of Henle absorbs them instantly',
        ],
        correctIndex: 0,
        explanation: 'Ultrafiltration separates solutes strictly by molecular size.',
      },
      {
        id: '0-2-3-q8',
        question: 'Finding persistent glucose in a patient’s urine (glycosuria) most strongly points to',
        options: ['malaria', 'diabetes mellitus', 'goitre', 'kwashiorkor'],
        correctIndex: 1,
        explanation: 'Insufficient insulin leaves blood glucose abnormally high, overwhelming PCT glucose carriers so glucose spills into urine.',
      },
    ],
  },
  {
    topicId: '0-2-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Homeostasis',
        definition:
          'The maintenance of a relatively constant internal environment (blood temperature, osmotic pressure, pH, and glucose level) within narrow physiological limits regardless of external fluctuations.',
      },
      {
        term: 'Negative Feedback',
        definition:
          'A self-correcting control mechanism in which any deviation from the normal internal set point triggers effectors that act in the opposite direction to restore normal balance.',
      },
      {
        term: 'Osmoregulation',
        definition:
          'The homeostatic regulation of water content and solute (salt) concentration in blood and tissue fluid, controlled mainly by the kidneys and Anti-Diuretic Hormone (ADH).',
      },
    ],
    bigIdea:
      'Enzymes stall or denature if body temperature, blood sugar, or water balance swings wildly. Through negative feedback, your hypothalamus, kidneys, liver, pancreas, and skin constantly steer your internal conditions right back to the sweet spot.',
    sections: [
      {
        title: '1. Kidney Osmoregulation (ADH) & Liver Sugar Control',
        paragraphs: [
          'When you sweat heavily without drinking water, blood solute concentration rises. Osmoreceptors in the hypothalamus signal the posterior pituitary gland to secrete more ADH (Anti-Diuretic Hormone), making kidney collecting ducts permeable to water — so water returns to blood and you pass small, dark concentrated urine.',
          'Meanwhile, the liver performs seven essential homeostatic jobs: (1) Blood glucose regulation via pancreatic Insulin (excess glucose → stored insoluble glycogen) and Glucagon (glycogen → glucose during fasting); (2) Deamination of excess amino acids into urea; (3) Detoxification of alcohol/drugs; (4) Bile production; (5) Destruction of old RBCs; (6) Storage of iron & Vitamins A, D, B₁₂; and (7) Heat generation.',
        ],
      },
      {
        title: '2. Structure of the Mammalian Skin & Thermoregulation',
        paragraphs: [
          'Humans are homoiothermic (endothermic — warm-blooded at ~37°C). Skin consists of two main layers above subcutaneous adipose fat (insulation & energy reserve):',
          '• Epidermis (outer): Cornified layer (dead keratin scales waterproofing and blocking germs), Granular layer, and Malpighian layer (actively dividing cells + melanin pigment shielding against UV light).',
          '• Dermis (inner): Sweat glands (coiled tubes secreting water, urea, salts), Hair follicles + Erector pili muscles, Sebaceous glands (oily sebum keeping skin/hair supple and antibacterial), Blood capillaries/arterioles, and sensory nerve endings.',
        ],
        table: {
          headers: ['Skin / Body Structure', 'Response in Hot Weather (~38°C+)', 'Response in Cold Weather (~10°C)'],
          rows: [
            ['Skin Arterioles', 'VASODILATION: arteriole walls widen so more warm blood flows near skin to radiate heat out', 'VASOCONSTRICTION: arteriole walls narrow so warm blood stays deep inside core'],
            ['Sweat Glands', 'Produce abundant sweat; evaporation absorbs latent heat from skin', 'Sweat secretion stops almost completely'],
            ['Hair Erector Muscles', 'Relax so body hair lies flat, letting heat escape easily', 'Contract ("goosebumps"), lifting hairs to trap a warm insulating air layer'],
            ['Skeletal Muscles & Metabolism', 'Muscles relax; metabolic heat output stays low', 'Involuntary SHIVERING contractions + thyroxine/adrenaline boost heat generation'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Two Homeostatic Diseases You Must Distinguish',
          body: 'Diabetes MELLITUS = lack of INSULIN → high blood sugar & glucose in urine. Diabetes INSIPIDUS = lack of ADH → kidneys fail to reabsorb water, producing huge volumes of watery urine WITHOUT sugar!',
        },
      },
    ],
    examTraps: [
      'During vasodilation, arterioles WIDEN in diameter — blood vessels NEVER physically "move up toward the skin"!',
      'The HYPOTHALAMUS is the temperature & osmoregulatory thermostat in the brain; the MEDULLA controls breathing/heartbeat.',
      'Melanin is produced in the MALPIGHIAN layer of the epidermis to protect DNA against ultraviolet radiation.',
    ],
    recap: [
      'Homeostasis preserves constant internal temperature, water, pH, and glucose via negative feedback.',
      'ADH raises water reabsorption during dehydration; Insulin lowers blood glucose (glucose → glycogen); Glucagon raises it.',
      'Hot skin response: vasodilation + sweating + relaxed erector muscles. Cold response: vasoconstriction + no sweat + shivering + raised hairs.',
    ],
    quiz: [
      {
        id: '0-2-4-q1',
        question: 'Which region of the mammalian brain monitors blood temperature and osmotic pressure?',
        options: ['Cerebellum', 'Hypothalamus', 'Medulla oblongata', 'Optic lobe'],
        correctIndex: 1,
        explanation: 'The hypothalamus contains thermoreceptors and osmoreceptors that coordinate skin and pituitary responses.',
      },
      {
        id: '0-2-4-q2',
        question: 'In which layer of the mammalian epidermis are actively dividing cells and melanin pigment located?',
        options: ['Cornified layer', 'Malpighian layer', 'Subcutaneous fat', 'Sebaceous gland'],
        correctIndex: 1,
        explanation: 'The basal Malpighian layer continuously divides to replace outer keratinised skin and synthesises protective melanin.',
      },
      {
        id: '0-2-4-q3',
        question: 'What physiological changes help cool the human body on a very hot afternoon?',
        options: [
          'Vasoconstriction and shivering',
          'Vasodilation of skin arterioles and increased sweat evaporation',
          'Contraction of hair erector muscles',
          'Release of glucagon and stopped sweating',
        ],
        correctIndex: 1,
        explanation: 'Wider arterioles increase heat radiation while evaporating sweat draws latent heat from the skin.',
      },
      {
        id: '0-2-4-q4',
        question: 'Deficiency of Anti-Diuretic Hormone (ADH) causes which condition marked by huge volumes of dilute urine without sugar?',
        options: ['Diabetes mellitus', 'Diabetes insipidus', 'Goitre', 'Rickets'],
        correctIndex: 1,
        explanation: 'Without ADH, kidney collecting ducts remain impermeable to water, leading to excessive dilute urination.',
      },
      {
        id: '0-2-4-q5',
        question: 'After a carbohydrate-rich meal, how do the pancreas and liver cooperate to restore normal blood glucose?',
        options: [
          'Pancreas secretes glucagon so the liver breaks down glycogen',
          'Pancreas secretes insulin so the liver converts excess glucose into stored glycogen',
          'Adrenal glands secrete adrenaline',
          'Kidneys excrete all blood glucose in urine',
        ],
        correctIndex: 1,
        explanation: 'Insulin promotes cellular glucose uptake and hepatic glycogenesis.',
      },
      {
        id: '0-2-4-q6',
        question: 'Which gland in the skin dermis secretes an oily substance that keeps hair supple and inhibits bacteria?',
        options: ['Sweat gland', 'Sebaceous gland', 'Adrenal gland', 'Pituitary gland'],
        correctIndex: 1,
        explanation: 'Sebaceous glands open into hair follicles to release waterproof antimicrobial sebum.',
      },
      {
        id: '0-2-4-q7',
        question: 'How does shivering warm a chilled person?',
        options: [
          'Rapid involuntary muscle contractions release heat energy from increased respiration',
          'It pulls warm air through skin pores',
          'It stops all kidney filtration',
          'It melts subcutaneous fat instantly',
        ],
        correctIndex: 0,
        explanation: 'Cellular respiration powering rapid muscle twitches releases substantial thermal energy.',
      },
      {
        id: '0-2-4-q8',
        question: 'Which term describes an animal such as a mammal or bird whose internal body temperature remains constant despite changing weather?',
        options: ['Poikilothermic', 'Homoiothermic (endothermic)', 'Heterotrophic', 'Saprophytic'],
        correctIndex: 1,
        explanation: 'Homoiotherms regulate internal heat metabolically, whereas poikilotherms (lizards, fishes) vary with ambient temperature.',
      },
    ],
  },
  {
    topicId: '0-2-5',
    readMinutes: 8,
    diagramId: 'respiration-compare',
    definitions: [
      {
        term: 'Cellular (Tissue) Respiration',
        definition:
          'The enzyme-controlled oxidation of organic food substrates (chiefly glucose) inside living cells to release chemical energy as Adenosine Triphosphate (ATP).',
      },
      {
        term: 'Aerobic Respiration',
        definition:
          'Complete breakdown of glucose in the presence of oxygen inside cytoplasm and mitochondria into carbon(IV) oxide and water, yielding a high output of 38 ATP molecules per glucose.',
      },
      {
        term: 'Anaerobic Respiration & Oxygen Debt',
        definition:
          'Incomplete breakdown of glucose without oxygen yielding only 2 ATP (forming lactic acid in animal muscles or ethanol + CO₂ in yeast/plants). Oxygen debt is the extra oxygen required after vigorous exercise to oxidise accumulated lactic acid in the liver.',
      },
    ],
    bigIdea:
      'Breathing is purely mechanical chest pumping, whereas Respiration is the chemical fire inside every cell recharging ATP energy currency. Oxygen extracts 38 ATP completely; without oxygen, cells scrape by on 2 ATP and leave lactic acid cramps or alcohol.',
    sections: [
      {
        title: '1. Pathways & Balanced Chemical Equations',
        paragraphs: [
          'Aerobic respiration begins with Glycolysis (splitting 6-carbon glucose into two 3-carbon pyruvate molecules in the cytoplasm, yielding 2 ATP without O₂), then enters Mitochondria for the Krebs Cycle & Electron Transport Chain (requiring O₂ to produce 36 more ATP = 38 ATP total).',
        ],
        equation: 'Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP  |  Muscle Anaerobic: C₆H₁₂O₆ → 2 C₃H₆O₃ (Lactic Acid) + 2 ATP  |  Yeast: C₆H₁₂O₆ → 2 C₂H₅OH + 2CO₂ + 2 ATP',
        table: {
          headers: ['Feature', 'Aerobic Respiration', 'Anaerobic (Muscle)', 'Anaerobic (Yeast / Plants)'],
          rows: [
            ['Oxygen needed?', 'Yes', 'No', 'No'],
            ['Site in cell', 'Cytoplasm + Mitochondria', 'Cytoplasm only', 'Cytoplasm only'],
            ['Glucose breakdown', 'Complete oxidation', 'Incomplete breakdown', 'Incomplete breakdown (fermentation)'],
            ['Energy yield', 'High (~38 ATP / ~2880 kJ)', 'Low (2 ATP)', 'Low (2 ATP)'],
            ['End products', 'CO₂ + Water', 'Lactic acid (no CO₂)', 'Ethanol + CO₂'],
          ],
        },
      },
      {
        title: '2. Respiratory Quotient (RQ) & Classic Lab Experiments',
        paragraphs: [
          'The Respiratory Quotient compares CO₂ given off to O₂ consumed: RQ = Volume of CO₂ produced ÷ Volume of O₂ absorbed. For glucose (carbohydrates), 6CO₂ / 6O₂ = 1.0; for fats ≈ 0.7; for proteins ≈ 0.8–0.9; during anaerobic yeast respiration RQ > 1 (approaches infinity since zero O₂ is absorbed!).',
        ],
        bullets: [
          {
            label: 'Experiment 1: Respiring Seeds Release CO₂',
            detail: 'Pump CO₂-free air (passed through Soda lime / KOH first!) over live germinating cowpea seeds, then bubble outgoing air through clear Lime Water [Ca(OH)₂] → turns MILKY white!',
          },
          {
            label: 'Experiment 2: Respiring Seeds Release Heat',
            detail: 'Place soaked live germinating seeds in Thermos Flask A and boiled dead seeds (washed in formalin/bleach disinfectant!) in Thermos Flask B. Thermometer A rises noticeably; Flask B stays cool. Washing dead seeds stops bacteria/fungi from respiring and spoiling the control!',
          },
          {
            label: 'Experiment 3: Anaerobic Yeast Fermentation',
            detail: 'Boil cooled glucose water (drives out dissolved O₂!), add yeast, seal under a thin layer of LIQUID PARAFFIN oil (blocks atmospheric oxygen entry!), and connect delivery tube to lime water → bubbles turn lime water milky and flask smells of alcohol!',
          },
        ],
      },
    ],
    examTraps: [
      'Muscle anaerobic respiration produces LACTIC ACID + 2 ATP ONLY (zero CO₂!). Only yeast/plant anaerobic fermentation produces CO₂ + ethanol.',
      'Why add liquid paraffin above yeast + glucose? To block atmospheric oxygen so yeast respires ANAEROBICALLY!',
      'Plants respire 24 hours a day (day AND night), even while photosynthesising during sunlight.',
    ],
    recap: [
      'ATP is the universal cellular energy carrier produced by respiration.',
      'Aerobic (mitochondria + O₂) = CO₂ + H₂O + 38 ATP; Muscle anaerobic = Lactic acid + 2 ATP; Yeast anaerobic = Ethanol + CO₂ + 2 ATP.',
      'RQ = CO₂ produced / O₂ consumed (Carbohydrate = 1.0, Fat ≈ 0.7).',
      'Oxygen debt after sprinting is cleared in the liver using post-exercise oxygen.',
    ],
    quiz: [
      {
        id: '0-2-5-q1',
        question: 'Which products are formed during anaerobic respiration in skeletal muscle during a 200-metre sprint?',
        options: [
          'Ethanol and carbon(IV) oxide',
          'Lactic acid and 2 ATP',
          'Water and 38 ATP',
          'Urea and glycogen',
        ],
        correctIndex: 1,
        explanation: 'Animal muscles convert glucose into lactic acid and 2 ATP without producing carbon(IV) oxide.',
      },
      {
        id: '0-2-5-q2',
        question: 'Why must glucose solution be boiled, cooled, and covered with liquid paraffin oil in a yeast fermentation experiment?',
        options: [
          'To supply yeast with extra oxygen',
          'To expel dissolved oxygen and prevent atmospheric oxygen entering so respiration stays anaerobic',
          'To sterilise lime water',
          'To turn ethanol into starch',
        ],
        correctIndex: 1,
        explanation: 'Boiling drives out O₂ and the paraffin oil seal excludes air, forcing alcoholic fermentation.',
      },
      {
        id: '0-2-5-q3',
        question: 'Where do the Krebs cycle and electron transport chain occur to generate most of the 38 ATP in aerobic respiration?',
        options: ['Cytoplasmic ribosomes', 'Mitochondria', 'Chloroplast grana', 'Golgi bodies'],
        correctIndex: 1,
        explanation: 'Glycolysis happens in cytoplasm (2 ATP), while the remaining ~36 ATP are produced inside mitochondria.',
      },
      {
        id: '0-2-5-q4',
        question: 'What is the Respiratory Quotient (RQ) when glucose is completely oxidised aerobically (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O)?',
        options: ['0.7', '0.85', '1.0', '2.0'],
        correctIndex: 2,
        explanation: 'RQ = 6 volumes CO₂ ÷ 6 volumes O₂ = 1.0.',
      },
      {
        id: '0-2-5-q5',
        question: 'In the thermos-flask experiment demonstrating heat output from germinating beans, why are the boiled control seeds washed with mild antiseptic?',
        options: [
          'To sprout new radicles',
          'To kill decay bacteria and fungi whose respiration would warm the control flask',
          'To absorb CO₂',
          'To preserve chlorophyll',
        ],
        correctIndex: 1,
        explanation: 'Microorganisms growing on dead seeds release respiratory heat unless killed by disinfectant.',
      },
      {
        id: '0-2-5-q6',
        question: 'How does the body repay an "oxygen debt" built up during vigorous sprinting?',
        options: [
          'By drinking cold water',
          'Panting fast after stopping supplies extra O₂ for the liver to oxidise accumulated lactic acid',
          'Excreting lactic acid directly through lungs',
          'Converting muscle tissue into fat',
        ],
        correctIndex: 1,
        explanation: 'Deep breathing pays back oxygen needed to convert lactic acid back into harmless pyruvate/glucose in the liver.',
      },
      {
        id: '0-2-5-q7',
        question: 'Which gas produced during yeast dough fermentation makes bread light and spongy?',
        options: ['Oxygen', 'Nitrogen', 'Carbon(IV) oxide (CO₂)', 'Methane'],
        correctIndex: 2,
        explanation: 'CO₂ bubbles trapped inside gluten dough expand during baking.',
      },
      {
        id: '0-2-5-q8',
        question: 'During bright noon sunlight, green plants perform cellular respiration',
        options: [
          'not at all because photosynthesis replaces it',
          'continuously alongside photosynthesis',
          'only inside root tips',
          'anaerobically only',
        ],
        correctIndex: 1,
        explanation: 'Living plant cells respire continuously 24 hours a day to supply ATP for survival.',
      },
    ],
  },
  {
    topicId: '0-2-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Gaseous Exchange',
        definition:
          'The physical diffusion of oxygen from the external environment across a specialised respiratory surface into an organism (and into blood), paired with diffusion of carbon(IV) oxide in the opposite direction.',
      },
      {
        term: 'Tidal Volume vs Vital Capacity',
        definition:
          'Tidal volume (~500 cm³) is the air breathed in or out during normal quiet breathing; Vital capacity (~4,500 cm³) is the maximum air volume a person can forcibly exhale after the deepest possible inhalation.',
      },
      {
        term: 'Counter-Current Exchange',
        definition:
          'The arrangement in bony fish gill lamellae where water flows across the gills in the OPPOSITE direction to blood inside capillaries, maintaining a steep oxygen diffusion gradient along the entire gill length.',
      },
    ],
    bigIdea:
      'Whether a fish breathes underwater or an insect breathes through side pores, every respiratory surface follows five engineering rules: huge surface area, one-cell thinness, moisture, rich ventilation, and close blood/tissue contact.',
    sections: [
      {
        title: '1. Five Characteristics & Respiratory Structures Across Life',
        paragraphs: [
          'Any effective respiratory surface must be: (1) Large in total surface area, (2) Very thin (one-cell-thick epithelium), (3) Continuously moist so gases dissolve before diffusing, (4) Highly vascularised (or directly connected to cells in insects), and (5) Well ventilated to refresh air/water.',
        ],
        table: {
          headers: ['Organism', 'Respiratory Surface', 'Mechanism & Key Detail'],
          rows: [
            ['Earthworm', 'Moist skin (cutaneous)', 'Mucus glands keep skin damp; dense subcutaneous capillary network'],
            ['Grasshopper / Cockroach', 'Tracheal system (Spiracles → Tracheae → Tracheoles)', 'Chitin spiral rings hold tracheae open; oxygen diffuses straight into fluid-filled tracheole tips touching muscles (no blood needed!)'],
            ['Tilapia (Bony fish)', 'Gill filaments & lamellae', 'Mouth opens & operculum closes to push water over 4 pairs of gill arches; gill rakers screen debris; counter-current blood flow extracts ~80% O₂'],
            ['Toad / Frog', 'Buccal cavity, Lungs & Moist skin', 'Tadpoles use external/internal gills; adults use skin underwater and buccal floor pumping into simple sac lungs on land'],
            ['Mammals', 'Lung Alveoli (~300 million per lung)', 'Air travels: Nostrils (warms/filters) → Pharynx → Larynx → Trachea (C-shaped cartilage rings!) → Bronchi → Bronchioles → Alveoli'],
            ['Plants', 'Stomata (leaves) & Lenticels (woody stems)', 'Guard cells open stomata by absorbing K⁺ and water osmotically during light (turgid guard cells curve open)'],
          ],
        },
      },
      {
        title: '2. Human Breathing Mechanics & Inspired vs Expired Air',
        paragraphs: [
          'Your chest cavity (thorax) is airtight, lined by double pleural membranes with lubricating pleural fluid. Lungs contain NO muscles — breathing obeys Boyle’s Law (increasing volume lowers pressure so air rushes in):',
        ],
        table: {
          headers: ['Feature', 'Inhalation (Breathing In)', 'Exhalation (Breathing Out)'],
          rows: [
            ['External intercostal muscles', 'Contract → pull ribs UPWARD & OUTWARD', 'Relax → ribs fall DOWNWARD & INWARD'],
            ['Diaphragm', 'Contracts → FLATTENS downward', 'Relaxes → DOMES upward'],
            ['Thoracic volume & lung pressure', 'Volume INCREASES → pressure drops below atmospheric (~758 mmHg) → air enters', 'Volume DECREASES → pressure rises above atmospheric → air leaves'],
            ['Air Composition', 'Inspired: 21% O₂ · 0.04% CO₂ · Variable water vapour · 78% N₂', 'Expired: 16% O₂ · 4% CO₂ · Saturated water vapour · 78% N₂'],
          ],
        },
      },
    ],
    examTraps: [
      'C-shaped incomplete cartilage rings line the mammalian TRACHEA and bronchi to keep the airway propped open without collapsing during inhalation — the C-gap faces the oesophagus so swallowed food passes easily!',
      'Exhaled air STILL contains ~16% oxygen (not 0%!), whereas CO₂ jumps 100-fold from 0.04% to 4%.',
      'Fish gills absorb DISSOLVED O₂ from water — fish cannot survive out of water because soft gill filaments stick together in air, slashing surface area!',
    ],
    recap: [
      'Respiratory surfaces share thinness, moisture, huge area, ventilation, and transport coupling.',
      'Insect tracheal tubes supply O₂ straight to tissues without blood involvement.',
      'Fish gills use counter-current flow and protective operculum; mammalian trachea uses C-shaped cartilage rings.',
      'Inhalation: external intercostals contract, diaphragm flattens, volume rises, pressure drops.',
    ],
    quiz: [
      {
        id: '0-2-6-q1',
        question: 'Why does the mammalian trachea possess C-shaped rings of cartilage along its wall?',
        options: [
          'To digest food particles',
          'To keep the airway permanently open so it does not collapse under low inhalation pressure',
          'To pump oxygen directly into alveoli',
          'To produce voice sounds only',
        ],
        correctIndex: 1,
        explanation: 'Cartilage rings maintain a rigid open airway during inhalation while the open gap behind accommodates expanding food in the oesophagus.',
      },
      {
        id: '0-2-6-q2',
        question: 'Which feature makes fish gill lamellae extraordinarily efficient at extracting dissolved oxygen from water?',
        options: [
          'Presence of tracheoles',
          'Counter-current flow where blood moves opposite to the direction of water flow',
          'Thick waxy cuticle on gill arches',
          'Ciliated spiracles',
        ],
        correctIndex: 1,
        explanation: 'Counter-current flow keeps water oxygen concentration slightly higher than blood oxygen all across the lamella.',
      },
      {
        id: '0-2-6-q3',
        question: 'Why does a fish suffocate rapidly out of water even though air contains 21% oxygen?',
        options: [
          'Air oxygen poisons gill haemoglobin',
          'Delicate wet gill filaments stick/collapse together in air, drastically reducing gas-exchange surface area',
          'Its operculum freezes permanently',
          'Fish blood cannot bind oxygen',
        ],
        correctIndex: 1,
        explanation: 'Water buoys gill filaments apart; out of water surface tension clumps them together.',
      },
      {
        id: '0-2-6-q4',
        question: 'What happens during active inhalation in humans?',
        options: [
          'Diaphragm domes upward and internal intercostals contract',
          'External intercostal muscles contract (ribs up/out) and the diaphragm contracts and flattens',
          'Thoracic cavity volume shrinks',
          'Pleural membranes rupture',
        ],
        correctIndex: 1,
        explanation: 'Expanding thorax dimensions reduces alveolar pressure below atmospheric air pressure.',
      },
      {
        id: '0-2-6-q5',
        question: 'Compare typical oxygen and carbon(IV) oxide percentages in expired human air versus inspired air:',
        options: [
          'Expired air has 0% O₂ and 21% CO₂',
          'Expired air has ~16% O₂ and ~4% CO₂ (vs 21% O₂ and 0.04% CO₂ inspired)',
          'Expired air has 78% O₂ and 16% CO₂',
          'Both gases stay unchanged',
        ],
        correctIndex: 1,
        explanation: 'About 5% of inhaled oxygen is absorbed while CO₂ rises roughly 100-fold to ~4%.',
      },
      {
        id: '0-2-6-q6',
        question: 'How do guard cells open a leaf stoma on a bright morning?',
        options: [
          'They lose water and shrink',
          'Guard cells gain potassium ions and water by osmosis, become turgid, and bow outward',
          'Cuticle dissolves in sunlight',
          'Xylem pushes them apart mechanically',
        ],
        correctIndex: 1,
        explanation: 'Uneven inner wall thickness makes turgid guard cells curve outward, opening the stomatal pore.',
      },
      {
        id: '0-2-6-q7',
        question: 'In insects, chitin-lined air tubes branching down to fluid-tipped tracheoles connect directly with muscle cells via',
        options: ['alveoli', 'lenticels', 'spiracles', 'epiglottis'],
        correctIndex: 2,
        explanation: 'Air enters paired lateral spiracles along the thorax and abdomen into the tracheal network.',
      },
      {
        id: '0-2-6-q8',
        question: 'The maximum volume of air a student can expel forcibly after taking the deepest possible breath is called',
        options: ['tidal volume', 'vital capacity', 'residual volume', 'dead space'],
        correctIndex: 1,
        explanation: 'Vital capacity (~4.5 L) measures total usable lung volume; residual air always remains so alveoli do not collapse.',
      },
    ],
  },
];
