import { LessonEnrichment } from './chemEnrichSs1';

export const IGBO_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '7-2-0': {
    extraMinutes: 5,
    definitions: [
      {
        term: 'Mgbatị Ngwaa (Extensional Suffixes)',
        definition: 'Meaning-adding suffixes attached directly to an Igbo verb root to express direction, benefit, repetition, or completeness (e.g. `-ba`, `-pụ`, `-rị`, `-kwu`, `-gbu`, `-ta`).',
      },
    ],
    sections: [
      {
        title: '4. Complete Igbo Verb Tense, Aspect & Negation Matrix (Ngwaa)',
        paragraphs: [
          'Every Igbo verb conjugates strictly by **vowel harmony**! Master the **six core tenses/aspects** tested every year: Simple Past (**`-rV`**, copying the root vowel: *ri → riri*, *zụ → zụrụ*, *gba → gbara*), Present Progressive (**`na-` + participle**), Future (**`ga-` + participle**), Perfective (**`-la` / `-go`**, *eriela / agala*), Imperative (**`-a/-e`**, *bịa! / rie!*), and Negative (**`-ghị` / `-ghị̀`**, *erighị / agaghị*).',
        ],
        equation: 'Past = Root + rV | Prog = na- + a/e-Root | Fut = ga- + a/e-Root | Perf = a/e-Root + la/go | Neg = a/e-Root + ghị',
        table: {
          headers: ['Tense / Aspect', 'Light Verb: `zụ` (buy)', 'Heavy Verb: `ri` (eat)'],
          rows: [
            ['Infinitive (To + V)', '**ịzụ**', '**iri**'],
            ['Simple Past (`-rV`)', '**zụrụ** (bought)', '**riri** (ate)'],
            ['Progressive (`na-`)', '**na-azụ** (is buying)', '**na-eri** (is eating)'],
            ['Future (`ga-`)', '**ga-azụ** (will buy)', '**ga-eri** (will eat)'],
            ['Perfective (`-la`)', '**azụla** (has bought)', '**eriela** (has eaten)'],
            ['Negative (`-ghị`)', '**azụghị** (did not buy)', '**erighị** (did not eat)'],
            ['Future Negative', '**agaghị azụ** (will not buy)', '**agaghị eri** (will not eat)'],
          ],
        },
      },
      {
        title: '5. Worked Verb-Conjugation & `Nọ` vs `Dị` Exam Scheme',
        paragraphs: [
          'Never confuse the two Igbo equivalents of English “to be (located/state)”: **`nọ`** is strictly for **animate beings** (humans & animals: *Ada nọ n’ụlọ*), while **`dị`** is for **inanimate objects, qualities & states** (*Akwụkwọ dị n’elu tebụl*; *Ọ dị mma*), and **`bụ`** is for **identity/equative sentences** (*Obi bụ dọkịta*).',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Verb Transformation Walkthrough',
          body: 'Prompt: Convert “Nne m **siri** nri” (My mother cooked food) into 4 forms:\n1. **Progressive**: Nne m **na-esi** nri. (heavy `i` → prefix `e-`!)\n2. **Future**: Nne m **ga-esi** nri.\n3. **Perfective**: Nne m **esiela** nri.\n4. **Past Negative**: Nne m **esighị** nri.\n\nChoose `nọ`, `dị`, or `bụ`:\n• Nwoke ahụ ___ n’ọba (man = animate) → **nọ**\n• Oche ahụ ___ n’ime ụlọ (chair = inanimate) → **dị**\n• Emeka ___ onye nkụzi (identity) → **bụ**.',
        },
      },
    ],
    examTraps: [
      'In the simple past **`-rV` suffix**, copy the **exact stem vowel**: `ga → gara`, `zụ → zụrụ`, `de → dere`, `gbu → gburu`, `pụ → pụrụ` — never add a random `-ri` to light verbs!',
    ],
  },
  '7-2-1': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. WAEC Paper 2 Translation Scheme (Ntụgharị: English ↔ Igbo)',
        paragraphs: [
          'Translation carries heavy Paper 2 marks and rewards **meaning-accurate idiomatic phrasing (*ntụgharị nghọta*)**, NOT robotic word-for-word rendering (*ntụgharị mkpụrụokwu*). Key structural shifts: **adjectives & possessives follow the noun** in Igbo (*a tall man* → *nwoke ogologo* / *nnukwu nwoke* for *nnukwu*); **tenses follow `-rV`/`na-`/`ga-`**; **idioms translate into equivalent cultural idioms**, not literal words!',
        ],
        equation: 'Good Translation = Right Tense + Right Word Order (N + Adj/Poss) + Cultural Idiom + Clean SPILC Spelling',
        table: {
          headers: ['English Expression', '✗ Literal (Wrong)', '✓ Natural Standard Igbo'],
          rows: [
            ['He kicked the bucket', 'Ọ gbàrà bọket ụkwụ', '**Ọ nwụrụ** (or *ọ kwụsịrị ume*)'],
            ['What is your name?', 'Gịnị bụ gị aha?', '**Kedu aha gị? / Gịnị bụ aha gị?**'],
            ['She is at school', 'Ọ dị n’ụlọakwụkwọ', '**Ọ nọ n’ụlọakwụkwọ** (`nọ` for human!)'],
            ['My elder brother', 'M nnukwu nwanne nwoke', '**Nwanne m nwoke nke tọrọ m / nwanne m nwoke okenye**'],
          ],
        },
      },
      {
        title: '5. Worked Bilingual Translation Passage (WAEC Style)',
        paragraphs: [
          'Always check **pronoun consistency** and **proper nouns/dates** during translation — never alter names of people, towns, or numbers!',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Marking Scheme: Sentence-by-Sentence Translation',
          body: 'English: “Education is the key to success in the modern world. Every young student should work hard and respect elders.”\n\nStep 1 (Break into clauses & check register):\n• “Education is the key to success” → **Agụmakwụkwọ bụ mkpịsịugodo nke ihe ịga nke ọma** (or *mmụta bụ isi nke ihe ịga nke ọma*).\n• “in the modern world” → **n’ụwa nke oge a**.\n• “Every young student should work hard” → **Nwa akwụkwọ ọ bụla kwesịrị ịrụsi ọrụ ike** (or *ịgụsi akwụkwọ ike*).\n• “and respect elders” → **ma na-asọpụrụ ndị okenye**.\n\nComplete Translation:\n**“Agụmakwụkwọ bụ mkpịsịugodo ihe ịga nke ọma n’ụwa nke oge a. Nwa akwụkwọ ọ bụla kwesịrị ịrụsi ọrụ ike ma na-asọpụrụ ndị okenye.”**',
        },
      },
    ],
    examTraps: [
      'A few special adjectives like **`nnukwu`** (big/great) and **`ezi`** (good/true) precede the noun (*nnukwu ụlọ*, *ezi mmadụ*), while most others (`ọcha`, `ojii`, `ọhụrụ`, `ogologo`) follow the noun (*uwe ọcha*, *ụgbọ ọhụrụ*)!',
    ],
  },
  '7-2-2': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Landmark Igbo Written Literature (Agụmagụ Ederede) & Prose Elements',
        paragraphs: [
          'JAMB and WAEC Igbo Literature frequently test **pioneering written Igbo novels, authors, and publication years** alongside standard prose analysis terms (*atụmatụ ọrụ* = plot, *isiokwu* = theme, *agwa/onye n’akụkọ* = character, *ebe na oge* = setting, *ụdị okwu/asụsụ* = style/diction).',
        ],
        equation: 'Omenụkọ (Pita Nwana, 1933 — 1st Igbo novel!) | Ije Odumodu Jere (L. Bell-Gam, 1963) | Mbediogu (F.C. Ogbalu)',
        table: {
          headers: ['Key Prose Term (Igbo)', 'English Equivalent', 'Exam Analysis Tip'],
          rows: [
            ['**Isiokwu**', 'Theme / Central Idea', 'Core message (e.g. greed, patience, respect for elders)'],
            ['**Agwa / Ọgwụgwụ agwa**', 'Character / Characterisation', 'Distinguish protagonist (*agwa isi*) from antagonist (*agwa mgbochi*)'],
            ['**Ebe na Oge**', 'Setting', 'Both place (*ebe*: village/market) and era (*oge*: pre-colonial/modern)'],
            ['**Ọmụmụ Aghọtaazaa**', 'Comprehension Passage', 'Answer in complete Standard Igbo sentences — never lift blindly!'],
          ],
        },
      },
      {
        title: '5. Worked Aghọtaazaa (Comprehension) Strategy & Marking Guide',
        paragraphs: [
          'Follow a disciplined **4-step Aghọtaazaa checklist**: (1) read the questions FIRST, (2) read the passage twice checking tone and idioms, (3) paraphrase answers in clean Standard Igbo with exact SPILC diacritics, and (4) match grammatical form on word-replacement items (*nnọchianya okwu*).',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Aghọtaazaa Scheme Walkthrough',
          body: 'Sample Prompt: “Kedu ihe kpatara ndị obodo ji gbanye Obi akwụkwọ?” (Why did the community reward Obi?)\n✗ Weak (lifted fragment): “n’ihi na Obi kwụọ ọtọ” (missing verb / incomplete).\n✓ Full-Mark Answer: **“Ndị obodo gbanyere Obi akwụkwọ n’ihi na ọ rụrụ ọrụ ya n’eziokwu ma nyere ndị ogbenye aka.”** (Complete sentence + exact tone/reason + clean `n’eziokwu` spelling!).\n\nLandmark Literature Recall:\n• **Pita Nwana** wrote ***Omenụkọ* (1933)** — the very first published Igbo novel (won the 1933 International African Institute prize!).\n• **F. C. Ogbalu** pioneered SPILC & *Mbediogu* folktale collections.',
        },
      },
    ],
    examTraps: [
      'Do NOT attribute *Omenụkọ* to Chinua Achebe or F.C. Ogbalu — it was written by **Pita Nwana (1933)**!',
    ],
  },
  '7-2-3': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. High-Yield WAEC/JAMB Igbo Proverbs (Ilu), Idioms & Figures of Speech',
        paragraphs: [
          'Chinua Achebe famously called proverbs **“the palm oil with which words are eaten”** (*“Ilu bụ mmanụ e ji eri okwu”*). Examiners test **two exact tasks**: (1) completing half-printed proverbs and explaining their **moral lesson (*nkuzi*)**, and (2) distinguishing **`Ilu`** (complete wise proverb), **`Akpaalaokwu`** (fixed idiom whose meaning is non-literal), and **`Atụmatụ Okwu`** (figures of speech: *myirị* = simile, *mbụrụ* = metaphor, *mmetụ mmadụ* = personification, *ekwukwu* = hyperbole, *ngọrọ* = irony).',
        ],
        equation: 'Myirị (Simile: “dị ka”) | Mbụrụ (Metaphor: direct “bụ”) | Mmetụ Mmadụ (Personification) | Ekwukwu (Hyperbole)',
        table: {
          headers: ['Essential Igbo Proverb (Ilu)', 'Literal / Exact Meaning & Exam Lesson'],
          rows: [
            ['**Onye aghụghọ nwụọ, onye aghụghọ elie ya**', 'When a trickster dies, another trickster buries him — evil/deceit meets its match!'],
            ['**Otu osisi anaghị eme ọhịa**', 'One tree does not make a forest — teamwork/unity is essential (*igwe bụ ike*).'],
            ['**Ebe onye bi ka ọ na-awachi**', 'Where one lives, one protects/maintains — protect your own community/workplace.'],
            ['**Nnọkọ kọọ nwata, ya aṅụrịa**', 'Wait/patience wins — also: *Aka nri kwọọ aka ekpe, aka ekpe akwọọ aka nri* (mutual help!).'],
            ['**Chịkọta ezi na ụlọ** / **Ụkwa ruo oge ya, ọ daa**', 'When a breadfruit is ripe, it falls — everything happens in its appointed time!'],
          ],
        },
      },
      {
        title: '5. Worked Distinction Scheme: Ilu vs Akpaalaokwu vs Atụmatụ Okwu',
        paragraphs: [
          'Always test whether the phrase expresses a **complete moral principle** (*Ilu*) versus a **short figurative phrase** functioning like a verb/noun (*Akpaalaokwu*).',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Exam Identification Drill',
          body: 'Classify each expression:\n1. **“Iri aka azụ”** (to eat the back hand = take a bribe) → **Akpaalaokwu** (idiom — non-literal verb phrase).\n2. **“Ọ nwụrụ mgbe ebe ahụ na-esi ísì”** / **“Ịkwọ aka n’ọbara”** (wash hands in blood = commit murder) → **Akpaalaokwu**.\n3. **“Egbe bere ugo bere, nke sị ibe ya ebela nku kwaa ya”** → **Ilu** (proverb teaching live-and-let-live fairness!).\n4. **“Nwaanyi ahụ mara mma dị ka ugo”** → **Myirị** (simile — uses `dị ka`!).\n5. **“Obi bụ agụ”** (Obi is a lion) → **Mbụrụ** (metaphor — direct identification!).',
        },
      },
    ],
    examTraps: [
      'If an expression contains **`dị ka` (“like / as”)**, it is ALWAYS **`Myirị` (Simile)** — without `dị ka`, a direct comparison (`Obi bụ agụ`) is **`Mbụrụ` (Metaphor)**!',
    ],
  },
  '7-2-4': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Complete Anatomy & Types of Akụkọ Ifo (Igbo Oral Folktales)',
        paragraphs: [
          'Every traditional **Akụkọ Ifo** follows a dramatic **4-stage oral structure**: (1) **Opening Call & Response** (*“Otụ mgbe eruo…” / “Chakpii!” → “Waa!”*), (2) **Complication / Conflict** (often involving cunning **Mbe** the tortoise, **Agụ** the leopard, **Enyi** the elephant, or wicked co-wives/orphans), (3) **Moral Climax & Song (*egwu ifo*)**, and (4) **Closing Moral Formula** (*“Nke a na-akụzi na…”*). Folktales were told **at night (*abalị*)** after dinner so daytime farm work wouldn’t suffer!',
        ],
        equation: 'Call (“Chakpii!” → “Waa!”) → Setting/Conflict → Song (Egwu Ifo) → Resolution → Moral Lesson (Nkuzi)',
        table: {
          headers: ['Type of Akụkọ Ifo', 'Main Characters', 'Core Social Purpose'],
          rows: [
            ['**Ifo Ụmụanụmanụ** (Animal Fables)', 'Mbe (tortoise), Agụ, Enyi, Ọkụkọ', 'Satirise greed, arrogance & deceit safely through animals'],
            ['**Ifo Mmadụ na Mmụọ** (Human & Spirit)', 'Orphans (*nwa ogbenye*), ghosts, wicked stepmothers', 'Teach kindness, obedience & justice against oppression'],
            ['**Ifo Ihe Mere Eme** (Aetiological / Origin)', 'Why sky is far, why tortoise shell is cracked', 'Explain natural features & customs memorably'],
          ],
        },
      },
      {
        title: '5. Worked Folktale Essay Scheme: Moral & Cultural Significance',
        paragraphs: [
          'WAEC essays ask you to **narrate one folktale** AND state **4–5 educational/moral lessons** it teaches Igbo children.',
        ],
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Akụkọ Ifo Functions (15 Marks)',
          body: 'Key Functions / Lessons (award 2–3 marks per developed point):\n1. **Moral education (*nkuzi omume*)**: Condemns greed, theft, laziness, jealousy, and disobedience (e.g. Mbe falling from the sky and cracking his shell!).\n2. **Entertainment & relaxation (*ntụrụndụ*)**: Unites family around moonlight fires after hard farm labour.\n3. **Language & singing fluency**: Children master rich idioms, rhythm, and call-and-response *egwu ifo*.\n4. **Memory & creativity**: Sharpens listening skills and public storytelling confidence.\n5. **Preserving worldview**: Passes cultural taboos and respect for *Chi* and ancestors across generations.',
        },
      },
    ],
    examTraps: [
      'Do NOT confuse **`Akụkọ Ifo`** (fictional moral folktale, often starring animals/spirits) with **`Akụkọ Ala` / `Akụkọ Mgbe Ochie`** (historical legend/myth explaining a real town’s origin and ancestors)!',
    ],
  },
};
