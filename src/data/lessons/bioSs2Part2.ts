import { TopicLesson } from './types';

export const BIO_SS2_PART_2: TopicLesson[] = [
  {
    topicId: '0-2-7',
    readMinutes: 10,
    definitions: [
      {
        term: 'Asexual vs Sexual Reproduction',
        definition:
          'Asexual reproduction produces genetically identical offspring (clones) from a single parent by mitosis without fusion of gametes; Sexual reproduction involves fusion of two haploid gametes (fertilisation) to form a diploid zygote with genetic variation.',
      },
      {
        term: 'Pollination',
        definition:
          'The transfer of mature pollen grains from the anther of a flower to the receptive stigma of the same flower (self-pollination) or another flower of the same species (cross-pollination).',
      },
      {
        term: 'Double Fertilisation',
        definition:
          'A unique angiosperm process in which one male gamete fuses with the egg nucleus to form a diploid zygote (2n), while the second male gamete fuses with the two polar nuclei to form a triploid primary endosperm nucleus (3n).',
      },
      {
        term: 'Ovulation & Menstruation',
        definition:
          'Ovulation is the release of a mature secondary oocyte (egg) from a Graafian follicle in the ovary around Day 14 of a 28-day cycle; Menstruation is the shedding of the unfertilised uterine endometrium lining with blood around Days 1–5.',
      },
    ],
    bigIdea:
      'Reproduction ensures life outlives any single individual. Lower organisms and farm crops clone fast asexually; flowering plants and mammals invest in sexual reproduction — shuffling DNA via meiosis and nurturing embryos inside seeds or a maternal womb.',
    sections: [
      {
        title: '1. Asexual Reproduction & Vegetative Propagation',
        paragraphs: [
          'Asexual reproduction requires only one parent and preserves prized crop qualities rapidly, though clones lack genetic diversity against new diseases:',
        ],
        table: {
          headers: ['Method', 'Mechanism', 'Key Examples'],
          rows: [
            ['Binary / Multiple Fission', 'Parent divides by mitosis into two (or many) equal daughter cells', 'Amoeba, Paramecium, Bacteria (binary); Plasmodium (multiple fission)'],
            ['Budding & Spore Formation', 'Small bud pinches off parent OR sporangia burst releasing light spores', 'Budding: Yeast, Hydra · Spores: Rhizopus, Fern, Moss'],
            ['Natural Vegetative Organs', 'Swollen food-storing buds grow directly into independent plants', 'Yam & Irish potato (stem tuber); Cocoyam (corm); Ginger (rhizome); Onion (bulb); Banana (sucker); Sweet potato (root tuber)'],
            ['Artificial Vegetative Propagation', 'Farmer techniques keeping exact parent fruit quality', 'Cassava/hibiscus stem cuttings, layering, budding, and grafting (scion onto stock)'],
          ],
        },
      },
      {
        title: '2. Flowering Plant Sexual Reproduction & Fruits/Seeds',
        paragraphs: [
          'A complete flower carries four floral whorls on a receptacle: Calyx (sepals protect bud), Corolla (petals attract insects), Androecium (male stamens = anther + filament), and Gynoecium/Pistil (female carpels = stigma + style + ovary holding ovules).',
          'To prevent self-pollination and boost variation, plants evolve Dichogamy — either Protandry (anthers mature before stigma, e.g. sunflower) or Protogyny (stigma matures before anthers) — or separate male/female flowers (monoecious maize vs dioecious pawpaw). After pollen tubes deliver two male nuclei through the micropyle for Double Fertilisation: Ovule → Seed, Ovary → Fruit, Zygote → Embryo, Endosperm → Food reserve.',
        ],
        table: {
          headers: ['Feature', 'Insect-Pollinated (Entomophilous)', 'Wind-Pollinated (Anemophilous)'],
          rows: [
            ['Petals & Nectar', 'Large, brightly coloured petals; sweet nectar & scent', 'Small/dull green bracts; NO nectar or scent'],
            ['Stamens & Stigmas', 'Firm inside petals; sticky compact stigma', 'Long hanging anthers & large feathery exposed stigmas'],
            ['Pollen grains', 'Fewer, large, heavy, sticky/spiky grains', 'Millions of tiny, light, smooth dry grains'],
          ],
        },
      },
      {
        title: '3. Mammalian Reproduction, Menstrual Cycle & Placenta',
        paragraphs: [
          'Human males produce haploid sperm inside seminiferous tubules of testes (kept ~2°C cooler inside scrotum), mixed with fluids from seminal vesicles and prostate gland (semen) exiting via vas deferens and urethra. Females produce eggs inside ovarian follicles.',
          'Hormonal coordination of the 28-day menstrual cycle: Pituitary FSH stimulates follicle growth; rising Oestrogen repairs the uterine lining; a mid-cycle LH surge triggers Ovulation (~Day 14); the empty follicle becomes Corpus Luteum secreting Progesterone to keep the endometrium thick. If fertilisation occurs in the FALLOPIAN TUBE (oviduct), the zygote divides into a blastocyst and implants in the uterus; the Placenta exchanges O₂, glucose, amino acids, antibodies, and foetal CO₂/urea via the umbilical cord (umbilical vein carries oxygenated nutrient blood TO foetus; umbilical arteries carry waste back to placenta).',
        ],
      },
    ],
    examTraps: [
      'Yam & Irish potato are STEM tubers (bear axillary buds/"eyes"); Cassava & Sweet potato are ROOT tubers.',
      'Fertilisation happens inside the OVIDUCT (Fallopian tube); Implantation occurs inside the UTERUS.',
      'In the umbilical cord, the UMBILICAL VEIN carries oxygenated food-rich blood TO the baby, while umbilical arteries carry deoxygenated waste blood AWAY to the placenta!',
    ],
    recap: [
      'Asexual = fast identical clones (fission, budding, spores, tubers/rhizomes/cuttings); Sexual = meiosis + fertilisation → variation.',
      'Double fertilisation: egg + male gamete = 2n embryo; polar nuclei + male gamete = 3n endosperm; Ovule → Seed; Ovary → Fruit.',
      'Menstrual cycle: FSH (follicle) → Oestrogen (repair lining) → LH surge (ovulation Day 14) → Progesterone (maintains lining).',
      'Human fertilisation = oviduct; implantation = uterus; placental exchange keeps maternal & foetal blood separate.',
    ],
    quiz: [
      {
        id: '0-2-7-q1',
        question: 'In flowering plants, double fertilisation results in the formation of a',
        options: [
          'diploid zygote and a diploid fruit wall',
          'diploid zygote (2n) and a triploid primary endosperm (3n)',
          'haploid seed coat and triploid stigma',
          'two identical embryos',
        ],
        correctIndex: 1,
        explanation: 'One male nucleus fertilises the egg (2n embryo), and the second fuses with two polar nuclei (3n endosperm).',
      },
      {
        id: '0-2-7-q2',
        question: 'Which vegetative organ is correctly matched with its crop example?',
        options: [
          'Stem tuber — Cassava',
          'Corm — Onion',
          'Rhizome — Ginger',
          'Root tuber — Yam',
        ],
        correctIndex: 2,
        explanation: 'Ginger is an underground horizontal stem (rhizome); yam is a stem tuber; cocoyam is a corm; cassava is a root tuber.',
      },
      {
        id: '0-2-7-q3',
        question: 'A sudden surge of which pituitary hormone around Day 14 of a 28-day human cycle triggers ovulation?',
        options: ['Insulin', 'Luteinising Hormone (LH)', 'Thyroxine', 'Oxytocin'],
        correctIndex: 1,
        explanation: 'LH triggers rupture of the mature Graafian follicle and transforms it into the progesterone-producing corpus luteum.',
      },
      {
        id: '0-2-7-q4',
        question: 'Which combination of flower traits promotes cross-pollination when anthers shed pollen before the stigma becomes receptive?',
        options: ['Protogyny', 'Protandry', 'Self-fertilisation', 'Vegetative budding'],
        correctIndex: 1,
        explanation: 'Protandry (male parts ripen first) is a form of dichogamy preventing self-pollination.',
      },
      {
        id: '0-2-7-q5',
        question: 'Inside the human umbilical cord, which vessel carries oxygenated, nutrient-rich blood from the placenta toward the foetus?',
        options: ['Umbilical artery', 'Umbilical vein', 'Pulmonary artery', 'Hepatic portal vein'],
        correctIndex: 1,
        explanation: 'Veins return blood toward the heart — here, the umbilical vein brings oxygen and glucose from the placenta to the baby.',
      },
      {
        id: '0-2-7-q6',
        question: 'Where does fertilisation normally take place in human reproduction?',
        options: ['Vagina', 'Oviduct (Fallopian tube)', 'Uterine cervix', 'Ovary'],
        correctIndex: 1,
        explanation: 'Sperm fertilise the released ovum in the upper oviduct before the zygote travels down to implant in the uterus.',
      },
      {
        id: '0-2-7-q7',
        question: 'Which features reliably characterise a wind-pollinated grass flower?',
        options: [
          'Large bright corolla, sticky pollen, and sweet nectaries',
          'Feathery hanging stigmas, long dangling anthers, and abundant light dry pollen',
          'Heavy spiky pollen and fragrant nectar',
          'Zero stamens',
        ],
        correctIndex: 1,
        explanation: 'Exposed feathery stigmas catch airborne dry pollen efficiently without wasting energy on petals or nectar.',
      },
      {
        id: '0-2-7-q8',
        question: 'After fertilisation in an angiosperm flower, the ovule and ovary wall become respectively the',
        options: ['seed and fruit (pericarp)', 'fruit and seed', 'pollen grain and testa', 'style and radicle'],
        correctIndex: 0,
        explanation: 'The fertilised ovule matures into a seed while the ovary develops into the surrounding fruit.',
      },
    ],
  },
  {
    topicId: '0-2-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Growth',
        definition:
          'An irreversible permanent increase in size, cell number, complexity, and dry mass of an organism brought about by assimilation of food into new living protoplasm.',
      },
      {
        term: 'Mitosis',
        definition:
          'Equational cell division producing two genetically identical diploid (2n) daughter cells from one parent cell, responsible for growth, asexual reproduction, and tissue repair.',
      },
      {
        term: 'Seed Germination',
        definition:
          'The resumption of active metabolic growth of a dormant seed embryo into a young seedling when provided with water, oxygen, and suitable temperature.',
      },
      {
        term: 'Epigeal vs Hypogeal Germination',
        definition:
          'Epigeal germination occurs when the hypocotyl elongates to push cotyledons ABOVE soil level (e.g. cowpea, groundnut); Hypogeal germination occurs when the epicotyl elongates while cotyledons stay BELOW soil level (e.g. maize, rice).',
      },
    ],
    bigIdea:
      'True growth is not temporary bloating with water — it means building permanent new cells by mitosis and stretching them. Seeds stay asleep until water wakes enzymes, oxygen fires respiration, and warmth speeds cell division into a sprouting seedling.',
    sections: [
      {
        title: '1. Basis of Growth: Mitosis Stages (IPMAT) & Meristems',
        paragraphs: [
          'Growth proceeds through Cell Division (Mitosis), Cell Enlargement (vacuolation & cytoplasm synthesis), and Cell Differentiation (specialising into tissues). Follow the four active stages of Mitosis after Interphase (when DNA replicates):',
        ],
        bullets: [
          {
            label: 'Prophase',
            detail: 'Chromosomes condense into visible double chromatids; nuclear membrane & nucleolus break down; spindle fibres form.',
          },
          {
            label: 'Metaphase',
            detail: 'Chromosomes line up neatly along the cell’s EQUATOR attached to spindle fibres at their centromeres.',
          },
          {
            label: 'Anaphase',
            detail: 'Centromeres split; sister chromatids are pulled apart to opposite POLES.',
          },
          {
            label: 'Telophase & Cytokinesis',
            detail: 'New nuclear membranes reform around two identical nuclei, followed by cytoplasm division (cell plate in plants; furrowing in animals).',
          },
          {
            label: 'Plant Growth Regions (Root/Shoot Tips)',
            detail: 'Protected by the root cap, the tip shows: (1) Zone of Cell Division (Apical Meristem), (2) Zone of Cell Elongation, and (3) Zone of Maturation/Differentiation. Secondary girth growth in dicots comes from Vascular & Cork Cambium.',
          },
        ],
      },
      {
        title: '2. Measuring Growth & Growth Curves',
        paragraphs: [
          'Growth is tracked by height/length (auxanometer), leaf area, fresh mass (non-destructive yet skewed by water!), or DRY MASS (oven-dried at 100°C to constant weight — most accurate though destructive).',
          'Most organisms follow an S-shaped SIGMOID growth curve: Lag phase (slow initial division) → Log/Exponential phase (rapid maximum growth) → Decelerating phase → Stationary/Plateau phase. By contrast, insects and crabs show a STEPPED (intermittent) growth curve because their rigid chitin exoskeleton stops growth until moulting (ecdysis)!',
        ],
      },
      {
        title: '3. Seed Structure & Conditions for Germination',
        paragraphs: [
          'A dicot seed (cowpea) has a protective testa, hilum scar, tiny micropyle hole (lets water and O₂ enter!), two large cotyledons storing protein/starch, plumule (embryo shoot), and radicle (embryo root). A monocot grain (maize) is actually a one-seeded fruit with fused pericarp+testa, large starch endosperm, and a single cotyledon (scutellum).',
          'Essential external conditions (WOT): Water (swells seed, splits testa, activates gibberellins & amylase/protease), Oxygen (aerobic respiration for ATP), and Warmth/Optimum Temperature (enzyme activity). Most seeds do NOT require light underground!',
        ],
      },
    ],
    examTraps: [
      'During Metaphase, chromosomes align at the EQUATOR; during Anaphase, chromatids pull APART to opposite poles!',
      'During the first days of bean germination, total DRY MASS actually DROPS because stored cotyledon food is being burned in respiration faster than photosynthesis builds new sugars!',
      'Pyrogallic acid + NaOH absorbs OXYGEN in germination experiments to prove seeds cannot sprout without O₂!',
    ],
    recap: [
      'Growth = irreversible increase in dry mass & cell number via mitosis (IPMAT: Prophase, Metaphase, Anaphase, Telophase).',
      'Apical meristems drive primary length growth; lateral cambium drives secondary girth thickening.',
      'Sigmoid curve (most plants/mammals) vs Stepped curve (arthropods undergoing ecdysis).',
      'Seeds require Water, Oxygen, and Warmth; Epigeal = cotyledons above ground (beans); Hypogeal = cotyledons underground (maize).',
    ],
    quiz: [
      {
        id: '0-2-8-q1',
        question: 'During which stage of mitosis do chromosomes align cleanly along the equator of the spindle?',
        options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
        correctIndex: 1,
        explanation: 'At Metaphase, paired chromatids line up across the middle equatorial plate before separation at Anaphase.',
      },
      {
        id: '0-2-8-q2',
        question: 'What external conditions are required by nearly all viable seeds to initiate germination?',
        options: [
          'Sunlight, nitrate fertiliser, and soil',
          'Water, oxygen, and suitable temperature',
          'Carbon(IV) oxide, chlorophyll, and light',
          'Humus and wind',
        ],
        correctIndex: 1,
        explanation: 'Water activates hydrolytic enzymes, oxygen fuels respiration, and warmth permits rapid enzyme reactions.',
      },
      {
        id: '0-2-8-q3',
        question: 'Why does the dry mass of a germinating cowpea seedling decrease during the first 4 days in soil?',
        options: [
          'Water evaporates from the stem',
          'Stored food reserves are oxidised by respiration before green leaves open to photosynthesise',
          'Sunlight destroys starch in the radicle',
          'The testa weighs nothing',
        ],
        correctIndex: 1,
        explanation: 'Respiration releases CO₂ from stored food while no photosynthesis occurs yet underground.',
      },
      {
        id: '0-2-8-q4',
        question: 'In epigeal germination of bean seeds, which embryonic region grows rapidly to lift cotyledons above soil?',
        options: ['Epicotyl', 'Hypocotyl', 'Coleoptile', 'Scutellum'],
        correctIndex: 1,
        explanation: 'Elongation of the hypocotyl (below the cotyledons) pulls the cotyledons out into daylight.',
      },
      {
        id: '0-2-8-q5',
        question: 'Why do arthropods such as grasshoppers display a stepped growth curve instead of a smooth sigmoid curve?',
        options: [
          'They stop eating every Monday',
          'Rigid chitinous exoskeletons restrict expansion except immediately after moulting (ecdysis)',
          'They grow only in winter',
          'They lack mitosis',
        ],
        correctIndex: 1,
        explanation: 'Body volume jumps suddenly while the newly shed cuticle is still soft before hardening.',
      },
      {
        id: '0-2-8-q6',
        question: 'Which liquid absorbs oxygen gas in a classic laboratory jar showing seeds need O₂ to germinate?',
        options: [
          'Alkaline pyrogallol (pyrogallic acid + NaOH)',
          'Iodine solution',
          'Distilled water',
          'Dilute hydrochloric acid',
        ],
        correctIndex: 0,
        explanation: 'Alkaline pyrogallol rapidly removes oxygen from enclosed air, preventing seed germination.',
      },
      {
        id: '0-2-8-q7',
        question: 'Lateral meristem tissue responsible for increase in stem thickness (secondary growth) in woody dicots is',
        options: ['root cap', 'vascular cambium', 'spongy mesophyll', 'epidermis'],
        correctIndex: 1,
        explanation: 'Dividing cambium cells add yearly rings of secondary xylem inward and phloem outward.',
      },
      {
        id: '0-2-8-q8',
        question: 'What is the tiny pore on a bean testa through which water and oxygen initially enter to trigger germination?',
        options: ['Hilum', 'Micropyle', 'Stoma', 'Lenticel'],
        correctIndex: 1,
        explanation: 'Water enters rapidly through the micropyle, causing the seed to swell and crack its testa.',
      },
    ],
  },
  {
    topicId: '0-2-9',
    readMinutes: 9,
    definitions: [
      {
        term: 'Hormone',
        definition:
          'An organic chemical messenger secreted in tiny amounts by an endocrine (ductless) gland (or plant meristem) directly into blood or conducting tissue to regulate specific target organs elsewhere.',
      },
      {
        term: 'Endocrine vs Exocrine Gland',
        definition:
          'An Endocrine gland lacks ducts and releases hormones directly into the bloodstream (e.g. thyroid, pituitary); an Exocrine gland secretes substances through ducts onto a surface or cavity (e.g. salivary, sweat, gastric glands).',
      },
      {
        term: 'Tropism vs Nastic Movement',
        definition:
          'A Tropism is a slow directional growth movement of a plant organ in response to a unilateral stimulus (e.g. phototropism toward light); a Nastic movement is a faster non-directional turgor response independent of stimulus direction (e.g. Mimosa pudica folding leaves when touched).',
      },
    ],
    bigIdea:
      'Hormones are chemical broadcasts sent through blood or plant tissues. Though slower than electrical nerve sparks, hormones orchestrate height, puberty, blood sugar, emergency adrenaline bursts, and even how bananas ripen and shoots bend toward window light.',
    sections: [
      {
        title: '1. Plant Hormones (Phytohormones) & Tropisms',
        paragraphs: [
          'Five major plant hormone classes run growth, flowering, and stress responses:',
        ],
        table: {
          headers: ['Plant Hormone', 'Origin & Key Physiological Actions'],
          rows: [
            ['Auxins (IAA)', 'Made at shoot/root tips; promote shoot cell elongation (bend stems toward light), enforce apical dominance, stimulate adventitious roots on stem cuttings, induce seedless fruits (parthenocarpy), and act as selective weedkillers (2,4-D)'],
            ['Gibberellins', 'Stimulate dramatic stem elongation (reverse genetic dwarfism), break seed dormancy, and activate amylase during germination'],
            ['Cytokinins', 'Made in dividing roots/embryos; stimulate cell division (mitosis) and delay leaf yellowing/senescence'],
            ['Abscisic Acid (ABA)', 'Growth inhibitor: triggers stomatal closure during drought, induces bud/seed dormancy, and promotes leaf abscission (fall)'],
            ['Ethene (Ethylene)', 'Gaseous hormone accelerating fruit ripening (starch → sweet sugar) and abscission'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Auxin Concentration Paradox & The Clinostat',
          body: 'High auxin concentration STIMULATES shoot cell growth (making the shaded flank elongate so shoots show POSITIVE phototropism and NEGATIVE geotropism), yet INHIBITS root cell growth (making the lower side of a horizontal root slow down so roots bend DOWNWARD — POSITIVE geotropism)! Spinning a plant horizontally on a rotating CLINOSTAT cancels one-sided gravity so roots grow straight!',
        },
      },
      {
        title: '2. Human Endocrine System: Glands, Hormones & Disorders',
        paragraphs: [
          'Master every endocrine gland, hormone, target action, and imbalance disease:',
        ],
        table: {
          headers: ['Endocrine Gland', 'Hormone(s)', 'Function & Imbalance Disorder'],
          rows: [
            ['Pituitary ("Master Gland")', 'GH, TSH, FSH, LH, Oxytocin, ADH', 'GH controls bone/muscle growth (low GH → Dwarfism; excess in youth → Gigantism; excess in adults → Acromegaly); ADH concentrates urine; Oxytocin triggers labour contractions'],
            ['Thyroid (neck)', 'Thyroxine (contains Iodine)', 'Sets basal metabolic rate & normal brain growth. Lack of iodine → Goitre (swollen gland); underactive in babies → Cretinism; in adults → Myxoedema'],
            ['Parathyroid', 'Parathormone', 'Raises blood Ca²⁺ levels for bone/nerve balance'],
            ['Pancreas (Islets of Langerhans)', 'Insulin & Glucagon', 'Insulin lowers blood glucose; Glucagon raises it. Lack of insulin → Diabetes mellitus'],
            ['Adrenal (above kidneys)', 'Adrenaline', 'Fight-or-flight emergency boost: raises heart rate, breathing, blood sugar & muscle blood flow'],
            ['Ovaries & Testes', 'Oestrogen, Progesterone / Testosterone', 'Develop secondary sexual traits, menstrual cycle, and spermatogenesis'],
          ],
        },
      },
    ],
    examTraps: [
      'A rotating CLINOSTAT eliminates unilateral gravity or light stimulation in tropism experiments.',
      'Iodine deficiency lowers thyroxine, causing simple GOITRE in adults and CRETINISM (stunted physical & mental growth) in children.',
      'Removing the terminal shoot bud eliminates APICAL DOMINANCE so axillary side buds sprout into bushy hedges.',
    ],
    recap: [
      'Auxins drive tropisms (stimulate shoots, inhibit roots at high levels); Ethene ripens fruits; Gibberellins break dormancy; ABA closes stomata.',
      'Pituitary controls growth and other glands; Thyroid needs iodine; Adrenal drives fight-or-flight; Islets of Langerhans balance blood sugar.',
      'Tropisms are directional growth responses; Nastic movements (Mimosa touch response) are non-directional turgor changes.',
    ],
    quiz: [
      {
        id: '0-2-9-q1',
        question: 'When a potted seedling is placed horizontally in darkness, the root bends downward because',
        options: [
          'auxin accumulates on the lower side of the root and inhibits cell elongation there',
          'auxin destroys chlorophyll',
          'gravity pulls water solely to the shoot',
          'ethene gas pushes the root down',
        ],
        correctIndex: 0,
        explanation: 'Gravity pulls auxin to the lower flank; high auxin slows root cell elongation below while upper cells keep stretching, curving the root down.',
      },
      {
        id: '0-2-9-q2',
        question: 'What is the purpose of rotating a horizontal seedling slowly on a clinostat during a geotropism experiment?',
        options: [
          'To increase transpiration rate',
          'To expose all sides equally to gravity so the root grows straight as a control',
          'To freeze auxin production',
          'To bend the stem toward sunlight',
        ],
        correctIndex: 1,
        explanation: 'Continuous rotation averages out gravitational pull around the axis, preventing unilateral auxin pooling.',
      },
      {
        id: '0-2-9-q3',
        question: 'Severe thyroxine deficiency from early infancy causes stunted physical growth and intellectual impairment known as',
        options: ['acromegaly', 'cretinism', 'diabetes insipidus', 'kwashiorkor'],
        correctIndex: 1,
        explanation: 'Thyroxine is vital for skeletal elongation and early brain development; congenital shortage leads to cretinism.',
      },
      {
        id: '0-2-9-q4',
        question: 'Which hormone is a gas widely used commercially to ripen green mangoes and bananas?',
        options: ['Abscisic acid', 'Gibberellin', 'Ethene (ethylene)', 'Cytokinin'],
        correctIndex: 2,
        explanation: 'Ethene triggers enzymatic softening and conversion of fruit starch into sweet sugars.',
      },
      {
        id: '0-2-9-q5',
        question: 'Folding of Mimosa pudica leaflets immediately when touched is an example of',
        options: ['phototropism', 'nastic movement', 'geotropism', 'apical dominance'],
        correctIndex: 1,
        explanation: 'Leaves always fold the same way regardless of which side is touched — a non-directional turgor nastic response.',
      },
      {
        id: '0-2-9-q6',
        question: 'Which endocrine gland contains Islets of Langerhans that secrete insulin and glucagon?',
        options: ['Thyroid gland', 'Adrenal gland', 'Pancreas', 'Parathyroid gland'],
        correctIndex: 2,
        explanation: 'Endocrine clusters (Islets of Langerhans) scattered inside the pancreas monitor blood glucose directly.',
      },
      {
        id: '0-2-9-q7',
        question: 'Which physiological change is triggered immediately by adrenaline during sudden fright?',
        options: [
          'Slower heartbeat and pupil constriction',
          'Faster heartbeat, dilated pupils, and conversion of liver glycogen to glucose',
          'Increased digestive peristalsis',
          'Drop in breathing rate',
        ],
        correctIndex: 1,
        explanation: 'Adrenaline mobilises oxygen and blood glucose to skeletal muscles for fight-or-flight action.',
      },
      {
        id: '0-2-9-q8',
        question: 'How does an endocrine gland differ structurally from an exocrine gland such as a salivary gland?',
        options: [
          'Endocrine glands lack ducts and secrete hormones straight into the bloodstream',
          'Exocrine glands produce only adrenaline',
          'Endocrine glands exist only in plants',
          'Endocrine secretions leave through sweat pores',
        ],
        correctIndex: 0,
        explanation: 'Endocrine ("ductless") glands release messengers directly into surrounding capillaries.',
      },
    ],
  },
  {
    topicId: '0-2-10',
    readMinutes: 9,
    diagramId: 'nervous-reflex',
    definitions: [
      {
        term: 'Neurone',
        definition:
          'A specialised nerve cell adapted to receive stimuli and transmit rapid electrical impulses; composed of a cell body (soma), branched dendrites (receiving signals), and an elongated axon (sending signals).',
      },
      {
        term: 'Synapse',
        definition:
          'The microscopic junction between the axon terminal of one neurone and the dendrite of the next neurone, across which impulses pass chemically via neurotransmitters (such as acetylcholine).',
      },
      {
        term: 'Reflex Action',
        definition:
          'An automatic, rapid, involuntary, and stereotyped response to a specific stimulus controlled via a reflex arc without prior conscious thought (e.g. knee jerk, pupil narrowing, hand withdrawal from flame).',
      },
    ],
    bigIdea:
      'Your nervous system transmits electrical signals at up to 100 m/s along insulated nerve cables. Consciousness sits in your cerebrum, balance in your cerebellum, breathing/heartbeat in your medulla — and emergency spinal reflexes save your skin before pain even reaches your brain.',
    sections: [
      {
        title: '1. Structure of Neurones & Impulse Conduction',
        paragraphs: [
          'Three neurone classes carry signals: Sensory neurones (long dendron, cell body tucked in dorsal root ganglion, carry CNS-bound signals from receptors); Relay/Intermediate neurones (short, inside grey matter of brain/spinal cord); Motor neurones (star-shaped cell body inside spinal cord grey matter, long myelinated axon ending at effector muscles/glands).',
          'Many axons wear a fatty Myelin Sheath formed by Schwann cells with tiny gaps called Nodes of Ranvier. Impulses leap rapidly from node to node (saltatory conduction). At rest, an axon is polarised (more Na⁺ outside, K⁺ inside); a stimulus flips membrane permeability (depolarisation / action potential) sweeping down the axon, then triggering neurotransmitter release across the synapse.',
        ],
      },
      {
        title: '2. Central Nervous System: Brain & Spinal Cord',
        paragraphs: [
          'Protected by skull/vertebrae, three Meninges membranes, and shock-absorbing Cerebrospinal Fluid (CSF):',
        ],
        table: {
          headers: ['CNS Structure', 'Location / Layout', 'Primary Functions'],
          rows: [
            ['Cerebrum (Forebrain)', 'Largest folded hemispheres; outer grey matter, inner white matter', 'Conscious thought, memory, learning, speech, reasoning, voluntary actions & sensory interpretation'],
            ['Hypothalamus & Thalamus', 'Base of forebrain', 'Thalamus relays sensory data; Hypothalamus runs temperature, thirst, hunger, sleep & pituitary'],
            ['Cerebellum (Hindbrain)', 'Folded lobe behind cerebrum', 'Balance, posture, equilibrium & fine muscle coordination'],
            ['Medulla Oblongata', 'Lowest brainstem stalk', 'Involuntary survival centres: breathing rate, heartbeat, blood pressure, swallowing & vomiting'],
            ['Spinal Cord', 'Inside neural canal; INNER H-shaped grey matter, OUTER white matter', 'Relays impulses between brain & body; integrates fast spinal reflexes (sensory enters DORSAL root; motor exits VENTRAL root)'],
          ],
        },
      },
      {
        title: '3. Simple vs Conditioned Reflexes & Autonomic System',
        paragraphs: [
          'A simple reflex (blinking at dust, knee jerk) is inborn and identical in every healthy person. A conditioned reflex (Pavlov’s dog salivating at a bell rung before food; a student’s mouth watering at lunch bell) is learned through repeated association and fades without reinforcement.',
          'The Autonomic Nervous System controls involuntary organs via two antagonistic branches: Sympathetic (emergency/stress — speeds heart, dilates pupils & bronchi, slows gut) vs Parasympathetic (calm rest-and-digest — slows heart, constricts pupils, boosts digestion).',
        ],
      },
    ],
    examTraps: [
      'In the BRAIN (cerebrum), Grey Matter (cell bodies) is on the OUTSIDE and White Matter (myelinated axons) is INSIDE; in the SPINAL CORD it is REVERSED — Grey Matter forms an inner H-shape and White Matter sits OUTSIDE!',
      'Sensory neurones enter the spinal cord via the DORSAL root; Motor neurones exit via the VENTRAL root.',
      'A neurotransmitter (acetylcholine) crosses a synapse by DIFFUSION in ONE direction only.',
    ],
    recap: [
      'Neurones: Sensory (receptor → CNS), Relay (inside CNS), Motor (CNS → muscle/gland); Myelin + Nodes of Ranvier accelerate conduction.',
      'Synapses pass signals chemically one-way via neurotransmitters.',
      'Cerebrum = memory/thinking; Cerebellum = balance; Medulla = breathing/heart; Hypothalamus = homeostasis.',
      'Reflex arc: Receptor → Sensory → Relay (Spinal cord) → Motor → Effector.',
    ],
    quiz: [
      {
        id: '0-2-10-q1',
        question: 'How is grey matter arranged inside the human spinal cord compared with the cerebral hemispheres?',
        options: [
          'Outer grey matter in both brain and spinal cord',
          'Inner H-shaped grey matter surrounded by outer white matter in the spinal cord (opposite to cerebrum)',
          'Spinal cord contains zero grey matter',
          'White matter exists only in the cerebellum',
        ],
        correctIndex: 1,
        explanation: 'Spinal cord cell bodies form the central butterfly/H-shaped grey matter, surrounded by outer myelinated axon tracts.',
      },
      {
        id: '0-2-10-q2',
        question: 'Which sequence shows the exact pathway of a knee-jerk or hot-object spinal reflex arc?',
        options: [
          'Effector → Motor → Relay → Sensory → Receptor',
          'Receptor → Sensory neurone → Relay neurone → Motor neurone → Effector',
          'Receptor → Motor neurone → Brain → Sensory neurone',
          'Sensory neurone → Receptor → Spinal cord → Effector',
        ],
        correctIndex: 1,
        explanation: 'Impulses travel inward via sensory neurones, cross relay neurones in spinal grey matter, and exit via motor neurones to muscles.',
      },
      {
        id: '0-2-10-q3',
        question: 'Which part of the brain coordinates posture, equilibrium, and smooth voluntary movement?',
        options: ['Medulla oblongata', 'Cerebellum', 'Olfactory lobe', 'Pituitary'],
        correctIndex: 1,
        explanation: 'The cerebellum coordinates muscular timing and ear balance signals.',
      },
      {
        id: '0-2-10-q4',
        question: 'Why does a chemical neurotransmitter such as acetylcholine ensure impulses cross a synapse in ONLY one direction?',
        options: [
          'Myelin blocks backward diffusion inside axons',
          'Neurotransmitter vesicles sit solely in the presynaptic knob while receptors sit solely on the postsynaptic membrane',
          'The spinal cord contains one-way valves',
          'Potassium ions repel electricity',
        ],
        correctIndex: 1,
        explanation: 'Only the presynaptic terminal can release chemical transmitter into the synaptic cleft.',
      },
      {
        id: '0-2-10-q5',
        question: 'Which action is controlled by the parasympathetic autonomic nervous system?',
        options: [
          'Accelerating heart rate during panic',
          'Slowing heart rate and stimulating digestive peristalsis during rest',
          'Widening pupils in dim light',
          'Triggering knee-jerk extension',
        ],
        correctIndex: 1,
        explanation: 'The parasympathetic branch drives "rest and digest" recovery functions.',
      },
      {
        id: '0-2-10-q6',
        question: 'What are the unmyelinated gaps between Schwann cells along a peripheral nerve axon called?',
        options: ['Synaptic clefts', 'Nodes of Ranvier', 'Dendrites', 'Meninges'],
        correctIndex: 1,
        explanation: 'Action potentials jump rapidly from one Node of Ranvier to the next (saltatory conduction).',
      },
      {
        id: '0-2-10-q7',
        question: 'In Ivan Pavlov’s famous experiment, a dog salivating upon hearing a bell is demonstrating a',
        options: ['simple spinal reflex', 'conditioned reflex', 'tropism', 'taxis'],
        correctIndex: 1,
        explanation: 'Repeated pairing of food with a bell created a learned cerebral association.',
      },
      {
        id: '0-2-10-q8',
        question: 'Sensory neurone fibres enter the spinal cord through the',
        options: ['ventral root', 'dorsal root', 'central canal', 'medulla'],
        correctIndex: 1,
        explanation: 'Dorsal roots carry incoming sensory axons (cell bodies clustered in the dorsal root ganglion).',
      },
    ],
  },
  {
    topicId: '0-2-11',
    readMinutes: 9,
    definitions: [
      {
        term: 'Sensory Receptor',
        definition:
          'A specialised cell or nerve ending capable of detecting a specific environmental stimulus (light, sound, pressure, heat, or chemicals) and converting it into an electrical nerve impulse (transducer).',
      },
      {
        term: 'Accommodation (Eye)',
        definition:
          'The automatic reflex adjustment of the eye lens curvature by the ciliary muscles and suspensory ligaments to focus objects sharply onto the retina from varying distances.',
      },
      {
        term: 'Myopia & Hypermetropia',
        definition:
          'Myopia (short-sightedness) is an eye defect where parallel rays from distant objects focus IN FRONT of the retina, corrected with a concave lens; Hypermetropia (long-sightedness) focuses near objects BEHIND the retina, corrected with a convex lens.',
      },
    ],
    bigIdea:
      'Your brain sits in silent darkness inside your skull — sense organs convert photons, sound waves, touch, and dissolved flavours into electrical nerve code. Know every part of the eye and ear so exam diagram questions become guaranteed free marks.',
    sections: [
      {
        title: '1. Structure of the Mammalian Eye, Accommodation & Pupil Reflex',
        paragraphs: [
          'The eyeball wall has three concentric layers: (1) Sclera (tough white outer coat bulging in front as transparent Cornea for primary light refraction, shielded by Conjunctiva); (2) Choroid (black-pigmented middle layer preventing internal glare + blood vessels, forming the Iris & Ciliary body upfront); (3) Retina (inner light-sensitive layer with Rods for dim black-and-white vision using rhodopsin, and Cones concentrated at the Fovea/Yellow spot for sharp daylight colour vision).',
          'Aqueous humour (front water fluid) and Vitreous humour (jelly filling behind lens) keep eyeball pressure firm and refract light. The Blind spot lacks rods/cones where the optic nerve exits.',
        ],
        table: {
          headers: ['Action', 'Bright Light / Near Object', 'Dim Light / Distant Object'],
          rows: [
            ['Pupil Reflex (Iris)', 'CIRCULAR iris muscles contract, radial relax → pupil CONSTRICTS', 'RADIAL iris muscles contract, circular relax → pupil DILATES'],
            ['Accommodation (Lens)', 'NEAR object: Ciliary muscles CONTRACT → Suspensory ligaments SLACKEN → Lens gets THICKER (more convex)', 'DISTANT object: Ciliary muscles RELAX → Ligaments PULL TIGHT → Lens flattens THINNER'],
            ['Eye Defects & Fixes', 'Hypermetropia (eyeball too short / weak lens → focuses behind retina) → CONVEX lens · Presbyopia (old age stiff lens) → Reading convex/bifocal', 'Myopia (eyeball too long / strong lens → focuses in front of retina) → CONCAVE lens · Astigmatism (uneven cornea) → Cylindrical lens'],
          ],
        },
      },
      {
        title: '2. Mammalian Ear (Hearing & Balance) + Skin, Tongue, Nose',
        paragraphs: [
          'The ear serves two senses:',
          '• Hearing Pathway: Pinna channels sound waves → External auditory meatus → Tympanic membrane (eardrum) vibrates → Three middle-ear ossicles (Malleus/Hammer → Incus/Anvil → Stapes/Stirrup) amplify vibrations 20× onto the Oval Window → Pressure ripples in Cochlea fluid bend Organ of Corti sensory hair cells → Auditory nerve → Cerebrum! Round window releases pressure back; Eustachian tube connects middle ear to pharynx to equalise air pressure across the eardrum.',
          '• Balance Pathway: Three fluid-filled Semi-circular Canals arranged at 90° angles detect rotational head movement, while Utriculus & Sacculus (otoliths) detect gravity and linear acceleration → cerebellum.',
          '• Skin, Taste & Smell: Skin mechanoreceptors detect light touch (Meissner) and deep pressure (Pacinian), alongside thermoreceptors and free pain nerve endings. Taste buds on tongue papillae detect sweet, salty, sour, bitter, and umami chemicals dissolved in saliva; olfactory cells in upper nasal lining detect airborne odours.',
        ],
      },
    ],
    examTraps: [
      'Myopia = image forms IN FRONT of retina → fixed by CONCAVE (diverging) lens; Hypermetropia = image forms BEHIND retina → fixed by CONVEX (converging) lens.',
      'Viewing a NEAR object makes ciliary muscles CONTRACT and suspensory ligaments SLACKEN (do NOT write that ligaments contract!).',
      'The COCHLEA handles hearing; the SEMI-CIRCULAR CANALS handle balance!',
    ],
    recap: [
      'Eye layers: Sclera/Cornea → Choroid/Iris/Ciliary body → Retina (Rods = dim light/Vit A; Cones = colour at Fovea).',
      'Near focus: ciliary muscles contract, ligaments slacken, lens thickens. Far focus: ciliary muscles relax, ligaments tighten, lens flattens.',
      'Myopia → Concave lens; Hypermetropia → Convex lens; Astigmatism → Cylindrical lens.',
      'Ear: Tympanum → Malleus, Incus, Stapes → Oval window → Cochlea (hearing); Semi-circular canals (balance); Eustachian tube (pressure balance).',
    ],
    quiz: [
      {
        id: '0-2-11-q1',
        question: 'Which set of adjustments occurs in the human eye when shifting focus from a distant mountain to a nearby textbook?',
        options: [
          'Ciliary muscles relax, suspensory ligaments tighten, lens flattens',
          'Ciliary muscles contract, suspensory ligaments slacken, lens becomes thicker and more convex',
          'Radial iris muscles contract to widen pupil maximally',
          'Vitreous humour drains out',
        ],
        correctIndex: 1,
        explanation: 'A thicker lens bends strongly diverging light rays from a nearby page sharply onto the retina.',
      },
      {
        id: '0-2-11-q2',
        question: 'In myopia (short-sightedness), light from distant objects focuses _____ the retina and is corrected with a _____ lens.',
        options: [
          'behind; convex',
          'in front of; concave',
          'behind; cylindrical',
          'in front of; convex',
        ],
        correctIndex: 1,
        explanation: 'A concave (diverging) lens shifts the focal point slightly backward onto the retina.',
      },
      {
        id: '0-2-11-q3',
        question: 'Which inner ear component houses the sensory hair cells (Organ of Corti) that convert fluid vibrations into hearing impulses?',
        options: ['Semi-circular canals', 'Eustachian tube', 'Cochlea', 'Pinna'],
        correctIndex: 2,
        explanation: 'The coiled cochlea detects sound frequencies, whereas semi-circular canals detect rotational head balance.',
      },
      {
        id: '0-2-11-q4',
        question: 'Why does swallowing or chewing gum relieve ear popping during an aeroplane descent?',
        options: [
          'It opens the Eustachian tube to equalise air pressure on both sides of the eardrum',
          'It tightens the cochlea spiral',
          'It stops ossicles from touching',
          'It blocks the auditory nerve',
        ],
        correctIndex: 0,
        explanation: 'The Eustachian tube vents air between the middle ear and throat so the tympanic membrane does not bulge painfully.',
      },
      {
        id: '0-2-11-q5',
        question: 'Upon stepping from a dark cinema into bright midday sun, the pupil shrinks immediately because',
        options: [
          'radial iris muscles contract',
          'circular iris muscles contract while radial muscles relax',
          'ciliary ligaments snap',
          'cones turn into rods',
        ],
        correctIndex: 1,
        explanation: 'Circular sphincter fibres in the iris constrict the pupil aperture to protect retinal cells from excess light.',
      },
      {
        id: '0-2-11-q6',
        question: 'Dietary deficiency of Vitamin A causes poor vision in dim light (night blindness) because Vitamin A is needed to synthesise',
        options: ['insulin', 'rhodopsin (visual purple) in retinal rods', 'keratin in cornea', 'melanin in choroid'],
        correctIndex: 1,
        explanation: 'Rod cells rely on light-sensitive rhodopsin pigment derived from Vitamin A.',
      },
      {
        id: '0-2-11-q7',
        question: 'Which sequence correctly traces mechanical sound vibrations across the middle ear ossicles?',
        options: [
          'Stapes → Incus → Malleus',
          'Malleus → Incus → Stapes',
          'Incus → Stapes → Malleus',
          'Cochlea → Incus → Eardrum',
        ],
        correctIndex: 1,
        explanation: 'Hammer (malleus) attaches to eardrum → Anvil (incus) → Stirrup (stapes) pushes the oval window.',
      },
      {
        id: '0-2-11-q8',
        question: 'Uneven curvature of the cornea or lens causing vertical and horizontal lines to appear blurred simultaneously is called',
        options: ['myopia', 'astigmatism', 'night blindness', 'presbyopia'],
        correctIndex: 1,
        explanation: 'Astigmatism is corrected using specially ground cylindrical lenses.',
      },
    ],
  },
  {
    topicId: '0-2-12',
    readMinutes: 9,
    definitions: [
      {
        term: 'Turgidity (Plant Support)',
        definition:
          'Internal hydrostatic pressure exerted by water-filled cell vacuoles pushing cytoplasm outward against rigid cellulose cell walls, keeping young herbaceous stems upright.',
      },
      {
        term: 'Joint',
        definition:
          'The point of articulation where two or more bones meet in a vertebrate skeleton, held together by ligaments and allowing either stability (immovable sutures) or controlled movement (synovial joints).',
      },
      {
        term: 'Antagonistic Muscles',
        definition:
          'A pair of skeletal muscles arranged across a joint such that when one (the flexor or extensor) contracts and pulls, the opposite partner relaxes (e.g. biceps and triceps across the elbow).',
      },
    ],
    bigIdea:
      'Skeletons give shape, protect soft organs, and provide rigid levers for muscles to pull. Plants brace stems using water pressure and woody lignified cells; animals use fluid bags, chitin armour, or living internal bone articulated at synovial joints.',
    sections: [
      {
        title: '1. Supporting Tissues in Flowering Plants',
        paragraphs: [
          'Plants combine soft hydraulic pressure in young shoots with tough permanent fibres in mature stems:',
        ],
        table: {
          headers: ['Plant Tissue', 'Structure & Cell Wall', 'Location & Role'],
          rows: [
            ['Parenchyma', 'Living thin-walled rounded cells with large vacuoles & air spaces', 'Cortex & pith; gives TURGIDITY support when watered + food storage'],
            ['Collenchyma', 'Living elongated cells thickened at CORNERS with cellulose/pectin', 'Just beneath dicot stem epidermis & leaf midribs; flexible support against wind'],
            ['Sclerenchyma', 'Dead narrow fibres & stone cells (sclereids) with uniformly thick LIGNIFIED walls', 'Around vascular bundles, pear grit, nut shells; rigid mechanical strength'],
            ['Xylem Vessels & Tracheids', 'Dead hollow tubes strengthened with spiral/annular/pitted LIGNIN rings', 'Core vascular wood; conducts water & supports giant trees'],
          ],
        },
      },
      {
        title: '2. Animal Skeleton Types & The Human Skeleton',
        paragraphs: [
          'Animal skeletons fall into three systems: Hydrostatic Skeleton (incompressible fluid compressed by circular & longitudinal muscles in earthworms), Exoskeleton (outer chitin/CaCO₃ cuticle in insects & crabs — limits growth, forcing moulting/ecdysis), and Endoskeleton (living internal Bone hardened with calcium phosphate + flexible Cartilage in vertebrates — grows continuously!).',
          'Human skeleton (206 bones) has two divisions: Axial (Skull + Vertebral Column + 12 pairs of Ribs & Sternum) and Appendicular (Pectoral girdle [scapula/clavicle] + Forelimb [humerus, radius/ulna, carpals, metacarpals, phalanges] + Pelvic girdle + Hindlimb [femur, patella, tibia/fibula, tarsals, metatarsals, phalanges]).',
        ],
        table: {
          headers: ['Vertebra Region (33 total)', 'Key Diagnostic Features (Exam Identification!)'],
          rows: [
            ['Cervical (7 neck)', 'Transverse processes pierced by VERTEBRARTERIAL CANALS · Atlas (1st) has large neural canal & NO centrum (nods head) · Axis (2nd) has ODONTOID PEG (rotates head)'],
            ['Thoracic (12 chest)', 'Tall, backward-sloping NEURAL SPINE + facets for articulating with ribs'],
            ['Lumbar (5 lower back)', 'Massive thick CENTRUM to carry heavy upper-body weight + broad flat transverse processes'],
            ['Sacral (5 fused) & Caudal (4 fused)', 'Fused sacrum joins pelvic girdle rigidly; coccyx forms vestigial tailbone'],
          ],
        },
      },
      {
        title: '3. Joints, Connective Tissues & Muscle Action',
        paragraphs: [
          'In a movable Synovial Joint, smooth Hyaline Cartilage caps bone ends, Synovial Membrane secretes oily Synovial Fluid to cut friction, and tough elastic Ligaments bind bone to bone. Inelastic Tendons attach muscles onto bone.',
          'Joint types: Ball-and-Socket (shoulder & hip — 360° movement), Hinge (elbow & knee — 180° one-plane flexion/extension), Pivot (atlas & axis), Gliding/Sliding (wrist carpals & ankle tarsals), and Immovable Sutures (cranium). Remember: Muscles only pull — Biceps (flexor) contracts to bend the elbow while Triceps (extensor) relaxes; Triceps contracts to straighten the arm while Biceps relaxes.',
        ],
      },
    ],
    examTraps: [
      'Atlas (1st cervical) lacks a centrum and lets you nod YES; Axis (2nd cervical) carries the odontoid process to turn NO; BOTH cervical vertebrae have vertebrarterial canals!',
      'Tendons = Muscle to Bone (inelastic); Ligaments = Bone to Bone (slightly elastic).',
      'Bone marrow inside long bones (like femur and sternum) manufactures red and white blood cells!',
    ],
    recap: [
      'Plant support: Turgid parenchyma, corner-thickened collenchyma, dead lignified sclerenchyma & xylem.',
      'Animal skeletons: Hydrostatic (earthworm), Chitin exoskeleton (insects), Bone/cartilage endoskeleton (vertebrates).',
      'Vertebrae ID: Cervical (vertebrarterial canals; Atlas/Axis), Thoracic (long neural spine), Lumbar (huge centrum).',
      'Synovial joints reduce friction via cartilage + synovial fluid; muscles act in antagonistic pairs.',
    ],
    quiz: [
      {
        id: '0-2-12-q1',
        question: 'Which diagnostic structural feature identifies a mammalian cervical vertebra in a WAEC practical specimen?',
        options: [
          'Extremely tall neural spine',
          'Presence of vertebrarterial canals piercing the transverse processes',
          'Largest thick centrum of all vertebrae',
          'Fused sacrum wing',
        ],
        correctIndex: 1,
        explanation: 'All cervical vertebrae carry paired vertebrarterial canals protecting blood vessels traveling up to the brain.',
      },
      {
        id: '0-2-12-q2',
        question: 'Which plant tissue provides flexible mechanical support in young growing stems using extra cellulose thickened at cell corners?',
        options: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Phloem'],
        correctIndex: 1,
        explanation: 'Living collenchyma cells have uneven corner thickenings allowing young stems to bend in wind without snapping.',
      },
      {
        id: '0-2-12-q3',
        question: 'Which pair of structures connects muscle to bone and bone to bone respectively?',
        options: [
          'Ligament and tendon',
          'Tendon and ligament',
          'Cartilage and synovial fluid',
          'Actin and myosin',
        ],
        correctIndex: 1,
        explanation: 'Inelastic tendons anchor muscle onto bone; ligaments bind bones tightly across joints.',
      },
      {
        id: '0-2-12-q4',
        question: 'Which vertebra possesses the odontoid peg (process) allowing side-to-side rotation of the skull?',
        options: ['Atlas', 'Axis', 'Thoracic vertebra', 'Lumbar vertebra'],
        correctIndex: 1,
        explanation: 'The odontoid peg of the Axis acts as a pivot inside the Atlas ring.',
      },
      {
        id: '0-2-12-q5',
        question: 'Which joint type permits movement strictly in one plane (flexion and extension) like the human elbow or knee?',
        options: ['Ball-and-socket joint', 'Hinge joint', 'Pivot joint', 'Suture'],
        correctIndex: 1,
        explanation: 'Hinge joints allow ~180° bending in a single plane, whereas ball-and-socket joints allow multi-plane rotation.',
      },
      {
        id: '0-2-12-q6',
        question: 'How does an earthworm crawl forward using its hydrostatic skeleton?',
        options: [
          'By pulling rigid chitin wings',
          'Antagonistic circular and longitudinal muscles squeeze fluid inside body segments while chaetae grip soil',
          'By contracting bone tendons',
          'By flapping fins',
        ],
        correctIndex: 1,
        explanation: 'Circular muscle contraction lengthens thin segments forward while longitudinal contraction shortens and thickens them.',
      },
      {
        id: '0-2-12-q7',
        question: 'During extension (straightening) of the human forearm at the elbow, what happens to the antagonistic muscles?',
        options: [
          'Biceps contracts and triceps relaxes',
          'Triceps (extensor) contracts while biceps (flexor) relaxes',
          'Both biceps and triceps push upward',
          'Deltoid locks the radius',
        ],
        correctIndex: 1,
        explanation: 'Muscles pull only by contracting, so the triceps behind the humerus pulls the ulna straight while biceps relaxes.',
      },
      {
        id: '0-2-12-q8',
        question: 'Which substance strengthens dead sclerenchyma fibres and xylem vessels for rigid woody tree support?',
        options: ['Chitin', 'Lignin', 'Glycogen', 'Keratin'],
        correctIndex: 1,
        explanation: 'Woody lignin waterproofing and stiffening enables tall trees to resist compression and wind bending.',
      },
    ],
  },
];
