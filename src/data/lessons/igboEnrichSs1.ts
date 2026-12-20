import { LessonEnrichment } from './chemEnrichSs1';

export const IGBO_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '7-1-0': {
    extraMinutes: 5,
    definitions: [
      {
        term: 'Ụdaelu / Ụdaala / Ụda Nsụda',
        definition: 'The three Igbo tone levels: High tone (´ — ụdaelu), Low tone (` — ụdaala), and Downstep tone (ˉ — ụda nsụda, slightly lower than a preceding high tone).',
      },
      {
        term: 'Ebe Akpọpụta (Place of Articulation)',
        definition: 'The exact point in the vocal tract where airflow is blocked or narrowed to form a consonant (e.g. egbugbere ọnụ — bilabial, eze na egbugbere — labiodental, akpịrị — velar/glottal).',
      },
    ],
    sections: [
      {
        title: '4. Tone-Marking Minimal Pairs & Igbo Speech-Organ Classification',
        paragraphs: [
          'Igbo is a **tonal language (*asụsụ ụda*)** — changing the pitch of a syllable changes the entire meaning of a word even when the letters are identical! WAEC/JAMB routinely tests classic minimal pairs (*okwu yiri onwe ha*) and expects you to mark tones accurately (**´** High, **`** Low, **ˉ** Downstep). Remember: **syllabic nasals (`m`, `n`) ALSO carry tone marks** when they form their own syllable (e.g. **ńné** = mother, **ḿbè** = tortoise, **ńdụ̀** = life)!',
        ],
        equation: 'ákwá (cry, H–H) | ákwà (cloth, H–L) | àkwá (egg, L–H) | àkwà (bed/bridge, L–L)',
        table: {
          headers: ['Word (Same Letters)', 'Tone Pattern', 'Exact English Meaning'],
          rows: [
            ['ísí / ísì / ìsì', 'H–H / H–L / L–L', '**ísí** (head) / **ísì** (smell/odour) / **ìsì** (blindness)'],
            ['òké / òkè / ókè', 'L–H / L–L / H–L', '**òké** (rat) / **òkè** (share/portion) / **ókè** (boundary)'],
            ['égo / ègò', 'H–H / L–L', '**égó** (money) — downstep variant **éˉgó** in certain phrases'],
            ['ázụ̀ / àzụ̀', 'H–L / L–L', '**ázụ̀** (fish) / **àzụ̀** (back)'],
            ['ụ̀dà / ụ́dà', 'L–L / H–L', '**ụ̀dà** (tone/sound) / **ụ́dà** (a spice seed)'],
          ],
        },
      },
      {
        title: '5. Worked Phonetics Exam Scheme: Voicing, Places & Tone Marking',
        paragraphs: [
          'In WAEC Paper 1 & 2 phonetics, describe every consonant using **three coordinates**: (1) **Voicing** (*kpụrụ ụda* = voiced vs *akpụghị ụda* = voiceless), (2) **Place** (*ebe akpọpụta*), and (3) **Manner** (*ụdị akpọpụta* — plosive, fricative, nasal, affricate, approximant, trill).',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Phonetics Walkthrough (10 Marks)',
          body: 'Task A — Mark the tones and state meanings of **akwa** (4 marks):\n1. **ákwá** (H–H) → cry / weeping\n2. **ákwà** (H–L) → cloth / wrapper\n3. **àkwá** (L–H) → egg\n4. **àkwà** (L–L) → bed or bridge\n\nTask B — Count the syllables (ńkèjìokwu) in these words (6 marks):\n• **n-ne** (ń-né) = **2 syllables** (syllabic `n` + `ne`!)\n• **m-be** (ḿ-bè) = **2 syllables** (syllabic `m` + `be`!)\n• **g-ba-a** (gbá-à) = **2 syllables** (`gb` is ONE digraph consonant, never split `g` and `b`!)\n• **ọ-kụ-kọ** = **3 syllables** (each vowel nucleus = 1 syllable).',
        },
      },
    ],
    examTraps: [
      'A **digraph (*mgbochiume mkpị*)** — `ch, gb, gh, gw, kp, kw, nw, ny, sh` — represents **ONE single consonant sound**! Never split `gb` or `kw` across two syllables.',
    ],
  },
  '7-1-1': {
    extraMinutes: 5,
    definitions: [
      {
        term: 'Ndakọrịta Ụdaume (Vowel Harmony)',
        definition: 'The strict Standard Igbo rule requiring native root vowels within one simple word to come from the SAME vowel group — either Light/Wide (-ATR: a, ị, ọ, ụ) or Heavy/Narrow (+ATR: e, i, o, u).',
      },
    ],
    sections: [
      {
        title: '4. Complete 36-Letter Ọnwụ Alphabet (1961) & Vowel Harmony Matrix',
        paragraphs: [
          'The **Ọnwụ Committee (1961)** settled the classic Igbo orthography war between the Lepsius/RCM and Old/New (Ward/Adams) scripts, establishing **36 official letters**: **8 vowels (*ụdaume*)** + **28 consonants (*mgbochiume*)** (19 single letters + 9 digraphs). Learn both vowel harmony groups cold — they govern verb prefixes (`a-/e-`, `ị-/i-`), infinitives (`ị-/i-`), and nouns!',
        ],
        equation: 'Light Group (Ụdaume Mfe — 4): a, ị, ọ, ụ   |   Heavy Group (Ụdaume Arọ — 4): e, i, o, u   |   Total = 8 Vowels + 28 Consonants = 36',
        table: {
          headers: ['Category', 'Exact Letters (Standard Igbo Ọnwụ 1961)', 'Count'],
          rows: [
            ['Ụdaume (Vowels)', 'a, e, i, ị, o, ọ, u, ụ', '**8**'],
            ['Mgbochiume Mkpụrụ (Single)', 'b, d, f, g, h, j, k, l, m, n, ṅ, p, r, s, t, v, w, y, z', '**19**'],
            ['Mgbochiume Mkpị (Digraphs)', 'ch, gb, gh, gw, kp, kw, nw, ny, sh', '**9**'],
            ['Light Infinitive (`ị-`)', 'ịba (enter), ịzụ (buy), ịgba (run), ịsụ (pound), ịchọ (search)', 'Matches `a, ị, ọ, ụ`'],
            ['Heavy Infinitive (`i-`)', 'iri (eat), ide (write), igbu (kill), ipu (exit), ike (tie)', 'Matches `e, i, o, u`'],
          ],
        },
      },
      {
        title: '5. Worked Vowel-Harmony & Dictionary-Sorting Scheme',
        paragraphs: [
          'WAEC tests **two** tricky orthography questions: (1) spotting **loanwords / compound words** that break vowel harmony (e.g. *akwụkwọ* obeys Light; *ụlọakwụkwọ* is compound; *tebulu* [table], *bọọlụ* [ball], *redio* [radio], *gọọmentị* [government] are loanwords; *àkó* / *àdó* / *àgí* / *ụ̀rọ̀* / *kédụ̀* are native exceptions!), and (2) **alphabetical ordering** — remember **dotted letters follow undotted** (`i` before `ị`, `o` before `ọ`, `u` before `ụ`, `n` before `ṅ`), and digraphs slot right after their first letter (`g, gb, gh, gw`, `k, kp, kw`, `n, nw, ny, ṅ`)!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Orthography Walkthrough (Sorting & Harmony)',
          body: 'Task A — Sort alphabetically according to Abịịdị Igbo:\n`nwata, nne, ṅụọ, nyere, na`\nCheck exact alphabet sequence: **n → nw → ny → ṅ**.\nCorrect order: **na → nne → nwata → nyere → ṅụọ**.\n\nTask B — Identify the harmonising prefix (`a-` vs `e-`) for each verb:\n• `-ri` (eat, heavy `i`) → **e**ri (*ọ na-eri*) | **i**ri (to eat)\n• `-gba` (run, light `a`) → **a**gba (*ọ na-agba*) | **ị**gba (to run)\n• `-kwu` (speak, heavy `u`) → **e**kwu | **i**kwu\n• `-chọ` (want, light `ọ`) → **a**chọ | **ị**chọ.',
        },
      },
    ],
    examTraps: [
      'Always write the **exact dot** under `ị, ọ, ụ` and the **dot ABOVE `ṅ`** (the velar nasal /ŋ/, as in *ṅụọ* = drink, *aṅụ* = bee) — leaving off diacritics changes meaning or drops marks in Paper 2!',
    ],
  },
  '7-1-2': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. SPILC Standard Word-Division, Elision & Hyphenation Rules',
        paragraphs: [
          'The **Society for Promoting Igbo Language and Culture (SPILC)** rules govern every WAEC Paper 2 marking scheme. Five high-impact spelling laws save huge Mechanical Accuracy marks: (1) **Preposition `na` + vowel** contracts to **`n’`** (`n’ụlọ`, `n’afọ`, `n’ime`), while **before consonants/syllabic nasals** it stays full **`na`** (`na mba`, `na Lagos`, `na nkụ`); (2) **Conjunction `na` (“and”)** NEVER contracts (`Chidi na Ada`, `oke na ọkpa`, `ji na ede`); (3) **Progressive `na-` and Future `ga-`** ALWAYS take a **hyphen** before verb stem (`na-eri`, `ga-abịa`); (4) **Compound nouns** join without spaces (`ụlọakwụkwọ`, `ụgbọala`, `ebeọlụ`, `onyeisi`); (5) **Check `ṅ` vs `n` and `gw/kw/gh`** accurately!',
        ],
        equation: 'Prep `na` + vowel → `n’` (n’ụlọ)   |   Prep `na` + cons. → `na` (na mkpụrụ)   |   Conj. `na` (“and”) → ALWAYS `na`',
        table: {
          headers: ['Wrong (Penalised!)', 'Correct SPILC Form', 'Exact Rule'],
          rows: [
            ['na ulo / n ulo', '**n’ụlọ**', 'Preposition elision before vowel + dot under `ụ/ọ`'],
            ['Ada n’Obi', '**Ada na Obi**', 'Conjunction “and” NEVER elides!'],
            ['na aga / ga abia', '**na-aga / ga-abịa**', 'Auxiliary `na-` / `ga-` ALWAYS hyphenated to participle'],
            ['ụlọ akwụkwọ (exam prefs)', '**ụlọakwụkwọ**', 'Merged lexicalised compound noun'],
            ['onye nkụzi', '**onyenkụzi**', 'Standard SPILC fused occupational noun'],
          ],
        },
      },
      {
        title: '5. Worked Proofreading & Punctuation Drill (Save 10 Marks!)',
        paragraphs: [
          'In WAEC Igbo Paper 2 essays, every missing diacritic (`ị, ọ, ụ, ṅ`), wrong apostrophe (`n’`), missing hyphen (`na-`, `ga-`), or dialect word (*Olumba*) loses mechanical-accuracy marks. Use this editing drill before finishing your essays.',
        ],
        callout: {
          kind: 'example',
          title: 'Worked SPILC Correction Exercise',
          body: 'Faulty sentence: “Ada n’Chidi na aga na ahia iji zuo akwukwo n’oge.”\nErrors spotted:\n1. `n’Chidi` → **na Chidi** (conjunction “and” never elides!)\n2. `na aga` → **na-aga** (hyphen after progressive `na-`!)\n3. `na ahia` → **n’ahịa** (preposition before vowel `a` + dotted `ị`!)\n4. `zuo akwukwo` → **zụọ akwụkwọ** (light vowel dots under `ụ, ọ`!)\n\nCorrected Standard Igbo:\n**“Ada na Chidi na-aga n’ahịa iji zụọ akwụkwọ n’oge.”**',
        },
      },
    ],
    examTraps: [
      'Do NOT confuse **`n’` (preposition elision, apostrophe required)** with **`na-` (progressive auxiliary, hyphen required)**! `Ọ n’ụlọ` (he is at home) vs `Ọ na-erì` (he is eating).',
    ],
  },
  '7-1-3': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Complete Igbo Noun Classes, Pronouns & Igbo Counting (Ọnụọgụgụ 1–1,000)',
        paragraphs: [
          'A **major gap** students face in SS1 Igbo is mastering **Igbo Numbers (*Ọnụọgụgụ*)** alongside **Nouns (*Aha*) & Pronouns (*Nnọchiaha*)**. Unlike English, **ordinary Igbo nouns do NOT add -s for plurals** — plurality is shown via **`ndị`** (for humans: *ndị nkụzi*, *ndị ọrụ*), **`ụmụ`** (children/young: *ụmụaka*, *ụmụ nwoke*), or **numerals/quantifiers** (*akwụkwọ abụọ*, *ọtụtụ oche*). Notice **`ya`** translates **he, she, AND it** — Igbo has zero grammatical gender!',
        ],
        equation: '0=efu | 1=otu | 2=abụọ | 3=atọ | 4=anọ | 5=ise | 6=isii | 7=asaa | 8=asatọ | 9=itoolu | 10=iri | 100=nari | 1,000=puku',
        table: {
          headers: ['Number / Pronoun', 'Standard Igbo Form', 'Key Usage Rule'],
          rows: [
            ['20 / 30 / 40 / 50', '**iri abụọ / iri atọ / iri anọ / iri ise**', 'Modern SPILC decimal system (replaces old *ọgụ* base-20 for exams!)'],
            ['25 / 136 / 1,000', '**iri abụọ na ise / nari na iri atọ na isii / puku**', 'Join tens & units using **`na`**'],
            ['Singular Pronouns', '**M/Mụ** (I), **Gị/Ị/I** (You sg.), **Ya/Ọ/O** (He/She/It)', 'Subject `ị/ọ` (light) vs `i/o` (heavy) obeys vowel harmony!'],
            ['Plural Pronouns', '**Anyị** (We), **Unu** (You pl.), **Ha** (They)', 'Invariant across vowel harmony groups'],
          ],
        },
      },
      {
        title: '5. Worked Grammar Scheme: Forming Plurals, Pronouns & Numbers',
        paragraphs: [
          'Notice **possessive pronouns (*nnọchiaha nwe m*)** ALWAYS follow the noun they possess: `ụlọ m` (my house), `nna gị` (your father), `akwụkwọ ya` (his/her book), `ala anyị` (our land).',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Igbo Noun, Pronoun & Counting Drill',
          body: 'Task A — Translate numbers into Standard Igbo (SPILC decimal system):\n• **47** → **iri anọ na asaa**\n• **258** → **nari abụọ na iri ise na asatọ**\n• **1,020** → **puku na iri abụọ**\n\nTask B — Choose the harmonising subject pronoun (`ị/i` or `ọ/o`):\n• “___ ga-abịa echi” (`abịa` = light `a`) → **Ị** / **Ọ**\n• “___ na-eri ji” (`eri` = heavy `e/i`) → **I** / **O**\n• Plural of **onye ahịa** (trader) → **ndị ahịa** (NOT *onye ahịa-s*!).',
        },
      },
    ],
    examTraps: [
      'In modern WAEC Igbo, use the **decimal system (`iri abụọ` = 20, `nari` = 100, `puku` = 1,000, `nde` = million)** — never mix up old vigesimal *ọgụ* counting unless asked about traditional history!',
    ],
  },
};
