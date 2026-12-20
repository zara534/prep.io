import { TopicLesson } from './types';

export const BIO_SS3_PART_1: TopicLesson[] = [
  {
    topicId: '0-3-0',
    readMinutes: 10,
    diagramId: 'punnett-genetics',
    definitions: [
      {
        term: 'Genetics',
        definition:
          'The branch of biology concerned with the study of heredity (transmission of traits from parents to offspring) and variation (differences among individuals of the same species).',
      },
      {
        term: 'Chromosome & Gene',
        definition:
          'A chromosome is a thread-like structure in the nucleus composed of DNA tightly coiled around histone proteins; a gene is a specific functional segment of DNA occupying a fixed locus on a chromosome that codes for a polypeptide or RNA molecule.',
      },
      {
        term: 'Allele',
        definition:
          'One of two or more alternative forms of the same gene occupying corresponding loci on homologous chromosomes (e.g. T for tallness and t for dwarfness).',
      },
      {
        term: 'Genotype vs Phenotype',
        definition:
          'Genotype is the genetic constitution (allelic makeup) of an organism for a trait (e.g. Tt or I^A i); Phenotype is the observable morphological, physiological, or biochemical expression resulting from genotype interacting with environment.',
      },
      {
        term: 'Homozygous vs Heterozygous',
        definition:
          'Homozygous refers to possessing two identical alleles at a gene locus (TT or tt); Heterozygous refers to possessing two different alleles at a locus (Tt), where the dominant allele normally masks the recessive allele.',
      },
    ],
    bigIdea:
      'Think of your nucleus as a master library: Chromosomes are the 46 bound volumes, DNA is the ink carrying instructions, and Genes are individual recipes telling ribosomes exactly which proteins, enzymes, pigments, and hormones to assemble.',
    sections: [
      {
        title: '1. Chromosomes, Ploidy & Homologous Pairs',
        paragraphs: [
          'Every normal human somatic (body) cell is diploid (2n = 46), arranged as 23 homologous pairs: 22 pairs of autosomes (controlling general body features in both sexes) plus 1 pair of sex chromosomes (XX in females, XY in males).',
          'Mature gametes (sperm and ova) are formed by meiosis and are haploid (n = 23), carrying only one chromosome from each homologous pair so fertilisation restores the diploid number (2n = 46) in the zygote. A gene’s fixed address on a chromosome is called its locus.',
        ],
        table: {
          headers: ['Key Term', 'Textbook Distinction', 'Example'],
          rows: [
            ['Dominant allele', 'Expresses its trait phenotypically in both homozygous and heterozygous states', 'Tall allele T expresses in TT and Tt'],
            ['Recessive allele', 'Masked by a dominant allele; expresses phenotypically ONLY when homozygous', 'Dwarf allele t expresses only in tt'],
            ['Diploid (2n) vs Haploid (n)', 'Two full sets of homologous chromosomes vs one single set', 'Human body cell 2n = 46; gamete n = 23'],
            ['Purebred (true-breeding)', 'Homozygous lineage producing uniform offspring when self-crossed', 'TT × TT → 100% TT'],
          ],
        },
      },
      {
        title: '2. DNA Double Helix vs RNA & Protein Synthesis',
        paragraphs: [
          'James Watson and Francis Crick (1953), building on Rosalind Franklin’s X-ray diffraction data, described Deoxyribonucleic Acid (DNA) as a double-stranded helix of nucleotide monomers. Each DNA nucleotide consists of three components: a 5-carbon Deoxyribose sugar, a Phosphate group, and one of four Nitrogenous Bases — Adenine (A), Thymine (T), Cytosine (C), or Guanine (G).',
          'The two sugar-phosphate backbones run in opposite directions (antiparallel) and are held together by hydrogen bonds following strict Complementary Base Pairing: Purine Adenine pairs with Pyrimidine Thymine via two hydrogen bonds (A=T), and Guanine pairs with Cytosine via three hydrogen bonds (G≡C). Before cell division (interphase S-phase), DNA undergoes semi-conservative replication: helicase unzips the helix and DNA polymerase synthesises complementary strands so each new DNA molecule keeps one old parental strand and one newly built strand.',
          'Ribonucleic Acid (RNA) differs chemically from DNA: it is single-stranded, contains Ribose sugar instead of deoxyribose, and uses Uracil (U) instead of Thymine. Protein synthesis proceeds in two stages: (1) Transcription inside the nucleus, where messenger RNA (mRNA) copies the base sequence of one gene using A–U and C–G pairing; and (2) Translation on cytoplasmic ribosomes, where transfer RNA (tRNA) anticodons match mRNA three-base codons to link amino acids by peptide bonds into a specific polypeptide.',
        ],
        equation: 'DNA (Gene)  ──[Transcription in Nucleus]──▶  mRNA (Codons)  ──[Translation on Ribosomes + tRNA]──▶  Polypeptide / Enzyme',
        callout: {
          kind: 'mnemonic',
          title: 'DNA vs RNA Quick Check',
          body: 'DNA = Double strand, Deoxyribose, Thymine (A–T, C–G). RNA = Single strand, Ribose, Uracil (A–U, C–G). Every triplet codon on mRNA codes for one specific amino acid!',
        },
      },
      {
        title: '3. Meiosis: Why Gametes Are Haploid & Unique',
        paragraphs: [
          'Unlike mitosis (one division yielding two genetically identical 2n cells), meiosis involves two successive nuclear divisions (Meiosis I and Meiosis II) following one round of DNA replication, producing four genetically distinct haploid (n) daughter cells.',
          'During Prophase I, homologous chromosomes pair side by side (synapsis) to form bivalents and exchange DNA segments at points called chiasmata (crossing-over). During Metaphase I and Anaphase I, homologous pairs line up randomly at the equator (independent assortment) and separate to opposite poles — halving the chromosome number cleanly from 2n to n.',
        ],
      },
    ],
    examTraps: [
      'A human somatic cell is diploid (2n = 46); a sperm, ovum, or pollen nucleus is haploid (n = 23 in humans).',
      'Genotype is written in allelic symbols (e.g. Tt or Hb^A Hb^S); Phenotype is the expressed character (e.g. Tall, Blood Group A).',
      'In DNA complementary pairing: A pairs with T (not U!), while in RNA transcription A on DNA pairs with U on mRNA.',
    ],
    recap: [
      'Chromosome = coiled DNA + histone protein; Gene = DNA segment coding for a polypeptide at a fixed locus.',
      'DNA is double-stranded with deoxyribose and A=T, G≡C pairing; replicates semi-conservatively.',
      'RNA is single-stranded with ribose and Uracil (U) instead of Thymine.',
      'Transcription (nucleus) builds mRNA from DNA; Translation (ribosome) reads mRNA codons with tRNA to build proteins.',
    ],
    quiz: [
      {
        id: '0-3-0-q1',
        question: 'A specific segment of DNA occupying a fixed locus on a chromosome and coding for a polypeptide is known as',
        options: ['a centromere', 'a gene', 'a ribosome', 'a chromatid'],
        correctIndex: 1,
        explanation: 'By formal definition, a gene is a functional DNA sequence at a specific chromosomal locus specifying a polypeptide or RNA.',
      },
      {
        id: '0-3-0-q2',
        question: 'In a normal human liver cell and a mature human ovum, the chromosome numbers are respectively',
        options: ['23 and 46', '46 and 23', '46 and 46', '23 and 23'],
        correctIndex: 1,
        explanation: 'Somatic liver cells are diploid (2n = 46), whereas gametes produced by meiosis are haploid (n = 23).',
      },
      {
        id: '0-3-0-q3',
        question: 'Which term describes an organism possessing two identical alleles (such as tt or BB) at a given locus?',
        options: ['Heterozygous', 'Homozygous', 'Co-dominant', 'Hemizygous'],
        correctIndex: 1,
        explanation: 'Homozygous individuals carry identical alleles at corresponding loci on homologous chromosomes.',
      },
      {
        id: '0-3-0-q4',
        question: 'If a template DNA strand has the base sequence T–A–C–G–G–A, what base sequence will the transcribed mRNA strand carry?',
        options: ['A–T–G–C–C–T', 'A–U–G–C–C–U', 'U–A–G–C–C–U', 'T–A–C–G–G–A'],
        correctIndex: 1,
        explanation: 'During transcription, DNA A pairs with mRNA U, T pairs with A, C pairs with G, and G pairs with C.',
      },
      {
        id: '0-3-0-q5',
        question: 'Which three components together make up a single DNA nucleotide?',
        options: [
          'Ribose sugar, fatty acid, and uracil',
          'Deoxyribose sugar, phosphate group, and a nitrogenous base',
          'Glucose, amino acid, and glycerol',
          'Ribose sugar, phosphate group, and thymine only',
        ],
        correctIndex: 1,
        explanation: 'Every DNA nucleotide consists of deoxyribose pentose sugar, a phosphate group, and A, T, C, or G.',
      },
      {
        id: '0-3-0-q6',
        question: 'Why is DNA replication described as semi-conservative?',
        options: [
          'Only half the cell divides after replication',
          'Each newly formed DNA double helix retains one original parental strand and one newly synthesised strand',
          'Thymine is replaced permanently by uracil',
          'Half the chromosomes are destroyed during mitosis',
        ],
        correctIndex: 1,
        explanation: 'Each parental strand serves as a template for a complementary daughter strand.',
      },
      {
        id: '0-3-0-q7',
        question: 'Where inside a eukaryotic cell does translation of mRNA codons into amino acid chains take place?',
        options: ['Inside the nucleolus', 'On ribosomes in the cytoplasm', 'Inside lysosomes', 'Inside centrioles'],
        correctIndex: 1,
        explanation: 'Ribosomes bind mRNA and tRNA molecules in the cytoplasm (or rough ER) to assemble polypeptides.',
      },
      {
        id: '0-3-0-q8',
        question: 'During which stage of meiosis do homologous chromosomes pair up and exchange segments at chiasmata?',
        options: ['Metaphase II', 'Prophase I', 'Anaphase II', 'Telophase I'],
        correctIndex: 1,
        explanation: 'Synapsis and crossing-over occur between non-sister chromatids of bivalents during Prophase I.',
      },
    ],
  },
  {
    topicId: '0-3-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Heredity',
        definition:
          'The biological transmission of genetic characteristics (traits) from parents to offspring across generations via gametes.',
      },
      {
        term: 'Co-dominance',
        definition:
          'A pattern of inheritance in which both alleles at a heterozygous locus are fully and independently expressed in the phenotype without blending (e.g. I^A I^B producing Blood Group AB).',
      },
      {
        term: 'Multiple Alleles',
        definition:
          'The existence of three or more allelic forms of a single gene within a population (e.g. I^A, I^B, and i controlling human ABO blood groups), though any diploid individual carries only two.',
      },
      {
        term: 'Sex-Linked Trait',
        definition:
          'A trait controlled by a gene located on a sex chromosome (almost always the X chromosome), showing distinct inheritance ratios between males (XY) and females (XX).',
      },
      {
        term: 'Carrier',
        definition:
          'A phenotypically normal heterozygous individual who carries one recessive disease-causing allele that can be transmitted to offspring (e.g. Hb^A Hb^S for sickle cell or X^H X^h for haemophilia).',
      },
    ],
    bigIdea:
      'Heredity explains why families share facial features, blood groups, and genetic risks like sickle-cell anaemia — and why a healthy couple can unexpectedly have a child with a recessive or sex-linked condition.',
    sections: [
      {
        title: '1. Chromosomal Sex Determination in Humans',
        paragraphs: [
          'Human females possess two homologous sex chromosomes (XX) and are homogametic: by meiosis, 100% of their ova carry a single X chromosome (22 autosomes + X). Human males carry one X and one much smaller Y chromosome (XY) and are heterogametic: 50% of their spermatozoa carry X (22 + X) and 50% carry Y (22 + Y).',
          'At fertilisation, if an X-bearing sperm fuses with an ovum, the zygote is XX (female); if a Y-bearing sperm fuses with an ovum, the zygote is XY (male). Every conception therefore has an independent 50% (1:1) probability of a boy or a girl, and the FATHER’s gamete biologically determines the sex of the child.',
        ],
        equation: 'Mother (XX) × Father (XY)  →  Gametes: (X) × (X, Y)  →  50% XX (Female) : 50% XY (Male)',
      },
      {
        title: '2. Multiple Alleles, Co-Dominance & Sickle-Cell Inheritance',
        paragraphs: [
          'Many human genes deviate from simple two-allele complete dominance:',
        ],
        bullets: [
          {
            label: 'ABO Blood Group (Multiple Alleles + Co-dominance)',
            detail: 'Controlled by three alleles: I^A, I^B, and i. Alleles I^A and I^B are co-dominant with each other and both are completely dominant over recessive i. Genotypes: Group A = I^A I^A or I^A i; Group B = I^B I^B or I^B i; Group AB = I^A I^B; Group O = ii. Thus an I^A i father and I^B i mother can have Group AB, A, B, OR O children (25% each)!',
          },
          {
            label: 'Sickle-Cell Anaemia (Hb^A and Hb^S)',
            detail: 'A single point mutation in the beta-globin gene replaces glutamic acid with valine, making Hb^S molecules crystalise under low oxygen and distort red cells into sickles. Hb^A Hb^A = normal; Hb^A Hb^S (AS) = sickle-cell trait carrier (clinically healthy and strongly protected against severe Plasmodium falciparum malaria — heterozygote advantage!); Hb^S Hb^S (SS) = sickle-cell anaemia (painful crises, anaemia, organ damage).',
          },
          {
            label: 'Marriage Counselling Math (AS × AS)',
            detail: 'When two sickle-cell carriers (Hb^A Hb^S × Hb^A Hb^S) marry, gametes are 50% Hb^A and 50% Hb^S from each parent. Offspring probabilities per pregnancy are 25% AA (1/4), 50% AS (2/4), and 25% SS (1/4). AS × SS raises SS risk to 50%!',
          },
        ],
      },
      {
        title: '3. Sex-Linked Inheritance & Applications of Genetics',
        paragraphs: [
          'The human X chromosome carries hundreds of vital genes lacking any counterpart on the tiny Y chromosome. Recessive X-linked disorders such as Haemophilia (failure of blood clotting Factor VIII) and Red-Green Colour Blindness appear far more frequently in males because a male (XY) is hemizygous — one single faulty X allele (X^h Y) causes the condition. A female requires two faulty alleles (X^h X^h) to express the condition; a heterozygous female (X^H X^h) is a normal carrier.',
          'Crucially, a father passes his Y chromosome to all sons and his X chromosome to all daughters. Hence a colour-blind or haemophiliac father NEVER passes an X-linked condition directly to his son — he passes the faulty X allele to 100% of his daughters, who become carriers and may pass it to half of their own sons (criss-cross inheritance).',
          'Practical applications of genetics include pre-marital genotype counselling (AA/AS/SS and Rhesus matching), safe blood transfusion and organ grafting, forensic DNA profiling and disputed paternity testing, and selective breeding/GMOs for disease-resistant maize, cassava, and high-yield cattle.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'ABO Paternity & Pedigree Traps',
          body: 'An O mother (ii) and AB father (I^A I^B) can ONLY produce A (I^A i) or B (I^B i) children — NEVER O or AB! Also, an X-linked recessive father NEVER transmits the trait to his sons, only to his daughters.',
        },
      },
    ],
    examTraps: [
      'A father determines the child’s sex because he produces both X and Y sperm, whereas all maternal ova carry X.',
      'In AS × AS marriages, the 1 AA : 2 AS : 1 SS ratio resets independently for EVERY single pregnancy (having one SS child does not make the next three automatically safe!).',
      'Fathers pass X-linked genes exclusively to daughters, never to sons (who inherit the father’s Y chromosome).',
    ],
    recap: [
      'XX (female) × XY (male) gives 50% XX : 50% XY; sperm determines biological sex.',
      'ABO blood groups show multiple alleles (I^A, I^B, i) and co-dominance between I^A and I^B.',
      'AS × AS yields 25% AA : 50% AS : 25% SS per pregnancy; AS carriers gain malaria resistance.',
      'Haemophilia & red-green colour blindness are X-linked recessive, affecting XY males far more often than XX females.',
    ],
    quiz: [
      {
        id: '0-3-1-q1',
        question: 'Which parent’s gamete biologically determines the sex of a human baby at fertilisation?',
        options: ['The mother’s ovum', 'The father’s spermatozoon', 'Both parents equally', 'The placenta'],
        correctIndex: 1,
        explanation: 'All ova carry an X chromosome, while spermatozoa carry either X (giving XX girl) or Y (giving XY boy).',
      },
      {
        id: '0-3-1-q2',
        question: 'If two sickle-cell carriers (Hb^A Hb^S × Hb^A Hb^S) have a child, what is the probability that the child will inherit sickle-cell anaemia (Hb^S Hb^S)?',
        options: ['0%', '25%', '50%', '75%'],
        correctIndex: 1,
        explanation: 'Crossing Hb^A Hb^S × Hb^A Hb^S yields 1 AA (25%) : 2 AS (50%) : 1 SS (25%).',
      },
      {
        id: '0-3-1-q3',
        question: 'A heterozygous Blood Group A man (I^A i) marries a heterozygous Blood Group B woman (I^B i). Which blood groups are possible among their biological children?',
        options: ['AB only', 'A and B only', 'A, B, AB, and O', 'O only'],
        correctIndex: 2,
        explanation: 'Combining {I^A, i} × {I^B, i} produces I^A I^B (AB), I^A i (A), I^B i (B), and ii (O).',
      },
      {
        id: '0-3-1-q4',
        question: 'Why are haemophilia and red-green colour blindness significantly more common in human males than females?',
        options: [
          'They are carried on the Y chromosome',
          'They are X-linked recessive traits and males possess only one X chromosome (hemizygous)',
          'Testosterone converts normal alleles into recessive alleles',
          'Females always abort male embryos',
        ],
        correctIndex: 1,
        explanation: 'A single recessive allele on a male’s sole X chromosome expresses immediately because the Y chromosome lacks a matching allele.',
      },
      {
        id: '0-3-1-q5',
        question: 'A colour-blind man (X^c Y) marries a homozygous normal-vision woman (X^C X^C). What percentage of their sons will be colour-blind?',
        options: ['0%', '25%', '50%', '100%'],
        correctIndex: 0,
        explanation: 'Sons inherit their Y chromosome from their father and a normal X^C from their mother, so 0% of sons are affected (all daughters will be carriers X^C X^c).',
      },
      {
        id: '0-3-1-q6',
        question: 'In ABO blood groups, an individual of genotype I^A I^B exhibits Group AB because alleles I^A and I^B show',
        options: ['complete dominance', 'co-dominance', 'recessiveness', 'sex linkage'],
        correctIndex: 1,
        explanation: 'Both I^A and I^B alleles express simultaneously and equally on the red blood cell surface.',
      },
      {
        id: '0-3-1-q7',
        question: 'Why does the Hb^S allele remain at a relatively high frequency in West African populations despite the severity of Hb^S Hb^S?',
        options: [
          'Carriers (Hb^A Hb^S) resist severe Plasmodium falciparum malaria better than Hb^A Hb^A individuals',
          'Hb^S increases vitamin C synthesis',
          'Hb^S prevents cholera infection',
          'Mosquitoes cannot bite AS individuals',
        ],
        correctIndex: 0,
        explanation: 'Malaria parasites die prematurely inside sickling AS red cells, conferring heterozygote advantage.',
      },
      {
        id: '0-3-1-q8',
        question: 'A Blood Group O woman (ii) marries a Blood Group AB man (I^A I^B). Which blood group CANNOT occur in their biological child?',
        options: ['Group A', 'Group B', 'Group O', 'Both A and B are impossible'],
        correctIndex: 2,
        explanation: 'The AB father always transmits either I^A or I^B, so no child can inherit ii (Group O).',
      },
    ],
  },
  {
    topicId: '0-3-2',
    readMinutes: 10,
    diagramId: 'punnett-genetics',
    definitions: [
      {
        term: 'Mendel’s First Law (Law of Segregation)',
        definition:
          'The characteristics of an organism are controlled by pairs of alleles (factors) which separate cleanly during gamete formation (meiosis) so that each gamete receives only one allele of each pair.',
      },
      {
        term: 'Mendel’s Second Law (Law of Independent Assortment)',
        definition:
          'During gamete formation, alleles of two or more different unlinked gene pairs assort and combine independently of one another, provided they reside on non-homologous chromosomes.',
      },
      {
        term: 'Monohybrid vs Dihybrid Cross',
        definition:
          'A monohybrid cross studies the inheritance of a single pair of contrasting traits (e.g. Tt × Tt); a dihybrid cross tracks the simultaneous inheritance of two pairs of contrasting traits (e.g. RrYy × RrYy).',
      },
      {
        term: 'Test Cross (Back Cross to Recessive)',
        definition:
          'A genetic cross between an individual showing a dominant phenotype of unknown genotype (TT or Tt) and a homozygous recessive individual (tt) to reveal whether the tested parent is homozygous or heterozygous.',
      },
      {
        term: 'Incomplete Dominance',
        definition:
          'A genetic interaction where neither allele is completely dominant over the other, so the heterozygous F₁ phenotype is an intermediate blend between the two homozygous parents (e.g. Red RR × White WW → Pink RW).',
      },
    ],
    bigIdea:
      'Long before DNA was discovered, Gregor Mendel crossed nearly 30,000 garden peas and uncovered the exact mathematical laws behind inheritance — turning family traits into clean fractions and Punnett ratios.',
    sections: [
      {
        title: '1. Why Mendel’s Garden Peas (Pisum sativum) Succeeded',
        paragraphs: [
          'Mendel succeeded where earlier researchers failed because he chose Pisum sativum, which has short generation time, produces large numbers of seeds for reliable statistics, exhibits seven clear-cut contrasting pairs of traits with no intermediates (e.g. Tall vs Dwarf stem, Round vs Wrinkled seed, Yellow vs Green cotyledon), and normally self-pollinates yet is easy to cross-pollinate manually by removing immature anthers (emasculation).',
          'He tracked one trait at a time across three generations: Parental purebreds (P), First Filial generation (F₁), and Second Filial generation (F₂ produced by selfing F₁).',
        ],
      },
      {
        title: '2. Worked Monohybrid, Test Cross & Incomplete Dominance Crosses',
        paragraphs: [
          'Let T = Tall allele (dominant) and t = Dwarf allele (recessive). Crossing purebred Tall (TT) × purebred Dwarf (tt) yields F₁ gametes (T) × (t) → 100% heterozygous Tall (Tt). When F₁ self-pollinates (Tt × Tt), each parent produces 50% T and 50% t gametes, yielding F₂ genotypes 1 TT : 2 Tt : 1 tt and F₂ phenotypes 3 Tall : 1 Dwarf.',
          'How do we tell TT from Tt visually? Perform a Test Cross with a homozygous recessive (tt): if TT × tt → 100% Tt (all Tall); if Tt × tt → 50% Tt (Tall) : 50% tt (Dwarf), a clean 1 : 1 ratio!',
          'In Incomplete Dominance (e.g. Mirabilis jalapa four-o’clock flower or snapdragon), crossing Red (RR) × White (WW) produces 100% Pink (RW) F₁ plants. Crossing Pink × Pink (RW × RW) gives F₂ 1 Red (RR) : 2 Pink (RW) : 1 White (WW) — here the phenotypic ratio equals the genotypic ratio (1:2:1)!',
        ],
        table: {
          headers: ['Cross', 'F₁ / Result Phenotypic Ratio', 'Genotypic Ratio'],
          rows: [
            ['P: TT × tt → F₁', '100% Tall', '100% Tt'],
            ['Monohybrid F₁ selfed: Tt × Tt → F₂', '3 Tall : 1 Dwarf (3 : 1)', '1 TT : 2 Tt : 1 tt (1 : 2 : 1)'],
            ['Test cross (heterozygote): Tt × tt', '1 Tall : 1 Dwarf (1 : 1)', '1 Tt : 1 tt (1 : 1)'],
            ['Incomplete dominance: RW × RW → F₂', '1 Red : 2 Pink : 1 White (1 : 2 : 1)', '1 RR : 2 RW : 1 WW'],
            ['Dihybrid F₁ selfed: RrYy × RrYy → F₂', '9 : 3 : 3 : 1 (9/16 both dom : 3/16 : 3/16 : 1/16 both rec)', '1:2:1:2:4:2:1:2:1'],
          ],
        },
      },
      {
        title: '3. Worked Dihybrid Cross (9 : 3 : 3 : 1) & Exam Math',
        paragraphs: [
          'Suppose Round seed (R) dominates Wrinkled (r), and Yellow seed (Y) dominates Green (y). Crossing purebred Round-Yellow (RRYY) × Wrinkled-Green (rryy) produces 100% dihybrid F₁ Round-Yellow (RrYy).',
          'By Mendel’s Second Law (Independent Assortment), an RrYy parent forms four equally frequent gametes (25% each): RY, Ry, rY, and ry. Constructing a 4 × 4 (16-box) Punnett square for RrYy × RrYy produces 9 Round-Yellow (R_Y_) : 3 Round-Green (R_yy) : 3 Wrinkled-Yellow (rrY_) : 1 Wrinkled-Green (rryy).',
        ],
        equation: 'Example Exam Calculation: Out of 320 F₂ seeds from RrYy × RrYy, Wrinkled-Green (1/16) = 320 × 1/16 = 20 seeds; Round-Yellow (9/16) = 180 seeds.',
        callout: {
          kind: 'exam-trap',
          title: 'Phenotypic vs Genotypic Ratio Trap',
          body: 'In a standard monohybrid F₂ cross (Tt × Tt), the PHENOTYPIC ratio is 3 : 1, whereas the GENOTYPIC ratio is 1 : 2 : 1. Only in co-dominance or incomplete dominance are both ratios 1 : 2 : 1!',
        },
      },
    ],
    examTraps: [
      'A test cross MUST use a homozygous recessive (tt) partner — crossing with TT hides the recessive allele.',
      'Monohybrid F₂: 3:1 phenotype, 1:2:1 genotype. Dihybrid F₂: 9:3:3:1 phenotype.',
      'Independent assortment only applies cleanly to genes on DIFFERENT chromosomes (unlinked genes), not tightly linked genes on the same chromosome.',
    ],
    recap: [
      'Law of Segregation: paired alleles separate during meiosis so each gamete carries one allele.',
      'Law of Independent Assortment: unlinked gene pairs assort independently into gametes.',
      'Tt × Tt → 3:1 phenotype, 1:2:1 genotype; Test cross Tt × tt → 1:1.',
      'RrYy × RrYy forms 4 gamete types (RY, Ry, rY, ry) each and yields 9:3:3:1 phenotypes.',
    ],
    quiz: [
      {
        id: '0-3-2-q1',
        question: 'Crossing two heterozygous tall pea plants (Tt × Tt) produces an F₂ phenotypic ratio and genotypic ratio respectively of',
        options: ['1:2:1 and 3:1', '3:1 and 1:2:1', '1:1 and 3:1', '9:3:3:1 and 1:2:1'],
        correctIndex: 1,
        explanation: 'Three-quarters look tall (TT, 2 Tt) and one-quarter dwarf (tt) giving 3:1 phenotype, while genotypes are 1 TT : 2 Tt : 1 tt.',
      },
      {
        id: '0-3-2-q2',
        question: 'To determine whether a round-seeded pea plant is homozygous (RR) or heterozygous (Rr), a breeder crosses it with',
        options: ['RR', 'Rr', 'rr', 'RY'],
        correctIndex: 2,
        explanation: 'A test cross pairs the dominant phenotype with a homozygous recessive (rr) individual so hidden recessive alleles appear in offspring.',
      },
      {
        id: '0-3-2-q3',
        question: 'In a dihybrid cross between two heterozygous individuals (RrYy × RrYy), how many of the 16 Punnett boxes express BOTH recessive traits (wrinkled green)?',
        options: ['9/16', '3/16', '1/16', '4/16'],
        correctIndex: 2,
        explanation: 'The dihybrid F₂ ratio is 9:3:3:1, so only 1 out of 16 offspring is homozygous double recessive (rryy).',
      },
      {
        id: '0-3-2-q4',
        question: 'Which types of gametes can an individual with genotype RrYy produce according to Mendel’s Second Law?',
        options: ['Rr and Yy only', 'RY and ry only', 'RY, Ry, rY, and ry', 'RR, YY, rr, and yy'],
        correctIndex: 2,
        explanation: 'Each gamete receives one R/r allele and one Y/y allele independently, yielding four equal combinations.',
      },
      {
        id: '0-3-2-q5',
        question: 'If a test cross (T? × tt) yields 52 tall seedlings and 49 dwarf seedlings, what is the genotype of the tall parent?',
        options: ['TT', 'Tt', 'tt', 'Cannot be determined'],
        correctIndex: 1,
        explanation: 'An approximate 1:1 ratio of tall to dwarf proves the unknown tall parent is heterozygous (Tt).',
      },
      {
        id: '0-3-2-q6',
        question: 'In Mirabilis jalapa (incomplete dominance), crossing two pink-flowered plants (RW × RW) gives an F₂ phenotypic ratio of',
        options: ['3 Red : 1 White', '1 Red : 2 Pink : 1 White', '100% Pink', '9 : 3 : 3 : 1'],
        correctIndex: 1,
        explanation: 'With incomplete dominance, the heterozygote (RW) has an intermediate pink phenotype, producing 1:2:1.',
      },
      {
        id: '0-3-2-q7',
        question: 'Out of 480 F₂ seeds harvested from an RrYy × RrYy cross, approximately how many are expected to show Round-Green (R_yy) phenotype?',
        options: ['30', '90', '160', '270'],
        correctIndex: 1,
        explanation: 'In a 9:3:3:1 ratio, Round-Green represents 3/16 of total seeds: (3/16) × 480 = 90.',
      },
      {
        id: '0-3-2-q8',
        question: 'Mendel’s First Law (Law of Segregation) occurs physically during which biological event?',
        options: [
          'Mitotic cytokinesis',
          'Separation of homologous chromosomes during Anaphase I of meiosis',
          'Active transport in root hairs',
          'Fertilisation of two zygotes',
        ],
        correctIndex: 1,
        explanation: 'Separating homologous chromosomes into different gametes ensures each gamete gets only one allele of each pair.',
      },
    ],
  },
  {
    topicId: '0-3-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Variation',
        definition:
          'The observable differences in morphological, physiological, or behavioural characteristics existing among individuals of the same species.',
      },
      {
        term: 'Continuous Variation',
        definition:
          'Variation showing a smooth, unbroken range of intermediate values between two extremes (e.g. height, body mass, skin tone), controlled by many genes (polygenic) and strongly influenced by environment.',
      },
      {
        term: 'Discontinuous Variation',
        definition:
          'Variation consisting of sharp, distinct, non-overlapping categories with no intermediate forms (e.g. ABO blood groups, tongue rolling), controlled by one or very few genes with negligible environmental effect.',
      },
      {
        term: 'Mutation',
        definition:
          'A sudden, random, permanent alteration in the nucleotide sequence of DNA (gene mutation) or in chromosome structure/number (chromosomal mutation) that introduces brand-new alleles.',
      },
    ],
    bigIdea:
      'No two students in your class look or function identically (not even identical twins in every detail!). Biology classifies those differences by whether they slide along a smooth scale or snap into sharp buckets — and whether genes or environment drive them.',
    sections: [
      {
        title: '1. Morphological vs Physiological Variation',
        paragraphs: [
          'Variation in populations falls into two functional domains tested in WAEC practicals:',
        ],
        bullets: [
          {
            label: 'Morphological (Structural) Variation',
            detail: 'Observable physical form and body measurements: height, body weight, length of leaves/fingers, attached vs free earlobes, skin colour, eye colour, and widow’s peak hairline.',
          },
          {
            label: 'Physiological (Functional/Biochemical) Variation',
            detail: 'Differences in how internal biochemistry, nerves, or senses function: ABO blood groups, ability to roll the tongue into a U-tube, ability to taste bitter phenylthiocarbamide (PTC), colour vision vs red-green colour blindness, and dermatoglyphics (fingerprints).',
          },
        ],
      },
      {
        title: '2. Continuous vs Discontinuous Variation',
        paragraphs: [
          'Measuring hundreds of individuals reveals two completely different distribution patterns:',
        ],
        table: {
          headers: ['Feature', 'Continuous Variation', 'Discontinuous Variation'],
          rows: [
            ['Distribution', 'Unbroken gradation with many intermediates between two extremes', 'Sharp, discrete classes with NO intermediates'],
            ['Graphical shape', 'Smooth bell-shaped (normal distribution) curve', 'Separate bar-chart columns'],
            ['Genetic control', 'Polygenic (many genes acting additively)', 'Monogenic (usually 1 or 2 gene loci)'],
            ['Environmental influence', 'Strongly modified by diet, climate, disease, exercise', 'Unaffected or barely affected by environment'],
            ['Human & plant examples', 'Height, weight, foot length, skin shade, maize cob weight', 'ABO blood groups, tongue rolling, PTC tasting, fingerprint types, pea flower colour'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Fingerprints (Forensic Applications)',
          body: 'Human fingerprints fall into four main ridge patterns: Arch, Loop, Whorl, and Compound. Ridges form in the womb under both genes and subtle womb pressures, remain unchanged for life, and differ even between identical (monozygotic) twins — making them the gold standard for biometrics and crime forensics.',
        },
      },
      {
        title: '3. Causes of Variation & Twin Studies',
        paragraphs: [
          'Heritable genetic variation arises from three mechanisms: (1) Crossing-over at chiasmata and independent assortment during meiosis; (2) Random fertilisation of gametes; and (3) Mutations — either point/gene mutations (such as sickle-cell anaemia Hb^A → Hb^S) or chromosomal mutations (such as Down syndrome caused by non-disjunction producing Trisomy 21, i.e. 47 chromosomes). Mutagens like X-rays, UV light, and mustard gas raise mutation rates.',
          'Identical (monozygotic) twins arise from one zygote splitting and have 100% identical DNA, whereas fraternal (dizygotic) twins arise from two separate eggs and share ~50% DNA. Any difference in height or weight between identical twins raised apart directly demonstrates environmental influence!',
        ],
      },
    ],
    examTraps: [
      'Height, body weight, and skin colour = CONTINUOUS variation; ABO blood group and tongue rolling = DISCONTINUOUS variation.',
      'Only mutations in GERM-LINE cells (gametes) are inherited by offspring; somatic mutations (e.g. skin cells) die with the individual.',
      'Down syndrome is a chromosomal mutation (trisomy 21 = 47 chromosomes total) caused by meiotic non-disjunction, NOT a single-base gene mutation.',
    ],
    recap: [
      'Morphological = external structure; Physiological = internal chemistry/function (blood type, PTC taste, tongue rolling, fingerprints).',
      'Continuous = bell curve, polygenic + environmental; Discontinuous = discrete bar chart, single/few genes, environment-proof.',
      'Sources of variation: crossing-over, independent assortment, random fertilisation, and mutations.',
      'Fingerprint classes: Arch, Loop, Whorl, Compound — unique even in identical twins.',
    ],
    quiz: [
      {
        id: '0-3-3-q1',
        question: 'Which human characteristic is a classic example of discontinuous variation?',
        options: ['Body mass', 'Standing height', 'ABO blood group', 'Skin pigmentation'],
        correctIndex: 2,
        explanation: 'Individuals fall cleanly into A, B, AB, or O with no intermediate blood group categories.',
      },
      {
        id: '0-3-3-q2',
        question: 'When the heights of 600 SS3 students are plotted as a frequency graph, the curve obtained is typically',
        options: ['a horizontal straight line', 'a bell-shaped (normal distribution) curve', 'four separate discrete bars', 'an inverted V-spike'],
        correctIndex: 1,
        explanation: 'Continuous polygenic traits cluster symmetrically around the mean, generating a bell-shaped curve.',
      },
      {
        id: '0-3-3-q3',
        question: 'Why do identical (monozygotic) twins reared in different households sometimes differ slightly in body weight?',
        options: [
          'They have completely different DNA',
          'Body weight is a continuous trait modified by environmental factors like nutrition and health',
          'One twin underwent meiosis',
          'Blood groups changed after birth',
        ],
        correctIndex: 1,
        explanation: 'With 100% identical genes, differences between monozygotic twins directly reveal environmental impact.',
      },
      {
        id: '0-3-3-q4',
        question: 'Which four patterns form the standard classification of human fingerprints?',
        options: [
          'Circular, triangular, square, spiral',
          'Arch, Loop, Whorl, and Compound',
          'Smooth, rough, notched, smooth-edged',
          'Diploid, haploid, triploid, polyploid',
        ],
        correctIndex: 1,
        explanation: 'Fingerprint ridges always form arches, loops, whorls, or compound combinations.',
      },
      {
        id: '0-3-3-q5',
        question: 'Which meiotic event generates new genetic combinations by exchanging DNA segments between non-sister chromatids?',
        options: ['Binary fission', 'Crossing-over at chiasmata during Prophase I', 'Mitotic cytokinesis', 'Translation'],
        correctIndex: 1,
        explanation: 'Chiasmata break and rejoin homologous chromatids, shuffling maternal and paternal alleles.',
      },
      {
        id: '0-3-3-q6',
        question: 'The ability to roll the tongue or taste PTC chemical paper belongs to',
        options: [
          'physiological discontinuous variation',
          'continuous morphological variation',
          'acquired somatic injury',
          'chromosomal deletion',
        ],
        correctIndex: 0,
        explanation: 'Taste receptor chemistry and specific muscular ability are discrete functional (physiological) traits.',
      },
      {
        id: '0-3-3-q7',
        question: 'Down syndrome (47 chromosomes per body cell) results from',
        options: [
          'excess dietary iron',
          'chromosomal non-disjunction leaving an extra copy of chromosome 21 (trisomy 21)',
          'lack of vitamin D',
          'crossing-over in body skin cells',
        ],
        correctIndex: 1,
        explanation: 'Failure of chromosome 21 pairs to separate during meiosis produces a gamete with 24 chromosomes.',
      },
      {
        id: '0-3-3-q8',
        question: 'Which type of mutation can be transmitted biologically from a parent to their offspring?',
        options: [
          'Skin cell mutation caused by sunburn',
          'Muscle cell mutation',
          'Germ-line mutation in sperm, ova, or gamete-forming cells',
          'Liver cell mutation',
        ],
        correctIndex: 2,
        explanation: 'Only genetic changes present in gametes enter the zygote at fertilisation.',
      },
    ],
  },
  {
    topicId: '0-3-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Organic Evolution',
        definition:
          'The gradual, cumulative change in heritable traits of biological populations across successive generations, giving rise to new species from pre-existing ancestral forms.',
      },
      {
        term: 'Homologous Structures',
        definition:
          'Organs or skeletal parts in different species that share a common evolutionary origin and basic structural plan (e.g. pentadactyl forelimb) though modified for different functions (divergent evolution).',
      },
      {
        term: 'Analogous Structures',
        definition:
          'Structures in unrelated species that perform the same function and look externally similar due to adapting to similar environments (convergent evolution), yet have completely different internal anatomy and embryonic origins (e.g. insect wing vs bird wing).',
      },
      {
        term: 'Vestigial Organ',
        definition:
          'A reduced, non-functional or minimally functional anatomical remnant in a modern organism that was fully developed and functional in its evolutionary ancestors (e.g. human appendix, coccyx, whale pelvic bones).',
      },
    ],
    bigIdea:
      'Organic evolution is not guesswork — five independent archives (rock fossils, bone anatomy, shrunken vestigial leftovers, shared embryo stages, and universal DNA/ATP chemistry) all point to life branching from common ancestors over deep time.',
    sections: [
      {
        title: '1. Five Lines of Evidence Supporting Organic Evolution',
        paragraphs: [
          'WAEC and JAMB require knowing all five major pillars of evolutionary evidence and specific named examples for each:',
        ],
        bullets: [
          {
            label: '1. Palaeontology (Fossil Record)',
            detail: 'Sedimentary rocks preserve ancient bones, shells, and footprints in chronological strata: simpler organisms occupy deeper older layers while complex mammals/flowering plants appear in younger upper layers. Transitional fossils link major groups — notably Archaeopteryx, which possessed both reptilian features (teeth in jaws, clawed wings, long bony tail) and avian features (feathers, wishbone).',
          },
          {
            label: '2. Comparative Anatomy (Homologous vs Analogous)',
            detail: 'Terrestrial vertebrates share the Pentadactyl Limb (humerus, radius/ulna, carpals, metacarpals, 5 phalanges) modified into a human arm (grasping), whale flipper (swimming), bat wing (flying), and horse leg (running). Shared design despite different jobs proves Divergent Evolution from one ancestor. By contrast, a bird wing (bones + feathers) and a butterfly wing (chitin membrane) are Analogous — showing Convergent Evolution.',
          },
          {
            label: '3. Vestigial Structures',
            detail: 'Reduced leftovers of ancestral anatomy: human caecum/appendix (once digested cellulose like in herbivores), human coccyx (fused tail bones), human wisdom teeth, and tiny internal pelvic/hind-limb bones in whales and pythons.',
          },
          {
            label: '4. Comparative Embryology',
            detail: 'Early embryos of fish, amphibians, reptiles, birds, and mammals look remarkably similar — all develop pharyngeal gill slits and a post-anal tail before diverging into adult forms.',
          },
          {
            label: '5. Comparative Biochemistry & Molecular Genetics',
            detail: 'All cellular organisms use the same DNA/RNA genetic code, universal ATP energy carrier, and homologous proteins like cytochrome c and haemoglobin (human and chimpanzee DNA are ~98% identical).',
          },
        ],
      },
      {
        title: '2. Theories of Evolution: Lamarck vs Darwin vs Neo-Darwinism',
        paragraphs: [
          'Two historic theories sought to explain HOW evolution operates:',
        ],
        table: {
          headers: ['Criterion', 'Lamarckism (Jean-Baptiste Lamarck, 1809)', 'Darwinism (Charles Darwin, 1859)'],
          rows: [
            ['Core Laws', '1) Theory of Use and Disuse; 2) Inheritance of Acquired Characteristics', 'Overproduction, Struggle for Existence, Inherited Variation, Natural Selection ("Survival of the Fittest")'],
            ['Giraffe Neck Example', 'Ancestral short-necked giraffes stretched to reach high leaves, making necks longer during life, and passed those stretched necks to calves', 'Ancestral giraffes varied naturally in neck length; longer-necked individuals survived droughts better and left more offspring carrying long-neck genes'],
            ['Scientific Verdict', 'DISPROVEN — somatic changes (bodybuilding muscles, scars, amputated tails) do NOT alter gamete DNA', 'CONFIRMED — merged with Mendelian genetics and DNA mutations as Neo-Darwinism'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Why Darwin Couldn’t Answer Mendel’s Question in 1859',
          body: 'Darwin noticed inherited variation but did NOT know how traits passed cleanly without blending or where brand-new traits came from. Modern Neo-Darwinism combines Darwinian Natural Selection with Mendelian genetics + DNA mutations & meiosis!',
        },
      },
    ],
    examTraps: [
      'Homologous = SAME ancestral bone structure, DIFFERENT function (divergent evolution). Analogous = DIFFERENT internal structure, SAME function (convergent evolution).',
      'Archaeopteryx is the key transitional fossil between Reptiles and Birds.',
      'Lamarck’s "Inheritance of Acquired Characteristics" was refuted by August Weismann’s mouse-tail experiments and modern genetics: somatic alterations are not passed in gametes.',
    ],
    recap: [
      'Five evidences: Fossil strata (Archaeopteryx), Homologous pentadactyl limbs, Vestigial organs, Comparative embryology, and Universal DNA/ATP biochemistry.',
      'Lamarck = Use & disuse + acquired traits (disproved).',
      'Darwin = Natural selection acting on heritable variation.',
      'Neo-Darwinism = Darwin’s natural selection + Mendelian inheritance + genetic mutation.',
    ],
    quiz: [
      {
        id: '0-3-4-q1',
        question: 'The forelimb of a human, flipper of a whale, and wing of a bat all follow the pentadactyl bone plan. These organs are described as',
        options: ['analogous structures', 'homologous structures', 'vestigial organs', 'acquired traits'],
        correctIndex: 1,
        explanation: 'Shared underlying bone plan modified for grasping, swimming, and flying demonstrates homology and divergent evolution.',
      },
      {
        id: '0-3-4-q2',
        question: 'Which fossil organism possesses both reptilian traits (teeth, bony tail) and avian traits (feathers), bridging reptiles and birds?',
        options: ['Coelacanth', 'Archaeopteryx', 'Trilobite', 'Australopithecus'],
        correctIndex: 1,
        explanation: 'Archaeopteryx exhibits clear transitional mosaic anatomy linking feathered dinosaurs/reptiles to birds.',
      },
      {
        id: '0-3-4-q3',
        question: 'Why was Jean-Baptiste Lamarck’s theory of evolution rejected by modern biology?',
        options: [
          'Organisms never adapt to surroundings',
          'Changes acquired in body tissues during an organism’s lifetime do not alter gamete DNA and are not inherited',
          'Fossils only form in volcanoes',
          'Mutations occur only in plants',
        ],
        correctIndex: 1,
        explanation: 'Only genetic changes in sex cells pass to offspring; stretched muscles or cut tails are not transmitted.',
      },
      {
        id: '0-3-4-q4',
        question: 'The human appendix, coccyx (tailbone), and tiny pelvic bones inside whales are examples of',
        options: ['analogous structures', 'vestigial organs', 'convergent adaptations', 'exocrine glands'],
        correctIndex: 1,
        explanation: 'Vestigial organs are reduced structural remnants of organs functional in ancestral species.',
      },
      {
        id: '0-3-4-q5',
        question: 'A bird’s wing (supported by bones) and a butterfly’s wing (supported by chitin veins) both perform flight despite unrelated origins. They exemplify',
        options: ['homologous structures and divergent evolution', 'analogous structures and convergent evolution', 'vestigial regression', 'Lamarckian inheritance'],
        correctIndex: 1,
        explanation: 'Independent evolution of similar function from unrelated structures is convergent evolution producing analogous organs.',
      },
      {
        id: '0-3-4-q6',
        question: 'What crucial gap in Darwin’s 1859 theory did Neo-Darwinism supply?',
        options: [
          'Proof that fossils exist in sedimentary rocks',
          'The genetic mechanism of inheritance and mutation (Mendelian genetics + molecular biology)',
          'Evidence that finches live on islands',
          'Proof of spontaneous generation',
        ],
        correctIndex: 1,
        explanation: 'Neo-Darwinism synthesises Darwinian natural selection with Mendelian genetics and DNA mutation.',
      },
      {
        id: '0-3-4-q7',
        question: 'All living organisms using the same ATP molecule, genetic code, and similar cytochrome c proteins provides evolutionary evidence from',
        options: ['comparative biochemistry', 'use and disuse', 'palaeontology', 'ecological succession'],
        correctIndex: 0,
        explanation: 'Universal biochemical pathways point strongly toward common ancestry.',
      },
      {
        id: '0-3-4-q8',
        question: 'In undisturbed sedimentary rock strata, fossils of the oldest and simplest organisms are typically located',
        options: [
          'at the topmost soil layer',
          'in the deepest bottom rock strata',
          'only in coral reefs',
          'scattered without any depth pattern',
        ],
        correctIndex: 1,
        explanation: 'Older sediments lie beneath younger layers deposited later over geological time.',
      },
    ],
  },
  {
    topicId: '0-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Natural Selection',
        definition:
          'The evolutionary mechanism proposed by Charles Darwin in which individuals possessing heritable traits better suited to their environment survive at higher rates and leave more fertile offspring than less-adapted individuals.',
      },
      {
        term: 'Biological Fitness',
        definition:
          'The reproductive success of an individual relative to others in the population — measured by survival to reproductive age and the number of fertile offspring contributed to the next generation.',
      },
      {
        term: 'Industrial Melanism',
        definition:
          'The evolutionary shift toward dark (melanic) forms in insect populations, famously the peppered moth (Biston betularia), caused by predation pressure after industrial soot darkens tree bark.',
      },
      {
        term: 'Speciation',
        definition:
          'The evolutionary formation of one or more new, reproductively isolated species from an existing ancestral species, commonly driven by geographical isolation followed by divergent natural selection.',
      },
      {
        term: 'Artificial Selection (Selective Breeding)',
        definition:
          'The deliberate human selection of parent plants or animals with desirable traits to breed together over generations (e.g. high-yield maize, drought-tolerant cassava, or dairy cattle).',
      },
    ],
    bigIdea:
      'Natural selection does NOT invent helpful mutations on request. Instead, nature acts like a ruthless sieve: random inherited variation already exists, and the environment lets the best-adapted organisms survive, breed, and shift the population’s gene pool.',
    sections: [
      {
        title: '1. Darwin’s Five-Step Natural Selection Mechanism',
        paragraphs: [
          'Based on observations from the HMS Beagle voyage (including Galápagos finches) and Thomas Malthus’s essay on population limits, Darwin reasoned in five logical steps:',
        ],
        bullets: [
          {
            label: '1. Overproduction',
            detail: 'Organisms produce far more offspring than the environment can sustain (e.g. a single tilapia lays thousands of eggs; one mango tree drops hundreds of seeds).',
          },
          {
            label: '2. Constancy of Numbers & Struggle for Existence',
            detail: 'Yet wild populations stay roughly stable because limited food, water, light, space, predators, and disease create intense competition ("struggle for existence").',
          },
          {
            label: '3. Inherited Variation',
            detail: 'Individuals in every population show random genetic differences (camouflage colour, enzyme speed, beak depth, antibiotic resistance).',
          },
          {
            label: '4. Differential Survival & Reproduction ("Survival of the Fittest")',
            detail: 'Individuals carrying favourable variations out-compete rivals, evade predators, survive to maturity, and leave more fertile offspring.',
          },
          {
            label: '5. Descent with Modification & Speciation',
            detail: 'Over many generations, favourable alleles increase in frequency. If two subgroups become geographically isolated (e.g. by an ocean, canyon, or river) and face different selection pressures, they diverge until they can no longer interbreed — forming separate species (Adaptive Radiation, e.g. 14 Galápagos finch beak species from one mainland seed-eater).',
          },
        ],
      },
      {
        title: '2. Classic Case Studies & Natural vs Artificial Selection',
        paragraphs: [
          'Three famous examples demonstrate natural selection occurring within human lifetimes:',
          '• Peppered Moth (Biston betularia): Before the Industrial Revolution in Britain, pale speckled moths blended seamlessly against pale lichen-covered bark, while dark melanic mutants stood out and were eaten by birds. When factory soot killed lichens and blackened trunks, dark moths became camouflaged and pale moths were eaten — shifting the population to >95% dark (Industrial Melanism). Clean Air Acts later reversed the shift back toward pale moths!',
          '• Antibiotic Resistance in Bacteria & DDT Resistance in Mosquitoes: Random mutations conferring enzyme resistance exist BEFORE exposure. Stopping antibiotics half-way or spraying DDT kills susceptible individuals while leaving resistant mutants free of competition to multiply into resistant superbugs or mosquitoes.',
        ],
        table: {
          headers: ['Feature', 'Natural Selection', 'Artificial Selection (Selective Breeding)'],
          rows: [
            ['Selecting agent', 'Environmental pressures (predators, climate, pathogens, food scarcity)', 'Human breeders / farmers'],
            ['Traits favoured', 'Traits improving wild survival and reproduction', 'Traits useful or profitable to humans (milk yield, seedless fruit, docility)'],
            ['Speed & genetic diversity', 'Usually gradual over many generations; retains broad genetic vigour', 'Fast; heavy inbreeding can reduce genetic diversity and increase susceptibility to disease'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Antibiotics Do NOT Cause Mutations!',
          body: 'Never write "the antibiotic caused bacteria to mutate and become resistant"! Mutations occur RANDOMLY BEFORE treatment. The drug merely acts as the SELECTIVE AGENT killing non-resistant bacteria so pre-existing resistant mutants dominate.',
        },
      },
    ],
    examTraps: [
      'Biological "fitness" means reproductive success (leaving fertile offspring), NOT merely physical strength or speed.',
      'Antibiotics and insecticides SELECT pre-existing resistant mutants; they do not manufacture new beneficial mutations.',
      'Geographical isolation prevents gene flow (interbreeding), allowing populations to accumulate separate adaptations and undergo speciation.',
    ],
    recap: [
      'Darwin’s mechanism: Overproduction → Struggle for existence → Inherited variation → Differential reproduction → Speciation.',
      'Peppered moth (industrial melanism), bacterial antibiotic resistance, and mosquito pesticide resistance prove selection in action.',
      'Adaptive radiation: one ancestral species diversifies into many niche-specialised species (e.g. Galápagos finches).',
      'Artificial selection relies on human choice rather than environmental survival.',
    ],
    quiz: [
      {
        id: '0-3-5-q1',
        question: 'During industrial melanism in Britain, why did the dark (carbonaria) form of peppered moth outnumber the pale form on soot-blackened trees?',
        options: [
          'Soot permanently dyed pale wings black',
          'Dark moths were better camouflaged from predatory birds and survived to reproduce more',
          'Pale moths stopped laying eggs',
          'Dark moths needed less oxygen',
        ],
        correctIndex: 1,
        explanation: 'Bird predation acted as the selective agent favouring dark camouflage on darkened tree trunks.',
      },
      {
        id: '0-3-5-q2',
        question: 'How does incomplete antibiotic treatment lead to drug-resistant bacterial infections?',
        options: [
          'Antibiotics teach bacteria how to mutate intentionally',
          'Pre-existing resistant mutant bacteria survive early treatment and multiply without competition',
          'Human red blood cells transform into bacteria',
          'Antibiotics convert viruses into bacteria',
        ],
        correctIndex: 1,
        explanation: 'Drugs wipe out susceptible bacteria first, allowing already-resistant mutants to take over.',
      },
      {
        id: '0-3-5-q3',
        question: 'In evolutionary biology, "fitness" is most accurately measured by an organism’s',
        options: [
          'maximum muscle mass',
          'ability to survive to adulthood and leave fertile offspring',
          'top running speed',
          'lack of genetic variation',
        ],
        correctIndex: 1,
        explanation: 'Evolutionary fitness measures genetic contribution passed to surviving fertile offspring.',
      },
      {
        id: '0-3-5-q4',
        question: 'How does geographical isolation (such as a mountain range or ocean channel) promote speciation?',
        options: [
          'It halts meiosis in both populations',
          'It blocks gene flow while separate selection pressures drive populations apart until they cannot interbreed',
          'It destroys all dominant alleles',
          'It speeds up mitosis',
        ],
        correctIndex: 1,
        explanation: 'Without interbreeding, separated populations diverge genetically into reproductively isolated species.',
      },
      {
        id: '0-3-5-q5',
        question: 'A farmer repeatedly crosses only his highest milk-producing cows with bulls from high-yield lines. This exemplifies',
        options: ['natural selection', 'artificial selection', 'adaptive radiation', 'genetic drift'],
        correctIndex: 1,
        explanation: 'Human selection of desired agricultural traits rather than wild survival defines artificial selection.',
      },
      {
        id: '0-3-5-q6',
        question: 'Which prerequisite is essential before natural selection can change a population over generations?',
        options: [
          'All individuals must be genetically identical clones',
          'There must be heritable genetic variation within the population',
          'All mutations must be caused by antibiotics',
          'Resources must be infinite',
        ],
        correctIndex: 1,
        explanation: 'Without heritable differences, every organism has identical genetic odds and selection cannot shift allele frequencies.',
      },
      {
        id: '0-3-5-q7',
        question: 'The evolution of 14 Galápagos finch species with specialised beaks from one ancestral South American seed-eating finch is called',
        options: ['convergent evolution', 'adaptive radiation', 'Lamarckian use and disuse', 'biogenesis'],
        correctIndex: 1,
        explanation: 'Adaptive radiation is rapid diversification of one ancestor into multiple ecological niches.',
      },
      {
        id: '0-3-5-q8',
        question: 'What directly causes the "struggle for existence" described by Charles Darwin?',
        options: [
          'Unlimited space and food',
          'Overproduction of offspring competing for limited environmental resources',
          'Absence of predators or pathogens',
          'Total lack of mutations',
        ],
        correctIndex: 1,
        explanation: 'Exponential reproductive potential outstrips food, space, and mates, forcing competition.',
      },
    ],
  },
];
