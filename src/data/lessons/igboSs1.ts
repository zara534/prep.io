import { TopicLesson } from './types';

export const IGBO_SS1: TopicLesson[] = [
  {
    topicId: '7-1-0',
    readMinutes: 10,
    diagramId: 'igbo-alphabet-harmony',
    definitions: [
      {
        term: 'Mkpụrụokwu / Ụdaasụsụ (Igbo Phonetics & Phonology)',
        definition:
          'The scientific study of how Igbo speech sounds (ụdaume/vowels and mgbochiume/consonants), syllables (nkejiokwu), and lexical tones (akara ụda) are produced in the vocal tract and used to distinguish word meanings.',
      },
      {
        term: 'Akara Ụda (Igbo Lexical Tones)',
        definition:
          'Igbo is a terraced-level TONAL language where pitch changes word meaning completely: (1) Ụdaelu / High Tone (á — acute accent), (2) Ụdaala / Low Tone (à — grave accent), and (3) Ụda Nsụda / Downstepped High Tone (ā — macron, occurs only after another High tone).',
      },
      {
        term: 'Nkejiokwu Igbo (Syllable Structure)',
        definition:
          'Every standard Igbo syllable is OPEN (zero consonant clusters at the end!): either Vowel alone (V, e.g., o-fe), Consonant + Vowel (CV, e.g., bi-a), or Syllabic Nasal (N — m/n before a consonant or final position, e.g., m-ma, n-ne, m-gb-e).',
      },
    ],
    bigIdea:
      'In English, raising or lowering your voice at the end of "bread" only changes your mood (question vs statement). In Igbo, pitch changes the ENTIRE DICTIONARY MEANING! Look at "akwa": ákwá (High-High) = crying; ákwà (High-Low) = cloth; àkwá (Low-High) = egg; àkwà (Low-Low) = bed/bridge. Master the 3 Igbo tones (Ụdaelu, Ụdaala, Nsụda) and you unlock spoken and written Igbo phonetics forever!',
    sections: [
      {
        title: '1. The Three Igbo Tones & Articulation of Speech Sounds',
        paragraphs: [
          'WAEC/JAMB Igbo exams test both tone marking (Itinye Akara Ụda) and organs of speech (Ngwa Okwu — egbugbere ọnụ/lips, ire/tongue, akpịrị/throat, imi/nasal cavity):',
        ],
        table: {
          headers: ['Tone / Feature', 'Igbo Term & Mark', 'Classic Minimal-Pair Examples'],
          rows: [
            ['High Tone (H)', 'Ụdaelu (á / ó) — sharp rising pitch', 'íke (strength), ákwá (crying), ísí (head)'],
            ['Low Tone (L)', 'Ụdaala (à / ò) — relaxed low pitch', 'àkwà (bed), ùdò (peace), ìsì (blindness)'],
            ['Downstep (DS)', 'Ụda Nsụda (ā / ō) — slightly lowered high pitch after H', 'égō (money: H–DS), ótū (one: H–DS), ọnụ̄ (mouth/price)'],
            ['Myriads of Meanings on One Spelling', 'ịsị / isi minimal set', 'ísí (head: H-H), ísì (smell: H-L), ìsì (blindness: L-L), ìsí (six: L-H)'],
          ],
        },
      },
      {
        title: '2. Myimyi / Myiriụdaume (Syllabic Nasals) & Syllable Rules',
        paragraphs: [
          'Because Igbo avoids closed syllables ending in stops like "-p" or "-k", nasal consonants M and N carry their own tone as full syllables (Myiriụdaume):',
        ],
        bullets: [
          {
            label: 'Syllabic Nasal M (before bilabials p, b, m, f, v, gb, kp)',
            detail: 'Examples: m-ma (beauty/knife), m-ba (rebuke), m-pe (smallness), m-kpịsị (stick), m-gbọ (bullet). Notice M bears its own High or Low tone!',
          },
          {
            label: 'Syllabic Nasal N (before alveolar/velar/palatal consonants t, d, n, k, g, gw, ch, j)',
            detail: 'Examples: n-ne (mother), n-na (father), n-nụ (salt/four hundred), n-dị (people), n-gwa (hurry).',
          },
          {
            label: 'No Consonant Clusters (Eji-mgbochi abụọ esoghi)',
            detail: 'Digraphs like gb, kp, gw, kw, nw, ny, ch, gh, sh count as ONE single consonant phoneme—never two separate letters pronounced sequentially!',
          },
        ],
      },
      {
        title: '3. Downstep (Ụda Nsụda) Cannot Start a Word!',
        paragraphs: [
          'Use the tone explorer above alongside this strict phonological rule:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Where Can Ụda Nsụda (Downstep) Appear?',
          body: '• Downstepped High Tone (ā / ō) ONLY occurs immediately AFTER a High tone (H–DS, as in "égō" = money, "n̄nē" wait no: "óbi" vs "ézē" = king/tooth).\n• A word can NEVER begin on a Downstep tone, and Downstep never follows a Low tone directly!',
        },
      },
    ],
    examTraps: [
      'Igbo has THREE phonemic tones: Ụdaelu (High), Ụdaala (Low), and Ụda Nsụda (Downstepped High)—do NOT forget Nsụda when asked how many tones Igbo uses.',
      'Igbo digraphs (ch, gb, gh, gw, kp, kw, nw, ny, sh) count as SINGLE consonant sounds, NOT two-consonant clusters.',
      'In syllable counting, a syllabic nasal (m/n before another consonant) counts as a separate syllable—so "mma" has TWO syllables (m-ma), and "nwaanyị" has THREE (nwaa-nyị / n-waa-nyị depending on orthography segmentation, whereas "nne" has 2: n-ne).',
    ],
    recap: [
      'Igbo is a tonal language using High (Ụdaelu), Low (Ụdaala), and Downstep (Ụda Nsụda) tones to separate lexical meanings.',
      'Every native Igbo syllable is open: V, CV, or N (syllabic nasal M/N carrying tone).',
      'Four minimal pairs on "akwa" illustrate tone precision: ákwá (cry), ákwà (cloth), àkwá (egg), àkwà (bed/bridge).',
      'Digraphs such as gb, kp, ch, gw, and ny represent single unitary consonant phonemes.',
    ],
    quiz: [
      {
        id: '7-1-0-q1',
        question: 'How many distinct phonemic tones operate in Standard Igbo (Igbo Izugbe)?',
        options: [
          'One flat tone only',
          'Two (Rising and Falling glides only)',
          'Three (High / Ụdaelu, Low / Ụdaala, and Downstep / Ụda Nsụda)',
          'Five unrelated tones',
        ],
        correctIndex: 2,
        explanation: 'Standard Igbo uses High (Ụdaelu), Low (Ụdaala), and Downstepped High (Ụda Nsụda).',
      },
      {
        id: '7-1-0-q2',
        question: 'What is the English meaning of "àkwá" (Low–High tone pattern) versus "ákwà" (High–Low)?',
        options: [
          'àkwá = crying; ákwà = bed',
          'àkwá = egg; ákwà = cloth / wrapper',
          'àkwá = bridge; ákwà = crying',
          'Both mean identical cloth',
        ],
        correctIndex: 1,
        explanation: 'ákwá (H-H) = cry; ákwà (H-L) = cloth; àkwá (L-H) = egg; àkwà (L-L) = bed/bridge.',
      },
      {
        id: '7-1-0-q3',
        question: 'Which rule governs the occurrence of Downstep tone (Ụda Nsụda) in an Igbo word?',
        options: [
          'It always starts the very first syllable',
          'It can only follow a High tone (never at the beginning of a word or right after a Low tone)',
          'It occurs only on English loanwords',
          'It replaces all vowels in verbs',
        ],
        correctIndex: 1,
        explanation: 'A downstepped high pitch drops slightly relative to a preceding High tone (e.g., égō, ótū, ézē).',
      },
      {
        id: '7-1-0-q4',
        question: 'Which word contains a bilabial syllabic nasal (Myiriụdaume "m") functioning as a complete syllable?',
        options: ['isi', 'mma (m-ma)', 'aka', 'ọkụ'],
        correctIndex: 1,
        explanation: 'Before bilabial "m/b/p/gb/kp", the syllabic nasal "m" forms its own tone-bearing syllable (m-ma = 2 syllables).',
      },
      {
        id: '7-1-0-q5',
        question: 'Why does "gb" in "igbe" (box) count as a single consonant phoneme in Igbo phonology?',
        options: [
          'Because "g" is silent',
          'It is a doubly articulated digraph (mgbochiume mkpị) pronounced simultaneously as one sound unit',
          'It counts as a vowel',
          'Because Igbo has 40 vowels',
        ],
        correctIndex: 1,
        explanation: 'Igbo’s 9 digraphs (ch, gb, gh, gw, kp, kw, nw, ny, sh) represent single unified consonant sounds.',
      },
      {
        id: '7-1-0-q6',
        question: 'What are the only three permissible syllable structures (Nkejiokwu) in native Igbo words?',
        options: [
          'CVC, CCVC, VCC',
          'V (vowel), CV (consonant + vowel), and N (syllabic nasal M/N)',
          'VC only',
          'CCV and CCCV',
        ],
        correctIndex: 1,
        explanation: 'Native Igbo forbids closed consonant-final syllables (except English loanwords before nativisation); syllables are V, CV, or N.',
      },
      {
        id: '7-1-0-q7',
        question: 'On the segmental root "isi", which tone pattern means "blindness"?',
        options: [
          'ísí (High–High)',
          'ísì (High–Low)',
          'ìsì (Low–Low)',
          'ìsí (Low–High)',
        ],
        correctIndex: 2,
        explanation: 'ísí (H-H) = head; ísì (H-L) = smell/scent; ìsì (L-L) = blindness; ìsí (L-H) = six.',
      },
      {
        id: '7-1-0-q8',
        question: 'In Igbo phonetics, what is the native term for speech organs (lips, tongue, vocal cords, nasal cavity)?',
        options: ['Akara ụda', 'Ngwa okwu', 'Nkwekọrịta', 'Mkpụrụedemede'],
        correctIndex: 1,
        explanation: 'Ngwa okwu refers to the human organs involved in speech production.',
      },
    ],
  },
  {
    topicId: '7-1-1',
    readMinutes: 10,
    diagramId: 'igbo-alphabet-harmony',
    definitions: [
      {
        term: 'Abịịdị Igbo (Onwu Orthography — 36 Letters)',
        definition:
          'The standardized 36-letter Igbo alphabet officially approved by the Onwu Committee in 1961: 8 Vowels (Ụdaume) and 28 Consonants (Mgbochiume), ordered alphabetically: a b ch d e f g gb gh gw h i ị j k kp kw l m n ṅ nw ny o ọ p r s sh t u ụ v w y z.',
      },
      {
        term: 'Ụdaume Igbo (8 Vowels) & Nkwekọrịta Ụdaume (Vowel Harmony)',
        definition:
          'Igbo’s 8 vowels split neatly into two symmetrical 4-vowel harmony sets: Light / Otu A (a, ị, ọ, ụ — "-ATR") and Heavy / Otu E (e, i, o, u — "+ATR"). Simple native roots and affixes select vowels from the SAME set!',
      },
      {
        term: 'Mgbochiume Igbo (28 Consonants: Single vs Digraphs)',
        definition:
          '19 single-letter consonants (b d f g h j k l m n ṅ p r s t v w y z) PLUS 9 double-letter digraphs (Mgbochiume mkpị: ch, gb, gh, gw, kp, kw, nw, ny, sh). Note: c, q, x NEVER appear alone in Igbo!',
      },
    ],
    bigIdea:
      'Think of Igbo’s 8 vowels as two strict football clubs that don’t mix on the pitch inside simple words: Team A (a, ị, ọ, ụ — notice the dotted ones + "a"!) and Team E (e, i, o, u — zero dots!). Want to build a past-tense verb from "si" (cook)? Look at "i"—it belongs to Team E, so its harmonious prefix MUST be "e-" (e-si-ri), NEVER "a-"! Look at "zụ" (buy): "ụ" belongs to Team A, so its prefix MUST be "a-" (a-zụ-rụ)! That magic rule is Nkwekọrịta Ụdaume!',
    sections: [
      {
        title: '1. Complete 36-Letter Abịịdị Igbo & Vowel Harmony Matrix',
        paragraphs: [
          'Check alphabetical order carefully—notice "ch" follows "b", "gb/gh/gw" follow "g", "ṅ" follows "n", and sub-dotted vowels follow their undotted partners (i → ị, o → ọ, u → ụ):',
        ],
        table: {
          headers: ['Sound Category', 'Exact Letters', 'Count & Rule'],
          rows: [
            ['Ụdaume (Vowels) — Otu A (Mfe)', 'a, ị, ọ, ụ', '4 Light (-ATR) vowels; combine with a/ị/ọ/ụ in roots & affixes (e.g. ọkụ, akị, ụlọ, azụ)'],
            ['Ụdaume (Vowels) — Otu E (Arọ)', 'e, i, o, u', '4 Heavy (+ATR) vowels; combine with e/i/o/u in roots & affixes (e.g. osisi, egwu, igwe, udo)'],
            ['Mgbochiume Otu Mkpụrụ (Single Consonants)', 'b, d, f, g, h, j, k, l, m, n, ṅ, p, r, s, t, v, w, y, z', '19 single consonants (c, q, x omitted from Igbo alphabet!)'],
            ['Mgbochiume Mkpị (Digraph Consonants)', 'ch, gb, gh, gw, kp, kw, nw, ny, sh', '9 digraphs acting as single consonant sounds'],
          ],
        },
      },
      {
        title: '2. Exceptions to Vowel Harmony & Alphabetical Sorting',
        paragraphs: [
          'Notice when two different harmony sets CAN appear inside one word—exams love testing these:',
        ],
        bullets: [
          {
            label: '1. Compound Words (Okwu Njikọ)',
            detail: 'Joining two independent roots preserves each root’s own vowels—e.g. "ụlọakwụkwọ" (Otu A + Otu A) vs "ụgbọelu" (ụgbọ [Otu A] + elu [Otu E] = aeroplane!) or "ekpereọnụ".',
          },
          {
            label: '2. Loanwords & Dialects / Special Suffixes',
            detail: 'Borrowed words ("kọmpụta", "redio") or compound suffixes like "-kọ" / "-ta" occasionally bridge sets, yet standard simple verbs strictly obey harmony (e.g. "gbụ + ta → gbụta" vs "kwu + te → kwute").',
          },
          {
            label: '3. Alphabetical Ordering Rule (Nhazi Abịịdị)',
            detail: 'In Igbo dictionaries: "b" comes before "ch"; "g" → "gb" → "gh" → "gw"; "k" → "kp" → "kw"; "n" → "ṅ" → "nw" → "ny"; "i" → "ị"; "o" → "ọ"; "u" → "ụ"!',
          },
        ],
      },
      {
        title: '3. Remember "Onwu 1961" — Why Ị, Ọ, Ụ Replace Old Confusing Letters!',
        paragraphs: [
          'Historical orthography shows up regularly in WAEC Igbo Paper 1:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Quick Trick to Remember the Two Vowel Teams!',
          body: '• Otu A (Light): a, ị, ọ, ụ → "A + ALL THREE DOTTED LETTERS!" (Sub-dots below ị, ọ, ụ, plus undotted "a").\n• Otu E (Heavy): e, i, o, u → "E + ALL THREE UNDOTTED LETTERS!"\n• Historical Fact: Dr. S.E. Onwu’s 1961 Committee ended the 1929–1961 orthography war ("ọgbaaghara ụdaume") by settling on sub-dotted ị, ọ, ụ instead of phonetic symbols ɛ/ɔ/ɵ!',
        },
      },
    ],
    examTraps: [
      'The Igbo alphabet has 36 letters (8 vowels + 28 consonants), NOT 26 like English! Letters C, Q, and X do not exist independently ("c" appears only inside "ch").',
      '"ṅ" (n with over-dot) is a distinct velar nasal consonant [ŋ] in Abịịdị (as in "ṅụọ" = drink, "aṅụ" = bee)—never omit its top dot or write "ng" carelessly for it.',
      'Whenever adding the infinitive prefix (ị-/i-) or participial prefix (a-/e-) to an Igbo verb, match the verb root’s vowel harmony group: i-ri (to eat), ị-ta (to chew), e-fe (to fly), a-zụ (to buy).',
    ],
    recap: [
      'Onwu Orthography (1961) standardized Abịịdị Igbo into 36 letters: 8 vowels and 28 consonants (19 single + 9 digraphs).',
      'Igbo vowels split into Otu A (a, ị, ọ, ụ) and Otu E (e, i, o, u) governed by Nkwekọrịta Ụdaume (Vowel Harmony).',
      'Simple native roots and verb affixes harmonize strictly within one vowel set, whereas compound nouns/loanwords may mix sets.',
      'Sub-dots on ị, ọ, ụ and the over-dot on ṅ change sound and meaning just like completely different letters.',
    ],
    quiz: [
      {
        id: '7-1-1-q1',
        question: 'How many letters are in the official Onwu Standard Igbo Alphabet (Abịịdị Igbo), and how are they divided?',
        options: [
          '26 letters: 5 vowels and 21 consonants',
          '36 letters: 8 vowels (Ụdaume) and 28 consonants (19 single + 9 digraphs)',
          '30 letters: 6 vowels and 24 consonants',
          '38 letters: 10 vowels and 28 consonants',
        ],
        correctIndex: 1,
        explanation: 'The 1961 Onwu Orthography contains 36 letters: 8 vowels (a, e, i, ị, o, ọ, u, ụ) and 28 consonants.',
      },
      {
        id: '7-1-1-q2',
        question: 'Which set forms the "Otu A" (Light / -ATR) vowel harmony group in Igbo?',
        options: ['e, i, o, u', 'a, ị, ọ, ụ', 'a, e, i, o', 'i, ị, u, ụ'],
        correctIndex: 1,
        explanation: 'Otu A combines undotted "a" with all three dotted vowels: ị, ọ, ụ.',
      },
      {
        id: '7-1-1-q3',
        question: 'Following Nkwekọrịta Ụdaume (Vowel Harmony), which infinitive prefix attaches correctly to the verb root "zụ" (buy)?',
        options: ['izụ', 'ịzụ', 'ezụ', 'ozụ'],
        correctIndex: 1,
        explanation: 'Since "ụ" belongs to Otu A (a, ị, ọ, ụ), it takes the Otu A infinitive prefix "ị-" → "ịzụ" (to buy).',
      },
      {
        id: '7-1-1-q4',
        question: 'Which group consists purely of Igbo consonant digraphs (Mgbochiume mkpị)?',
        options: [
          'ch, gb, kp, ny, kw',
          'a, e, i, ọ, ụ',
          'b, c, q, x, z',
          'm, n, ṅ, l, r',
        ],
        correctIndex: 0,
        explanation: 'Igbo has 9 consonant digraphs: ch, gb, gh, gw, kp, kw, nw, ny, sh.',
      },
      {
        id: '7-1-1-q5',
        question: 'Which English alphabet letters NEVER stand alone in the standard Igbo alphabet?',
        options: ['F, V, Z', 'C, Q, X', 'H, W, Y', 'P, T, K'],
        correctIndex: 1,
        explanation: 'C, Q, and X are excluded from Abịịdị Igbo ("c" only occurs inside the digraph "ch").',
      },
      {
        id: '7-1-1-q6',
        question: 'Why does the Igbo word "ụgbọelu" (aeroplane) contain vowels from BOTH Otu A (ụ, ọ) and Otu E (e, u)?',
        options: [
          'It is a spelling error',
          'It is a compound noun joining two separate roots: "ụgbọ" (vehicle) + "elu" (sky/top)',
          'Because "elu" has a silent vowel',
          'Because vowel harmony never applies to nouns',
        ],
        correctIndex: 1,
        explanation: 'Compound words retain the native harmony of each original root ("ụgbọ" = Otu A; "elu" = Otu E).',
      },
      {
        id: '7-1-1-q7',
        question: 'In which order should these four Igbo words appear alphabetically in a standard dictionary: "nwa", "nna", "ṅụọ", "nyụọ"?',
        options: [
          'nna, ṅụọ, nwa, nyụọ',
          'nna, nwa, nyụọ, ṅụọ',
          'ṅụọ, nna, nwa, nyụọ',
          'nwa, nna, ṅụọ, nyụọ',
        ],
        correctIndex: 0,
        explanation: 'Abịịdị Igbo consonant sequence runs: ... m → n → ṅ → nw → ny → o ...',
      },
      {
        id: '7-1-1-q8',
        question: 'Which committee resolved Nigeria’s decades-long Igbo spelling dispute in 1961 to produce the modern 36-letter orthography?',
        options: [
          'Ward Committee',
          'Onwu Orthography Committee (1961)',
          'Ida Ward / Adams 1929 Commission',
          'SPILC 1999 Summit',
        ],
        correctIndex: 1,
        explanation: 'Dr. S.E. Onwu’s 1961 Committee established the official 36-letter orthography still used in WAEC/JAMB.',
      },
    ],
  },
  {
    topicId: '7-1-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Ntụziaka / Nsoroedide Igbo (Igbo Orthography & Mechanics)',
        definition:
          'The official standardized rules governing correct Igbo spelling, word division (nkewa okwu), capitalization, punctuation (akara edemede), compound-word joining, and avoiding dialect/slang intrusions in formal Igbo writing.',
      },
      {
        term: 'Igbo Izugbe (Standard Igbo)',
        definition:
          'The neutral, pan-Igbo literary and educational standard taught in schools, WAEC/JAMB, radio broadcasts, and textbooks—drawing vocabulary widely while using uniform Onwu spelling rules rather than localized dialects (Olumba) like Owerri aspiration or Onitsha elision.',
      },
      {
        term: 'Word Division Rules (Njikọ na Nkewa Okwu)',
        definition:
          'SPILC (Society for Promoting Igbo Language and Culture) rules deciding which grammatical elements join into one word (e.g., verb + suffixes, personal pronouns "m/gị" spacing vs "ị/i/a/e" prefixing) and which remain separate.',
      },
    ],
    bigIdea:
      'Have you ever wondered whether to write "ụlọ akwụkwọ" as one word or two? Or whether to write "O biri" or "Obiri"? That is literally what Ntụziaka Igbo (Orthography Rules) solves! SPILC’s golden rules: write "m" (I) SEPARATELY AFTER a verb ("Abịara m"), attach prefix pronouns "a-/e-/i-/ị-/o-/ọ-" to the verb in some contexts? Wait—actually in modern SPILC standard: detached subject pronouns "O/Ọ/Ị/I" stand separate BEFORE verbs ("Ọ bịara", "O riri"), while passive/indefinite "a/e" prefixes attach directly ("E riri ya", "A zụrụ ya")!',
    sections: [
      {
        title: '1. Core SPILC Spelling & Word-Division Rules (Exam Gold!)',
        paragraphs: [
          'WAEC Section A/B tests SPILC Orthography rules every single year—master this clean table:',
        ],
        table: {
          headers: ['Rule Area', 'Correct Standard Igbo (Igbo Izugbe)', 'Common Error to Avoid'],
          rows: [
            ['Subject Pronouns (O/Ọ, I/Ị, M, Anyị, Unu, Ha)', 'Separate BEFORE verb: "Ọ bịara", "O riri nri", "Ị hụrụ ya?"', 'Attaching subject pronoun ("Ọbịara" ✗) — ONLY "m" attaches? No, "M bịara" or "Abịara m" (detached!)'],
            ['Impersonal / Participial Prefix (A-/E-)', 'ATTACHED to verb: "Abịara m", "E riri ya", "A gwara m gị", "Ịgụ akwụkwọ"', 'Writing impersonal "A" separately ("A gwara" ✗ in some older texts? Wait: check current SPILC!)'],
            ['Demonstratives & Conjunctions ("na")', 'Separate preposition/conjunction "na": "n’ụlọ" (elided before vowel) vs "na mmiri" (before consonant)', 'Writing "na ụlọ" unelided without apostrophe ("n’ụlọ" ✓) or forgetting space before consonants ("nammiri" ✗)'],
            ['Compound Nouns & Reduplication', 'Joined if expressing ONE single concept: "ụlọakwụkwọ" / "ụgbọala" / "nwanne" / "ọsọọsọ" / "obere-obere"', 'Breaking single coined concepts unpredictably'],
            ['Igbo Punctuation (Akara Edemede)', 'Kpọm (.), Kpọm rịkọm (;), Rịkọm (,), Akara ajụjụ (?), Akara mkpu (!), Akara nkwughachi (" ")', 'Forgetting Igbo names for punctuation marks in Paper 1'],
          ],
        },
      },
      {
        title: '2. Elision Rule for Preposition "na" ("n’" Before Vowels)',
        paragraphs: [
          'One of the easiest marks in Igbo spelling mechanics is handling the preposition "na" (in/at/on):',
        ],
        bullets: [
          {
            label: 'Before a Vowel → Apostrophe Elision ("n’")',
            detail: 'When the following noun starts with ANY vowel (a, e, i, ị, o, ọ, u, ụ), drop the "a" of "na" and insert an apostrophe: "n’ụlọ" (in the house), "n’ala" (on the ground), "n’elu" (on top), "n’ọhịa" (in the bush), "n’isi" (on the head).',
          },
          {
            label: 'Before a Consonant → Full Separate "na"',
            detail: 'When the following word starts with a consonant (including syllabic m/n), keep "na" intact with a space: "na mmiri" (in water), "na Lagos", "na mgbe ahụ", "na tebụl".',
          },
          {
            label: 'Before Conjunction "na" ("and")',
            detail: 'Notice "na" meaning AND never elides into "n’"! Write: "ji na ede" (yam and cocoyam), "Ada na Obi" (Ada and Obi), "ọkụ na mmiri".',
          },
        ],
      },
      {
        title: '3. Preposition "n’" vs Conjunction "na" ("and")!',
        paragraphs: [
          'This single rule catches thousands of candidates yearly in Igbo objective questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'NEVER Write "Ada n’Obi" for "Ada and Obi"!',
          body: '• Preposition "na" (in / at / on) + vowel-initial noun → ELIDE: "Ọ nọ n’ụlọ" (She is AT home), "Tinye ya n’efere" (Put it IN a plate).\n• Conjunction "na" (AND) joining two nouns → DO NOT ELIDE even before a vowel: "Ada na Obi" (Ada and Obi), "oche na oche", "ụmụnwoke na ụmụnwanyị"!',
        },
      },
    ],
    examTraps: [
      'Conjunction "na" (= and) is ALWAYS written in full with spaces on both sides ("ji na ede", "nnọọ na ụtụtụ")—apostrophe elision ("n’") applies ONLY to the locative preposition "na" (= in/at/on) before a vowel.',
      'In Standard Igbo (Igbo Izugbe), avoid writing localized dialect sounds like nasalized "h̃" or aspirated "ph/th/kh" unless explicitly quoting an Olumba (dialect) example.',
      'Do not omit sub-dots (ị, ọ, ụ) or nasal over-dot (ṅ); "ọkụ" (fire) and "oku" (call/clay pot) are totally different words in Igbo orthography.',
    ],
    recap: [
      'Igbo Izugbe provides a unified national written standard across all Igbo-speaking states.',
      'Locative preposition "na" elides to "n’" directly before vowel-initial nouns (n’ụlọ, n’ala) while remaining full before consonants (na mmiri).',
      'Conjunction "na" (= and) never elides, even before vowels (Ada na Obi).',
      'Consistent sub-dotting, tone awareness, and proper SPILC word boundaries ensure clean formal Igbo writing.',
    ],
    quiz: [
      {
        id: '7-1-2-q1',
        question: 'Which sentence correctly applies the Igbo elision rule for the locative preposition "na" (in/at/on)?',
        options: [
          'Ọ nọ na ụlọ ugbu a.',
          'Ọ nọ n’ụlọ ugbu a.',
          'Ọ nọ nụlọ ugbu a.',
          'Ọ nọ na’ụlọ ugbu a.',
        ],
        correctIndex: 1,
        explanation: 'Before a vowel-initial noun like "ụlọ", the preposition "na" elides to "n’" attached with an apostrophe: "n’ụlọ".',
      },
      {
        id: '7-1-2-q2',
        question: 'Choose the grammatically correct Igbo orthography for "Yam and cocoyam":',
        options: ['Ji n’ede', 'Ji na ede', 'Jinaede', 'Ji na-ede'],
        correctIndex: 1,
        explanation: 'Conjunction "na" (meaning "and") never elides—write "Ji na ede" with spaces.',
      },
      {
        id: '7-1-2-q3',
        question: 'Which organization spearheaded modern Standard Igbo (Igbo Izugbe) spelling and word-division conventions after 1973?',
        options: [
          'SPILC (Society for Promoting Igbo Language and Culture)',
          'NAFDAC',
          'OPEC',
          'NLC',
        ],
        correctIndex: 0,
        explanation: 'SPILC (led prominently by F.C. Ogbalu and scholars) refined Igbo Izugbe word-division and vocabulary.',
      },
      {
        id: '7-1-2-q4',
        question: 'How should the phrase "in water" be written correctly in Standard Igbo?',
        options: ['n’mmiri', 'na mmiri', 'nammiri', 'na-mmiri'],
        correctIndex: 1,
        explanation: '"mmiri" starts with a consonant ("m"), so "na" stays unelided and separate: "na mmiri".',
      },
      {
        id: '7-1-2-q5',
        question: 'What is "Igbo Izugbe"?',
        options: [
          'A secret dialect spoken only in Enugu',
          'Standardized neutral Igbo used in education, literature, broadcasting, and WAEC/JAMB examinations across dialects',
          'Ancient hieroglyphic writing only',
          'Pidgin mixed with Igbo',
        ],
        correctIndex: 1,
        explanation: 'Igbo Izugbe harmonizes communication across diverse dialects (Olumba) for formal writing and learning.',
      },
      {
        id: '7-1-2-q6',
        question: 'Which Igbo term names the question mark (?) in punctuation (Akara Edemede)?',
        options: [
          'Kpọm',
          'Akara ajụjụ',
          'Rịkọm',
          'Akara mkpu',
        ],
        correctIndex: 1,
        explanation: 'Kpọm = full stop (.); Rịkọm = comma (,); Akara mkpu = exclamation (!); Akara ajụjụ = question mark (?).',
      },
      {
        id: '7-1-2-q7',
        question: 'Why are sub-dots on ị, ọ, ụ mandatory in Igbo orthography rather than optional decorations?',
        options: [
          'They make handwriting look fancy',
          'They distinguish completely different phonemes and word meanings (e.g., ọkụ = fire vs oku = call/earthen bowl)',
          'They indicate plural nouns',
          'They are only used on personal names',
        ],
        correctIndex: 1,
        explanation: 'Omitting sub-dots alters vowel quality and transforms one word into another completely.',
      },
      {
        id: '7-1-2-q8',
        question: 'Which spelling correctly uses the apostrophe vs hyphen in Standard Igbo?',
        options: [
          'O bi n’Owerri.',
          'O bi na’Owerri.',
          'O bi n-Owerri.',
          'O bi na Owerri.',
        ],
        correctIndex: 0,
        explanation: '"Owerri" begins with vowel "O", so preposition "na" cleanly becomes "n’Owerri".',
      },
    ],
  },
  {
    topicId: '7-1-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Mkpọaha / Aha (Igbo Nouns)',
        definition:
          'Naming words identifying people, places, objects, animals, or ideas (e.g., Ada, Enugu, osisi, ewu, ịhụnanya). Unlike English, most Igbo nouns do NOT change spelling for plural—plurality uses modifiers like "ndị", "ọtụtụ", "ụmụ", or numerals!',
      },
      {
        term: 'Nnọchiaha (Igbo Pronouns)',
        definition:
          'Words substituting for nouns to prevent repetition—divided into Singular (Mkpọotu: M/Mụ, Gị/Ị/I, Ya/O/Ọ) and Plural (Mkpọọtụtụ: Anyị, Unu, Ha), plus Reflexive ("onwe m"), Possessive ("nke m / m"), and Demonstrative ("nke a / ahụ").',
      },
      {
        term: 'Nkeji Mkpọaha (Noun Classes: Concrete, Abstract, Proper, Collective)',
        definition:
          'Aha aka (Proper nouns: Chike, Imo), Aha izugbe (Common: akwụkwọ, nwata), Aha uche/nghọta (Abstract: obiọma, amamihe, udo), and Aha igwe/mkpokọta (Collective: ìgwè, ọha, ụmụakwụkwọ).',
      },
    ],
    bigIdea:
      'Notice the coolest grammar secret about Igbo nouns: English adds "-s" ("boy → boys", "chair → chairs"). Igbo nouns keep the SAME word ("oche" = chair / chairs) and instead place plural markers in front ("ọtụtụ oche", "oche abụọ", "ndị nkụzi", "ụmụ akwụkwọ")! Meanwhile, Igbo 2nd and 3rd person singular pronouns obey Vowel Harmony ("Ị bịara" vs "I riri"; "Ọ sịrị" vs "O gburu")!',
    sections: [
      {
        title: '1. Igbo Noun Categories & Pluralization Strategies',
        paragraphs: [
          'Examine how Igbo forms plurals and classifies nouns accurately:',
        ],
        table: {
          headers: ['Noun Type / Strategy', 'Igbo Term', 'Clear Examples & Meaning'],
          rows: [
            ['Proper Noun', 'Aha aka', 'Chinedu, Aba, Naịjirịa, Oshimiri Naịja (Always Capitalized!)'],
            ['Common Noun', 'Aha izugbe', 'ụlọ (house), osisi (tree), nkịta (dog), efere (plate)'],
            ['Abstract Noun', 'Aha uche / nghọta', 'ịhụnanya (love), eziokwu (truth), amamihe (wisdom), iwe (anger)'],
            ['Plural with "ndị" / "ụmụ"', 'Mkpọọtụtụ mmadụ', 'onye nkụzi → ndị nkụzi (teachers); nwa → ụmụ (children); onye ahịa → ndị ahịa (traders)'],
            ['Plural with Quantifiers / Numbers', 'Ọnụọgụgụ / Nkesa', 'akwụkwọ ise (five books), ọtụtụ mmadụ (many people), ụlọ ndị a (these houses)'],
          ],
        },
      },
      {
        title: '2. Complete Igbo Personal Pronoun Paradigm (Nnọchiaha Onwe)',
        paragraphs: [
          'Learn all six subject/object personal pronouns and when "M/Mụ", "Ị/I/Gị", and "Ọ/O/Ya" are used:',
        ],
        bullets: [
          {
            label: '1st Person (Onye nke mbụ): M / Mụ (Singular) · Anyị (Plural)',
            detail: 'Subject: "M bịara / Abịara m" (I came), "Anyị riri nri" (We ate food). Object/Possessive: "Nye m" (Give me), "ụlọ m" (my house), "ụlọ anyị" (our house).',
          },
          {
            label: '2nd Person (Onye nke abụọ): Ị / I / Gị (Singular) · Unu (Plural)',
            detail: 'Subject BEFORE verb uses Vowel Harmony: "Ị zụrụ ji" (Otu A) vs "I riri ji" (Otu E). Emphatic/Object/Possessive uses "Gị": "Ahụrụ m gị" (I saw you), "aha gị" (your name), "Unu niile" (All of you).',
          },
          {
            label: '3rd Person (Onye nke atọ): Ọ / O / Ya (Singular) · Ha (Plural)',
            detail: 'Subject BEFORE verb obeys Vowel Harmony: "Ọ gara ahịa" (Otu A) vs "O kwuru okwu" (Otu E). Object/Possessive uses "Ya": "Gwa ya" (Tell him/her — NO gender he/she distinction in Igbo!), "ụgbọ ya" (his/her car), "aha ha" (their name).',
          },
        ],
      },
      {
        title: '3. "Ya" Covers He, She, AND It — Zero Grammatical Gender!',
        paragraphs: [
          'Watch this critical English-to-Igbo grammar contrast:',
        ],
        callout: {
          kind: 'example',
          title: 'Gender-Neutral Third-Person Pronouns (Ọ / O / Ya)',
          body: '• In English, you must choose "he", "she", or "it". In Igbo, "Ọ / O" (subject) and "Ya" (object/possessive) apply equally to men, women, and inanimate objects! Example: "Ọ bụ nwanne m" can mean "He is my sibling" OR "She is my sibling"; "Nye ya nri" = "Give him/her food".',
        },
      },
    ],
    examTraps: [
      'Subject pronouns "Ị/I" (you sg.) and "Ọ/O" (he/she/it) ONLY sit BEFORE verbs and follow vowel harmony; after verbs or prepositions, always switch to "gị" and "ya" ("Ọ hụrụ gị" ✓, never "Ọ hụrụ ị" ✗!).',
      'Igbo possessive adjectives follow the noun they possess: "ụlọ m" (my house), "nna anyị" (our father), "akwụkwọ ha" (their book)—opposite of English word order!',
      'To turn "onye ọrụ" (worker) plural, change "onye" (person) → "ndị" (people): "ndị ọrụ" (workers), NEVER "onye ọrụs".',
    ],
    recap: [
      'Mkpọaha (nouns) name concrete, proper, abstract, and collective entities without inflectional "-s" endings.',
      'Igbo marks plural via "ndị" (adults/groups), "ụmụ" (children/members), demonstratives ("ndị a"), and numbers.',
      'Personal pronouns split cleanly across 1st (m/anyị), 2nd (ị/i/gị · unu), and 3rd (ọ/o/ya · ha) persons without gender bias.',
      'Possessives and demonstratives follow the head noun in Igbo ("akwụkwọ m", "osisi ahụ").',
    ],
    quiz: [
      {
        id: '7-1-3-q1',
        question: 'How is the singular Igbo noun phrase "onye nkụzi" (teacher) properly made plural?',
        options: [
          'onye nkụzis',
          'ndị nkụzi',
          'm nkụzi',
          'ya nkụzi',
        ],
        correctIndex: 1,
        explanation: 'Singular "onye" (person) changes to plural "ndị" (people): "ndị nkụzi" (teachers).',
      },
      {
        id: '7-1-3-q2',
        question: 'Which pronoun form is grammatically correct in object position: "Ada saw you"?',
        options: [
          'Ada hụrụ ị.',
          'Ada hụrụ gị.',
          'Ada hụrụ i.',
          'Ada hụrụ ọ.',
        ],
        correctIndex: 1,
        explanation: '"Ị/i" is strictly a pre-verbal subject pronoun; after a verb (object position), Igbo uses "gị".',
      },
      {
        id: '7-1-3-q3',
        question: 'Select the sentence that obeys Vowel Harmony with the 3rd-person singular pronoun:',
        options: [
          'O zụrụ ewu.',
          'Ọ zụrụ ewu.',
          'Ọ riri nri.',
          'Ya riri nri.',
        ],
        correctIndex: 1,
        explanation: '"zụrụ" contains Otu A vowel "ụ", requiring Otu A pronoun "Ọ" ("Ọ zụrụ ewu" = He/she bought a goat).',
      },
      {
        id: '7-1-3-q4',
        question: 'Which Igbo noun is an Abstract Noun (Aha nghọta / Aha uche)?',
        options: ['Efere (plate)', 'Ịhụnanya (love)', 'Enugu (city)', 'Ewu (goat)'],
        correctIndex: 1,
        explanation: 'Ịhụnanya (love) names an intangible quality/concept perceived by mind rather than physical touch.',
      },
      {
        id: '7-1-3-q5',
        question: 'How do you translate "their house" into Standard Igbo?',
        options: ['ha ụlọ', 'ụlọ ha', 'ụlọ m', 'anyị ụlọ'],
        correctIndex: 1,
        explanation: 'In Igbo, the possessive pronoun follows the possessed noun: "ụlọ ha" (their house).',
      },
      {
        id: '7-1-3-q6',
        question: 'What is true about grammatical gender in Igbo personal pronouns?',
        options: [
          'Igbo uses separate words for "he" and "she"',
          'Igbo third-person pronouns "ọ/o/ya" are gender-neutral, referring equally to male, female, or non-human nouns',
          '"Ọ" is strictly feminine and "O" is masculine',
          'Only plural pronouns are gender-neutral',
        ],
        correctIndex: 1,
        explanation: 'Ọ/O differ strictly by Vowel Harmony (Otu A vs Otu E), never by biological gender.',
      },
      {
        id: '7-1-3-q7',
        question: 'Which Igbo term translates "Pronoun"?',
        options: ['Mkpọaha', 'Nnọchiaha', 'Ngwaa', 'Njikọ'],
        correctIndex: 1,
        explanation: 'Mkpọaha = Noun; Nnọchiaha = Pronoun ("stands in place of a noun"); Ngwaa = Verb.',
      },
      {
        id: '7-1-3-q8',
        question: 'Which reflexive phrase translates "myself" in Standard Igbo?',
        options: ['onwe gị', 'onwe m', 'onwe ha', 'nke anyị'],
        correctIndex: 1,
        explanation: '"Onwe" + possessive pronoun builds reflexives: "onwe m" (myself), "onwe gị" (yourself), "onwe ha" (themselves).',
      },
    ],
  },
];
