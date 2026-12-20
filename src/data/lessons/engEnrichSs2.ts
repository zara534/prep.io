import { LessonEnrichment } from './chemEnrichSs1';

export const ENG_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '4-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. WAEC Paper 2 Scoring Rubric & Argumentative Essay Blueprint',
        paragraphs: [
          'Every WAEC Essay (50 marks total, ~450 words minimum) is graded under four strict headings: Content (10 marks — did you answer EVERY aspect of the prompt?), Organisation (10 marks — title, coherent paragraphs, smooth transitions, conclusion), Expression (20 marks — vivid vocabulary, varied sentence structures, idiomatic clarity), and Mechanical Accuracy (10 marks — spelling, punctuation, concord, capitalisation; −½ mark per error).',
          'For Debate/Argumentative essays, NEVER sit on the fence! State your position boldly inside paragraph 1 (“I stand firmly to oppose the motion that…”), develop 3–4 strong paragraphs using concrete evidence, include 1 short counter-argument paragraph to rebut the opposition gracefully, and close decisively.',
        ],
        equation: 'WAEC 50 Marks = Content (10) + Organisation (10) + Expression (20) + Mechanical Accuracy (10)',
        table: {
          headers: ['Essay Type', 'Required Tone', 'Classic Trap to Avoid'],
          rows: [
            ['Narrative', 'Vivid, past tense, sensory detail, moral climax', 'Drifting from past tense into present tense mid-story'],
            ['Descriptive', 'Rich imagery (sight, sound, smell, texture)', 'Turning it into a story instead of painting a picture'],
            ['Expository', 'Objective, logical, step-by-step facts', 'Using emotional slang or taking an unrequested side'],
            ['Argumentative / Debate', 'Persuasive, assertive, rhetorical questions', 'Sitting on the fence or forgetting debate vocatives'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Paragraph Coherence (Topic Sentence + Support)',
          body: 'Weak paragraph (listing): “Social media is bad. Students don’t read. They sleep late. Their grades drop.”\nStrong WAEC paragraph (PEEL — Point, Evidence, Explanation, Link):\n“First, excessive social media use steadily erodes students’ study discipline. Many teenagers spend up to four hours nightly scrolling short videos rather than revising core subjects, which fragments attention spans and delays bedtime. Consequently, fatigued learners struggle to retain classroom concepts and underperform during external examinations.”',
        },
      },
    ],
    examTraps: [
      'Writing significantly under 450 words automatically caps Content and Organisation marks — plan 6 paragraphs (~75–85 words each) to hit 450–500 words comfortably.',
    ],
  },
  '4-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Exact Formal, Semi-Formal & Informal Letter Layouts (Zero Lost Marks)',
        paragraphs: [
          'Organisation marks (10 marks) in Letter Writing depend heavily on textbook layout accuracy. A FORMAL letter has TWO addresses (writer’s top right, recipient’s left below the date), “Dear Sir/Madam,” (never “Dear Mr Principal”), a concise underlined/ALL-CAPS title/heading, NO pleasantries (“How are you and your family?” kills tone!), and closes “Yours faithfully,” followed by SIGNATURE + FULL NAME (first name + surname).',
          'An INFORMAL letter (to friend/brother/parent) has ONE address (top right + date), “Dear Chidi,” or “Dear Mum,”, warm conversational tone with safe contractions, NO title/heading, and closes “Yours sincerely,” (or “Your loving son,”) + FIRST NAME ONLY — NO signature, NO surname!',
        ],
        equation: 'Formal = 2 addresses + Title + Yours faithfully + Signature + Full Name  |  Informal = 1 address + Yours sincerely + First Name',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Exact Closing Blocks Compared',
          body: 'FORMAL Letter Closing (e.g. to The Editor / The Commissioner):\n                                        Yours faithfully,\n                                        [Signature]\n                                        Chukwudi Okafor.\n\nINFORMAL Letter Closing (to a close friend):\n                                        Yours sincerely,\n                                        Chukwudi.\n(Trap: Signing “Yours faithfully” to a friend OR writing “Yours sincerely” without knowing the recipient’s surname costs Organisation marks immediately!)',
        },
      },
    ],
    examTraps: [
      'In a Semi-Formal letter (to a family friend, former principal you know personally, or uncle), use “Dear Mr Adeyemi,” + “Yours sincerely,” + full name (if former official) or first name (if close elder) — never mix “Dear Sir,” with “Yours sincerely,”!',
    ],
  },
  '4-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Formal Protocol, Direct Audience Address & Closing Discipline',
        paragraphs: [
          'A WAEC Speech is delivered ALOUD to a live audience — so it MUST sound spoken yet dignified, NOT like a silent newspaper article! Begin with a clear title (optional but recommended for neatness), followed IMMEDIATELY by formal vocatives in descending rank order: “The Chairman, The Principal, Vice-Principals, Distinguished Guests, Members of Staff, Fellow Students, Ladies and Gentlemen.”',
          'Sprinkle light reminders of your live audience across body paragraphs (“Mr Chairman, Ladies and Gentlemen, consider for a moment…”) and end naturally with “Thank you for your attention.” or “Thank you for listening.” — never write stage directions like “[audience claps]” or “[bows]”!',
        ],
        equation: 'Opening Protocol (highest → lowest rank) → Greeting/Purpose → Body + Live Vocatives → “Thank you for listening.”',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Opening Paragraph of an A-Grade Speech',
          body: '“The Chairman, The Principal, Distinguished Guests, Teachers, Fellow Students, Ladies and Gentlemen.\n\nIt is a singular honour to stand before this august gathering today as the Head Boy to speak on a topic that affects every household here: *The Urgency of Digital Literacy for Secondary School Students*. Mr Chairman, Ladies and Gentlemen, we live in a century where computer fluency is no longer a luxury—it is the new passport to learning and opportunity…”',
        },
      },
    ],
    examTraps: [
      'Never address the audience using “Dear Sir” or include postal addresses in a speech — a speech is oral, not mailed!',
    ],
  },
  '4-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Confusable Figures of Speech & Contextual Spot-Tests',
        paragraphs: [
          'Exam questions rarely ask you to define “metaphor” — instead, they print one line from a poem or passage and ask you to name the device used. Memorise the exact boundaries between the most commonly confused pairs: Simile vs Metaphor, Irony vs Sarcasm, Oxymoron vs Paradox, Apostrophe vs Personification, and Euphemism vs Litotes.',
        ],
        equation: 'Simile (like/as) | Metaphor (is/was) | Oxymoron (2 adjacent opposites) | Paradox (self-contradictory truth)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Distinguishing Tricky Exam Pairs',
          body: '1. “O Death, where is thy sting?” → **Apostrophe** (addressing an absent/abstract concept as if present — NOT merely personification!).\n2. “Deafening silence filled the exam hall.” → **Oxymoron** (two opposite words placed side by side).\n3. “The child is the father of the man.” → **Paradox** (a full statement that sounds contradictory yet holds a deep truth).\n4. “He passed away peacefully.” → **Euphemism** (soft phrasing for “died”).\n5. “The kettle is boiling” / “The crown issued a decree.” → **Metonymy** (using a closely associated item to stand for the whole/owner).\n6. “All hands on deck!” → **Synecdoche** (a physical PART — hands — standing for the WHOLE sailor!).',
        },
      },
    ],
    examTraps: [
      'Test ALLITERATION by SOUND, not spelling! “Kicking cats” IS alliteration (/k/ + /k/), while “philanthropic people” is NOT (/f/ vs /p/)!',
    ],
  },
  '4-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Deceptive Vowel Spellings & Minimal-Pair Mastery (Test of Orals)',
        paragraphs: [
          'WAEC/JAMB Test of Orals tricks students who judge vowels by SPELLING instead of PRONUNCIATION. The classic Nigerian-exam killer is the /ɜː/ (bird, work, word, world, earn, learn, journey, courtesy) vs /ɔː/ (walk, ward, warm, law, bought, court) split — notice “work” has /ɜː/ while “walk” has /ɔː/!',
          'Also master the 8 diphthongs — especially /eɪ/ (gate, great, break, eight, say), /aɪ/ (kite, height, buy, island, aisle), /əʊ/ (go, sew, dough, though, bone), and /eə/ (air, wear, pear, heir, where).',
        ],
        equation: '/ɜː/ = bird, work, word, earn, heard   |   /ɔː/ = walk, ward, warm, law, cord, fought',
        table: {
          headers: ['Vowel Symbol', 'Classic Deceptive Exam Words', 'Contrast Pair (Different Vowel!)'],
          rows: [
            ['/iː/ vs /ɪ/', 'quay, suite, police, machine, people (/iː/)', 'sit, women, busy, pretty, village (/ɪ/)'],
            ['/ʊ/ vs /uː/', 'put, woman, foot, could, wolf (/ʊ/)', 'food, soup, tomb, shoe, fruit (/uː/)'],
            ['/ʌ/ vs /ɒ/', 'love, blood, flood, rough, young, mother (/ʌ/)', 'what, wash, cough, yacht, gone (/ɒ/)'],
            ['/eɪ/ vs /e/', 'break, steak, great, gauge, beige (/eɪ/)', 'bread, head, bury, leopard, friend (/e/)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Odd-Vowel-Out Drill',
          body: 'Q: Pick the word with a DIFFERENT vowel sound:\n(A) bury  (B) said  (C) leisure  (D) quay\nStep 1 (Transcribe mentally):\n• bury = /ˈberi/ → /e/\n• said = /sed/ → /e/\n• leisure = /ˈleʒə/ → /e/\n• quay = /kiː/ → /iː/  (pronounced like “KEY”!)\nAnswer: (D) quay.',
        },
      },
    ],
    examTraps: [
      'Remember “women” is pronounced /ˈwɪmɪn/ (two /ɪ/ sounds!), “colonel” is /ˈkɜːnl/, and “plaque/quay/suite” break ordinary spelling expectations.',
    ],
  },
  '4-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Silent Letters, “-ed” / “-s” Endings & Voiced vs Voiceless Pairs',
        paragraphs: [
          'Two mechanical rules give FREE marks every year in Test of Orals: (1) The past-tense ending “-ed” sounds like /ɪd/ after /t, d/ (wanted, added); /t/ after VOICELESS sounds /p, k, f, s, ʃ, tʃ/ (laughed, stopped, washed, watched); and /d/ after all VOICED sounds & vowels (played, bagged, loved). (2) The plural/verb ending “-s” sounds like /ɪz/ after sibilants /s, z, ʃ, ʒ, tʃ, dʒ/ (boxes, judges); /s/ after voiceless sounds (cats, laughs); and /z/ after voiced sounds & vowels (dogs, boys, goes).',
        ],
        equation: '-ed: /t,d/→/ɪd/ | voiceless→/t/ | voiced→/d/     -s: sibilant→/ɪz/ | voiceless→/s/ | voiced→/z/',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Consonant Symbol & Silent-Letter Check',
          body: 'Q1: Pick the word that contains the sound /ʃ/ (as in “she”):\n(A) casual  (B) machine  (C) measure  (D) vision\nCheck: casual (/ʒ/), measure (/ʒ/), vision (/ʒ/), **machine** (/məˈʃiːn/ → /ʃ/!).\nAnswer: (B) machine.\n\nQ2: Which word has a silent consonant?\n• “debt, doubt, subtle, bomb, plumber, lamb, tomb” → silent **b**\n• “listen, castle, fasten, wrestle, ballet, depot” → silent **t**\n• “honest, hour, heir, vehicle, exhibition” → silent **h**\n• “receipt, psychology, pneumonia, psalm, cupboard” → silent **p**.',
        },
      },
    ],
    examTraps: [
      'Check “th” carefully: /θ/ is voiceless (thin, think, author, bath noun, breath noun); /ð/ is voiced (this, they, mother, bathe verb, breathe verb)!',
    ],
  },
  '4-2-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Suffix Stress Rules, Noun/Verb Stress Shifts & Emphatic Stress Trick',
        paragraphs: [
          'Two-syllable Noun/Verb homographs obey an almost universal stress rule: NOUNS & ADJECTIVES stress syllable 1 (EX-port, PRO-ject, RE-cord, CON-duct, OB-ject, PRE-sent); VERBS stress syllable 2 (ex-PORT, pro-JECT, re-CORD, con-DUCT, ob-JECT, pre-SENT).',
          'For **Emphatic Stress** (typically 5 easy marks in JAMB/WAEC!), use the exact elimination trick: the ONLY correct question option is the one that **omits / replaces the ALL-CAPS stressed word** while keeping EVERY other word in the sentence the same!',
        ],
        equation: '2-syllable N/Adj → 1st syllable (RE-cord) | Verb → 2nd syllable (re-CORD) | Emphatic: Replace ONLY the CAPS word',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Emphatic Stress & Suffix Stress',
          body: 'Emphatic Stress Prompt: “Mary bought a NEW dress yesterday.”\nCheck options — find the question that swaps “NEW”:\n(A) Did John buy a new dress yesterday? (swaps Mary — wrong)\n(B) Did Mary steal a new dress yesterday? (swaps bought — wrong)\n(C) Did Mary buy an **OLD** dress yesterday? (swaps NEW! — **CORRECT**)\n(D) Did Mary buy a new shoe yesterday? (swaps dress — wrong)\n\nSuffix Rule Quick-Check:\n• Stress syllable right BEFORE -tion, -sion, -ic, -ian, -ity: edu-CA-tion, eco-NO-mic, elec-TRI-city.\n• Stress 2 syllables BEFORE -ate, -ise, -fy, -gy, -phy: DE-mon-strate, bi-O-lo-gy, pho-TO-gra-phy.',
        },
      },
    ],
    examTraps: [
      'Watch out for “im-POR-tant”, “de-VE-lop”, “e-XAM-ine”, and “ca-LEN-dar” — never let native-language stress flatten them onto syllable 1!',
    ],
  },
  '4-2-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Idiom Exact-Word Discipline & Contextual Interpretation Drills',
        paragraphs: [
          'Idioms are fixed expressions whose collective meaning differs from the literal words inside them — changing even one preposition or noun ruins the idiom (“kick the pail” is WRONG; “kick the bucket” is right). Always interpret idioms figuratively inside the sentence context rather than translating word for word.',
        ],
        equation: 'Idiom = Fixed Lexical Unit (Never alter articles, prepositions, or singular/plural form)',
        table: {
          headers: ['High-Yield Exam Idiom', 'Exact Figurative Meaning'],
          rows: [
            ['let the cat out of the bag', 'accidentally reveal a secret'],
            ['burn the midnight oil', 'study or work very late into the night'],
            ['sit on the fence', 'refuse to take a side in a dispute'],
            ['take the bull by the horns', 'face a difficult problem boldly and directly'],
            ['throw in the towel', 'give up / admit defeat'],
            ['a wolf in sheep’s clothing', 'a dangerous/deceitful person pretending to be friendly'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Decoding Unfamiliar Idioms in Context',
          body: 'Prompt: “Despite his initial confidence, Kunle developed *cold feet* right before the championship final.”\nStep 1 (Ignore literal freezing toes!): Look at the contrast clue “Despite his initial confidence…”.\nStep 2 (Deduce opposite of confidence): became nervous / afraid / lost courage.\nCorrect Answer: He lost his courage / became too frightened to proceed.',
        },
      },
    ],
    examTraps: [
      '“Make ends meet” (NOT “make end meet”), “by and large” (NOT “by and big”), “in the long run” (NOT “in the long walk”) — learn exact wording!',
    ],
  },
};
