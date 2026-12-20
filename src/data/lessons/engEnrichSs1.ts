import { LessonEnrichment } from './chemEnrichSs1';

export const ENG_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '4-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'OSASCOMP Order',
        definition: 'The fixed sequence of multiple adjectives before a noun: Opinion, Size, Age, Shape, Colour, Origin, Material, Purpose.',
      },
    ],
    sections: [
      {
        title: '4. Word-Class Spot-Tests, Pronoun Case & Adjective Order Drills',
        paragraphs: [
          'WAEC and JAMB love testing words that switch part of speech depending on context—for instance, “fast” is an adjective in “a fast car”, an adverb in “he ran fast”, a noun in “a three-day fast”, and a verb in “Muslims fast in Ramadan”. Never memorise a word as just one class; ALWAYS test its function in the exact sentence.',
          'For pronoun case after prepositions (between, for, with, except, than), use OBJECT pronouns (me, him, her, us, them): “between you and me” — never “between you and I”. After linking verbs (“It is…”) in formal written exams, prefer subject case (“It is I who called”), whereas colloquial speech prefers “me”.',
        ],
        equation: 'Adjective Order: Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + NOUN',
        table: {
          headers: ['Tricky Word', 'As Noun / Verb', 'As Adjective / Adverb / Preposition'],
          rows: [
            ['before / after', '—', 'Preposition + noun (“after class”) vs Conjunction + clause (“after she left”)'],
            ['round', '“a round of drinks” (N); “round the bend” (V)', '“a round table” (Adj); “turn round” (Adv); “walk round the hall” (Prep)'],
            ['little / a little', 'Uncountable nouns only', '“little water” = almost none (negative); “a little water” = some (positive)'],
            ['few / a few', 'Countable plural nouns only', '“few friends” = almost none; “a few friends” = some (positive)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: OSASCOMP & Pronoun Case',
          body: 'Q1: Choose the right order: She bought a ___ handbag.\n(A) leather small brown Italian  (B) small brown Italian leather  (C) Italian small leather brown\nStep 1 (Tag each word): small = Size, brown = Colour, Italian = Origin, leather = Material.\nStep 2 (Apply OSASCOMP): Size → Colour → Origin → Material.\nAnswer: (B) small brown Italian leather handbag.\n\nQ2: The prize was shared strictly between Ayo and ___.\nTest by dropping “Ayo and”: “between I” (wrong) vs “between me” (right).\nAnswer: me (object pronoun after preposition “between”).',
        },
      },
    ],
    examTraps: [
      'Uncountable nouns tested constantly in WAEC — advice, equipment, furniture, information, luggage, bedding, jewellery, traffic — NEVER take -s or “a/an”!',
    ],
  },
  '4-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Step-by-Step Method for “Grammatical Name & Function” (WAEC Gold)',
        paragraphs: [
          'Every WAEC Comprehension passage asks 2–3 questions on “What is the grammatical name of this underlined expression? What is its function?”—worth 2 marks each! Always check ONE thing first: does the underlined group contain a FINITE verb (a verb showing tense, like “went”, “is singing”, “had arrived”)? If YES → it is a CLAUSE. If NO → it is a PHRASE.',
          'Never skip naming the exact verb/noun/word it modifies in the function! Writing only “it modifies a verb” gets 0–½ mark; writing “it modifies the verb ‘ran’” scores the FULL mark.',
        ],
        equation: 'Finite Verb? YES → Clause | NO → Phrase   |   Function = [Subject / Object / Complement / Qualifier / Modifier] of “[exact word]”',
        table: {
          headers: ['Grammatical Name', 'Opening Clue', 'Exact Function Template'],
          rows: [
            ['Noun Clause / Phrase', 'Replaces “IT / SOMETHING” (starts with that, what, how, whoever…)', 'Subject / Object / Complement of the verb “[verb]” (or Object of prep “[prep]”)'],
            ['Adjectival (Relative) Clause', 'Follows a noun directly; starts with who, whom, whose, which, that', 'Qualifies (describes) the noun “[antecedent noun]”'],
            ['Adverbial Clause (time/reason/condition/concession/result)', 'Starts with when, while, because, since, if, unless, although, so…that', 'Modifies the verb “[main verb]”'],
            ['Prepositional Phrase', 'Starts with in, on, at, under, with, through + noun', 'Functions as adjective (qualifying noun) OR adverb (modifying verb)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Grammatical Name & Function',
          body: 'Sentence: “The brilliant student who won the national debate received a scholarship because she studied diligently.”\n\nExpression A: “who won the national debate”\n• Finite verb? YES (“won”). → Clause.\n• Follows noun “student” and identifies which student. → Adjectival (Relative) Clause.\n• Function: It qualifies the noun “student”. (Full 2/2 marks!)\n\nExpression B: “because she studied diligently”\n• Finite verb? YES (“studied”). → Clause.\n• Answers “why did she receive?” → Adverbial Clause of reason.\n• Function: It modifies the verb “received”. (Full 2/2 marks!)',
        },
      },
    ],
    examTraps: [
      'A non-finite phrase (“To win the race…”, “Walking home…”, “Broken by the storm…”) has NO tense-carrying finite verb, so calling it a clause automatically loses the mark!',
    ],
  },
  '4-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Sequence of Tenses, Conditionals & Unreal Past (“It Is High Time”)',
        paragraphs: [
          'WAEC tests four exact tense patterns every single year: (1) Two past actions — the EARLIER one takes Past Perfect (had + past participle), the LATER one takes Simple Past; (2) “No sooner…than” and “Hardly/Scarcely…when” invert the auxiliary (“No sooner had he arrived than it rained”); (3) “It is high time / It is about time / I wish / If only / Would rather + subject” ALWAYS trigger the UNREAL PAST tense; (4) All three conditional types keep strict tense pairing.',
        ],
        equation: 'Type 1: If + Present → will + V | Type 2: If + Past → would + V | Type 3: If + had + V₃ → would have + V₃',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Tenses & Inversion Traps',
          body: 'Q1: By the time the firemen arrived, the warehouse ___ completely.\nStep 1 (Timeline): burning happened FIRST, arrival happened SECOND.\nAnswer: had burnt (Past Perfect).\n\nQ2: It is high time the students ___ preparing for their mocks.\nRule: “It is high time + subject” requires Simple Past (even though it refers to now!).\nAnswer: started (NOT “start” or “have started”).\n\nQ3: If I had known you were coming, I ___ a seat for you.\nRule: Type 3 conditional (If + had known) pairs with “would have + V₃”.\nAnswer: would have reserved.',
        },
      },
    ],
    examTraps: [
      'Never pair “Look forward to”, “object to”, “be used to”, or “accustomed to” with bare infinitive — they ALL take the -ing gerund (“I look forward to seeing you”).',
    ],
  },
  '4-1-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Proximity vs Accompaniment Concord & Tricky Singular Nouns',
        paragraphs: [
          'The single biggest split in WAEC concord questions is between ACCOMPANIMENT connectors (with, along with, together with, as well as, in addition to, accompanied by) — which IGNORE the second noun and agree with the FIRST subject — versus PROXIMITY connectors (either…or, neither…nor, not only…but also) — which agree with the subject NEAREST to the verb!',
          'Also keep “a number of” (PLURAL verb: “A number of students ARE absent”) sharply separate from “the number of” (SINGULAR verb: “The number of students IS rising”).',
        ],
        equation: 'X, along with Y → Verb agrees with X   |   Neither X nor Y → Verb agrees with Y (nearest)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: High-Yield Concord Pairs',
          body: 'Q1: The principal, together with his vice-principals, ___ attending the conference.\nRule: “together with…” is accompaniment — focus strictly on “The principal” (singular).\nAnswer: is (NOT “are”).\n\nQ2: Neither the teacher nor the students ___ ready for the blackout.\nRule: “neither…nor” obeys proximity — nearest subject is “students” (plural).\nAnswer: were (NOT “was”).\n\nQ3: Mathematics, as well as Physics, ___ compulsory for engineering.\nNote: Subjects ending in -s (Mathematics, Physics, Economics, Measles, News) are SINGULAR, and “as well as” follows the first subject.\nAnswer: is.',
        },
      },
    ],
    examTraps: [
      '“One of the boys who ___” takes a PLURAL verb (who refers to “boys”); “The ONLY one of the boys who ___” takes a SINGULAR verb (refers to “the only one”)!',
    ],
  },
  '4-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Comma Splices, Semicolons, Colons & Apostrophe Mastery',
        paragraphs: [
          'In WAEC Paper 2 Essays, mechanical accuracy errors (punctuation, spelling, concord, capitalisation) deduct ½ mark EACH from a 10-mark pool — just 20 tiny errors wipe out ALL 10 marks! Two independent clauses CANNOT be joined by a comma alone (that is a comma splice); use a full stop, a semicolon (;), or a comma + coordinating conjunction (FANBOYS: for, and, nor, but, or, yet, so).',
          'For possessives, follow the owner test: write the full owner, then ask “does it end in s?” Singular owner = add ’s (“the boy’s bag”, “James’s book” or “James’ book”). Plural owner already ending in -s = add apostrophe ONLY (“the boys’ hostel”, “teachers’ lounge”). Irregular plural not ending in -s = add ’s (“children’s toys”, “women’s rights”).',
        ],
        equation: 'IC + ; + IC   |   IC + , + FANBOYS + IC   |   Its = possession   |   It’s = it is / it has',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Fixing Punctuation & Possessives',
          body: 'Faulty: “The team lost its’ match, however the coach praised the childrens effort.”\nErrors spotted:\n1. “its’” → WRONG (possessive determiner has NO apostrophe!). Fix: “its”.\n2. “, however” → comma splice! Fix: “; however,”.\n3. “childrens” → irregular plural possessive needs ’s. Fix: “children’s”.\nCorrected: “The team lost its match; however, the coach praised the children’s effort.”',
        },
      },
    ],
    examTraps: [
      'Never use an apostrophe to form ordinary plurals (“mango’s”, “1990’s”, “CD’s” are wrong — write mangoes, 1990s, CDs).',
    ],
  },
  '4-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Prefix/Suffix Clues, Contextual Antonyms & Confusable Exam Pairs',
        paragraphs: [
          'In Paper 1 “Nearest in Meaning” and “Most Nearly Opposite”, never pick a dictionary synonym blindly — substitute EACH option directly into the sentence to test collocation, tone (positive vs negative), and part of speech! A verb in the prompt MUST be replaced by a verb in the same tense; an adjective by an adjective.',
          'Break unfamiliar academic words into Latin/Greek roots: mal- (bad: malicious, malnutrition), bene- (good: benevolent, benefactor), omni- (all: omniscient, omnipotent), contra-/anti- (against), -cide (killing: homicide, genocide, regicide), -phobia (fear), -logy (study).',
        ],
        equation: 'Right Option = Same Part of Speech + Same Tense/Number + Fits Context Tone',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Confusable Pairs & Contextual Antonym',
          body: 'Q1: Pick the word MOST NEARLY OPPOSITE to the bolded word:\n“The witness gave a *candid* account of the robbery.”\nStep 1 (Meaning in context): candid = honest, frank, open.\nStep 2 (Match part of speech — adjective): Opposite = evasive / deceitful / insincere.\nTrap option: “shy” is NOT the opposite of candid; “deceitful” is!\n\nQ2: Confusable Pair Check:\n• “complementary” (completing a pair: complementary angles) vs “complimentary” (praising / free: complimentary ticket).\n• “principal” (head of school / main) vs “principle” (moral rule / law of science).',
        },
      },
    ],
    examTraps: [
      'Watch double-negatives in Antonyms questions: if the question already asks “most nearly opposite”, do NOT accidentally pick a synonym when rushing!',
    ],
  },
  '4-1-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Handling Direct, Inferential, Figurative & Word-Replacement Questions',
        paragraphs: [
          'Read the QUESTIONS before reading the comprehension passage — your eyes will naturally scan for the exact clue lines. Every WAEC comprehension question falls into 4 types: (1) Factual recall (paraphrase briefly, do not lift blindly), (2) Inferential (“why do you think…?” — deduce from textual hints), (3) Literary/Grammatical (figure of speech, grammatical name & function), and (4) Word/Phrase replacement.',
          'For word-replacement items, check ALL three rules: exact meaning in context, exact grammatical class (noun/verb/adj/adv), and exact inflection (tense, plural -s, -ing, -ed). Giving two options where one is wrong gets ZERO marks — write only ONE crisp best word!',
        ],
        equation: 'Replacement Test: Insert your word → Must stay grammatical + keep EXACT sentence meaning',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Word Replacement Precision',
          body: 'Passage line: “The governor *vehemently* denied the allegations of embezzlement.”\nCandidate answers:\n• “strongly” (Adverb? ✓ Same meaning? ✓ → FULL MARK!)\n• “forceful” (Adjective, NOT adverb! Inserting “forceful denied” breaks grammar → 0 MARKS!)\n• “angrily” (Adverb ✓, but shifts meaning toward anger rather than intensity → weak/0!)\nLesson: Always re-read the whole sentence out loud in your head with your replacement word slotted in.',
        },
      },
    ],
    examTraps: [
      'Never give a full phrase to replace a single word unless single-word equivalents truly don’t exist, and NEVER write two alternative replacements hoping the examiner picks the right one.',
    ],
  },
  '4-1-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Paraphrasing Without Lifting & Writing Complete Summary Sentences',
        paragraphs: [
          'WAEC Summary carries ~30 marks and penalises “mindless lifting” heavily — copying whole clauses word-for-word can halve your score even when the idea is right! Follow a 3-step paraphrase workflow: (1) underline the core idea, (2) strip out examples, statistics, adjectives, and repetitions, (3) rebuild the point in your OWN short complete sentence (Subject + Finite Verb + Object).',
          'If a question asks for “In THREE sentences, one for each, state three causes of deforestation”, write EXACTLY three numbered complete sentences — never merge two points into one sentence or write a bullet fragment without a finite verb!',
        ],
        equation: 'Good Summary Point = Own Words + 1 Complete Sentence (S + V) + Zero Examples/Repetitions',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Lifting vs A-Grade Summary Sentence',
          body: 'Passage extract: “Many urban residents, especially young graduates searching desperately for white-collar jobs in Lagos, Abuja, and Port Harcourt, routinely dispose of empty plastic bottles and nylon sachets directly into street gutters, which inevitably blocks drainage channels whenever heavy rains fall.”\n\nPrompt: State ONE cause of urban flooding (1 sentence).\n✗ Bad (Lifted + examples + too long): “Many urban residents especially young graduates in Lagos routinely dispose of empty plastic bottles into street gutters which blocks drainage channels.” (Penalised!)\n✗ Bad (Fragment — no verb): “Blocking drainage channels with plastic waste.” (0–1 mark!)\n✓ A-Grade (Own words, crisp, complete sentence): “Urban flooding occurs when city dwellers clog drains with improperly dumped waste.” (FULL 5/5 marks!)',
        },
      },
    ],
    examTraps: [
      'Do NOT include two points in a single sentence when asked for “one for each”, and avoid starting answers with pronouns like “They” or “It” without clear referents.',
    ],
  },
};
