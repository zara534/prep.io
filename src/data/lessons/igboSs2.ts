import { TopicLesson } from './types';

export const IGBO_SS2: TopicLesson[] = [
  {
    topicId: '7-2-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Ngwaa (Igbo Verb & Isi Ngwaa / Verb Root)',
        definition:
          'Action or state-of-being words forming the structural spine of every Igbo clause. Most simple Igbo verb roots (Isi ngwaa) are monosyllabic CV stems (e.g., ri = eat, gụ = read, bia = come, gba = run/shoot, sị = say) onto which affixes attach.',
      },
      {
        term: 'Mgbe Ndịme / Tenses & Aspects (Ọrụ Nsonaazụ)',
        definition:
          'Igbo expresses past time, completion, negation, and future using suffixes (Nsonaazụ) and auxiliary verbs (Nnyemakangwaa): Past/Factative "-rV" (ri-ri, zụ-rụ), Negative "-ghị" (e-ri-ghị, a-zụ-ghị), Future auxiliary "ga-" ("Ọ ga-abịa"), and Progressive "na-" ("Ọ na-eri").',
      },
      {
        term: 'Ngwaa Nnyemaka (Auxiliary Verbs) & Compound Verbs (Ngwaa Njikọ)',
        definition:
          'Auxiliaries ("na" ongoing, "ga" future) partner with participles ("a-/e-"); Compound verbs fuse two verb roots for exact direction/result—e.g., "bu-te" (carry hither), "gbu-pụ" (cut out), "kwu-pụta" (speak out).',
      },
    ],
    bigIdea:
      'Think Igbo verbs are hard? Wait until you see the genius "-rV" past-tense trick! To put a simple verb in past tense, take its root vowel and copy it after "r"! Root "ri" (eat) → copy "i" → "riri" (ate)! Root "zụ" (buy) → copy "ụ" → "zụrụ" (bought)! Root "gba" (run) → copy "a" → "gbara" (ran)! That single "r + vowel copy" pattern powers thousands of Igbo sentences!',
    sections: [
      {
        title: '1. Building Past, Progressive, Future & Negative Verb Forms',
        paragraphs: [
          'See how prefixes (Mbuuzo) and suffixes (Nsonaazụ) follow Vowel Harmony cleanly across verb roots:',
        ],
        table: {
          headers: ['Tense / Aspect', 'Morphological Pattern', 'Otu E Example ("ri" = eat)', 'Otu A Example ("zụ" = buy)'],
          rows: [
            ['Simple Past / Factative', 'Root + -rV (r + copied vowel)', 'O riri ji (He/she ate yam)', 'Ọ zụrụ ewu (He/she bought a goat)'],
            ['Progressive / Habitual', 'Auxiliary "na-" + (a-/e- + Root)', 'Ọ na-eri ji (He/she is eating yam)', 'Ọ na-azụ ewu (He/she is buying a goat)'],
            ['Future', 'Auxiliary "ga-" + (a-/e- + Root)', 'Ọ ga-eri ji (He/she will eat yam)', 'Ọ ga-azụ ewu (He/she will buy a goat)'],
            ['Present/Past Negative', '(a-/e-) + Root + -ghị / -ghi', 'O righị ji / Erighị m ji', 'Ọ zụghị ewu / Azụghị m ewu'],
            ['Imperative (Command)', 'Root (+ -a/-e/-o/-ọ open vowel)', 'Rie nri! (Eat food!)', 'Zụọ ewu! (Buy a goat!)'],
          ],
        },
      },
      {
        title: '2. Compound Verbs (Ngwaa Njikọ) & Extensional Suffixes',
        paragraphs: [
          'Igbo packs directional precision directly onto verb stems without extra prepositions:',
        ],
        bullets: [
          {
            label: 'Directional Suffixes (-te / -ta = towards speaker; -pụ = away/out)',
            detail: '"Weta / Bute" (bring here) vs "Wepụ / Bupụ" (take out/away); "Pụta" (come out) vs "Bata" (enter inside). Notice "-te/-ta" strictly obeys Vowel Harmony!',
          },
          {
            label: 'Compound Result Verbs',
            detail: '"kwu" (speak) + "pụta" (out) → "kwupụta" (proclaim/confess); "kụ" (hit) + "wa" (break) → "kụwa" (smash open); "gba" + "bịa" → "gbabịa" (run toward).',
          },
          {
            label: 'Stative Verbs ("dị", "nọ", "bụ", "nwere")',
            detail: '"Dị" (quality/state: "Ọ dị mma"), "Nọ" (location of living beings: "Ọ nọ n’ụlọ"), "Dị" (location of non-living things: "Akwụkwọ dị n’oche"), "Bụ" (identity: "Ọ bụ dọkịta").',
          },
        ],
      },
      {
        title: '3. Watch Out for "Nọ" vs "Dị" and the Hyphen After "na-" / "ga-"!',
        paragraphs: [
          'Check two classic WAEC grammar and punctuation pitfalls:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Hyphen Rule with Auxiliaries & "Nọ" vs "Dị"!',
          body: '• Always put a HYPHEN between auxiliary "na-" / "ga-" and the vowel-prefixed participle: write "Ọ na-agụ akwụkwọ" ✓, "Ọ ga-abịa echi" ✓ (NEVER "Ọ na agụ" ✗ or "Ọ naagụ" ✗).\n• Living beings (humans/animals) use "nọ" for location ("Nkịta nọ n’ụlọ"); non-living objects use "dị" ("Oche dị n’ụlọ")!',
        },
      },
    ],
    examTraps: [
      'Always link auxiliary "na-" and "ga-" to the main participle with a hyphen ("na-eri", "ga-azụ") in SPILC Standard Igbo.',
      'Do NOT attach "-rV" past-tense suffix directly onto negative verbs—negative past uses "-ghị" ("Ọ bịaghị" = he did not come, NOT "Ọ bịaraghị" for simple denial).',
      '"Bụ" equates two nouns ("Ada bụ nwaanyị"), "nọ" places animate beings in location, and "dị" expresses adjectives/inanimate location.',
    ],
    recap: [
      'Isi ngwaa (Igbo verb roots) are mostly CV stems expanded with prefixes and suffixes obeying Vowel Harmony.',
      'Simple past adds "-rV" copying the root vowel (ri → riri, zụ → zụrụ, ga → gara).',
      'Progressive uses "na-" + participle and Future uses "ga-" + participle, both joined with a hyphen.',
      'Negation attaches "-ghị" (or dialectal "-ghi" in Otu E depending on orthography convention; SPILC standardizes "-ghị").',
    ],
    quiz: [
      {
        id: '7-2-0-q1',
        question: 'Using the "-rV" past-tense suffix rule in Igbo, what is the correct past-tense form of the verb root "de" (write)?',
        options: ['derụ', 'dere', 'dera', 'dede'],
        correctIndex: 1,
        explanation: 'The "-rV" suffix duplicates the root vowel "e": de + re → "dere" (wrote).',
      },
      {
        id: '7-2-0-q2',
        question: 'Which sentence correctly punctuates the Igbo Progressive aspect ("Obi is reading a book")?',
        options: [
          'Obi na agụ akwụkwọ.',
          'Obi na-agụ akwụkwọ.',
          'Obi naagụ akwụkwọ.',
          'Obi n’agụ akwụkwọ.',
        ],
        correctIndex: 1,
        explanation: 'SPILC orthography joins the auxiliary "na-" and participle "agụ" with a hyphen: "na-agụ".',
      },
      {
        id: '7-2-0-q3',
        question: 'Which verb properly completes location for a living person: "Nna m ____ n’ụlọ" (My father is at home)?',
        options: ['bụ', 'nọ', 'dị', 'ri'],
        correctIndex: 1,
        explanation: 'Animate beings (people, animals) take stative location verb "nọ", whereas inanimate items take "dị".',
      },
      {
        id: '7-2-0-q4',
        question: 'How is the negative statement "They did not come" written in Standard Igbo?',
        options: [
          'Ha bịara.',
          'Ha abịaghị.',
          'Ha ga-abịa.',
          'Ha na-abịa.',
        ],
        correctIndex: 1,
        explanation: 'Standard negation uses harmonizing prefix "a-/e-" + verb root + "-ghị": "Ha abịaghị".',
      },
      {
        id: '7-2-0-q5',
        question: 'Which sentence correctly expresses the Future tense in Igbo ("Amaka will cook soup")?',
        options: [
          'Amaka siri ofe.',
          'Amaka ga-esi ofe.',
          'Amaka na-esi ofe.',
          'Amaka esighị ofe.',
        ],
        correctIndex: 1,
        explanation: '"ga-" + vowel-harmonized participle "e-si" gives future tense "Amaka ga-esi ofe".',
      },
      {
        id: '7-2-0-q6',
        question: 'What does adding the extensional suffix "-pụ" to "bu" (carry) form in "bupụ"?',
        options: [
          'Carry towards the speaker',
          'Carry outside / take away',
          'Drop on the floor',
          'Carry tomorrow',
        ],
        correctIndex: 1,
        explanation: '"-pụ" adds outward/away direction (bupụ = carry out), contrasting with "-te/-ta" (bute = bring hither).',
      },
      {
        id: '7-2-0-q7',
        question: 'Identify the Igbo grammatical term for "Auxiliary Verb" (such as "na-" and "ga-").',
        options: [
          'Isi ngwaa',
          'Nnyemakangwaa',
          'Mkpọaha',
          'Nkejiokwu',
        ],
        correctIndex: 1,
        explanation: 'Nnyemakangwaa literally means "verb helper" (auxiliary verb).',
      },
      {
        id: '7-2-0-q8',
        question: 'Which sentence correctly uses stative verb "bụ" (copula "is")?',
        options: [
          'Chike bụ dọkịta.',
          'Chike bụ mma.',
          'Akwụkwọ bụ n’elu tebụl.',
          'Ewu bụ n’ọhịa.',
        ],
        correctIndex: 0,
        explanation: '"Bụ" links two noun phrases for identity/profession ("Chike is a doctor"), while "dị" handles qualities ("dị mma") and inanimate location.',
      },
    ],
  },
  {
    topicId: '7-2-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Ntụgharị (Translation)',
        definition:
          'The skilled transfer of meaning, tone, grammar, and cultural nuance from a Source Language (Asụsụ Mbido) into a Target Language (Asụsụ Ntụgharị)—chiefly English ↔ Igbo in WAEC/JAMB.',
      },
      {
        term: 'Ntụgharị Nkịtị / Okwu-n’okwu (Literal Word-for-Word) vs Ntụgharị Echiche (Idiomatic / Sense-for-Sense)',
        definition:
          'Literal translation matches word-for-word mechanically and often sounds unnatural or absurd; Idiomatic/Dynamic translation captures the true intended message and expresses it naturally in the target language’s idioms.',
      },
      {
        term: 'Nkeji Ntụgharị (Calques, Proverbs & Register Equivalence)',
        definition:
          'Translating English idioms ("raining cats and dogs" → "mmiri na-ezo ike/nke ukwuu", NOT "nwamba na nkịta"!) and matching Igbo cultural items cleanly without distorting meaning.',
      },
    ],
    bigIdea:
      'If someone says in English "He kicked the bucket," and you translate word-for-word into Igbo as "Ọ gbara bọketi ụkwụ," every Igbo speaker will look for an actual plastic bucket! Good Ntụgharị translates MEANING, not isolated words: "He kicked the bucket" → "Ọ nwụrụ" (He died)! Always read the whole sentence first, catch any idioms, tense, and noun order ("my house" → "ụlọ m"), then express it smoothly.',
    sections: [
      {
        title: '1. Four Golden Principles of English ↔ Igbo Translation',
        paragraphs: [
          'Follow this exact four-step checklist when tackling WAEC/JAMB Ntụgharị passages:',
        ],
        table: {
          headers: ['Step / Trap', 'English Source Example', 'Natural Igbo Translation (Avoid Literal Trap!)'],
          rows: [
            ['1. Translate Meaning of Idioms', '"It is raining cats and dogs."', '"Mmiri na-ezo nke ukwuu / ike." (NEVER "nwamba na nkịta" ✗)'],
            ['2. Reverse Modifier Word Order', '"The tall black goat in my father’s compound"', '"Ewu ojii ahụ toro ogologo n’obi nna m." (Noun FIRST, adjectives AFTER!)'],
            ['3. Match Tense & Aspect Accurately', '"We have finished writing the exam."', '"Anyị edechala ule ahụ." (Completed "-chala" vs Past "-rV"!)'],
            ['4. Use Natural Borrowing Only When Zero Native Term Exists', '"Computer / Television / Hospital"', '"Kọmpụta / Tiivii (Igwe onyonyo) / Ụlọọgwụ" (Prefer native Igbo "ụlọọgwụ" over raw borrowing when available!)'],
          ],
        },
      },
      {
        title: '2. Common Bilingual Traps (False Friends & Pronouns)',
        paragraphs: [
          'Keep these recurring English-Igbo grammatical differences front of mind:',
        ],
        bullets: [
          {
            label: 'Igbo "Ihe" / "Onye" & Gender-Neutral "He/She"',
            detail: 'Translating Igbo "Ọ gara ahịa" into English allows "He went to the market" or "She went to the market" based on surrounding context. Conversely, English "My elder brother" specifies "nwanne m nwoke tọrọ m".',
          },
          {
            label: 'Igbo Reduplication for Emphasis / Frequency',
            detail: '"ọsọọsọ" = very quickly; "nwayọọ nwayọọ" = gently/slowly; "ọtụtụ mgbe" = often.',
          },
          {
            label: 'Translating Igbo Proverbs into Natural English',
            detail: 'Preserve the proverb’s imagery or give clear equivalent: "Onye ajụjụ anaghị efu ụzọ" → "He who asks questions never loses his way."',
          },
        ],
      },
      {
        title: '3. Watch Word Order Shift: Adjective After Noun!',
        paragraphs: [
          'English puts adjectives BEFORE nouns; Igbo puts almost all adjectives AFTER nouns:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'English: [Adj + Noun] ↔ Igbo: [Noun + Adj]!',
          body: '• "A white shirt" → "Uwe ọcha" (shirt + white), NEVER "ọcha uwe" ✗!\n• Exception: A tiny closed class of pre-nominal adjectives sits BEFORE nouns in Igbo—chief example is "ezi" (good/true: "ezi enyi" = good friend, "ezi okwu" = truth) and "ajọ" (bad: "ajọ mmadụ" = wicked person, "ajọ ọrịa")!',
        },
      },
    ],
    examTraps: [
      'Literal word-for-word translation of idioms ("bite the dust", "let the cat out of the bag", "kpọọ isi ala") scores poorly—always translate the idiomatic sense naturally.',
      'Most Igbo adjectives follow the noun ("ụlọ ọhụrụ" = new house), EXCEPT pre-nominal qualifiers like "ezi" (good: "ezi nne") and "ajọ" (bad: "ajọ ihe").',
      'Always prefer established native Igbo terms ("ụlọọgwụ" = hospital, "ọbá akwụkwọ" = library, "ụgbọelu" = aeroplane) over unadapted English words during formal translation.',
    ],
    recap: [
      'Ntụgharị transfers full meaning, tense, register, and cultural tone from Source to Target language.',
      'Idiomatic (sense-for-sense) translation beats robotic word-for-word literalism.',
      'Respect structural shifts: Igbo places possessives and most adjectives after nouns (save "ezi" and "ajọ").',
      'Preserve tense markers (-rV past, ga- future, na- progressive, -ghị negative) accurately across both languages.',
    ],
    quiz: [
      {
        id: '7-2-1-q1',
        question: 'Which option gives the best idiomatic Igbo translation (Ntụgharị echiche) of "The old thief finally kicked the bucket"?',
        options: [
          'Onye ohi ochie ahụ gbara bọketi ụkwụ n’ikpeazụ.',
          'Onye ohi ochie ahụ nwụrụ n’ikpeazụ.',
          'Bọketi gbawara n’ụlọ onye ohi.',
          'Onye ohi zụrụ bọketi ọhụrụ.',
        ],
        correctIndex: 1,
        explanation: '"Kick the bucket" is an English idiom meaning "to die" → "nwụrụ".',
      },
      {
        id: '7-2-1-q2',
        question: 'Translate "my new black pen" accurately into Standard Igbo:',
        options: [
          'm ọhụrụ ojii mkpịsịodee',
          'mkpịsịodee ojii ọhụrụ m',
          'ọhụrụ m mkpịsịodee ojii',
          'ojii ọhụrụ m mkpịsịodee',
        ],
        correctIndex: 1,
        explanation: 'Igbo places adjectives and possessives after the head noun: "mkpịsịodee (pen) ojii (black) ọhụrụ (new) m (my)".',
      },
      {
        id: '7-2-1-q3',
        question: 'Which Igbo adjective is one of the rare pre-nominal adjectives placed BEFORE the noun it modifies?',
        options: ['ọcha (white)', 'ajọ (bad / wicked, e.g., ajọ mmadụ)', 'ogologo (tall)', 'ọhụrụ (new)'],
        correctIndex: 1,
        explanation: '"ajọ" (bad) and "ezi" (good/true) precede their nouns: "ajọ ọrụ", "ezi enyi".',
      },
      {
        id: '7-2-1-q4',
        question: 'Translate cleanly into English: "Onye ajụjụ anaghị efu ụzọ."',
        options: [
          'Someone who buys goods loses money.',
          'A person who asks questions does not lose the way.',
          'Questions are forbidden on journeys.',
          'Only elders walk straight roads.',
        ],
        correctIndex: 1,
        explanation: '"ajụjụ" = question/inquiry; "anaghị efu ụzọ" = does not get lost on the road.',
      },
      {
        id: '7-2-1-q5',
        question: 'Why should translators avoid "okwu-n’okwu" (word-for-word literalism) when translating proverbs and metaphors?',
        options: [
          'Because Igbo has fewer nouns',
          'Literalism destroys figurative meaning and sounds unnatural in the target language',
          'Word-for-word always doubles essay word count',
          'Dictionaries ban idioms',
        ],
        correctIndex: 1,
        explanation: 'Every language packages metaphors uniquely; faithful translation conveys the intended sense naturally.',
      },
      {
        id: '7-2-1-q6',
        question: 'Choose the best Igbo translation for: "We will travel to Enugu tomorrow."',
        options: [
          'Anyị gara Enugu ụnyaahụ.',
          'Anyị ga-aga njem n’Enugu echi.',
          'Anyị anaghị aga Enugu.',
          'Ha ga-abịa Enugu taa.',
        ],
        correctIndex: 1,
        explanation: 'Anyị (we) + ga-aga njem (will travel) + n’Enugu (to Enugu) + echi (tomorrow).',
      },
      {
        id: '7-2-1-q7',
        question: 'Which native Igbo compound cleanly translates "library" without borrowing raw English?',
        options: ['ụlọọgwụ', 'ọbá akwụkwọ', 'ụgbọmmiri', 'ọdọ ụgbọelu'],
        correctIndex: 1,
        explanation: 'Ọbá akwụkwọ = library (granary/storehouse of books); ụlọọgwụ = hospital; ọdọ ụgbọelu = airport.',
      },
      {
        id: '7-2-1-q8',
        question: 'What are the Igbo terms for Source Language and Target Language in translation studies?',
        options: [
          'Asụsụ Mbido and Asụsụ Ntụgharị',
          'Olumba and Abịịdị',
          'Mkpọaha and Ngwaa',
          'Abụ and Ejije',
        ],
        correctIndex: 0,
        explanation: 'Asụsụ Mbido = original source language; Asụsụ Ntụgharị = receiving target language.',
      },
    ],
  },
  {
    topicId: '7-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Ọmụmụ Ihe Odide (Igbo Comprehension & Prose Analysis)',
        definition:
          'Careful reading, interpretation, and critical analysis of written Igbo passages (Aghọtaazaa) and modern Igbo prose literature (Agụmagụ Ederede)—extracting main theme (Isiokwu), character traits, figurative expressions, and summary.',
      },
      {
        term: 'Agụmagụ Ọdịnala vs Agụmagụ Ederede (Oral vs Written Igbo Literature)',
        definition:
          'Agụmagụ Ọdịnala comprises oral traditions handed down by word of mouth (Akụkọ ifo, Ilu, Abụ ọdịnala); Agụmagụ Ederede comprises modern authored books across Prose (Iduuazị / Akụkọ), Drama (Ejije), and Poetry (Abụ), pioneered by Pita Nwana’s "Omenụkọ" (1933).',
      },
      {
        term: 'Nchịkọta (Igbo Summary Writing)',
        definition:
          'Condensing the core points of a comprehension passage into crisp, direct Igbo sentences in your own words without copying irrelevant examples or proverbs verbatim.',
      },
    ],
    bigIdea:
      'Think of Aghọtaazaa (Igbo Comprehension) like detective work: every answer is ALREADY sitting inside the passage—either stated clearly on the surface (factual) or hinted through a proverb or character’s action (inferential)! And in Igbo literary history, always salute one milestone year: 1933, when Pita Nwana published "Omenụkọ"—the VERY FIRST full-length Igbo novel (Iduuazị) ever printed!',
    sections: [
      {
        title: '1. Elements of Igbo Prose Analysis & Literature Landmarks',
        paragraphs: [
          'Whether analyzing an unseen WAEC passage or set Igbo prose texts, evaluate these five standard literary pillars:',
        ],
        table: {
          headers: ['Literary Element', 'Igbo Term', 'What to Look For in Passage / Novel'],
          rows: [
            ['Theme / Central Idea', 'Isiokwu / Echiche bụ isi', 'What single moral or social truth drives the entire story (e.g., greed, hard work, honesty)?'],
            ['Plot / Storyline', 'Nhazi akụkọ / Usoro ihe mere', 'Beginning (Mbido) → Climax/Conflict (Nsogbu) → Resolution (Mkpọchi/Nkwụsị)'],
            ['Setting (Place & Time)', 'Ntọala (Ebe na Oge)', 'Village square (Ọbọdọ), market (Ahịa), colonial era vs modern city'],
            ['Characterization', 'Ndị nọ n’akụkọ (Ọdịdị ha)', 'Protagonist (Onyeisi akụkọ), Antagonist, flat vs round character revealed via speech/actions'],
            ['Style & Diction', 'Asụsụ e ji dee ya (Atụmatụ okwu)', 'Proverbs (Ilu), idioms (Akpaalaokwu), metaphors (Mburu), similes (Myiri), tone shifts'],
          ],
        },
      },
      {
        title: '2. Pioneering Igbo Written Literature (Agụmagụ Ederede Landmarks)',
        paragraphs: [
          'Know the foundational authors who built written Igbo prose:',
        ],
        bullets: [
          {
            label: 'Pita Nwana — "Omenụkọ" (1933)',
            detail: 'First Igbo novel! Follows Omenụkọ, a shrewd trader who sold his own apprentices into slavery in guilt/panic, fled into exile in Mgborogwu, rose in leadership, and finally made restitution to his homeland.',
          },
          {
            label: 'Tony Ubesie — "Isi Akwụ Dara N’Ala", "Ụkpana Okpoko Buuru", "Mírị Ọkụ E Ji Egbu Mbe"',
            detail: 'Master of idiomatic Igbo prose exploring civil war aftermath ("Isi Akwụ Dara N’Ala" — Ada’s betrayal during war), greed, and justice.',
          },
          {
            label: 'F.C. Ogbalu & Uchenna Ubesie / Chukwuemeka Eze',
            detail: 'Ogbalu championed both SPILC language preservation and compiled classic proverbs/folktales ("Mbediọgụ", "Ilu Igbo"), securing Igbo inside national curricula.',
          },
        ],
      },
      {
        title: '3. Five-Rule Strategy for Scoring Full Marks in Aghọtaazaa (Comprehension)',
        paragraphs: [
          'Avoid dropping careless marks in comprehension & summary:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Aghọtaazaa & Nchịkọta Exam Discipline!',
          body: '1. Read questions FIRST so your eyes scan for answers actively.\n2. Answer strictly from the passage—NEVER import outside assumptions.\n3. Match tense (if the question asks in past tense, reply in past tense!).\n4. When asked to explain a proverb or idiom ("kọwaa ilu a"), NEVER copy the proverb again—state its plain literal meaning in Igbo!\n5. In Nchịkọta (Summary), write one crisp point per sentence with zero flowery examples.',
        },
      },
    ],
    examTraps: [
      'Pita Nwana’s "Omenụkọ" (1933) is the FIRST Igbo novel—NOT "Isi Akwụ Dara N’Ala" (Tony Ubesie, 1973) or Chinua Achebe’s "Things Fall Apart" (written in English in 1958!).',
      'In Aghọtaazaa vocabulary questions ("ọrụ okwu a rụrụ" / "ihe okwu a pụtara"), the replacement phrase must match the SAME part of speech (replace a verb with a verb, noun with a noun) and fit the context.',
      'Agụmagụ Ọdịnala is ORAL and communal (unknown single author), whereas Agụmagụ Ederede is WRITTEN by named individual authors.',
    ],
    recap: [
      'Ọmụmụ Ihe Odide builds deep comprehension of theme (Isiokwu), plot, character, setting, and stylistic devices.',
      'Agụmagụ Ederede began with Pita Nwana’s classic novel "Omenụkọ" (1933) and flourished under Tony Ubesie and F.C. Ogbalu.',
      'Explaining proverbs or idioms in comprehension requires translating figurative images into clear direct Igbo prose.',
      'Good Igbo summary (Nchịkọta) selects core ideas concisely in the writer’s own Standard Igbo words.',
    ],
    quiz: [
      {
        id: '7-2-2-q1',
        question: 'Which book published in 1933 stands as the very first novel ever written in the Igbo language?',
        options: [
          'Things Fall Apart (Chinua Achebe)',
          'Omenụkọ (Pita Nwana)',
          'Isi Akwụ Dara N’Ala (Tony Ubesie)',
          'Mbediọgụ (F.C. Ogbalu)',
        ],
        correctIndex: 1,
        explanation: 'Pita Nwana’s "Omenụkọ" (1933) won an international African literature prize and inaugurated written Igbo fiction.',
      },
      {
        id: '7-2-2-q2',
        question: 'What is the fundamental difference between Agụmagụ Ọdịnala and Agụmagụ Ederede?',
        options: [
          'Agụmagụ Ọdịnala is passed down orally without a known individual author, whereas Agụmagụ Ederede consists of written works by named authors',
          'Agụmagụ Ederede is strictly chanted without writing',
          'Agụmagụ Ọdịnala uses only English',
          'There is no difference between them',
        ],
        correctIndex: 0,
        explanation: 'Oral literature (folktales, proverbs, oral chants) precedes written literature (novels, written plays, published poetry).',
      },
      {
        id: '7-2-2-q3',
        question: 'In Igbo literary analysis, what does "Isiokwu" (or "Echiche bụ isi") identify?',
        options: [
          'The page number',
          'The central theme or core message of the passage/story',
          'The name of the printer',
          'Only the punctuation marks',
        ],
        correctIndex: 1,
        explanation: 'Isiokwu names the main subject or central unifying idea around which the text revolves.',
      },
      {
        id: '7-2-2-q4',
        question: 'When a comprehension question asks you to replace an underlined Igbo verb in a passage with another word, what grammatical rule must your answer obey?',
        options: [
          'Use an English word',
          'Use an Igbo verb that shares the same contextual meaning and fits seamlessly without altering sentence structure',
          'Use a noun instead',
          'Repeat the exact underlined word',
        ],
        correctIndex: 1,
        explanation: 'Contextual lexical substitution must preserve both meaning and grammatical category (Ngwaa for Ngwaa, Mkpọaha for Mkpọaha).',
      },
      {
        id: '7-2-2-q5',
        question: 'In the novel "Omenụkọ", what grave crime forced the protagonist Omenụkọ to flee his hometown into exile?',
        options: [
          'Stealing yams from the village shrine',
          'Selling his own young apprentices into slavery after losing his goods on a collapsed bridge',
          'Refusing to marry',
          'Breaking a drum during New Yam',
        ],
        correctIndex: 1,
        explanation: 'Desperate after losing his wares in a river, Omenụkọ sold his apprentices—forcing years of exile before painful atonement.',
      },
      {
        id: '7-2-2-q6',
        question: 'What is "Nchịkọta" in Igbo language examinations?',
        options: [
          'Writing a long poem with 10 stanzas',
          'Summary writing—extracting main points concisely in clear sentences without minor examples',
          'Copying out every proverb verbatim',
          'Translating into French',
        ],
        correctIndex: 1,
        explanation: 'Nchịkọta tests your ability to distil main arguments cleanly and concisely.',
      },
      {
        id: '7-2-2-q7',
        question: 'Which acclaimed Igbo novelist authored "Isi Akwụ Dara N’Ala" and "Ụkpana Okpoko Buuru"?',
        options: ['Pita Nwana', 'Tony Ubesie', 'Chinua Achebe', 'Nnamdi Azikiwe'],
        correctIndex: 1,
        explanation: 'Tony Ubesie is celebrated as one of modern Igbo prose’s finest masters.',
      },
      {
        id: '7-2-2-q8',
        question: 'When answering a comprehension question about a figurative idiom in a passage, what should you avoid?',
        options: [
          'Giving the direct plain meaning',
          'Quoting back the exact same metaphor/idiom without unpacking what it actually means',
          'Using complete Standard Igbo sentences',
          'Checking context clues in adjacent lines',
        ],
        correctIndex: 1,
        explanation: 'Explaining a figure of speech requires translating its hidden literal point clearly.',
      },
    ],
  },
  {
    topicId: '7-2-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Ilu (Igbo Proverbs)',
        definition:
          'Concise, witty, time-tested philosophical sayings drawn from nature, animals, farming, and community wisdom—famously described by Chinua Achebe as "the palm oil with which words are eaten" ("Ilu bụ mmanụ ndị Igbo ji eri okwu").',
      },
      {
        term: 'Akpaalaokwu (Idioms)',
        definition:
          'Fixed metaphorical phrases whose collective meaning cannot be deduced literally from their individual words (e.g., "ịta arụ" = to plot evil / bear grudge, "ime anya mmiri" = to mourn, "ịkụ aka n’obi" = to boast / assure bravely).',
      },
      {
        term: 'Atụmatụ Okwu (Figures of Speech: Myiri, Mburu, Mmemmadụ, Egbe Okwu)',
        definition:
          'Stylistic ornamentations enriching Igbo discourse: Myiri (Simile using "dị ka" / "ka"), Mburu (Metaphor direct identification), Mmemmadụ (Personification giving human acts to nature), and Egbe Okwu / Nkwughachi.',
      },
    ],
    bigIdea:
      'Think of a debate in an Igbo village square: one speaker shouts dry plain facts ("Listen, let us unite because teamwork works!"). Nobody blinks. Then an elder clears his throat and drops ONE proverb: "Aka nri kwọọ aka ekpe, aka ekpe akwọọ aka nri" (When the right hand washes the left hand, the left washes the right, and both become clean!). Boom—everyone nods! Master both the proverb’s exact wording AND the exact life lesson behind it.',
    sections: [
      {
        title: '1. Essential WAEC/JAMB Igbo Proverbs & Their True Meanings',
        paragraphs: [
          'Study these high-frequency Igbo proverbs grouped by moral theme:',
        ],
        table: {
          headers: ['Igbo Proverb (Ilu)', 'Literal Sense', 'Moral / Practical Lesson (Nkọwa)'],
          rows: [
            ['Aka nri kwọọ aka ekpe, aka ekpe akwọọ aka nri.', 'Right hand washes left hand; left washes right', 'Mutual cooperation / reciprocity makes everyone clean and successful'],
            ['Otu osisi anaghị eme ọhịa.', 'One single tree does not make a forest', 'Unity & teamwork—no individual succeeds entirely alone'],
            ['Ebe onye bi ka ọ na-awachi.', 'Where a person lives, there they repair/protect', 'Look after and invest in your own home, school, or community'],
            ['Nwata kwọchaa aka, o soro okenye rie nri.', 'When a child washes hands clean, they eat with elders', 'Humility, diligence & merit earn adult respect and opportunity regardless of age'],
            ['Nwaanyị muta ite ofe mmiri mmiri, di ya amụta ịpị ụtara aka.', 'If a wife learns to make watery soup, husband learns to pinch small fufu', 'Adaptability—when circumstances tighten, adjust your lifestyle wisely'],
            ['Agwọ otu onye hụrụ na-aghọ eke.', 'A snake seen by only one person turns into a giant python', 'Eye-witness exaggeration; verify claims with independent witnesses'],
          ],
        },
      },
      {
        title: '2. Akpaalaokwu (Idioms) & Atụmatụ Okwu (Figures of Speech)',
        paragraphs: [
          'Distinguish Proverbs (full self-contained wise sentences) from Idioms (phrases embedded inside verbs) and Figures of Speech:',
        ],
        bullets: [
          {
            label: 'Common Igbo Akpaalaokwu (Idioms)',
            detail: '"ịgbá ákà n’obi" (be confident/boast); "ịkpụ íwú n’ọnụ" (keep silence/refuse to leak); "ịtụ n’anya" (amaze); "ọbara ịkpụ ọkụ" (hot-tempered); "ịhụ n’anya" (love deeply); "ịrụ áká n’àlà" (point accusation / work hard depending on context).',
          },
          {
            label: 'Myiri (Simile) vs Mburu (Metaphor)',
            detail: 'Myiri uses comparison marker "dị ka" or "ka": "Ọ dị ọcha dị ka ugo" (As clean/white as the eagle). Mburu equates directly without "dị ka": "Chike bụ agụ" (Chike is a leopard = fearless warrior!).',
          },
          {
            label: 'Mmemmadụ (Personification) & Egwu/Ikwughachi',
            detail: 'Mmemmadụ gives human traits to non-humans: "Ọnwa na-amụmụ ọnụ ọchị" (The moon is smiling); "Agụụ gbara ya mkpu" (Hunger shouted at him).',
          },
        ],
      },
      {
        title: '3. How to Distinguish Ilu (Proverb) from Akpaalaokwu (Idiom)',
        paragraphs: [
          'WAEC Section C regularly places both side by side asking which is which:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Ilu (Complete Philosophical Sentence) vs Akpaalaokwu (Metaphorical Verb Phrase)!',
          body: '• ILU stands alone as a complete wise statement with cultural truth ("Onye ndidi na-eri azụ ukpo" = The patient person eats the hook-caught fish).\n• AKPAALAOKWU usually starts with an infinitive verb phrase ("ị- / i-") needing a subject to make a full sentence ("ịba mba" = scold, "ịgba mbọ" = strive hard, "ịtọ ụtọ" = be sweet/pleasant)!',
        },
      },
    ],
    examTraps: [
      '"Myiri" (Simile) ALWAYS contains an explicit comparison word like "dị ka" or "ka" ("dị ka agụ"); remove "dị ka" ("Ọ bụ agụ") and it immediately becomes "Mburu" (Metaphor).',
      'Never confuse "Otu osisi anaghị eme ọhịa" (unity/teamwork) with "Agwọ otu onye hụrụ na-aghọ eke" (exaggeration of unverified solitary claims).',
      'Traditional Igbo oratory respects elders when quoting proverbs—often introduced by formulas like "Ndị Igbo sịrị..." (The Igbo say...).',
    ],
    recap: [
      'Ilu (proverbs) condense collective Igbo wisdom, etiquette, caution, and ethics into memorable statements.',
      'Akpaalaokwu (idioms) express non-literal verb meanings woven naturally into speech.',
      'Key figures of speech (Atụmatụ Okwu) include Myiri (simile), Mburu (metaphor), and Mmemmadụ (personification).',
      'Mastering literal imagery versus moral meaning unlocks both objective MCQs and Igbo essay richness.',
    ],
    quiz: [
      {
        id: '7-2-3-q1',
        question: 'What core social lesson does the famous Igbo proverb "Aka nri kwọọ aka ekpe, aka ekpe akwọọ aka nri" teach?',
        options: [
          'Left-handed people wash faster',
          'Mutual cooperation and helping one another benefits everyone involved',
          'Never shake hands after meals',
          'Elders should work alone',
        ],
        correctIndex: 1,
        explanation: 'Just as right and left hands wash each other clean, mutual interdependence builds community prosperity.',
      },
      {
        id: '7-2-3-q2',
        question: 'Identify the figure of speech (Atụmatụ okwu) in: "Chike dị ike dị ka ọdụm" (Chike is strong like a lion).',
        options: [
          'Mburu (Metaphor)',
          'Myiri (Simile)',
          'Mmemmadụ (Personification)',
          'Ajụjụ nzaghachi (Rhetorical question)',
        ],
        correctIndex: 1,
        explanation: 'Because explicit comparison marker "dị ka" ("like") appears, it is Myiri (Simile).',
      },
      {
        id: '7-2-3-q3',
        question: 'Which proverb praises a respectful, hardworking young person who earns honour among elders?',
        options: [
          'Agwọ otu onye hụrụ na-aghọ eke.',
          'Nwata kwọchaa aka, o soro okenye rie nri.',
          'Otu osisi anaghị eme ọhịa.',
          'Ebe onye bi ka ọ na-awachi.',
        ],
        correctIndex: 1,
        explanation: '"When a child washes their hands clean, they dine with elders"—good conduct opens honour beyond one’s age.',
      },
      {
        id: '7-2-3-q4',
        question: 'What is "Mmemmadụ" (Personification) in Igbo stylistics?',
        options: [
          'Using "dị ka" to compare two animals',
          'Attributing human actions, speech, or feelings to non-human objects or forces (e.g., "Ọnwa na-amụmụ ọnụ ọchị")',
          'Repeating every verb twice',
          'Borrowing English nouns',
        ],
        correctIndex: 1,
        explanation: 'Mmemmadụ literally means "making into a human" (personifying moon, wind, hunger, trees).',
      },
      {
        id: '7-2-3-q5',
        question: 'Which Igbo proverb warns against exaggerating unverified reports witnessed by only one person?',
        options: [
          'Agwọ otu onye hụrụ na-aghọ eke.',
          'Aka nri kwọọ aka ekpe.',
          'Gidigidi bụ ugwu eze.',
          'Igwe bụ ike.',
        ],
        correctIndex: 0,
        explanation: '"A snake seen by just one person turns into a python"—without corroboration, tales grow wild.',
      },
      {
        id: '7-2-3-q6',
        question: 'How does an Igbo Idiom (Akpaalaokwu) typically differ in structure from an Igbo Proverb (Ilu)?',
        options: [
          'An idiom is usually a phrasal/verbal expression needing a subject to form a sentence, whereas a proverb is a complete standalone philosophical saying',
          'Idioms exist only in poetry',
          'Proverbs contain zero nouns',
          'Idioms are always in English',
        ],
        correctIndex: 0,
        explanation: 'Akpaalaokwu like "ịgba mbọ" or "ịta arụ" function inside clauses, while Ilu stand complete as timeless wisdom.',
      },
      {
        id: '7-2-3-q7',
        question: 'What is the figurative meaning of the Igbo metaphor (Mburu) "Nna m bụ akwụkwọ ndụ m"?',
        options: [
          'My father sells paper in the market',
          'My father is my living textbook / source of guidance and wisdom',
          'My father is a green leaf literally',
          'My father refuses to read',
        ],
        correctIndex: 1,
        explanation: 'Equating a parent directly with "my living book" without "dị ka" creates Mburu (Metaphor) meaning lifelong mentor.',
      },
      {
        id: '7-2-3-q8',
        question: 'What lesson does "Ebe onye bi ka ọ na-awachi" convey to citizens and students?',
        options: [
          'Move houses every six months',
          'Care for, mend, and protect the place where you live or work rather than destroying it',
          'Only elders should sweep streets',
          'Avoid repairing broken roofs',
        ],
        correctIndex: 1,
        explanation: '"Where one dwells, there one patches/maintains"—urging civic care for one’s own home and community.',
      },
    ],
  },
  {
    topicId: '7-2-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Akụkọ Ifo (Igbo Folktales)',
        definition:
          'Traditional oral stories told mainly in the evenings around moonlight (Egwu ọnwa) by elders or older siblings to entertain children while teaching social morality, caution, obedience, and consequences of greed.',
      },
      {
        term: 'Mbe / Nnabe (Tortoise — The Trickster Archetype)',
        definition:
          'The most famous recurring animal character in Igbo folktales: small, slow, yet clever/cunning—outwitting giant animals like Agu (Leopard) or Enyi (Elephant), though frequently undone at the end by his own greed or pride!',
      },
      {
        term: 'Abụ Ifo na Nkọwa Omume (Call-and-Response Folktale Songs & Moral)',
        definition:
          'Musical refrains woven directly into storytelling where the narrator sings a lead line and the listening audience chants the chorus (e.g. "Tụm-bọọm / Nzọgbu..."), anchoring suspense and concluding with an explicit moral ("Ihe akụkọ a na-akụzi...").',
      },
    ],
    bigIdea:
      'Imagine sitting outdoors under bright village moonlight before TV or smartphones existed! How did Igbo ancestors keep kids laughing while teaching them NOT to be greedy, envious, or rude to elders? Through Akụkọ Ifo! Notice the classic formula: it opens ("Chaa chaa Igbo!" → "Chaa!"), stars talking animals—usually cunning Mbe (Tortoise) whose clever tricks backfire when greed takes over—features lively call-and-response songs, and finishes with one crystal-clear moral!',
    sections: [
      {
        title: '1. Structure, Opening Formulas & Types of Akụkọ Ifo',
        paragraphs: [
          'Every traditional Igbo folktale follows recognizable oral performance conventions:',
        ],
        table: {
          headers: ['Stage / Type', 'Igbo Performance Feature', 'Purpose & Example'],
          rows: [
            ['Opening Call & Response', '"Orere / Chaa chaa Igbo!" → Audience: "Chaa!" or "Chakpii!" → "Wooo!"', 'Captures moonlight audience focus and marks transition into story world'],
            ['Animal Trickster Tales (Akụkọ Mbe)', 'Mbe (Tortoise), Agụ (Leopard), Enyi (Elephant), Nza (Wren)', 'Shows wit overcoming brute force—yet warns against greed (e.g., Mbe & sky feast "All of you"!)'],
            ['Aetiological ("Why") Tales', 'Explains natural origins (Why Tortoise has a cracked shell; Why Sky rose far away)', 'Connects everyday natural observations to moral behaviour'],
            ['Moral / Ghost / Orphan Tales', 'Stepmother mistreating orphan; disobedient child meeting spirits (Mmụọ)', 'Teaches fairness to orphans, obedience to parents, and kindness to strangers'],
            ['Closing Moral Tag', '"Ụmụ m, ihe akụkọ a na-akụzi bụ..."', 'Explicitly applies the tale’s lesson to daily village/family conduct'],
          ],
        },
      },
      {
        title: '2. Classic Folktale Lesson: Why Mbe’s Shell Is Cracked!',
        paragraphs: [
          'Recall the famous moral pattern in the sky-feast folktale frequently referenced in WAEC:',
        ],
        bullets: [
          {
            label: 'Clever Trick ("All of You")',
            detail: 'Mbe borrowed feathers from birds to fly to a sky feast, renamed himself "Unu Niile" (All of You), and ate the best food alone when hosts told guests "This food is for Unu Niile!"',
          },
          {
            label: 'Just Consequence (Broken Trust & Shell)',
            detail: 'Furious birds plucked back their feathers! Mbe jumped onto hard stones below (after Parrot mischievously swapped soft leaves), cracking his shell forever—teaching that selfishness destroys friendships and eventually traps the trickster!',
          },
          {
            label: 'Functions of Akụkọ Ifo in Traditional Society',
            detail: '1) Moral education (Nkụzi omume ọma); 2) Entertainment & relaxation after farmwork (Ntụrụndụ); 3) Language/listening fluency & musical training; 4) Cultural preservation.',
          },
        ],
      },
      {
        title: '3. Remember Why Akụkọ Ifo Was Told at NIGHT (Abalị), Not Daytime!',
        paragraphs: [
          'Traditional etiquette placed strict timing rules around storytelling:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Why Moonlight Evening Only?',
          body: '• Elders discouraged telling Akụkọ Ifo during bright daytime because daylight belonged to serious farming, trading, and chores—storytelling at night after dinner rewarded hard daily labour and prevented children from neglecting farm/house duties!',
        },
      },
    ],
    examTraps: [
      'The Tortoise (Mbe / Nnabe)—NOT the Hare or Spider (Spider/Ananse belongs primarily to Akan/Ghanaian tales!)—is the central trickster hero of Igbo Akụkọ Ifo.',
      'Audience participation is NOT passive: listeners respond to the opening cue ("Chakpii!" → "Wooo!") and sing the repeated chorus in Abụ Ifo.',
      'Even when Mbe wins clever victories early in a story, his greed or betrayal usually brings poetic justice by the conclusion.',
    ],
    recap: [
      'Akụkọ Ifo are oral Igbo folktales told mainly during evening moonlight to teach morals and entertain.',
      'Performances feature traditional call-and-response openings, songs (Abụ Ifo), animal/human/spirit characters, and explicit moral endings.',
      'Mbe (Tortoise) embodies cunning intelligence yet repeatedly suffers from excessive greed.',
      'Folktales socialize children in honesty, hospitality, obedience, fairness to orphans, and community harmony.',
    ],
    quiz: [
      {
        id: '7-2-4-q1',
        question: 'Which animal serves as the most famous recurring trickster character in traditional Igbo folktales (Akụkọ Ifo)?',
        options: [
          'Ananse (Spider)',
          'Mbe / Nnabe (Tortoise)',
          'Agụiyi (Crocodile)',
          'Atụ (Buffalo)',
        ],
        correctIndex: 1,
        explanation: 'Mbe (Tortoise) dominates Igbo trickster folklore—cunning, persuasive, yet often punished for greed.',
      },
      {
        id: '7-2-4-q2',
        question: 'Why did Igbo tradition reserve Akụkọ Ifo storytelling primarily for the evening / moonlight hours (Egwu ọnwa)?',
        options: [
          'Because Tortoise only wakes up at midnight',
          'So daytime hours stayed dedicated to farming, trade, and chores, leaving evening for rest, bonding, and moral instruction',
          'Because sunlight erased voices',
          'Only elders could walk in daylight',
        ],
        correctIndex: 1,
        explanation: 'Restricting folktales to evening prevented daytime laziness and built warm post-work family bonding.',
      },
      {
        id: '7-2-4-q3',
        question: 'In the classic Igbo folktale where Mbe flies with birds to a feast in the sky and adopts the name "Unu Niile" (All of You), what moral lesson does his cracked shell teach?',
        options: [
          'Birds cannot fly high',
          'Selfish greed and betraying trusting friends eventually leads to painful downfall',
          'Never eat sky food',
          'Parrots are stronger than eagles',
        ],
        correctIndex: 1,
        explanation: 'Mbe’s deceitful monopoly of the feast provoked the birds to reclaim their feathers, causing his disastrous fall.',
      },
      {
        id: '7-2-4-q4',
        question: 'What is the role of the chorus song (Abụ Ifo) woven inside an Igbo folktale performance?',
        options: [
          'To confuse listeners so they forget the story',
          'To engage audience participation, heighten emotion/suspense, and reinforce the tale’s theme memorably',
          'To end the story immediately',
          'To replace spoken Igbo entirely',
        ],
        correctIndex: 1,
        explanation: 'Call-and-response songs turn listeners into active co-performers and anchor key emotional moments.',
      },
      {
        id: '7-2-4-q5',
        question: 'What type of Akụkọ Ifo explains natural phenomena—such as whyTortoise’s shell looks patched or why mosquitoes buzz near ears?',
        options: [
          'Aetiological ("Why" / Origin) tale',
          'Modern newspaper report',
          'Formal business letter',
          'Market price list',
        ],
        correctIndex: 0,
        explanation: 'Origin/aetiological tales link imaginative explanations of nature with moral lessons.',
      },
      {
        id: '7-2-4-q6',
        question: 'When the storyteller shouts the traditional opening call "Chakpii!" (or "Chaa chaa Igbo!"), how does the audience respond?',
        options: [
          'Total silence',
          'By shouting back energetically ("Wooo!" or "Chaa!") to signal readiness',
          'By walking home',
          'By clapping once only',
        ],
        correctIndex: 1,
        explanation: 'Interactive cues summon full communal attention before the narrative begins.',
      },
      {
        id: '7-2-4-q7',
        question: 'Which social vice is MOST frequently punished in orphan/stepmother folktales in Igbo tradition?',
        options: [
          'Generosity to travellers',
          'Wickedness, jealousy, and unjust mistreatment of motherless or weak children',
          'Early rising for farmwork',
          'Weaving mats',
        ],
        correctIndex: 1,
        explanation: 'Igbo folklore consistently rewards patient, kind orphans while exposing cruel stepmothers or greedy rivals.',
      },
      {
        id: '7-2-4-q8',
        question: 'Which educational benefit do children gain directly from listening to Akụkọ Ifo?',
        options: [
          'Only mathematical calculus',
          'Moral values, listening comprehension, rich Igbo vocabulary/proverbs, and creative imagination',
          'Forgetting traditional culture',
          'Learning European geography',
        ],
        correctIndex: 1,
        explanation: 'Folktales served as traditional society’s primary moral classroom and language studio.',
      },
    ],
  },
];
