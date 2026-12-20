import { TopicLesson } from './types';

export const ENG_SS3: TopicLesson[] = [
  {
    topicId: '4-3-0',
    readMinutes: 10,
    diagramId: 'concord-checker',
    definitions: [
      {
        term: 'Question Tags & Inversion',
        definition:
          'Question tags reverse polarity (Positive statement → Negative tag; Negative statement → Positive tag) using the auxiliary verb and matching pronoun ("Little did she know…", "Seldom have I seen…").',
      },
      {
        term: 'Dangling / Misplaced Modifiers',
        definition:
          'An introductory participial phrase MUST describe the grammatical subject immediately following the comma ("Walking down the corridor, ADA noticed the noticeboard", NEVER "Walking down the corridor, the noticeboard was noticed").',
      },
      {
        term: 'Direct vs Reported (Indirect) Speech',
        definition:
          'Shifting direct speech into past indirect speech moves tenses one step back, changes time/place words (now → then, today → that day, here → there, tomorrow → the following day), and removes question inversion ("He asked where I WAS", NOT "where was I").',
      },
    ],
    bigIdea:
      'Lexis & Structure in Paper 1 tests structural traps that fool everyday speech! Master negative adverb inversions ("Rarely HAVE we…"), polarity-flipping question tags ("Let’s go, SHALL we?"), and dangling participle logic, and Paper 1 becomes your fastest score booster!',
    sections: [
      {
        title: '1. Tricky Question Tags & Negative Adverbs',
        paragraphs: [
          'Apply tag polarity and negative-adverb inversion accurately across Paper 1 questions:',
        ],
        table: {
          headers: ['Sentence Pattern', 'Polarity & Rule', 'Exact Correct Form'],
          rows: [
            ['Hardly, scarcely, barely, seldom, rarely, never', 'Already NEGATIVE → use POSITIVE tag!', 'She seldom arrives late, DOES she? (NOT doesn’t!)'],
            ['"I am …" positive statement', 'Irregular tag = "aren’t I?"', 'I am your lab partner, aren’t I?'],
            ['"Let’s …" suggestion vs "Let us …" permission', '"Let’s" → "shall we?"; Imperative → "will you?"', 'Let’s revise together, shall we? / Open the gate, will you?'],
            ['Everyone / Everybody / Nobody + tag', 'Use plural pronoun "they" in the tag!', 'Everybody has paid, haven’t they? / Nobody called, did they?'],
            ['Negative inversion at start of sentence', 'Negative adverb upfront flips Auxiliary BEFORE Subject', 'Never HAVE I seen such discipline. / Not only DID he win…'],
          ],
        },
      },
      {
        title: '2. Modifiers, Subjunctive "Prefer/Rather" & Redundancy',
        paragraphs: [
          'Spot dangling modifiers, redundant tautologies, and exact phrasal-verb prepositions:',
        ],
        bullets: [
          {
            label: 'Eliminating Dangling Modifiers',
            detail: 'WRONG: "Rushing to catch the bus, my keys fell." (Keys were NOT rushing!) RIGHT: "Rushing to catch the bus, I dropped my keys."',
          },
          {
            label: 'Common Tautology (Wordy Repetition) Traps',
            detail: 'NEVER write: "return back" (use return), "repeat again" (repeat), "can be able to" (can / is able to), "should in case" (should / in case), "comprises of" (comprises OR consists of), "discuss about" (discuss), "enter into a room" (enter a room).',
          },
          {
            label: 'Preposition & Phrasal Verb Precision',
            detail: '"Die OF malaria" (disease), "die FROM exhaustion" (external cause/injury), "deal IN electronics" (sell), "deal WITH a problem" (handle), "put OFF" (postpone), "put OUT" (extinguish fire), "call OFF" (cancel).',
          },
        ],
      },
      {
        title: '3. Indirect Questions Must NOT Invert!',
        paragraphs: [
          'When embedding a question inside a statement ("Ask the bursar…", "Do you know…"), keep normal Subject + Verb order—NOT question order.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Indirect Question & "Suppose/Lest" Traps!',
          body: '• WRONG: "She asked me where was I going." ❌ → RIGHT: "She asked me where I WAS going." ✔\n• "Lest" (meaning "for fear that") already contains "not" and pairs with SHOULD/base verb: "Work carefully lest you SHOULD fail" (never "lest you will not fail"!).\n• Negative polarity after "barely/scarcely": "I can hardly hear you, CAN I?" (Positive tag!).',
        },
      },
    ],
    examTraps: [
      '"Everybody left early, didn’t THEY?" — indefinite pronouns ("everyone/nobody") ALWAYS switch to "they" in question tags.',
      '"Comprise" NEVER takes "of" ("The team comprises 11 players" OR "consists of 11 players").',
      '"Return back", "repeat again", "reverse back", and "should in case" are unacceptable tautologies.',
    ],
    recap: [
      'Scarcely, hardly, seldom, rarely, and barely make a sentence negative and require positive question tags.',
      'Fronted negative adverbs ("Seldom", "Not until", "Hardly") invert Auxiliary before Subject.',
      'Check introductory "-ing" participles: the noun immediately after the comma must perform that action.',
      'Strip tautologies ("return back", "discuss about", "comprises of") and keep indirect questions in S + V order.',
    ],
    quiz: [
      {
        id: '4-3-0-q1',
        question: 'Supply the correct question tag: "Everyone in SS3 has submitted the project, ___?"',
        options: ['hasn’t he', 'hasn’t it', 'haven’t they', 'have they'],
        correctIndex: 2,
        explanation: 'Positive statement with "everyone" takes a negative plural tag ("haven’t they?").',
      },
      {
        id: '4-3-0-q2',
        question: 'Supply the correct question tag: "Chief Bello seldom travels by air nowadays, ___?"',
        options: ['doesn’t he', 'does he', 'isn’t he', 'did he'],
        correctIndex: 1,
        explanation: '"Seldom" gives the sentence negative force, so it demands a positive tag ("does he?").',
      },
      {
        id: '4-3-0-q3',
        question: 'Complete using proper negative inversion: "Scarcely ___ when the lights went out."',
        options: [
          'the play had begun',
          'had the play begun',
          'did the play began',
          'the play began',
        ],
        correctIndex: 1,
        explanation: 'Fronted "Scarcely" triggers subject–auxiliary inversion ("had the play begun") and pairs with "when".',
      },
      {
        id: '4-3-0-q4',
        question: 'Which sentence avoids a dangling modifier?',
        options: [
          'Having finished the experiment, the beaker was washed cleanly.',
          'Walking through the library, several rare encyclopaedias caught my eye.',
          'Having completed the essay early, Zainab checked every punctuation mark.',
          'Exhausted by the climb, the summit finally appeared above us.',
        ],
        correctIndex: 2,
        explanation: '"Zainab" (directly after the comma) is the person who actually completed the essay; a beaker, encyclopaedia, and summit cannot walk or wash.',
      },
      {
        id: '4-3-0-q5',
        question: 'Which sentence is completely free of tautology or preposition error?',
        options: [
          'The committee comprises of five senior teachers.',
          'Let us discuss about the upcoming excursion.',
          'The new textbook comprises twelve well-illustrated chapters.',
          'You may repeat the chorus again.',
        ],
        correctIndex: 2,
        explanation: '"Comprise" takes a direct object without "of"; "discuss" takes no "about", and "repeat" needs no "again".',
      },
      {
        id: '4-3-0-q6',
        question: 'Change to correct reported speech: Tolu asked, "Where did Musa put the keys?"',
        options: [
          'Tolu asked where did Musa put the keys.',
          'Tolu asked where Musa had put the keys.',
          'Tolu asked where had Musa put the keys.',
          'Tolu asked where Musa puts the keys.',
        ],
        correctIndex: 1,
        explanation: 'Indirect questions drop question inversion (Subject "Musa" before verb) and backshift Simple Past to Past Perfect ("had put").',
      },
      {
        id: '4-3-0-q7',
        question: 'Choose the right tag: "Let’s inspect the greenhouse before assembly, ___?"',
        options: ['will we', 'shall we', 'won’t we', 'aren’t we'],
        correctIndex: 1,
        explanation: 'Inclusive suggestions beginning with "Let’s" take the fixed question tag "shall we?".',
      },
      {
        id: '4-3-0-q8',
        question: 'Complete correctly: "Read the instructions carefully ___ you should make an avoidable mistake."',
        options: ['so that', 'unless', 'lest', 'because'],
        correctIndex: 2,
        explanation: '"Lest" means "for fear that" and conventionally pairs with "should + base verb".',
      },
    ],
  },
  {
    topicId: '4-3-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Register',
        definition:
          'The specialised variety of vocabulary, collocations, and tone belonging to a particular field, profession, or social context (e.g. Medicine, Law, Aviation, Agriculture, Publishing, Stock Exchange).',
      },
      {
        term: 'Cloze Passage',
        definition:
          'A continuous passage with numbered gaps testing whether a candidate can select the exact technical term or collocation natural to that domain (e.g. a doctor "prescribes" drugs and "diagnoses" symptoms, never "commands" or "guesses").',
      },
      {
        term: 'Tenor, Field & Mode',
        definition:
          'The three factors shaping register: Field (subject matter), Tenor (relationship/formality between speaker and audience), and Mode (spoken vs written medium).',
      },
    ],
    bigIdea:
      'Think of Register as dressing appropriately for the workplace! A courtroom has "plaintiffs, defendants, bail, and adjournments"; a hospital has "diagnosis, prognosis, ward, and stethoscope." In Cloze tests, read the WHOLE sentence around each gap for partner words (collocations) before choosing!',
    sections: [
      {
        title: '1. High-Yield Professional Registers Tested in Exams',
        paragraphs: [
          'Review essential domain terms across Law, Medicine, Banking, Agriculture, Publishing, and Aviation:',
        ],
        table: {
          headers: ['Field / Domain', 'Must-Know Core Vocabulary'],
          rows: [
            ['Law & Judiciary', 'plaintiff (accuser), defendant (accused), counsel, writ, bail, remand, verdict, acquit, adjourn, perjury, litigation'],
            ['Medicine & Health', 'symptoms, diagnosis (identifying disease), prognosis (likely recovery outcome), prescription, dosage, anaesthesia, ward, quarantine, benign/malignant'],
            ['Banking & Commerce', 'ledger, collateral (security for loan), overdraft, dividend, shareholder, inflation, audit, solvency, cheque, remittance'],
            ['Agriculture', 'arable, fallow, irrigation, humus, seedlings, harvest, bumper yield, pesticides, livestock, poultry'],
            ['Journalism & Publishing', 'editorial, headline, masthead, column, correspondent, galley proof, royalties, circulation, manuscript, plagiarism'],
            ['Aviation & Transport', 'runway, cockpit, boarding pass, air traffic controller, turbulence, cabin crew, itinerary, customs, freight'],
          ],
        },
      },
      {
        title: '2. Cloze-Passage Collocation Strategy',
        paragraphs: [
          'Select exact domain-matched words inside continuous Cloze passages:',
        ],
        bullets: [
          {
            label: '1. Identify the Domain in Sentence One',
            detail: 'Immediately spot whether the passage is about soil conservation, parliamentary debate, printing, or hospital surgery—this automatically eliminates out-of-field options.',
          },
          {
            label: '2. Match Fixed Verb-Noun Collocations',
            detail: 'Judges "pronounce" or "deliver" a verdict (not "speak"); banks "grant" loans and "charge" interest; doctors "perform" surgery and "administer" injections; ships "drop" anchor.',
          },
          {
            label: '3. Watch Fine Meaning Distinctions',
            detail: '"Plaintiff" sues in a civil case vs "Prosecutor" argues criminal charges on behalf of the state; "Diagnosis" names present illness vs "Prognosis" predicts future course!',
          },
        ],
      },
      {
        title: '3. Formal vs Informal Register Shifts',
        paragraphs: [
          'Even outside technical professions, register demands matching your formality to the audience (Tenor):',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Matched Formality Levels!',
          body: '• Slang/Casual ("guys, hang out, blew cash") fits peer chat only.\n• Neutral/Standard ("colleagues, meet, spent money") fits general essays.\n• Formal/Ceremonial ("distinguished guests, convene, expended funds") fits speeches, official reports, and legal documents.',
        },
      },
    ],
    examTraps: [
      'Confusing "diagnosis" (identifying the disease) with "prognosis" (forecasting recovery chances).',
      'Confusing "plaintiff" (person bringing a civil lawsuit) with "defendant" (person sued/accused) or "bailiff" (court officer).',
      'Picking a vague everyday word ("told", "did", "made") in a Cloze gap when a domain-specific collocation ("prescribed", "conducted", "adjourned") is offered.',
    ],
    recap: [
      'Register adapts vocabulary and tone to Field (topic), Tenor (audience relationship), and Mode (written/spoken).',
      'Key exam registers include Law, Medicine, Banking/Commerce, Agriculture, Aviation, Journalism, and Government.',
      'In Cloze tests, scan the entire paragraph first to lock in the domain and test exact collocations + grammar.',
      'Distinguish closely related technical terms (diagnosis vs prognosis; plaintiff vs defendant; overdraft vs dividend).',
    ],
    quiz: [
      {
        id: '4-3-1-q1',
        question: 'Complete the medical Cloze line: "After reviewing the X-ray and blood tests, the physician gave a ___ of typhoid fever."',
        options: ['prognosis', 'prescription', 'diagnosis', 'dosage'],
        correctIndex: 2,
        explanation: 'Identifying the exact disease from symptoms and tests is a "diagnosis" ("prognosis" forecasts recovery outcome).',
      },
      {
        id: '4-3-1-q2',
        question: 'In a civil law court, what is the party who brings a legal complaint against another person called?',
        options: ['Defendant', 'Plaintiff', 'Magistrate', 'Bailiff'],
        correctIndex: 1,
        explanation: 'The "plaintiff" initiates a civil suit against the "defendant".',
      },
      {
        id: '4-3-1-q3',
        question: 'Choose the banking register word: "Before approving the business loan, the bank requested land titles as ___."',
        options: ['dividend', 'collateral', 'overdraft', 'royalty'],
        correctIndex: 1,
        explanation: '"Collateral" is an asset pledged to secure repayment of a loan.',
      },
      {
        id: '4-3-1-q4',
        question: 'Select the publishing term for copying another writer’s work and presenting it as your own:',
        options: ['Circulation', 'Masthead', 'Plagiarism', 'Proofreading'],
        correctIndex: 2,
        explanation: '"Plagiarism" is passing off another author’s words or ideas as one’s own without attribution.',
      },
      {
        id: '4-3-1-q5',
        question: 'Complete the agricultural passage: "Farmers leave exhausted plots ___ for one season so natural nutrients recover."',
        options: ['irrigated', 'fallow', 'harvested', 'winnowed'],
        correctIndex: 1,
        explanation: 'Uncultivated resting farmland left to regain fertility is called "fallow" land.',
      },
      {
        id: '4-3-1-q6',
        question: 'Which collocation fits judicial register naturally: "Due to an absent witness, the judge ___ the hearing until Friday."',
        options: ['postponed', 'adjourned', 'dismissed', 'acquitted'],
        correctIndex: 1,
        explanation: 'In court register, suspending a trial or sitting to a later date is "adjourned".',
      },
      {
        id: '4-3-1-q7',
        question: 'In aviation register, sudden rough air shaking an aircraft mid-flight is called:',
        options: ['itinerary', 'turbulence', 'freight', 'runway'],
        correctIndex: 1,
        explanation: 'Unsteady atmospheric air currents during flight are termed "turbulence".',
      },
      {
        id: '4-3-1-q8',
        question: 'Which term describes an author’s percentage payment earned per copy sold of a published book?',
        options: ['Dividend', 'Royalty', 'Editorial', 'Manuscript'],
        correctIndex: 1,
        explanation: 'Authors receive "royalties" based on book sales ("shareholders" receive dividends; "manuscript" is the unpublished draft).',
      },
    ],
  },
  {
    topicId: '4-3-2',
    readMinutes: 10,
    definitions: [
      {
        term: 'Prose Fiction vs Non-Fiction',
        definition:
          'Prose uses ordinary unversed sentences and paragraphs. Fiction (novel, novella, short story) imagines events; Non-fiction (biography, autobiography, memoir, essay) records real facts.',
      },
      {
        term: 'Freytag’s Plot Pyramid',
        definition:
          'Traditional plot unfolds through five stages: Exposition (setting & characters introduced) → Rising Action (conflicts complicate) → Climax (turning point of highest tension) → Falling Action → Resolution / Dénouement (unravelling).',
      },
      {
        term: 'Narrative Point of View (POV)',
        definition:
          'First-person ("I/we" — intimate yet limited/potentially biased), Third-person Omniscient (all-knowing narrator enters EVERY character’s mind), Third-person Limited (follows one character’s thoughts closely).',
      },
    ],
    bigIdea:
      'Every novel or short story runs on three connected gears: PLOT (what happens), CHARACTERISATION (who changes and why), and SETTING/THEME (where those tensions live and what universal truth the story exposes)!',
    sections: [
      {
        title: '1. Core Prose Genres & Narrative Techniques',
        paragraphs: [
          'Analyse fictional and non-fictional prose using accurate literary terminology:',
        ],
        table: {
          headers: ['Element', 'Key Types / Terms', 'Meaning in Literature Analysis'],
          rows: [
            ['Prose Length', 'Novel (>40k words) · Novella · Short story (single concentrated incident)', 'Fable uses talking animals for morals; Allegory carries double symbolic meaning'],
            ['Non-Fiction Life Writing', 'Biography (written by ANOTHER person) · Autobiography (written by the SUBJECT)', 'Memoir focuses on selected personal memories/periods'],
            ['Characters', 'Protagonist vs Antagonist · Round (complex, grows) vs Flat (1-trait) · Dynamic vs Static', 'A Foil highlights traits of the protagonist through sharp contrast'],
            ['Time Devices', 'Flashback (analepsis — jumps to past) · Foreshadowing (hints future events)', 'In medias res begins right in the middle of action!'],
          ],
        },
      },
      {
        title: '2. Plot, Conflict & Setting',
        paragraphs: [
          'Distinguish conflict layers, physical vs social settings, and subject vs theme:',
        ],
        bullets: [
          {
            label: 'Internal vs External Conflict',
            detail: 'Internal conflict occurs inside a character’s mind (person vs self—moral guilt or tough choice). External conflict pits character against character, society/tradition, or nature.',
          },
          {
            label: 'Physical Setting vs Social/Cultural Setting',
            detail: 'Physical setting is place, landscape, weather, and era; Social setting includes customs, class hierarchy, religion, and political tensions that shape characters’ choices.',
          },
          {
            label: 'Theme vs Subject Matter',
            detail: 'Subject matter is the broad topic ("marriage" or "corruption"); Theme is the specific INSIGHT the work explores ("unbridled greed corrodes family loyalty").',
          },
        ],
      },
      {
        title: '3. Watch Out for Narrator vs Author & Epistolary Prose!',
        paragraphs: [
          'Two frequent Literature exam misconceptions trap hasty readers:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Do NOT Confuse Narrator with Author!',
          body: '1. In First-Person fiction ("I"), the narrator is a FICTIONAL character (sometimes unreliable!)—never automatically assume their views equal the author’s own.\n2. An EPISTOLARY novel tells its story entirely through letters, diary entries, or messages (e.g. Mariama Bâ’s "So Long a Letter").',
        },
      },
    ],
    examTraps: [
      'Biography = written about someone ELSE; Autobiography = written by the person THEMSELVES.',
      'Climax is the decisive emotional/narrative TURNING POINT, not the final resolution (dénouement).',
      'A Round character has multiple realistic traits and psychological depth; a Flat character is built around one dominant trait or stereotype.',
    ],
    recap: [
      'Prose includes fictional novels, novellas, short stories, fables, and non-fictional biographies/autobiographies.',
      'Plot follows Exposition → Rising Action → Climax → Falling Action → Dénouement/Resolution.',
      'Narrators may be 1st-person ("I"), 3rd-person Omniscient (all-knowing), or 3rd-person Limited.',
      'Flashback recalls earlier events, while Foreshadowing plants subtle clues about outcomes ahead.',
    ],
    quiz: [
      {
        id: '4-3-2-q1',
        question: 'What distinguishes a biography from an autobiography?',
        options: [
          'A biography is fictional, while an autobiography is factual',
          'A biography is written by someone else, whereas an autobiography is written by the subject themselves',
          'A biography is written in verse',
          'An autobiography covers only childhood',
        ],
        correctIndex: 1,
        explanation: '"Auto-" means self: an autobiography is the author’s own life account; a biography is written by another author.',
      },
      {
        id: '4-3-2-q2',
        question: 'In Freytag’s plot structure, what follows the Climax as loose ends begin tying together toward the ending?',
        options: ['Exposition', 'Rising action', 'Falling action and Dénouement', 'Flashback'],
        correctIndex: 2,
        explanation: 'After the peak turning point (Climax), tension drops during Falling Action into Resolution/Dénouement.',
      },
      {
        id: '4-3-2-q3',
        question: 'Which narrative device interrupts the chronological timeline to reveal a critical childhood event that explains a character’s present behaviour?',
        options: ['Foreshadowing', 'Flashback (Analepsis)', 'Dénouement', 'Epistolary form'],
        correctIndex: 1,
        explanation: 'A flashback jumps backward in time to illuminate earlier events shaping the present.',
      },
      {
        id: '4-3-2-q4',
        question: 'A narrator who uses "he/she/they" and can freely enter the private thoughts and motives of EVERY character is called:',
        options: [
          'First-person unreliable narrator',
          'Third-person limited narrator',
          'Third-person omniscient narrator',
          'Epistolary narrator',
        ],
        correctIndex: 2,
        explanation: '"Omniscient" means all-knowing—able to observe all characters’ inner thoughts and multiple locations.',
      },
      {
        id: '4-3-2-q5',
        question: 'What is a "foil" character in prose or drama?',
        options: [
          'The invisible narrator',
          'A character whose contrasting qualities highlight the traits of the protagonist',
          'A talking animal in a fable',
          'A character who never speaks',
        ],
        correctIndex: 1,
        explanation: 'A foil contrasts sharply with the main character (e.g. calm vs impulsive) to accentuate key traits.',
      },
      {
        id: '4-3-2-q6',
        question: 'A novel narrated completely through a series of exchanged letters or diary entries uses which form?',
        options: ['Allegorical', 'Epistolary', 'Picaresque', 'Satirical'],
        correctIndex: 1,
        explanation: '"Epistle" means letter; epistolary novels (like "So Long a Letter") unfold through letters/documents.',
      },
      {
        id: '4-3-2-q7',
        question: 'Which best illustrates INTERNAL conflict?',
        options: [
          'Two rival chiefs disputing farmland boundaries',
          'A village struggling to survive a severe drought',
          'A judge agonising quietly over whether to enforce an unjust law against his own son',
          'A ship fighting stormy ocean waves',
        ],
        correctIndex: 2,
        explanation: 'Internal conflict ("person vs self") is an inner moral or psychological struggle inside one character.',
      },
      {
        id: '4-3-2-q8',
        question: 'Subtle clues early in Chapter 1 (such as a cracked mirror or an ominous warning) hinting at a tragedy in Chapter 10 illustrate:',
        options: ['Foreshadowing', 'Dénouement', 'Comic relief', 'Exposition only'],
        correctIndex: 0,
        explanation: 'Foreshadowing plants early hints preparing the reader for later developments.',
      },
    ],
  },
  {
    topicId: '4-3-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Drama (Play Script)',
        definition:
          'Literature written specifically for live stage performance before an audience, structured into Acts and Scenes and built from DIALOGUE and STAGE DIRECTIONS.',
      },
      {
        term: 'Tragedy, Comedy & Tragicomedy',
        definition:
          'Tragedy depicts a noble or sympathetic hero’s downfall caused by fate or a tragic flaw (hamartia), arousing pity and fear (catharsis). Comedy amuses via satire/misunderstanding and ends happily. Tragicomedy blends serious pain with eventual comic/hopeful relief.',
      },
      {
        term: 'Soliloquy vs Aside vs Monologue',
        definition:
          'A Soliloquy is spoken ALONE on stage revealing innermost thoughts to the audience; an Aside is a brief remark heard by the audience (or one confidant) while OTHER characters on stage "cannot hear"; a Monologue is an extended speech addressed TO other characters present.',
      },
    ],
    bigIdea:
      'Think of Drama as story WITHOUT a narrator—the playwright disappears! Everything we learn must come either from characters talking (dialogue, soliloquy, aside) OR from italicised stage directions controlling movement, lighting, props, and sound!',
    sections: [
      {
        title: '1. Essential Dramatic Terms & Classical Tragedy Vocabulary',
        paragraphs: [
          'Master the stage devices and classical tragedy concepts essential for Literature drama papers:',
        ],
        table: {
          headers: ['Term', 'Exact Meaning in Drama'],
          rows: [
            ['Prologue & Epilogue', 'Introductory speech before Act 1 / Concluding speech addressing audience after the final scene'],
            ['Stage Directions', 'Italicised/bracketed instructions for actors’ movements, lighting, costumes, tone, entrances/exits'],
            ['Soliloquy', 'Character ALONE on stage voices private thoughts aloud'],
            ['Aside', 'Short remark to the audience unheard by other characters standing on stage'],
            ['Dramatic Irony', 'Audience knows a hidden trap/identity while character speaks blindly'],
            ['Comic Relief', 'Humorous scene/character placed right after intense tension to give emotional breathing room'],
            ['Hamartia & Hubris', 'Hamartia = hero’s fatal flaw/error of judgement; Hubris = excessive pride leading to downfall'],
            ['Catharsis', 'Emotional purging/cleansing of pity and fear felt by the audience at tragedy’s end'],
          ],
        },
      },
      {
        title: '2. Types of Comedy & Modern African Drama',
        paragraphs: [
          'Compare dramatic sub-genres and key theatrical stage terminology:',
        ],
        bullets: [
          {
            label: 'Farce vs Satire (Satirical Comedy)',
            detail: 'Farce relies on exaggerated slapstick, mistaken identities, and absurd physical humour ("chase scenes"). Satire uses wit and mockery to expose social corruption, hypocrisy, or vanity for reform.',
          },
          {
            label: 'Melodrama',
            detail: 'Sensational plot with clear-cut heroes vs pure villains, heightened emotion, and dramatic music/twists.',
          },
          {
            label: 'Cast of Characters (Dramatis Personae) & Props',
            detail: 'Dramatis Personae lists characters before Act 1; Props (properties) are movable stage objects handled by actors (a letter, crown, lantern).',
          },
        ],
      },
      {
        title: '3. Watch Out for Soliloquy vs Monologue vs Aside!',
        paragraphs: [
          'Exams love testing the subtle stage difference between these three speeches:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Who Else Is Listening on Stage?',
          body: '• SOLILOQUY: Nobody else is on stage (or speaker believes they are completely alone).\n• MONOLOGUE: Other characters ARE on stage and ARE listening to one character’s long speech.\n• ASIDE: Other characters ARE on stage, yet the speaker whispers directly to the AUDIENCE without those characters hearing!',
        },
      },
    ],
    examTraps: [
      'Confusing "Soliloquy" (alone on stage speaking inner thoughts) with "Aside" (brief whisper to audience while others remain on stage).',
      '"Hamartia" means tragic flaw (error/weakness), while "Catharsis" is the audience’s emotional release—never swap them!',
      'Stage directions are written for directors and actors and are NEVER spoken aloud by characters during performance.',
    ],
    recap: [
      'Drama relies on Acts, Scenes, Dialogue, and italicised Stage Directions for live performance.',
      'Tragedy uses a protagonist’s hamartia/hubris to evoke pity, fear, and catharsis; Comedy resolves happily.',
      'Distinguish Soliloquy (alone), Monologue (long speech to others), and Aside (secret remark to audience).',
      'Comic relief eases heavy tragic tension; Dramatic irony creates suspense through audience superiority.',
    ],
    quiz: [
      {
        id: '4-3-3-q1',
        question: 'Alone on a darkened stage, the king paces back and forth confessing his secret guilt aloud to himself. This dramatic device is a:',
        options: ['Monologue', 'Soliloquy', 'Aside', 'Prologue'],
        correctIndex: 1,
        explanation: 'A character speaking private thoughts aloud while alone on stage delivers a soliloquy.',
      },
      {
        id: '4-3-3-q2',
        question: 'During a tense council meeting on stage, a scheming minister turns toward the audience and whispers, "Little does the king know I already hold the seal!" while the king hears nothing. This is an:',
        options: ['Aside', 'Epilogue', 'Dramatic monologue', 'Chorus'],
        correctIndex: 0,
        explanation: 'A brief remark aimed directly at the audience that other characters on stage do not hear is an aside.',
      },
      {
        id: '4-3-3-q3',
        question: 'In classical tragedy, what is "hamartia"?',
        options: [
          'A humorous clown scene',
          'The protagonist’s tragic flaw or fatal error of judgement leading to downfall',
          'The final curtain call',
          'The list of characters before Act 1',
        ],
        correctIndex: 1,
        explanation: 'Aristotle defined hamartia as the tragic flaw or mistake that precipitates the hero’s catastrophe.',
      },
      {
        id: '4-3-3-q4',
        question: 'Why does a playwright insert a funny drunken-porter or clown scene immediately after a shocking murder scene?',
        options: [
          'To introduce dramatic irony',
          'To provide comic relief and release intense audience tension before rising again',
          'To act as an epilogue',
          'To eliminate the climax',
        ],
        correctIndex: 1,
        explanation: 'Comic relief temporarily eases overwhelming tragic tension and contrasts the seriousness of events.',
      },
      {
        id: '4-3-3-q5',
        question: 'What term names the complete list of characters printed at the start of a play script?',
        options: ['Catharsis', 'Dramatis personae', 'Props', 'Dénouement'],
        correctIndex: 1,
        explanation: '"Dramatis personae" literally means the persons/characters of the drama.',
      },
      {
        id: '4-3-3-q6',
        question: 'What emotional effect does Aristotle say a successful tragedy produces in its audience ("catharsis")?',
        options: [
          'Loud laughter at slapstick mistakes',
          'A cleansing/purgation of pity and fear',
          'Confusion over missing stage props',
          'Boredom during dialogue',
        ],
        correctIndex: 1,
        explanation: 'Catharsis is the emotional purification of pity and fear experienced by viewers.',
      },
      {
        id: '4-3-3-q7',
        question: 'Which genre uses exaggerated mockery and biting wit specifically to expose political corruption or social folly?',
        options: ['Farce', 'Satire', 'Pastoral elegy', 'Soliloquy'],
        correctIndex: 1,
        explanation: 'Satire ridicules vices, folly, and abuses in society to critique or inspire reform.',
      },
      {
        id: '4-3-3-q8',
        question: 'In a printed play, how do italicised notes like "[Enter OLU holding a torn letter, looking frantic]" function?',
        options: [
          'As dialogue spoken by the narrator',
          'As stage directions guiding movement, props, expression, and entrances',
          'As an aside to the audience',
          'As a stanza break',
        ],
        correctIndex: 1,
        explanation: 'Stage directions guide actors and directors visually and physically without being spoken aloud.',
      },
    ],
  },
  {
    topicId: '4-3-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Poetic Forms (Sonnet, Elegy, Ode, Ballad, Epic)',
        definition:
          'Distinct verse traditions: Sonnet (14 lines in iambic pentameter: Shakespearean ABAB CDCD EFEF GG or Petrarchan ABBAABBA CDECDE); Elegy (mourns the dead); Ode (dignified poem of praise); Ballad (narrative folk song in quatrains); Epic (grand heroic narrative).',
      },
      {
        term: 'Enjambment (Run-On Line) vs Caesura',
        definition:
          'Enjambment flows a sentence across a line break with NO end punctuation, building momentum; Caesura is a deliberate pause INSIDE the middle of a verse line marked by comma, dash, or full stop.',
      },
      {
        term: 'Tone, Mood & Persona',
        definition:
          'Persona is the invented speaker’s voice in the poem; Tone is the speaker’s attitude toward the subject (bitter, reverent, satirical, nostalgic); Mood is the emotional atmosphere created for the reader.',
      },
    ],
    bigIdea:
      'Never dissect a poem word-by-word before asking: "WHO is speaking (Persona), to WHOM, and HOW do they feel (Tone)?" Once you catch the poem’s emotion and rhythm, rhyme scheme (`ABAB`) and enjambment click effortlessly!',
    sections: [
      {
        title: '1. Major Poetic Genres & Verse Mechanics',
        paragraphs: [
          'Identify classical and traditional poetic forms, stanza sizes, and rhythmic structures:',
        ],
        table: {
          headers: ['Poetic Term', 'Key Structure / Feature', 'Example / Note'],
          rows: [
            ['Shakespearean Sonnet', '14 lines: 3 quatrains + rhyming couplet (ABAB CDCD EFEF GG)', 'Volta (turn in thought) often hits at line 9 or the closing couplet'],
            ['Petrarchan (Italian) Sonnet', '14 lines: Octave (ABBAABBA) + Sestet (CDCDCD / CDECDE)', 'Octave poses a problem; Sestet resolves it'],
            ['Blank Verse vs Free Verse', 'Blank = UNRHYMED iambic pentameter; Free = NO fixed metre AND NO fixed rhyme', 'Shakespearean drama uses Blank Verse extensively!'],
            ['Stanza Lengths', 'Couplet (2), Tercet (3), Quatrain (4), Sestet (6), Octave (8)', 'Heroic couplet = two rhyming iambic pentameter lines'],
            ['Elegy / Dirge', 'Solemn lamentation mourning death or loss', 'Dirge is typically shorter and meant to be sung at a funeral'],
            ['Panegyric / Ode', 'Elevated lyric celebrating a hero, idea, or object of admiration', 'Traditional African praise poetry is panegyric!'],
          ],
        },
      },
      {
        title: '2. Sound Devices & Rhythm (Scansion Basics)',
        paragraphs: [
          'Trace end-rhyme patterns, metrical beat, and refrains quickly in unseen verse:',
        ],
        bullets: [
          {
            label: 'How to Map Any Rhyme Scheme Quickly',
            detail: 'Assign "A" to line 1’s end sound. Every new end sound gets the next alphabet letter (B, C, D…), while matching sounds repeat their original letter (e.g. night/sun/light/run = ABAB).',
          },
          {
            label: 'Iambic Pentameter Heartbeat',
            detail: '5 iambs (unstressed-STRESSED: da-DUM × 5 = 10 syllables): "Shall I comPARE thee TO a SUMmer’s DAY?"',
          },
          {
            label: 'Refrain & Repetition',
            detail: 'A refrain repeats an entire line or stanza at regular intervals (like a song chorus) to reinforce central mood and rhythm.',
          },
        ],
      },
      {
        title: '3. Watch Out for Blank Verse vs Free Verse!',
        paragraphs: [
          'The most frequently swapped pair in Literature Objective papers is Blank Verse vs Free Verse:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Blank Verse HAS Rules; Free Verse Breaks Them!',
          body: '• BLANK VERSE = No rhyme, YES strict regular metre (specifically iambic pentameter!).\n• FREE VERSE = Neither rhyme NOR regular metre—follows natural speech cadences!\nAlso remember: the poetic "I" speaker is the PERSONA, not automatically the poet!',
        },
      },
    ],
    examTraps: [
      'Blank verse is UNRHYMED but HAS regular iambic pentameter; Free verse lacks BOTH fixed rhyme and fixed metre!',
      'A sonnet ALWAYS has exactly 14 lines—either 3 quatrains + couplet (Shakespearean) or Octave + Sestet (Petrarchan).',
      'Enjambment means a grammatical thought runs OVER a line break without punctuation at the end of the line.',
    ],
    recap: [
      'Distinguish core forms: Sonnet (14 lines), Elegy/Dirge (mourning), Ode/Panegyric (praise), Ballad (story song), Epic (heroic narrative).',
      'Map end-rhyme schemes alphabetically (ABAB, AABB, ABBA); identify Blank vs Free verse cleanly.',
      'Enjambment continues syntax past line breaks; Caesura pauses mid-line.',
      'Separate Poet from Persona, Tone (speaker’s attitude), and Mood (reader’s emotional atmosphere).',
    ],
    quiz: [
      {
        id: '4-3-4-q1',
        question: 'How many lines make up a traditional sonnet, and what is the Shakespearean rhyme scheme?',
        options: [
          '12 lines; AABB CCDD EEFF',
          '14 lines; ABAB CDCD EFEF GG',
          '14 lines; AAAA BBBB CCCC DD',
          '16 lines; ABBA ABBA CDCD EE',
        ],
        correctIndex: 1,
        explanation: 'A Shakespearean sonnet has 14 lines arranged as three quatrains and a final rhyming couplet: ABAB CDCD EFEF GG.',
      },
      {
        id: '4-3-4-q2',
        question: 'What is the exact difference between Blank Verse and Free Verse?',
        options: [
          'Blank verse rhymes strictly, whereas free verse uses couplets',
          'Blank verse lacks rhyme yet maintains regular iambic pentameter; free verse has neither fixed rhyme nor fixed metre',
          'Blank verse has only 14 lines',
          'They are identical terms',
        ],
        correctIndex: 1,
        explanation: 'Blank verse is unrhymed iambic pentameter; free verse abandons both regular metre and rhyme scheme.',
      },
      {
        id: '4-3-4-q3',
        question: 'A solemn lyrical poem written to mourn the death of a respected leader or friend is an:',
        options: ['Ode', 'Elegy', 'Epigram', 'Limerick'],
        correctIndex: 1,
        explanation: 'An elegy is a reflective poem lamenting death or loss.',
      },
      {
        id: '4-3-4-q4',
        question: 'What poetic technique appears here: "I wandered lonely as a cloud / That floats on high o’er vales and hills"?',
        options: ['Caesura', 'Enjambment (run-on line)', 'Refrain', 'Dirge'],
        correctIndex: 1,
        explanation: 'There is no punctuation at the end of line 1; the grammatical thought flows directly into line 2 (enjambment).',
      },
      {
        id: '4-3-4-q5',
        question: 'What is the rhyme scheme of these four lines ending in: (1) sky, (2) song, (3) high, (4) long?',
        options: ['AABB', 'ABBA', 'ABAB', 'ABCD'],
        correctIndex: 2,
        explanation: 'sky (A), song (B), high rhymes with sky (A), long rhymes with song (B) → ABAB (alternate rhyme).',
      },
      {
        id: '4-3-4-q6',
        question: 'An eight-line stanza or the opening eight lines of a Petrarchan sonnet is called an:',
        options: ['Octave', 'Sestet', 'Quatrain', 'Tercet'],
        correctIndex: 0,
        explanation: 'An 8-line unit is an octave (followed by a 6-line sestet in a Petrarchan sonnet).',
      },
      {
        id: '4-3-4-q7',
        question: 'What term describes the invented voice speaking inside a poem (distinct from the poet’s own biography)?',
        options: ['Antagonist', 'Persona', 'Foil', 'Epilogue'],
        correctIndex: 1,
        explanation: 'The "persona" is the dramatic mask or fictional speaker through whom the poet speaks.',
      },
      {
        id: '4-3-4-q8',
        question: 'A deliberate pause inside the middle of a line of poetry—such as "To err is human; || to forgive, divine"—is called a:',
        options: ['Enjambment', 'Refrain', 'Caesura', 'Panegyric'],
        correctIndex: 2,
        explanation: 'A strong rhythmic break or pause inside a verse line is a caesura.',
      },
    ],
  },
  {
    topicId: '4-3-5',
    readMinutes: 10,
    definitions: [
      {
        term: 'Formal Report Writing',
        definition:
          'An objective, factual document commissioned by an authority or committee (e.g. investigating a laboratory fire or hostel theft) written in clear past/passive structures with Title, Introduction/Terms of Reference, Findings, Conclusion, Recommendations, and Sign-Off.',
      },
      {
        term: 'Article for Publication',
        definition:
          'A journalistic prose piece written for a school magazine or national newspaper—NEVER a letter! Requires an eye-catching Title, Writer’s Byline (name + class/location at top or bottom), engaging hook, analytical body paragraphs, and memorable closing.',
      },
      {
        term: 'Eyewitness Account vs Committee Report',
        definition:
          'A personal report (e.g. police eyewitness report) keeps clear chronological narrative ("At 8:15 a.m.…"), whereas a formal committee report organises findings under numbered/clear thematic subheadings with actionable recommendations.',
      },
    ],
    bigIdea:
      'Every year, thousands of candidates lose 10 Organisation marks by turning "Write an article for publication in your school magazine" into a LETTER to the Editor! An Article has ZERO addresses and ZERO "Dear Sir"—just a bold Title, engaging paragraphs for readers, and your Name & Class/Town at the end!',
    sections: [
      {
        title: '1. Newspaper/Magazine Article vs Formal Committee Report',
        paragraphs: [
          'Compare exact structural elements required for Articles and Formal Investigative Reports:',
        ],
        table: {
          headers: ['Feature', 'Article for Publication', 'Formal Investigation Report'],
          rows: [
            ['Postal Addresses?', 'NONE! (Never address the Editor in the article body)', 'NONE (unless framed as covering memo; standard WAEC report uses formal Title)'],
            ['Heading / Title', 'Catchy, centred & underlined Title ("THE DIGITAL CLASSROOM REVOLUTION")', 'Formal descriptive Title ("REPORT OF THE COMMITTEE ON THE SCIENCE LAB INCIDENT")'],
            ['Opening', 'Engaging journalistic hook for general readers', 'Terms of Reference (who commissioned it, purpose, date, committee members)'],
            ['Body & Tone', 'Semi-formal to formal, persuasive/analytical, vivid examples', 'Strictly objective, factual, impersonal ("It was observed that…", clear subheadings)'],
            ['Ending & Sign-Off', 'Memorable parting thought + Name + School/Town (e.g. Ngozi Okafor, SS3, Enugu)', 'Conclusion + Bulleted/Paragraph Recommendations + Signature, Name, Position, Date'],
          ],
        },
      },
      {
        title: '2. Anatomy of an A-Grade Formal Report',
        paragraphs: [
          'Organise investigative reports systematically from Terms of Reference through Recommendations:',
        ],
        bullets: [
          {
            label: '1. Title & Terms of Reference',
            detail: 'State clearly WHY the report was requested, by WHOM, and WHEN the inquiry took place ("Following the Principal’s directive of 5th May…").',
          },
          {
            label: '2. Method of Investigation & Findings',
            detail: 'Describe how facts were gathered (site inspection, interviews with eyewitnesses) and report verified facts objectively without emotional bias or hearsay.',
          },
          {
            label: '3. Conclusion & Practical Recommendations',
            detail: 'Match each finding to a concrete, realistic recommendation (e.g. "Install two fire extinguishers per laboratory" rather than vague wishes).',
          },
        ],
      },
      {
        title: '3. Watch Out for the "Article vs Letter to Editor" Trap!',
        paragraphs: [
          'Read the exam prompt word carefully before picking up your pen:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Different Prompts — Two Completely Different Layouts!',
          body: '• "Write a LETTER TO THE EDITOR of a national daily about…" ⇒ Use FULL FORMAL LETTER layout (2 addresses, Dear Sir, Heading, Yours faithfully, Signature, Full Name).\n• "Write an ARTICLE FOR PUBLICATION in a national newspaper / school magazine on…" ⇒ NO addresses, NO Dear Sir, NO Yours faithfully! Write ONLY: Title → Article Body → Byline (Full Name & Town/Class)!',
        },
      },
    ],
    examTraps: [
      'Putting "The Editor, Daily Times…" and "Dear Sir," on an ARTICLE FOR PUBLICATION turns it into the wrong format!',
      'Using emotional slang, exclamation rants, or unverified gossip inside a formal investigative report violates objective tone.',
      'Signing a newspaper article with "Yours faithfully" instead of just your Full Name and Location/Class costs Organisation marks.',
    ],
    recap: [
      'An Article for Publication has a sharp Title, engaging reader-focused body paragraphs, and a Byline (Name + Class/Location)—NO addresses or letter sign-off.',
      'A Letter to the Editor uses full Formal Letter structure (2 addresses, Dear Sir, Heading, Yours faithfully).',
      'A Formal Report includes Title, Terms of Reference/Introduction, Findings, Conclusion, Recommendations, and official Signature/Designation.',
      'Report tone must stay factual, evidence-based, and objective.',
    ],
    quiz: [
      {
        id: '4-3-5-q1',
        question: 'An exam prompt reads: "Write an article suitable for publication in your school magazine on the dangers of exam malpractice." Which elements belong in your layout?',
        options: [
          'Writer’s address, Editor’s address, Dear Sir, and Yours faithfully',
          'A captivating Title, engaging paragraphs for student readers, and your Name & Class at the bottom',
          'Protocol vocatives starting with "The Chairman of the Occasion"',
          'Terms of Reference and committee witness signatures',
        ],
        correctIndex: 1,
        explanation: 'An article for publication contains a Title, journalistic body paragraphs, and a byline (Name + Class/City)—never letter addresses or salutations.',
      },
      {
        id: '4-3-5-q2',
        question: 'Which section in a formal committee report explains WHO ordered the investigation and WHAT it was tasked to examine?',
        options: ['Recommendations', 'Byline', 'Terms of Reference / Introduction', 'Epilogue'],
        correctIndex: 2,
        explanation: 'The Terms of Reference/Introduction identifies the commissioning authority, committee purpose, and scope.',
      },
      {
        id: '4-3-5-q3',
        question: 'Which sentence maintains the objective, factual tone required in a formal investigative report?',
        options: [
          'Everyone knows the stupid watchman was totally asleep on duty!',
          'Inspection of the east fence revealed a two-metre breach beside the generator house.',
          'I personally felt really heartbroken seeing the messy storeroom.',
          'The culprits better watch out because karma is coming!',
        ],
        correctIndex: 1,
        explanation: 'Formal reports rely on verifiable observation ("Inspection revealed…") rather than emotional accusation or slang.',
      },
      {
        id: '4-3-5-q4',
        question: 'How does "a letter to the editor" differ structurally from "an article for publication"?',
        options: [
          'They have identical formats',
          'A letter to the editor requires formal letter layout (two addresses, Dear Sir, Heading, Yours faithfully), whereas an article uses Title + Body + Byline only',
          'An article uses two addresses while a letter uses none',
          'A letter to the editor has no title or heading',
        ],
        correctIndex: 1,
        explanation: 'Candidates must read prompts closely: "letter to the editor" = formal letter format; "article for publication" = magazine/newspaper article format.',
      },
      {
        id: '4-3-5-q5',
        question: 'In a formal report on declining library usage, what should directly follow the Conclusion?',
        options: [
          'Yours sincerely',
          'Practical, actionable Recommendations tied to the findings, followed by Sign-Off (Signature, Name, Title, Date)',
          'The writer’s home address at top-right',
          'A fictional dialogue',
        ],
        correctIndex: 1,
        explanation: 'Formal investigative reports end with concrete Recommendations and formal authentication (Signature, Full Name, Designation, Date).',
      },
      {
        id: '4-3-5-q6',
        question: 'Where can your name ("byline") appear in a magazine or newspaper article?',
        options: [
          'Written after "Yours faithfully,"',
          'Right beneath the Title ("By Adewale Tunde") or at the bottom right with your Class/City',
          'Inside the first sentence of every paragraph',
          'Articles must remain completely anonymous',
        ],
        correctIndex: 1,
        explanation: 'Either directly under the headline or cleanly signed at the end with Name and Class/Town is standard WAEC practice.',
      },
      {
        id: '4-3-5-q7',
        question: 'Which headline best suits a newspaper article discussing youth entrepreneurship?',
        options: [
          'DEAR SIR, YOUTH UNEMPLOYMENT',
          'REPORT ON JOBLESSNESS SUBMITTED BY ME',
          'FROM JOB SEEKERS TO JOB CREATORS: EMPOWERING YOUNG INNOVATORS',
          'ESSAY NUMBER THREE',
        ],
        correctIndex: 2,
        explanation: 'An article headline should be concise, informative, and engaging to attract newspaper/magazine readers.',
      },
      {
        id: '4-3-5-q8',
        question: 'Why must eyewitness police or school incident reports preserve strict chronological order?',
        options: [
          'To sound poetic',
          'So investigators can reconstruct exact times, sequences, and responsibility clearly',
          'To reach 2,000 words',
          'To avoid using past tense verbs',
        ],
        correctIndex: 1,
        explanation: 'Clear time-ordered facts establish exactly what transpired first, next, and last.',
      },
    ],
  },
  {
    topicId: '4-3-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Three-Paper WAEC/NECO English Blueprint',
        definition:
          'Paper 1 (Objective Lexis & Structure — 80 questions: Synonyms, Antonyms, Idioms, Interpretation, Registers/Cloze, Grammar), Paper 2 (Continuous Writing + Comprehension + Summary — ~2 hours), and Paper 3 (Test of Orals — Vowels, Consonants, Rhymes, Stress, Emphatic Stress).',
      },
      {
        term: 'Time-Budgeting Strategy',
        definition:
          'Allocating fixed minutes per section proportional to marks so no single essay or stubborn MCQ steals time from the high-mark Summary section.',
      },
      {
        term: '5-Minute Mechanical Proofreading Pass',
        definition:
          'A dedicated final scan checking exclusively for the top 5 mark-drainers: Subject-Verb Concord, Tense Consistency, Apostrophes, Comma Splices/Full Stops, and Spelling.',
      },
    ],
    bigIdea:
      'Brilliant English students don’t fail from lack of ideas—they lose grades to time misallocation (spending 75 minutes on the Essay and rushing Summary!) and careless mechanical slips. Treat exam time like a strict budget and save 5 minutes to hunt down Mechanical Accuracy leaks!',
    sections: [
      {
        title: '1. Optimal Paper 2 Time Budget (120 Minutes / 100 Marks)',
        paragraphs: [
          'Allocate minutes strictly in line with section mark weights so Summary never gets rushed:',
        ],
        table: {
          headers: ['Paper 2 Section', 'Mark Share', 'Target Time', 'Execution Priority'],
          rows: [
            ['Section A: Essay / Letter / Speech / Article', '50 marks', '50 mins (5 plan + 40 write + 5 proofread)', 'Verify exact format & hit 450+ clean words'],
            ['Section B: Comprehension Passage', '20 marks', '30 mins', 'Read questions FIRST; check replacement grammar & grammatical name+function'],
            ['Section C: Summary Passage', '30 marks', '35 mins', 'Extract exact number of points; write crisp complete paraphrased sentences'],
            ['Final Cross-Check Buffer', '—', '5 mins', 'Check question numbering, omitted sentences, spelling & punctuation'],
          ],
        },
      },
      {
        title: '2. High-Return Diagnostic Checklist Before Submitting',
        paragraphs: [
          'Run this rapid quality audit across Continuous Writing, Comprehension, and Summary:',
        ],
        bullets: [
          {
            label: '1. Format Lock (Section A)',
            detail: 'Did a Formal Letter get 2 addresses + Heading + "Yours faithfully"? Did an Article avoid "Dear Sir"? Did a Debate pick ONE clear side?',
          },
          {
            label: '2. Grammar & Replacement Verification (Section B)',
            detail: 'Did every "grammatical name and function" name BOTH the exact clause/phrase AND the exact verb/noun it modifies/qualifies? Do all word replacements fit seamlessly in tense and class?',
          },
          {
            label: '3. Sentence-Limit Compliance (Section C)',
            detail: 'Count your numbered summary sentences—exact match to prompt ("in four sentences, one for each…"), zero fragments, zero "mindless lifting"!',
          },
        ],
      },
      {
        title: '3. Paper 1 & Paper 3 (MCQ & Test of Orals) Guessing Discipline',
        paragraphs: [
          'In Objective papers, eliminate clearly impossible distractors first rather than hovering over one tricky item:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Active Elimination & Pacing!',
          body: '• Never leave any MCQ blank (zero penalty for guessing after eliminating two wrong choices!).\n• In Test of Orals, whisper words silently under your breath testing RP sound (quay=key, sew=so, chalet=/ʃ/, work=/ɜː/), and use Suffix Rules + Opposite Swap for Stress & Emphatic Stress!',
        },
      },
    ],
    examTraps: [
      'Spending 70–80 minutes polishing the 50-mark Essay and leaving only 15 minutes for the 30-mark Summary throws away huge easy marks!',
      'Using British/Nigerian standard spelling inconsistently or mixing "color/colour" and "program/programme" in the same essay.',
      'Forgetting to check whether an essay prompt asks for a Speech, Article, Report, or Letter before writing the first line.',
    ],
    recap: [
      'Budget Paper 2 strictly: ~50 min Essay (50%), ~30 min Comprehension (20%), ~35 min Summary (30%), + 5 min final check.',
      'Always spend 5 minutes outlining an essay before writing and 5 minutes proofreading mechanical accuracy at the end.',
      'Double-check prompt format, 450-word minimum, exact grammatical name+function answers, and complete paraphrased summary sentences.',
      'In Objective Lexis and Test of Orals, eliminate wrong word-classes/literal idiom traps first and trust phonetic/stress rules.',
    ],
    quiz: [
      {
        id: '4-3-6-q1',
        question: 'In a 120-minute Paper 2 exam (Essay 50 marks, Comprehension 20 marks, Summary 30 marks), which time plan is best balanced?',
        options: [
          '90 mins Essay, 20 mins Comprehension, 10 mins Summary',
          '50 mins Essay, 30 mins Comprehension, 35 mins Summary, 5 mins final check',
          '30 mins Essay, 60 mins Comprehension, 30 mins Summary',
          'Spend all time rewriting Essay twice',
        ],
        correctIndex: 1,
        explanation: 'Matching time closely to mark weight ensures the 30-mark Summary gets adequate careful paraphrasing and review.',
      },
      {
        id: '4-3-6-q2',
        question: 'What should you spend the FIRST 5 minutes of Section A (Continuous Writing) doing?',
        options: [
          'Writing as fast as possible without thinking ahead',
          'Reading the prompt carefully to lock in exact format/stance and sketching a 3–4 paragraph outline',
          'Counting lines on the answer booklet',
          'Memorising proverbs',
        ],
        correctIndex: 1,
        explanation: 'Checking format (letter/speech/article/debate) and planning 3–4 paragraph points prevents drifting off-topic.',
      },
      {
        id: '4-3-6-q3',
        question: 'During the final 5-minute Mechanical Accuracy proofreading pass, which error checklist saves the most deducted half-marks?',
        options: [
          'Checking font style',
          'Checking concord, tense consistency, apostrophes (its/it’s, yours), comma splices, and spelling',
          'Counting adjectives',
          'Erasing paragraphs to make the essay shorter than 300 words',
        ],
        correctIndex: 1,
        explanation: 'Concord, tense shifts, apostrophes, punctuation boundaries, and misspellings account for the vast majority of 0.5-mark deductions.',
      },
      {
        id: '4-3-6-q4',
        question: 'In Paper 1 (Objective Synonyms/Antonyms), how can you often eliminate two wrong options immediately even before choosing the meaning?',
        options: [
          'Pick the longest option',
          'Eliminate any option whose part of speech or verb tense does NOT match the underlined word',
          'Always pick option C',
          'Pick words that sound similar',
        ],
        correctIndex: 1,
        explanation: 'Synonyms and antonyms must share the same grammatical class/tense as the tested word.',
      },
      {
        id: '4-3-6-q5',
        question: 'When stuck on a Test of Orals stress question like "democratisation", which reliable rule resolves stress immediately?',
        options: [
          'Guess the first syllable',
          'Apply the "-tion" rule: primary stress falls on the syllable right before "-tion" (de-mo-cra-ti-ZA-tion)',
          'Stress the longest vowel letter',
          'Count consonants',
        ],
        correctIndex: 1,
        explanation: 'Suffixes "-tion/-sion" reliably place primary stress on the immediately preceding syllable.',
      },
      {
        id: '4-3-6-q6',
        question: 'Before handing in Section C (Summary Writing), what final check prevents automatic half-mark losses?',
        options: [
          'Confirming each point is a complete paraphrased sentence matching the requested count, with no examples or fragments',
          'Adding five personal recommendations at the end',
          'Copying one extra long quote for emphasis',
          'Replacing sentences with single-word bullets',
        ],
        correctIndex: 0,
        explanation: 'Every summary answer must be a complete, concise, paraphrased sentence answering only what was asked.',
      },
      {
        id: '4-3-6-q7',
        question: 'Why should you avoid mixing American ("color, center") and British ("colour, centre") spellings inconsistently in a Nigerian WAEC/NECO paper?',
        options: [
          'It affects Mechanical Accuracy consistency (WAEC expects consistent British English)',
          'British words are shorter',
          'American spelling is illegal worldwide',
          'Dictionaries ban both',
        ],
        correctIndex: 0,
        explanation: 'WAEC/NECO follows standard British English conventions; inconsistent hybrid spelling triggers mechanical accuracy penalties.',
      },
      {
        id: '4-3-6-q8',
        question: 'If 2 minutes remain in Paper 1 (Objective) and 4 hard questions are still blank, what is the smartest exam action?',
        options: [
          'Leave all four blank',
          'Eliminate obviously impossible choices and shade the best remaining answer for all four',
          'Erase your first ten answers',
          'Write an explanation beside the bubbles',
        ],
        correctIndex: 1,
        explanation: 'WAEC/JAMB Objective papers do NOT apply negative marking, so leaving questions blank forfeits free probability.',
      },
    ],
  },
];
