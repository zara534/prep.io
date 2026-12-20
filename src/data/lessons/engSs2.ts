import { TopicLesson } from './types';

export const ENG_SS2: TopicLesson[] = [
  {
    topicId: '4-2-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'COEA Marking Scheme',
        definition:
          'WAEC/NECO Continuous Writing (50 marks total) is graded strictly across four pillars: Content (10 — relevance & completeness), Organisation (10 — paragraphing & coherence), Expression (20 — vocabulary & sentence variety), and Mechanical Accuracy (10 — grammar, spelling, punctuation).',
      },
      {
        term: 'Topic Sentence & Paragraph Coherence',
        definition:
          'Every body paragraph should explore ONE clear central idea stated in its topic sentence, backed by concrete details and linked smoothly to the next paragraph with transitional markers.',
      },
      {
        term: 'Four Major Essay Genres',
        definition:
          'Narrative (tells a story/event chronologically, past tense), Descriptive (paints sensory details of a place/person/scene), Argumentative/Debate (defends ONE clear stance with persuasive evidence), Expository (explains how something works or analyses a social issue objectively).',
      },
    ],
    bigIdea:
      'Look at the numbers: Expression alone carries 20 out of 50 marks, and Mechanical Accuracy deducts 0.5 marks for EVERY spelling, tense, or punctuation slip! Writing a clean, vivid, 450-word essay beats a messy 800-word essay every single time!',
    sections: [
      {
        title: '1. Comparing the Four Essay Types',
        paragraphs: [
          'Tailor your tense, structure, and evidence to match the chosen essay genre:',
        ],
        table: {
          headers: ['Essay Type', 'Primary Goal & Tense', 'Key Structure Tip'],
          rows: [
            ['Narrative', 'Tell a believable story illustrating a proverb or event (Past tense)', 'Hook opening → Rising suspense → Climax → Moral resolution'],
            ['Descriptive', 'Make reader see, hear, smell, and feel a scene/person', 'Spatial order (outside → inside, top → bottom) + sensory adjectives'],
            ['Argumentative / Debate', 'Persuade audience to adopt ONE side ONLY ("I propose/oppose…")', 'Take a clear side! Acknowledge 1 opposing point and refute it cleanly'],
            ['Expository', 'Explain processes, causes, or solutions logically (Present tense)', 'Clear thesis → 3–4 well-supported analytical paragraphs → Summary conclusion'],
          ],
        },
      },
      {
        title: '2. Blueprint for a High-Scoring WAEC Essay (~450 Words)',
        paragraphs: [
          'Plan cleanly and distribute paragraphs effectively across your essay:',
        ],
        bullets: [
          {
            label: '1. 5-Minute Outline Before Writing',
            detail: 'Jot 3–4 distinct paragraph points on rough paper so your essay never wanders off-topic (off-topic essays score 0 in Content!).',
          },
          {
            label: '2. Introduction (1 Paragraph)',
            detail: 'Grab attention with a brief hook or clear context, then state your thesis or direction clearly without empty clichés ("As the saying goes from time immemorial…").',
          },
          {
            label: '3. Body Paragraphs (3–4 Paragraphs)',
            detail: 'One main point per paragraph! Vary sentence length—mix punchy short sentences with smooth complex sentences—and use transitions ("Furthermore", "Conversely", "Consequently").',
          },
          {
            label: '4. Word Count Discipline',
            detail: 'WAEC sets a MINIMUM of 450 words. Writing far below 450 reduces your maximum possible marks in Content and Mechanical Accuracy proportionally!',
          },
        ],
      },
      {
        title: '3. Watch Out for Mechanical Accuracy & Mixed Stances!',
        paragraphs: [
          'Two avoidable errors destroy otherwise brilliant essays:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Fatal Essay Mistakes!',
          body: '1. Sitting on the fence in a Debate/Argumentative essay ("Both boarding and day schools are good and bad…") violates the task—choose ONE clear stance and defend it!\n2. Dropping to zero in Mechanical Accuracy: every misspelt word, missed comma/period, SMS abbreviation ("u", "cos", "b4"), or concord error costs 0.5 marks out of 10!',
        },
      },
    ],
    examTraps: [
      'Writing fewer than the required 450 words causes proportional mark cuts in Content and Mechanical Accuracy.',
      'In a debate or argumentative essay, NEVER conclude "both sides are equally right"—commit firmly to ONE side.',
      'Avoid informal slang, SMS shorthand ("u", "2moro", "bcos"), and unverified clichés in formal essays.',
    ],
    recap: [
      'Continuous Writing is scored on Content (10), Organisation (10), Expression (20), and Mechanical Accuracy (10).',
      'Respect the ~450-word minimum and stick to one clear idea per paragraph.',
      'Narrative = past tense plot & climax; Descriptive = sensory precision; Argumentative = one clear stance; Expository = logical explanation.',
      'Proofread the last 5 minutes specifically for concord, spelling, apostrophes, and sentence boundaries.',
    ],
    quiz: [
      {
        id: '4-2-0-q1',
        question: 'Which pillar carries the HIGHEST single mark allocation (20 out of 50) in WAEC Continuous Writing?',
        options: ['Content', 'Organisation', 'Expression', 'Mechanical Accuracy'],
        correctIndex: 2,
        explanation: 'WAEC allocates 20 marks to Expression, compared to 10 each for Content, Organisation, and Mechanical Accuracy.',
      },
      {
        id: '4-2-0-q2',
        question: 'When writing an argumentative essay on "Day Schools Are Better Than Boarding Schools", what must you do?',
        options: [
          'Argue equally in favour of both systems in your conclusion',
          'Take one clear side (either support or oppose) and defend it logically',
          'Write only dialogue between two friends',
          'Ignore opposing arguments completely without mentioning them',
        ],
        correctIndex: 1,
        explanation: 'An argumentative/debate essay requires taking one definite stance and persuading the reader.',
      },
      {
        id: '4-2-0-q3',
        question: 'What is the minimum recommended word count for a WAEC/NECO Senior Secondary essay?',
        options: ['150 words', '250 words', '450 words', '1,000 words'],
        correctIndex: 2,
        explanation: 'WAEC specifies "not less than 450 words" so candidates have sufficient scope for full marks.',
      },
      {
        id: '4-2-0-q4',
        question: 'Which essay genre relies most heavily on vivid sensory imagery (sight, sound, smell, texture) rather than chronological plot?',
        options: ['Expository essay', 'Descriptive essay', 'Argumentative essay', 'Report writing'],
        correctIndex: 1,
        explanation: 'Descriptive writing immerses the reader in sensory detail.',
      },
      {
        id: '4-2-0-q5',
        question: 'What is the main purpose of a topic sentence in a body paragraph?',
        options: [
          'To introduce the essay’s title',
          'To state the single main idea developed inside that paragraph',
          'To replace the conclusion',
          'To list random proverbs',
        ],
        correctIndex: 1,
        explanation: 'A clear topic sentence anchors paragraph unity so every supporting sentence stays focused.',
      },
      {
        id: '4-2-0-q6',
        question: 'What happens to a candidate’s score in Mechanical Accuracy when 20+ spelling, concord, and punctuation errors occur?',
        options: [
          'No marks are lost if the handwriting is neat',
          '0.5 marks is deducted per ring/error, potentially wiping out all 10 Mechanical Accuracy marks',
          'Expression marks automatically double',
          'Only the title is penalised',
        ],
        correctIndex: 1,
        explanation: 'Each mechanical error deducts 0.5 marks out of 10, making final proofreading vital.',
      },
      {
        id: '4-2-0-q7',
        question: 'Which essay genre typically uses Past Simple and Past Continuous tenses to narrate events leading to a climax?',
        options: ['Expository essay', 'Narrative essay', 'Argumentative debate', 'Formal letter of inquiry'],
        correctIndex: 1,
        explanation: 'Narrative essays tell stories of past events using past tenses and rising tension toward a climax.',
      },
      {
        id: '4-2-0-q8',
        question: 'Which transitional phrase best introduces a contrasting point in an expository or argumentative essay?',
        options: ['In addition', 'Consequently', 'Conversely', 'For instance'],
        correctIndex: 2,
        explanation: '"Conversely" signals an opposing contrast ("In addition" adds; "Consequently" shows result).',
      },
    ],
  },
  {
    topicId: '4-2-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Formal Letter',
        definition:
          'An official letter written to a person in authority or an institution (Principal, Editor, Minister, Manager). Uses TWO addresses, a formal salutation, a clear underlined/capitalised HEADING, polite objective tone (no contractions/slang), and closes "Yours faithfully, [Signature], [Full Name]".',
      },
      {
        term: 'Semi-Formal Letter',
        definition:
          'Written to an adult acquaintance, teacher, or distant elder you respect (not an intimate peer, yet not a stranger official). Uses ONE address (writer’s), NO heading, "Dear Mr. Adewale,", polite warm tone, and closes "Yours sincerely, [First Name or Full Name]".',
      },
      {
        term: 'Informal Letter',
        definition:
          'Written to a close friend, sibling, or parent. Uses ONE address (writer’s), NO heading, warm chatty salutation ("Dear Tolu,"), natural contractions allowed ("I’m, didn’t"), and closes "Yours sincerely / Your friend / Love, [First Name only]".',
      },
    ],
    bigIdea:
      'Every letter type has an exact layout skeleton—and examiners check layout BEFORE reading sentence two! Lock in this contrast: Formal = 2 addresses + Title Heading + "Yours faithfully" + Signature + Full Name; Informal = 1 address + NO heading + "Yours sincerely" + First Name only!',
    sections: [
      {
        title: '1. Letter Format Comparison Matrix',
        paragraphs: [
          'Match addresses, salutations, headings, tone, and complimentary closes strictly to the recipient:',
        ],
        table: {
          headers: ['Feature', 'Formal Letter', 'Semi-Formal Letter', 'Informal Letter'],
          rows: [
            ['Addresses', '2 (Writer top-right; Recipient left below date)', '1 (Writer top-right only)', '1 (Writer top-right only)'],
            ['Salutation', 'Dear Sir, / Dear Madam,', 'Dear Mr. Bello, / Dear Uncle,', 'Dear Chidi, / Dear Mum,'],
            ['Subject Heading', 'REQUIRED (centred & underlined or ALL CAPS)', 'NONE', 'NONE'],
            ['Tone & Language', 'Formal; NO contractions ("don’t"), NO slang', 'Polite, respectful; rare mild contractions', 'Warm, conversational; contractions OK (avoid crude slang)'],
            ['Subscription (Close)', 'Yours faithfully, (+ Signature + Full Name)', 'Yours sincerely, (+ First/Full Name)', 'Yours sincerely, / Your cousin, (+ First Name ONLY)'],
          ],
        },
      },
      {
        title: '2. Punctuation Inside Addresses, Dates & Sign-Offs',
        paragraphs: [
          'Format top addresses, official recipient blocks, and signatures cleanly for full Organisation marks:',
        ],
        bullets: [
          {
            label: 'Writer’s Address & Date Placement',
            detail: 'Top right corner, e.g.:\nFederal Government College,\nP.M.B. 1045,\nEnugu.\n14th June, 2025.',
          },
          {
            label: 'Formal Letter Sign-Off Precision',
            detail: 'Write "Yours faithfully," (capital Y, small f, comma!), then your handwritten signature directly beneath, then your FULL NAME (First + Surname) beneath the signature.',
          },
          {
            label: 'Letter to the Editor (Special Formal Format)',
            detail: 'Address recipient on the left as:\nThe Editor,\nThe Guardian Newspaper,\nLagos.\nAnd NEVER forget the Subject Heading directly under "Dear Sir,"!',
          },
        ],
      },
      {
        title: '3. Classic Layout Traps That Cost Organisation Marks!',
        paragraphs: [
          'Candidates frequently mix features across formal and informal letters—like writing "Yours faithfully" to a friend or putting a title heading on an informal letter!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Memory Trick: "F" Goes With "Sir", "S" Goes With "Name"!',
          body: '• Don’t know their name ("Dear Sir / Dear Madam") → "Yours FAITHFULLY" (+ Signature + Full Name).\n• Know their name ("Dear Tolu" / "Dear Mr. Ojo") → "Yours SINCERELY".\nNever write "Your’s"—there is NO apostrophe in "Yours"! And never write "Yours Faithfully" with a capital F!',
        },
      },
    ],
    examTraps: [
      'NEVER put an apostrophe in "Yours" ("Your’s faithfully" is a mechanical error!) and keep "faithfully/sincerely" lowercase.',
      'In a Formal Letter, NEVER use contractions like "I’m", "can’t", or "won’t"—write "I am", "cannot", "will not".',
      'Adding a Title/Heading to an Informal Letter or omitting the Heading in a Formal Letter costs Organisation marks.',
    ],
    recap: [
      'Formal letters have 2 addresses, "Dear Sir/Madam,", a clear Heading, formal tone without contractions, and "Yours faithfully, [Signature], [Full Name]".',
      'Informal letters have 1 address, no heading, friendly tone, and "Yours sincerely, [First Name]".',
      'Semi-formal letters have 1 address, "Dear Mr./Mrs. [Surname],", polite respectful tone, and "Yours sincerely,". ',
      '"Yours" never takes an apostrophe, and "faithfully/sincerely" starts with a lowercase letter.',
    ],
    quiz: [
      {
        id: '4-2-1-q1',
        question: 'Which closing is strictly correct at the end of a formal letter beginning "Dear Sir,"?',
        options: [
          'Yours sincerely, Tunde',
          'Your’s faithfully, Tunde Adeyemi',
          'Yours Faithfully, [Signature] Tunde Adeyemi',
          'Yours faithfully, [Signature] Tunde Adeyemi',
        ],
        correctIndex: 3,
        explanation: 'Formal letters require "Yours faithfully," (capital Y, lowercase f, no apostrophe), followed by a signature and full name.',
      },
      {
        id: '4-2-1-q2',
        question: 'How many addresses must appear in a formal letter to the Commissioner for Health?',
        options: ['None', 'One (writer’s only)', 'Two (writer’s top-right and recipient’s left)', 'Three'],
        correctIndex: 2,
        explanation: 'Formal letters require BOTH the writer’s address (top-right) and the official recipient’s address (left, below the date).',
      },
      {
        id: '4-2-1-q3',
        question: 'Which feature belongs ONLY to a formal letter and must NOT appear in an informal letter to a cousin?',
        options: [
          'The writer’s address',
          'A date',
          'An underlined or capitalised subject heading below the salutation',
          'Paragraphs',
        ],
        correctIndex: 2,
        explanation: 'Subject headings are strictly required in formal letters and omitted in informal/semi-formal letters.',
      },
      {
        id: '4-2-1-q4',
        question: 'Which sentence is inappropriate in a formal application letter to a company director?',
        options: [
          'I am writing to apply for the position of laboratory assistant.',
          'I won’t let you down if I’m hired for this cool job.',
          'I completed my secondary education in June 2024.',
          'I would be grateful if my application receives favourable consideration.',
        ],
        correctIndex: 1,
        explanation: 'Formal letters prohibit contractions ("won’t", "I’m") and colloquial slang ("let you down", "cool").',
      },
      {
        id: '4-2-1-q5',
        question: 'You are writing a letter to your former Physics teacher asking for a recommendation. Which letter type and salutation fit best?',
        options: [
          'Informal — "Hey dude,"',
          'Formal — "Dear Sir," (+ two addresses + subject heading)',
          'Semi-formal — "Dear Mr. Okeke," (+ one address + "Yours sincerely,")',
          'Memorandum — "MEMO TO ALL"',
        ],
        correctIndex: 2,
        explanation: 'Writing personally to an adult teacher/acquaintance you know by name uses the semi-formal format.',
      },
      {
        id: '4-2-1-q6',
        question: 'How should an informal letter to your best friend be signed off?',
        options: [
          'Yours faithfully, + Signature + Full Name',
          'Yours sincerely, + First Name only',
          'Yours obediently, + Full Name + Phone Number',
          'Yours truly, + Title + Signature',
        ],
        correctIndex: 1,
        explanation: 'Informal letters end warmly ("Yours sincerely," / "Your friend,") followed by your first name only.',
      },
      {
        id: '4-2-1-q7',
        question: 'In a formal letter, where is the date placed?',
        options: [
          'After your signature at the bottom',
          'Directly beneath the writer’s address at the top-right',
          'Inside the subject heading',
          'Between the body and the closing',
        ],
        correctIndex: 1,
        explanation: 'The date stands directly below the writer’s top-right address before dropping to the recipient’s address on the left.',
      },
      {
        id: '4-2-1-q8',
        question: 'When writing to "The Editor" of a national newspaper, which combination is mandatory?',
        options: [
          'Writer’s address + Editor’s address + Dear Sir/Madam + Subject Heading + Yours faithfully + Signature + Full Name',
          'One address + Dear Editor + No heading + Yours sincerely',
          'Dear Friends + Subject Heading + First Name only',
          'No date + Informal contractions + Love',
        ],
        correctIndex: 0,
        explanation: 'A letter to the editor is a standard formal letter and requires all formal layout elements.',
      },
    ],
  },
  {
    topicId: '4-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Speech Writing (Public Address)',
        definition:
          'A written script prepared to be delivered aloud to a specific live audience on a formal or social occasion (welcome address, prize-giving day, valedictory speech, club symposium).',
      },
      {
        term: 'Vocatives (Protocol Hierarchy)',
        definition:
          'The formal opening acknowledgement greeting the audience in strict descending order of rank—from the highest dignitary/chairperson down to distinguished guests, staff, parents, and fellow students.',
      },
      {
        term: 'Rhetorical Devices for Oral Delivery',
        definition:
          'Audience-engaging tools suited for the ear: rhetorical questions, direct address ("Ladies and gentlemen"), repetition/anaphora, inclusive pronouns ("we", "our"), and clear signposting.',
      },
    ],
    bigIdea:
      'Unlike a silent essay or a formal letter, a speech is written FOR THE EAR! Your reader must practically HEAR the microphone: greet dignitaries from top rank down, establish your occasion immediately, use inclusive "we/us", and sign off directly to your listeners—NEVER write "Yours faithfully" on a speech!',
    sections: [
      {
        title: '1. Exact Structure of a Scoring WAEC Speech',
        paragraphs: [
          'Follow all five components of a ceremonial or school speech from title to spoken closing:',
        ],
        table: {
          headers: ['Section', 'What to Include', 'Example'],
          rows: [
            ['1. Title / Heading', 'Occasion, Speaker’s capacity, Date & Venue (centred & underlined)', 'WELCOME ADDRESS BY THE SENIOR PREFECT ON SPEECH DAY, 20TH JULY, 2025.'],
            ['2. Vocatives (Protocol)', 'Greet from highest office down to general audience', 'The Chairman of the Occasion, The Principal, Vice-Principals, Distinguished Guests, Dedicated Teachers, Parents, Fellow Students, Ladies and Gentlemen,'],
            ['3. Opening & Purpose', 'Thank audience/express honour + state speech purpose clearly', 'It gives me immense honour to welcome you all to…'],
            ['4. Body Paragraphs', '3–4 clear thematic points, vivid examples, rhetorical questions & inclusive "we"', 'Ask yourself: what legacy are we leaving behind?'],
            ['5. Closing & Gratitude', 'Restate key call to action + warm oral thanks (NO letter closing!)', 'Thank you all for listening, and may God bless our school.'],
          ],
        },
      },
      {
        title: '2. Speech vs Essay vs Formal Letter',
        paragraphs: [
          'Keep speech conventions sharply distinct from letter layouts and silent essays:',
        ],
        bullets: [
          {
            label: 'Never Put Addresses or "Yours faithfully"!',
            detail: 'A speech has NO postal addresses and NO letter sign-off. It ends with oral gratitude ("Thank you very much for your kind attention.").',
          },
          {
            label: 'Maintain Live Audience Awareness',
            detail: 'Re-engage listeners briefly in the middle ("Mr. Chairman, distinguished guests, consider for a moment…") so the script reads authentically as a spoken address rather than a flat essay.',
          },
          {
            label: 'Short Punchy Sentences + Anaphora',
            detail: 'Listeners follow shorter, rhythmic sentences easily ("Let us study with purpose. Let us serve with integrity. Let us make this year unforgettable.").',
          },
        ],
      },
      {
        title: '3. Watch Out for Protocol Order & Stage Directions!',
        paragraphs: [
          'Scrambling dignitaries or writing theatrical stage scripts loses Organisation marks.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Protocol Rank & No Play-Script Stage Cues!',
          body: '• Always rank vocatives from top authority downward (Chairman/Guest of Honour → Principal → Staff → Parents → Students).\n• Do NOT write "[clears throat]" or "[applause]" inside a formal WAEC speech—let the strength of your words carry the delivery!',
        },
      },
    ],
    examTraps: [
      'NEVER write postal addresses, "Dear Sir,", or "Yours faithfully" in a speech!',
      'Putting "Fellow students" BEFORE "The Principal" breaks formal protocol hierarchy.',
      'Re-acknowledging the audience once or twice in the body keeps it clearly a speech rather than an ordinary essay.',
    ],
    recap: [
      'Start a speech with an informative Title/Heading (who is speaking, occasion, date).',
      'Open with descending-rank vocatives ending with "Ladies and gentlemen".',
      'Use direct oral devices: inclusive pronouns ("we/our"), rhetorical questions, and periodic audience re-address.',
      'Conclude with a memorable summary call-to-action and formal spoken thanks—never a letter sign-off.',
    ],
    quiz: [
      {
        id: '4-2-2-q1',
        question: 'In a prize-giving day speech, which order of vocatives obeys proper formal protocol?',
        options: [
          'Fellow Students, The Principal, The Chairman, Ladies and Gentlemen',
          'The Chairman of the Occasion, The Principal, Distinguished Guests, Staff, Parents, Fellow Students, Ladies and Gentlemen',
          'Dear Sir, Dear Teachers, Dear Students',
          'Ladies and Gentlemen, The Guest of Honour, Friends',
        ],
        correctIndex: 1,
        explanation: 'Protocol strictly descends from highest authority (Chairman/Guest of Honour) down through Principal, Guests, Staff, Parents, and Students.',
      },
      {
        id: '4-2-2-q2',
        question: 'Which item must NEVER appear on a speech script?',
        options: [
          'A title indicating the speaker and occasion',
          'Rhetorical questions aimed at listeners',
          'The writer’s postal address and "Yours faithfully"',
          'A closing expression of gratitude',
        ],
        correctIndex: 2,
        explanation: 'Postal addresses and "Yours faithfully" belong to letters, not speeches.',
      },
      {
        id: '4-2-2-q3',
        question: 'What grammatical/stylistic feature best distinguishes a lively speech from a silent textbook essay?',
        options: [
          'Listing bibliographic footnotes',
          'Frequent direct audience address ("Mr. Chairman, ask yourselves…") and inclusive "we"',
          'Writing only passive voice sentences',
          'Using SMS abbreviations',
        ],
        correctIndex: 1,
        explanation: 'Direct address, inclusive "we", and rhetorical questions maintain active connection with live listeners.',
      },
      {
        id: '4-2-2-q4',
        question: 'How should a formal farewell speech properly conclude?',
        options: [
          'Yours sincerely, [First Name]',
          '[End of speech, bows and walks off stage]',
          'A brief summary call-to-action followed by "Thank you all for listening."',
          'Writing "P.S. Don’t forget the snacks."',
        ],
        correctIndex: 2,
        explanation: 'Speeches end smoothly with a parting message and spoken thanks to the audience.',
      },
      {
        id: '4-2-2-q5',
        question: 'What should a good speech heading state clearly?',
        options: [
          'Only the speaker’s nickname',
          'The occasion, the speaker’s official role, and the date/venue',
          'The audience’s home addresses',
          'A summary of every paragraph',
        ],
        correctIndex: 1,
        explanation: 'A clear speech title specifies the event/type of address, who is delivering it, and when/where.',
      },
      {
        id: '4-2-2-q6',
        question: 'Why is the repetition pattern "Let us build… Let us protect… Let us inspire…" effective in speech writing?',
        options: [
          'It creates rhythmic emphasis (anaphora) that listeners remember easily',
          'It increases word count without adding meaning',
          'It turns the speech into a poem',
          'It replaces the vocatives',
        ],
        correctIndex: 0,
        explanation: 'Parallel repetition (anaphora) makes spoken ideas memorable and persuasive for an oral audience.',
      },
      {
        id: '4-2-2-q7',
        question: 'Which opening line immediately after vocatives best fits a Senior Prefect’s speech welcoming new SS1 students?',
        options: [
          '"As I said in my last letter to you…"',
          '"It is my privilege to warmly welcome our newest students to the proud traditions of this college."',
          '"Today I want to define the word school from the dictionary."',
          '"Nobody asked me to speak here today."',
        ],
        correctIndex: 1,
        explanation: 'It immediately honours the occasion, acknowledges the target audience, and sets a welcoming tone.',
      },
      {
        id: '4-2-2-q8',
        question: 'Should a candidate include stage instructions like "[pauses dramatically and drinks water]" in an exam speech script?',
        options: [
          'Yes, in every single paragraph',
          'No—formal exam speeches rely on words and punctuation, not drama-script stage cues',
          'Only at the very top above the title',
          'Yes, inside parentheses after every sentence',
        ],
        correctIndex: 1,
        explanation: 'Unlike Drama play scripts, Speech Writing relies purely on well-crafted prose rather than theatrical stage directions.',
      },
    ],
  },
  {
    topicId: '4-2-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Simile vs Metaphor',
        definition:
          'A Simile compares two unlike things EXPLICITLY using "like" or "as" ("brave as a lion"). A Metaphor equates them DIRECTLY without like/as ("Chief Ojo IS a lion in court").',
      },
      {
        term: 'Oxymoron vs Paradox',
        definition:
          'An Oxymoron places two contradictory words SIDE BY SIDE ("cruel kindness", "open secret", "living dead"). A Paradox is a full statement that seems self-contradictory yet hides a deeper truth ("The child is father of the man").',
      },
      {
        term: 'Metonymy vs Synecdoche',
        definition:
          'Metonymy replaces a thing with a CLOSELY ASSOCIATED attribute ("The Crown" = the King; "The Pen is mightier than the Sword"). Synecdoche replaces a whole with its ACTUAL PART or vice versa ("All hands on deck" = sailors; "Nigeria won the cup" = national team).',
      },
    ],
    bigIdea:
      'Figures of speech turn plain literal language into high-voltage pictures and sounds! Whenever you spot two contradictory ideas, ask: "Are they two words side-by-side (Oxymoron) or a whole wise sentence (Paradox)?"',
    sections: [
      {
        title: '1. Complete Reference of Exam Figures of Speech',
        paragraphs: [
          'Recognise meaning, sound, and structural devices across prose, drama, and poetry:',
        ],
        table: {
          headers: ['Device', 'Definition', 'Classic Example'],
          rows: [
            ['Personification', 'Gives human traits/actions to non-human things', 'The angry storm swallowed the tiny canoe.'],
            ['Hyperbole', 'Deliberate extreme exaggeration for emphasis', 'I have told you a million times!'],
            ['Litotes', 'Understatement using negation of its opposite ("not bad")', 'Winning 12 trophies is no small achievement. (= huge!)'],
            ['Euphemism', 'Mild/polite expression replacing a harsh or taboo one', 'He passed away (= died); correctional facility (= prison)'],
            ['Verbal Irony', 'Saying the opposite of what you actually mean', 'Saying "Lovely weather!" during a flooded thunderstorm'],
            ['Dramatic Irony', 'Audience knows a crucial truth that a character does not', 'Audience sees the poison cup while the hero praises his host'],
            ['Apostrophe', 'Directly addressing an absent person, dead hero, or object', '"O Death, where is thy sting?"'],
            ['Alliteration', 'Repetition of initial consonant SOUNDS in close words', 'Peter Piper picked a peck… (watch SOUND, not just letter: "city centre" = /s/)'],
            ['Assonance', 'Repetition of internal VOWEL sounds in nearby words', 'The rAIn in SpAIn stays mAInly on the plAIn (/eɪ/)'],
            ['Onomatopoeia', 'Words whose sound imitates the real noise', 'buzz, hiss, splash, bang, clatter'],
          ],
        },
      },
      {
        title: '2. High-Frequency Confusable Pairs Clarified',
        paragraphs: [
          'Separate commonly mixed literary devices using clear structural tests:',
        ],
        bullets: [
          {
            label: 'Oxymoron vs Antithesis vs Paradox',
            detail: 'Oxymoron = two adjacent opposite words ("bittersweet", "deafening silence"). Antithesis = contrasting parallel clauses ("Man proposes, God disposes"). Paradox = surprising truth in contradiction ("More haste, less speed").',
          },
          {
            label: 'Simile Watch-Out: Not Every "Like" Is a Simile!',
            detail: '"Bola looks like her mother" compares two SIMILAR beings (two humans!) → NOT a simile! A true simile compares two UNLIKE categories ("Bola moves like a gazelle").',
          },
          {
            label: 'Pun (Play on Words)',
            detail: 'Uses double meanings for wit: "Seven days without water makes one weak (week)."',
          },
        ],
      },
      {
        title: '3. Watch Sound vs Spelling in Alliteration!',
        paragraphs: [
          'Phonetic sound—NOT silent alphabet letters—decides Alliteration and Assonance.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Sound Rules Over Spelling!',
          body: '"Knight knew no news" has K-K-N-N in spelling, yet starts with /n/ + /n/ + /n/ + /n/ (Alliteration of /n/!). Meanwhile "cat and city" starts with /k/ and /s/, so it is NOT alliteration!',
        },
      },
    ],
    examTraps: [
      '"He fights like his father" is a literal comparison, NOT a simile—similes must compare essentially DIFFERENT things.',
      'Oxymoron = 2 opposite words right next to each other ("open secret"); Paradox = full seemingly absurd truthful statement.',
      'Alliteration checks repeating initial SOUNDS, not letters ("phone photo" alliterates on /f/ even though spelt "ph").',
    ],
    recap: [
      'Simile uses like/as across unlike things; Metaphor states direct identity without like/as.',
      'Personification gives human qualities to objects/ideas; Apostrophe speaks directly to an absent/inanimate thing.',
      'Oxymoron pairs two opposite words; Paradox expresses a surprising truth through contradiction; Litotes uses double-negative understatement.',
      'Metonymy uses an associated symbol (The Bench = judges); Synecdoche uses a physical part for the whole (hands = workers).',
    ],
    quiz: [
      {
        id: '4-2-3-q1',
        question: 'Identify the figure of speech in: "The parting brought us a bittersweet joy."',
        options: ['Simile', 'Oxymoron', 'Euphemism', 'Onomatopoeia'],
        correctIndex: 1,
        explanation: '"Bittersweet" places two directly opposite words ("bitter" + "sweet") side by side → Oxymoron.',
      },
      {
        id: '4-2-3-q2',
        question: 'Which sentence illustrates METONYMY?',
        options: [
          'All hands must be on deck before sailing.',
          'The pen is mightier than the sword.',
          'The thunder roared angrily across the valley.',
          'Her laughter sounded like silver bells.',
        ],
        correctIndex: 1,
        explanation: '"The pen" stands for writing/diplomacy and "the sword" stands for military force—associated symbols rather than literal parts (Metonymy).',
      },
      {
        id: '4-2-3-q3',
        question: 'Identify the figure of speech: "The old grandfather clock finally breathed its last at midnight."',
        options: ['Hyperbole', 'Personification', 'Litotes', 'Alliteration'],
        correctIndex: 1,
        explanation: 'A clock cannot literally "breathe", so human life/action is attributed to an inanimate object → Personification.',
      },
      {
        id: '4-2-3-q4',
        question: 'What figure of speech is used in: "Dr. Martins is no ordinary surgeon—his work is not unimpressive"?',
        options: ['Hyperbole', 'Litotes', 'Apostrophe', 'Pun'],
        correctIndex: 1,
        explanation: 'Emphasising greatness by negating its opposite ("no ordinary", "not unimpressive") is Litotes (understatement).',
      },
      {
        id: '4-2-3-q5',
        question: 'When a theatre audience knows the villain hid a letter inside the sofa while the hero sits innocently on it, this illustrates:',
        options: ['Verbal irony', 'Dramatic irony', 'Oxymoron', 'Assonance'],
        correctIndex: 1,
        explanation: 'Dramatic irony occurs when the audience possesses crucial knowledge unknown to a character.',
      },
      {
        id: '4-2-3-q6',
        question: 'Which phrase shows ASSONANCE?',
        options: [
          'Busy bees buzzed boldly.',
          'Go slow over the lonely road.',
          'Tick-tock went the clock.',
          'Fifty fierce fighters.',
        ],
        correctIndex: 1,
        explanation: 'The repeated internal long vowel /əʊ/ ("Go", "slow", "over", "lonely", "road") creates Assonance.',
      },
      {
        id: '4-2-3-q7',
        question: 'Identify the figure of speech in: "Waiter, this tea is hotter than the surface of the sun!"',
        options: ['Euphemism', 'Hyperbole', 'Paradox', 'Synecdoche'],
        correctIndex: 1,
        explanation: 'Deliberate outrageous exaggeration for emphasis is Hyperbole.',
      },
      {
        id: '4-2-3-q8',
        question: 'Which expression is a EUPHEMISM?',
        options: [
          'He kicked the bucket.',
          'She is expecting a bundle of joy / He was laid to rest.',
          'The pen is mightier than the sword.',
          'Speech is silver, silence is golden.',
        ],
        correctIndex: 1,
        explanation: '"Laid to rest" softens the harsh reality of death politely without slang ("kicked the bucket" is an informal idiom/dysphemism).',
      },
    ],
  },
  {
    topicId: '4-2-4',
    readMinutes: 11,
    diagramId: 'oral-phonetics-lab',
    definitions: [
      {
        term: 'Monophthongs (12 Pure Vowels)',
        definition:
          'Single steady-tongue vowels consisting of 7 short vowels (/ɪ, e, æ, ɒ, ʊ, ʌ, ə/) and 5 long vowels marked with a length colon (/iː, ɑː, ɔː, uː, ɜː/).',
      },
      {
        term: 'Diphthongs (8 Gliding Vowels)',
        definition:
          'Single-syllable vowels where the tongue glides smoothly from one position to another: /eɪ/ (gate), /aɪ/ (kite), /ɔɪ/ (boy), /aʊ/ (cow), /əʊ/ (boat), /ɪə/ (ear), /eə/ (air), /ʊə/ (tour).',
      },
      {
        term: 'The Schwa (/ə/)',
        definition:
          'English’s most common vowel—a weak, unstressed central sound heard in "About", "teachER", "doctOR", and "famOUs".',
      },
    ],
    bigIdea:
      'English spelling is a terrible liar—focus strictly on SOUND! In WAEC/JAMB Test of Orals, "quay" sounds identical to "key" (/iː/), "leopard" sounds like "bed" (/e/), and "blood" rhymes with "cup" (/ʌ/), NOT "good"!',
    sections: [
      {
        title: '1. The 12 Pure Vowels (Contrasting Long vs Short Pairs)',
        paragraphs: [
          'Contrast short versus long English monophthongs alongside tricky spellings:',
        ],
        table: {
          headers: ['Short Vowel', 'Examples', 'Long Vowel', 'Examples'],
          rows: [
            ['/ɪ/', 'sit, women, busy, pretty, village', '/iː/', 'seat, quay, people, police, Caesar'],
            ['/e/', 'bed, head, leopard, bury, friend, many', '/ɜː/', 'bird, word, work, nurse, journey, colonel'],
            ['/æ/', 'cat, plait, plaid, hand', '/ɑː/', 'cart, father, heart, clerk, calm, laugh'],
            ['/ɒ/', 'pot, what, cough, knowledge, swan', '/ɔː/', 'port, caught, sword, water, board, broad'],
            ['/ʊ/', 'book, put, woman, could, wolf', '/uː/', 'boot, tomb, soup, fruit, chew, lose'],
            ['/ʌ/', 'cup, blood, flood, love, cousin, young', '/ə/ (Schwa)', 'About, teacher, famous, sugar (ALWAYS unstressed!)'],
          ],
        },
      },
      {
        title: '2. The 8 Diphthongs & Famous Deceptive Words',
        paragraphs: [
          'Group the eight gliding diphthongs and memorise classic deceptive pronunciations:',
        ],
        bullets: [
          {
            label: 'Closing Diphthongs',
            detail: '/eɪ/ (say, steak, great, weight, gauge), /aɪ/ (buy, height, island, choir, aisle), /ɔɪ/ (boil, buoy), /əʊ/ (sew, toe, though, brooch), /aʊ/ (plough, bough, crown).',
          },
          {
            label: 'Centring Diphthongs',
            detail: '/ɪə/ (here, weird, fierce, museum), /eə/ (bear, heir, where, scarce, bury? NO—bury is /e/!), /ʊə/ (poor, tour, pure).',
          },
          {
            label: 'Top Oral-Exam Spelling Traps',
            detail: '• "women" (/ɪ/ in both syllables!)\n• "quay" = /kiː/ (NOT /kweɪ/)\n• "plumber" & "blood" = /ʌ/\n• "sew" = /səʊ/ (rhymes with "so", NOT "sue"!)\n• "bury" = /beri/ (rhymes with "berry"!)\n• "heart" & "clerk" = /ɑː/ (NOT /ɜː/!).',
          },
        ],
      },
      {
        title: '3. Watch "Work/Word/World" vs "Walk/Ward"!',
        paragraphs: [
          'Nigerian English speakers frequently swap /ɜː/ and /ɔː/ after "w". Notice the difference carefully:',
        ],
        callout: {
          kind: 'exam-trap',
          title: '"Work/Word" (/ɜː/) vs "Walk/Warm/Water" (/ɔː/)!',
          body: '• WORK, WORD, WORLD, WORSE, WORM, WORSHIP all carry /ɜː/ (rhyming with "bird" and "nurse"!).\n• WALK, WARM, WATER, SWORD, BOARD, CAUGHT carry /ɔː/!\nAlso watch "colonel" = /ˈkɜːnəl/ (sounds like "kernel"!), "gauge" = /ɡeɪdʒ/ (/eɪ/), and "chalet" = /ˈʃæleɪ/!',
        },
      },
    ],
    examTraps: [
      '"Work, word, world, worship" use /ɜː/ (like "bird"), NOT /ɔː/ (like "walk").',
      '"Heart" and "clerk" use /ɑː/ (like "car"), whereas "earth" and "learn" use /ɜː/.',
      '"Women" uses /ɪ/ in the first syllable ("wimin"), whereas "woman" uses /ʊ/!',
    ],
    recap: [
      'English has 20 vowels: 12 monophthongs (7 short, 5 long) and 8 gliding diphthongs.',
      'Never trust English letters—test rhyme out loud in standard RP (e.g. "bury" = "berry", "quay" = "key", "sew" = "so").',
      'Watch key traps: blood/flood (/ʌ/), Leopard/many/friend (/e/), clerk/heart (/ɑː/), colonel/work (/ɜː/).',
      'Schwa /ə/ occurs strictly in unstressed syllables.',
    ],
    quiz: [
      {
        id: '4-2-4-q1',
        question: 'Which word contains the SAME vowel sound as the underlined letters in "b(ir)d"? (/ɜː/)',
        options: ['walk', 'clerk', 'word', 'sword'],
        correctIndex: 2,
        explanation: '"Word" (/wɜːd/) shares /ɜː/ with "bird". "Walk" and "sword" use /ɔː/; "clerk" uses /ɑː/.',
      },
      {
        id: '4-2-4-q2',
        question: 'Choose the word that has the SAME vowel sound as "k(ey)": (/iː/)',
        options: ['great', 'quay', 'grey', 'weigh'],
        correctIndex: 1,
        explanation: '"Quay" is pronounced /kiː/, sharing the long /iː/ vowel with "key" (while great/grey/weigh use /eɪ/).',
      },
      {
        id: '4-2-4-q3',
        question: 'Identify the vowel sound in the first syllable of "women":',
        options: ['/ʊ/', '/uː/', '/ɒ/', '/ɪ/'],
        correctIndex: 3,
        explanation: '"Women" is pronounced /ˈwɪmɪn/ (short /ɪ/), whereas singular "woman" starts with /ʊ/.',
      },
      {
        id: '4-2-4-q4',
        question: 'Which word shares the vowel sound of "c(u)p"? (/ʌ/)',
        options: ['put', 'blood', 'boot', 'wolf'],
        correctIndex: 1,
        explanation: '"Blood" (/blʌd/) and "flood" contain /ʌ/ just like "cup". ("Put" and "wolf" have /ʊ/; "boot" has /uː/.)',
      },
      {
        id: '4-2-4-q5',
        question: 'Which word rhymes with "s(ew)"? (/əʊ/)',
        options: ['chew', 'flew', 'so', 'few'],
        correctIndex: 2,
        explanation: '"Sew" is pronounced /səʊ/, rhyming cleanly with "so", "toe", and "know".',
      },
      {
        id: '4-2-4-q6',
        question: 'Identify the word that shares the short vowel /e/ in "b(e)d":',
        options: ['beard', 'leopard', 'heart', 'earth'],
        correctIndex: 1,
        explanation: '"Leopard" is pronounced /ˈlepəd/, sharing /e/ with "bed", "many", and "bury".',
      },
      {
        id: '4-2-4-q7',
        question: 'Which word contains the diphthong /aɪ/?',
        options: ['gauge', 'choir', 'buoy', 'brooch'],
        correctIndex: 1,
        explanation: '"Choir" is pronounced /kwaɪə/, containing /aɪ/ ("gauge" = /eɪ/, "buoy" = /ɔɪ/, "brooch" = /əʊ/).',
      },
      {
        id: '4-2-4-q8',
        question: 'Which word contains the long vowel /ɑː/ (as in "father")?',
        options: ['plait', 'heart', 'early', 'warm'],
        correctIndex: 1,
        explanation: '"Heart" (/hɑːt/) uses /ɑː/ just like "clerk", "palm", and "father".',
      },
    ],
  },
  {
    topicId: '4-2-5',
    readMinutes: 10,
    diagramId: 'oral-phonetics-lab',
    definitions: [
      {
        term: 'Voiced vs Voiceless Consonants',
        definition:
          'Voiced consonants vibrate the vocal cords (feel your throat hum: /b, d, g, v, ð, z, ʒ, dʒ/). Voiceless consonants pass air freely without throat vibration (/p, t, k, f, θ, s, ʃ, tʃ/).',
      },
      {
        term: 'Plurals "-s/-es" & Past Tense "-ed" Rules',
        definition:
          'Suffixes match the FINAL SOUND of the stem word: voiceless endings take /s/ or /t/; voiced endings take /z/ or /d/; sibilants (/s,z,ʃ,ʒ,tʃ,dʒ/) take /ɪz/, and /t, d/ take /ɪd/.',
      },
      {
        term: 'Silent Consonants',
        definition:
          'Letters written in spelling that carry ZERO sound in standard speech—e.g. silent b (debt, doubt, plumber, womb), silent p (receipt, psalm, pneumonia), silent t (castle, listen, ballet), silent g (gnash, sign), silent l (calm, salmon, folk).',
      },
    ],
    bigIdea:
      'Put two fingers gently on your throat! Say "SSSS" (no buzz = voiceless) then "ZZZZ" (throat buzzes = voiced). That single throat test solves `-ed` endings, `-s` endings, `/θ/` vs `/ð/`, AND `/ʃ/` vs `/ʒ/` in seconds!',
    sections: [
      {
        title: '1. Tricky Consonant Symbols & Contrast Pairs',
        paragraphs: [
          'Compare voiceless and voiced consonant pairs that share mouth positions:',
        ],
        table: {
          headers: ['Symbol', 'Voicing & Description', 'Classic Exam Words'],
          rows: [
            ['/θ/ vs /ð/', 'Voiceless "th" vs Voiced "th"', '/θ/: think, bath, author, both  |  /ð/: this, bathe, mother, smooth'],
            ['/ʃ/ vs /ʒ/', 'Voiceless "sh" vs Voiced "zh"', '/ʃ/: shoe, chalet, ocean, sugar, mission  |  /ʒ/: measure, treasure, vision, garage'],
            ['/tʃ/ vs /dʒ/', 'Voiceless "ch" vs Voiced "j"', '/tʃ/: church, watch, nature, righteous  |  /dʒ/: judge, gem, soldier, adjourn'],
            ['/ŋ/', 'Voiced velar nasal ("ng")', 'sing, bank (/bæŋk/), tongue, anchor (careful: "finger" has /ŋɡ/, "singer" has /ŋ/ only!)'],
            ['/j/ vs /dʒ/', 'Palatal glide "y" vs Affricate "j"', '/j/: yes, uniform, union, Europe, tune  |  /dʒ/: jam, giant, soldier'],
          ],
        },
      },
      {
        title: '2. Morphophonemic Rules for "-ed" and "-s" Endings',
        paragraphs: [
          'Predict suffix sounds reliably from whether the stem ends in a voiced, voiceless, or sibilant consonant:',
        ],
        bullets: [
          {
            label: 'Past Tense "-ed" Pronunciation (/t/, /d/, /ɪd/)',
            detail: '• After /t/ or /d/ → /ɪd/: wanted, landed, faded.\n• After OTHER voiceless sounds (/p, k, f, s, ʃ, tʃ/) → /t/: stopped, kicked, laughed, missed, washed, watched!\n• After OTHER voiced sounds (vowels + b, g, v, m, n, l, r, z) → /d/: played, begged, robbed, loved, closed.',
          },
          {
            label: 'Plural / 3rd-Person "-s/-es" (/s/, /z/, /ɪz/)',
            detail: '• After hissing/sibilant sounds (/s, z, ʃ, ʒ, tʃ, dʒ/) → /ɪz/: buses, watches, judges.\n• After voiceless (/p, t, k, f, θ/) → /s/: cats, books, laughs, months.\n• After voiced sounds (vowels + b, d, g, v, l, m, n, r) → /z/: boys, bags, pens, dogs, moves.',
          },
          {
            label: 'Silent Letter Goldmine',
            detail: 'Silent b: subtle, debt, thumb, climb. Silent t: depot, rapport, whistle, listen, wrestle. Silent c: muscle, indict (/ɪnˈdaɪt/), yacht (/jɒt/). Silent s: island, aisle, debris. Silent gh: though, high, drought.',
          },
        ],
      },
      {
        title: '3. Watch Out for "th" Sounds and "-ough"!',
        paragraphs: [
          'The letters "th" are NOT always pronounced the same way—and "-ough" has wild consonant changes too:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Classic "ch", "th", and "-gh" Exam Traps!',
          body: '• "ch" is /k/ (NOT /tʃ/) in: chaos, stomach, chorus, choir, architect, chemist! And "ch" is /ʃ/ in: champagne, machine, chalet, chef!\n• "th" is /t/ (NOT /θ/) in: Thomas, thyme, Thames, asthma!\n• "gh" is /f/ in: laugh, cough, enough, rough, tough — and SILENT in: through, though, bough, plough!',
        },
      },
    ],
    examTraps: [
      '"Chalet", "champagne", and "machine" start/sound with /ʃ/ ("sh"), whereas "chaos" and "architect" use /k/, NOT /tʃ/.',
      '"Laughed" ends in /f/ (voiceless!), so "-ed" is pronounced /t/ ("lafft"), NOT /d/ or /ɪd/.',
      '"Vision", "measure", "leisure", and "camouflage" use voiced /ʒ/, NOT voiceless /ʃ/.',
    ],
    recap: [
      'English has 24 consonants grouped into voiced (vocal cords vibrate) and voiceless pairs.',
      '"-ed" sounds /ɪd/ after /t, d/, /t/ after voiceless sounds (laughed, kissed), and /d/ after voiced sounds.',
      '"-s" sounds /ɪz/ after sibilants, /s/ after voiceless sounds, and /z/ after voiced sounds.',
      'Master key silent letters (subtle, receipt, castle, indict, yacht, debris) and deceptive digraphs (chalet /ʃ/, chaos /k/, vision /ʒ/).',
    ],
    quiz: [
      {
        id: '4-2-5-q1',
        question: 'Which word has the SAME consonant sound as the underlined letter in "vi(s)ion"? (/ʒ/)',
        options: ['mission', 'measure', 'pressure', 'passion'],
        correctIndex: 1,
        explanation: '"Vision" and "measure" both contain the voiced /ʒ/ sound; mission, pressure, and passion use voiceless /ʃ/.',
      },
      {
        id: '4-2-5-q2',
        question: 'In which word is the past tense "-ed" ending pronounced /t/?',
        options: ['begged', 'wanted', 'laughed', 'cleaned'],
        correctIndex: 2,
        explanation: '"Laugh" ends in the voiceless consonant /f/, so "-ed" takes voiceless /t/ (/lɑːft/).',
      },
      {
        id: '4-2-5-q3',
        question: 'Choose the word that contains the voiceless dental fricative /θ/ (as in "think"):',
        options: ['bathe', 'smooth', 'author', 'mother'],
        correctIndex: 2,
        explanation: '"Author" uses voiceless /θ/, whereas "bathe", "smooth", and "mother" use voiced /ð/.',
      },
      {
        id: '4-2-5-q4',
        question: 'Which word begins with the consonant sound /ʃ/ (as in "shoe")?',
        options: ['chaos', 'chair', 'chalet', 'chemist'],
        correctIndex: 2,
        explanation: '"Chalet" (French loanword) starts with /ʃ/, "chair" starts with /tʃ/, and "chaos/chemist" start with /k/.',
      },
      {
        id: '4-2-5-q5',
        question: 'In which word is the letter "b" SILENT?',
        options: ['number', 'subtle', 'amber', 'timber'],
        correctIndex: 1,
        explanation: '"Subtle" (/ˈsʌtəl/) has a silent "b", just like "debt", "doubt", and "plumber".',
      },
      {
        id: '4-2-5-q6',
        question: 'Which word begins with the palatal glide /j/ (same sound as "y" in "yes")?',
        options: ['judge', 'gentle', 'unique', 'jacket'],
        correctIndex: 2,
        explanation: '"Unique" begins with /juː/ (/j/ consonant glide), whereas the others start with /dʒ/.',
      },
      {
        id: '4-2-5-q7',
        question: 'Which word has a SILENT "c"?',
        options: ['doctor', 'indict', 'actor', 'picture'],
        correctIndex: 1,
        explanation: '"Indict" is pronounced /ɪnˈdaɪt/, with a completely silent "c" (like "muscle" and "scene").',
      },
      {
        id: '4-2-5-q8',
        question: 'In which word is the plural "-s" pronounced /z/?',
        options: ['cats', 'books', 'bags', 'cups'],
        correctIndex: 2,
        explanation: '"Bag" ends in a voiced /ɡ/, so its plural suffix voices to /z/ ("bagz").',
      },
    ],
  },
  {
    topicId: '4-2-6',
    readMinutes: 10,
    diagramId: 'stress-intonation-lab',
    definitions: [
      {
        term: 'Word Stress',
        definition:
          'Making ONE syllable in a multi-syllable word louder, slightly longer, and higher-pitched than the others (marked in capitals or with ˈ before the stressed syllable, e.g. e-du-CA-tion).',
      },
      {
        term: 'Emphatic (Contrastive) Stress',
        definition:
          'Stressing ONE specific word inside a sentence to contrast it with an alternative—meaning the correct exam question is the ONLY question whose answer contradicts that stressed word!',
      },
      {
        term: 'Intonation (Falling ↘ vs Rising ↗)',
        definition:
          'The pitch melody of a sentence: Falling tone (↘) marks statements, commands, Wh-questions, and certain tags; Rising tone (↗) marks Yes/No questions, polite requests, and incomplete lists.',
      },
    ],
    bigIdea:
      'English stress isn’t random—suffixes act like magnets pulling the stress right beside them! "-tion/-sion/-ic/-ity" ALWAYS yank stress to the syllable just BEFORE them, while JAMB Emphatic Stress is a 5-second puzzle: pick the ONLY question asking about the CAPITALISED word!',
    sections: [
      {
        title: '1. Four Golden Word-Stress Laws (WAEC/JAMB)',
        paragraphs: [
          'Apply suffix rules and noun–verb shifts to locate primary word stress effortlessly:',
        ],
        table: {
          headers: ['Rule', 'Stress Position', 'Examples'],
          rows: [
            ['2-Syllable Noun/Adjective vs Verb Shift', 'Noun/Adj = 1st syllable; Verb = 2nd syllable', 'PREsent (n.) / preSENT (v.); REcord (n.) / reCORD (v.); PROtest / proTEST'],
            ['Suffixes -tion, -sion, -ic, -ical, -ian, -ious', 'Syllable IMMEDIATELY BEFORE suffix (penultimate)', 'e-du-CA-tion, e-co-NO-mic, ma-GI-cian, de-CI-sion'],
            ['Suffixes -ity, -graphy, -logy, -metry, -cracy', 'TWO syllables before suffix (antepenultimate / 3rd from end)', 'u-ni-VER-si-ty, pho-TO-gra-phy, bi-O-lo-gy, de-MO-cra-cy'],
            ['Suffixes -ee, -eer, -ese, -ette, -ique', 'Directly ON the suffix itself (last syllable)', 're-fe-REE, en-gi-NEER, Ni-ge-ri-a? No: Chi-NESE, u-NIQUE, ci-ga-RETTE'],
          ],
        },
      },
      {
        title: '2. Emphatic Stress — The Foolproof Elimination Trick',
        paragraphs: [
          'Given: "BOLA bought a NEW car yesterday." Notice every other fact (who? action? object? when?) is ACCEPTED as true—only the capitalised word "NEW" is being contrasted!',
        ],
        bullets: [
          {
            label: 'Step 1 — Replace the CAPITALISED word with its opposite',
            detail: 'Did Bola buy an OLD car yesterday? → YES! "No, Bola bought a NEW car yesterday."',
          },
          {
            label: 'Step 2 — Eliminate questions targeting non-stressed words',
            detail: '"Did Kemi buy a new car?" contradicts BOLA (wrong); "Did Bola steal a new car?" contradicts BOUGHT (wrong); "Did Bola buy a new bicycle?" contradicts CAR (wrong).',
          },
        ],
      },
      {
        title: '3. Intonation Patterns (Statements vs Questions vs Question Tags)',
        paragraphs: [
          'Examiners test whether a speaker is seeking genuine information (Rising ↗) or merely expecting agreement (Falling ↘).',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Intonation Quick-Check!',
          body: '• FALLING tune (↘): Statements ("She passed."), Commands ("Shut the door."), Wh-questions ("Where are you going?"), Exclamations ("How lovely!"), and Confirmation question tags ("It’s hot, isn’t it? ↘").\n• RISING tune (↗): Yes/No questions ("Did she pass? ↗"), Polite requests ("Could you help me? ↗"), Incomplete list items before the last item, and Question tags expressing genuine doubt ("You haven’t seen my keys, have you? ↗").',
        },
      },
    ],
    examTraps: [
      'A 2-syllable word like "import" or "export" changes stress depending on part of speech: IMport (noun) vs imPORT (verb)!',
      'Watch words ending in "-ic/-ical": "poLItic", "ecoNOmic", "photoGRAphic"—stress is ALWAYS right before "-ic", never on the first syllable!',
      'In Emphatic Stress, pick the question that keeps EVERY unstressed word unchanged and swaps ONLY the capitalised word.',
    ],
    recap: [
      'Two-syllable noun/verb homographs stress 1st syllable as nouns and 2nd syllable as verbs.',
      '-tion/-sion/-ic/-ian stress the preceding syllable; -ity/-logy/-graphy stress two syllables back; -ee/-eer/-ese/-ique stress the suffix itself.',
      'Emphatic stress answers the exact question contradicting the capitalised word.',
      'Falling tune = statements, commands, Wh-questions; Rising tune = Yes/No questions and polite requests.',
    ],
    quiz: [
      {
        id: '4-2-6-q1',
        question: 'Which option shows the correct primary stress for the noun meaning a written document in: "Please keep a ___ of all sales"?',
        options: ['re-CORD', 'RE-cord', 'record-ING', 'un-RE-cord'],
        correctIndex: 1,
        explanation: 'As a noun ("a record"), primary stress falls on the FIRST syllable: RE-cord (verb: re-CORD).',
      },
      {
        id: '4-2-6-q2',
        question: 'Choose the correct primary stress placement for "photography":',
        options: ['PHO-to-gra-phy', 'pho-TO-gra-phy', 'pho-to-GRA-phy', 'pho-to-gra-PHY'],
        correctIndex: 1,
        explanation: 'Words ending in "-graphy" pull stress onto the antepenultimate syllable (two syllables before "-graphy"): pho-TO-gra-phy.',
      },
      {
        id: '4-2-6-q3',
        question: 'Identify the correct stress pattern for "examination":',
        options: ['EX-am-i-na-tion', 'ex-AM-i-na-tion', 'ex-am-i-NA-tion', 'ex-am-i-na-TION'],
        correctIndex: 2,
        explanation: 'The suffix "-tion" pulls stress directly onto the syllable immediately before it: ex-am-i-NA-tion.',
      },
      {
        id: '4-2-6-q4',
        question: 'Emphatic Stress — Select the question this statement answers: "Tunde travelled to ABUJA by train."',
        options: [
          'Did Emeka travel to Abuja by train?',
          'Did Tunde travel to Abuja by bus?',
          'Did Tunde travel to Lagos by train?',
          'Did Tunde fly to Abuja?',
        ],
        correctIndex: 2,
        explanation: 'ABUJA is stressed, so the question must keep "Tunde", "travel", and "by train" identical while swapping only Abuja ("to Lagos?").',
      },
      {
        id: '4-2-6-q5',
        question: 'Where does primary stress fall in the word "referee"?',
        options: ['RE-fe-ree', 're-FE-ree', 're-fe-REE', 'Even stress on all syllables'],
        correctIndex: 2,
        explanation: 'Suffixes "-ee", "-eer", "-ese", and "-ique" carry primary stress directly on the final syllable: re-fe-REE.',
      },
      {
        id: '4-2-6-q6',
        question: 'Which sentence normally ends on a RISING intonation (↗)?',
        options: [
          'Where did you leave the laboratory manual?',
          'Close all the windows before leaving.',
          'Have you submitted your chemistry assignment yet?',
          'Nigeria gained independence in 1960.',
        ],
        correctIndex: 2,
        explanation: 'Yes/No questions expecting a yes or no response ("Have you submitted…?") use a rising intonation; Wh-questions, commands, and statements use a falling tune.',
      },
      {
        id: '4-2-6-q7',
        question: 'Choose the correct primary stress placement for "democratic":',
        options: ['DE-mo-cra-tic', 'de-MO-cra-tic', 'de-mo-CRA-tic', 'de-mo-cra-TIC'],
        correctIndex: 2,
        explanation: 'Although "de-MO-cra-cy" stresses the second syllable, adding "-ic" shifts stress immediately before "-ic": de-mo-CRA-tic.',
      },
      {
        id: '4-2-6-q8',
        question: 'Emphatic Stress — Which statement correctly answers the question "Did the PRINCIPAL suspend the defiant prefect?" using emphatic stress?',
        options: [
          'No, the principal WARNED the defiant prefect.',
          'No, the VICE-PRINCIPAL suspended the defiant prefect.',
          'No, the principal suspended the LAZY prefect.',
          'No, the principal suspended the defiant MONITOR.',
        ],
        correctIndex: 1,
        explanation: 'The question asks if it was the PRINCIPAL (vs another authority), so the correction emphasises VICE-PRINCIPAL while leaving everything else unchanged.',
      },
    ],
  },
  {
    topicId: '4-2-7',
    readMinutes: 9,
    definitions: [
      {
        term: 'Idiom',
        definition:
          'A fixed multi-word expression whose figurative meaning CANNOT be deduced from the literal dictionary meanings of its individual words (e.g. "spill the beans" = reveal a secret).',
      },
      {
        term: 'Proverb',
        definition:
          'A concise traditional saying expressing practical wisdom, moral truth, or common observation (e.g. "A stitch in time saves nine" = fixing a small problem early prevents huge trouble later).',
      },
      {
        term: 'Cliché vs Fresh Idiom',
        definition:
          'An idiom is a living fixed phrase; an overused, worn-out phrase ("at the end of the day", "each and every") becomes a cliché that weakens essay Expression.',
      },
    ],
    bigIdea:
      'In exam Idiom questions, the LITERAL answer is ALWAYS a decoy trap! If someone "lets the cat out of the bag", there is no animal inside a sack—never pick an option mentioning pets or bags!',
    sections: [
      {
        title: '1. High-Frequency WAEC/JAMB Idioms You Must Master',
        paragraphs: [
          'Learn standard idioms alongside the literal decoys you should eliminate immediately:',
        ],
        table: {
          headers: ['Idiom', 'Exact Figurative Meaning', 'Literal Trap to Reject'],
          rows: [
            ['Bite the bullet', 'Endure a painful or difficult situation bravely', 'Chewing ammunition'],
            ['Let the cat out of the bag', 'Accidentally reveal a secret', 'Freeing an animal'],
            ['A storm in a teacup', 'Much fuss over a trivial matter', 'Bad weather at breakfast'],
            ['Pass the buck', 'Shift blame or responsibility to someone else', 'Handing over dollar bills'],
            ['Turn over a new leaf', 'Reform and improve one’s bad behaviour', 'Flipping pages or plants'],
            ['Pay through the nose', 'Pay an excessively high price', 'Bleeding while shopping'],
            ['Sitting on the fence', 'Refusing to take a side in a dispute', 'Resting on a wooden gate'],
            ['Keep an eye out / Burn the midnight oil', 'Watch carefully / Work or study late into the night', 'Using kerosene lamps literally'],
          ],
        },
      },
      {
        title: '2. Essential Proverbs & Their Practical Interpretations',
        paragraphs: [
          'Interpret traditional proverbs through their practical moral wisdom:',
        ],
        bullets: [
          {
            label: 'A stitch in time saves nine',
            detail: 'Taking timely action on a minor problem prevents far greater trouble later.',
          },
          {
            label: 'Make hay while the sun shines',
            detail: 'Seize favourable opportunities immediately while conditions last.',
          },
          {
            label: 'People in glass houses should not throw stones',
            detail: 'Do not criticise others for faults that you yourself share or are vulnerable to.',
          },
          {
            label: 'Don’t count your chickens before they are hatched',
            detail: 'Do not rely on or celebrate uncertain future gains until they are actually achieved.',
          },
        ],
      },
      {
        title: '3. Watch Out for Wrong Word Substitutions Inside Idioms!',
        paragraphs: [
          'Idioms are FROZEN expressions—swapping even one preposition or noun ruins the idiom.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Frozen Prepositions & Nouns in Idioms!',
          body: '• Say "pull someone’s LEG" (never "legs"!), "spill the BEANS" (never "rice"!), "cry over SPILT MILK" (never "water"!), and "put all your eggs in ONE basket".\n• Distinguish "in the red" (in financial debt) from "catch someone red-handed" (caught in the middle of committing a crime)!',
        },
      },
    ],
    examTraps: [
      'NEVER pick an answer option that repeats the literal nouns inside the idiom (e.g. "bag", "bullet", "nose").',
      'Idioms cannot be pluralised or altered arbitrarily ("kick the buckets" is wrong!).',
      'Distinguish "in the red" (operating at a loss/in debt) from "in the black" (making a profit).',
    ],
    recap: [
      'An idiom carries a non-literal figurative meaning fixed to an exact phrase.',
      'A proverb expresses general moral or practical wisdom in a concise saying.',
      'Reject literal decoy options immediately and rely on sentence context to pinpoint tone.',
      'Preserve exact wording inside idioms (correct prepositions, singular/plural nouns).',
    ],
    quiz: [
      {
        id: '4-2-7-q1',
        question: 'What does "making a mountain out of a molehill" mean? (Related to "a storm in a teacup")',
        options: [
          'Building roads across hills',
          'Exaggerating a minor problem out of all proportion',
          'Working quietly in agriculture',
          'Solving a huge crisis easily',
        ],
        correctIndex: 1,
        explanation: 'Both idioms describe turning a tiny issue into a massive unnecessary drama.',
      },
      {
        id: '4-2-7-q2',
        question: 'Choose the best interpretation: "Although the committee asked for his vote, Chief Obi sat on the fence."',
        options: [
          'He repaired the compound wall',
          'He arrived late to the meeting',
          'He refused to support either side',
          'He shouted louder than everyone else',
        ],
        correctIndex: 2,
        explanation: '"Sit on the fence" means staying neutral and declining to take a stand.',
      },
      {
        id: '4-2-7-q3',
        question: 'What does it mean if a business owner "passes the buck" when an order goes wrong?',
        options: [
          'She refunds the customer immediately',
          'She shifts blame or responsibility onto someone else',
          'She closes the shop permanently',
          'She offers a discount voucher',
        ],
        correctIndex: 1,
        explanation: '"Pass the buck" means evading accountability by blaming another person or department.',
      },
      {
        id: '4-2-7-q4',
        question: 'Select the right meaning: "Chidi burnt the midnight oil all through May before his exams."',
        options: [
          'He accidentally set fire to his lamp',
          'He studied hard late into the night',
          'He wasted money on fuel',
          'He slept all evening',
        ],
        correctIndex: 1,
        explanation: '"Burn the midnight oil" means working or studying late into the night.',
      },
      {
        id: '4-2-7-q5',
        question: 'What lesson does the proverb "People who live in glass houses should not throw stones" teach?',
        options: [
          'Use bricks rather than glass for windows',
          'Avoid criticising others for flaws when you have vulnerabilities yourself',
          'Never play sports near buildings',
          'Always forgive enemies immediately',
        ],
        correctIndex: 1,
        explanation: 'It warns hypocrites not to attack others when they are equally open to criticism.',
      },
      {
        id: '4-2-7-q6',
        question: 'If the accountant says the school canteen is "in the red", the canteen is:',
        options: [
          'Freshly painted',
          'Operating in debt / losing money',
          'Making huge profits',
          'Closed for public holiday',
        ],
        correctIndex: 1,
        explanation: '"In the red" means running at a loss or owing debt (traditional red ink in ledgers); "in the black" means profitable.',
      },
      {
        id: '4-2-7-q7',
        question: 'Complete accurately: "After his suspension, Musa promised to turn over a new ___."',
        options: ['page', 'branch', 'leaf', 'book'],
        correctIndex: 2,
        explanation: 'The fixed idiom is "turn over a new leaf" (reform one’s conduct for the better).',
      },
      {
        id: '4-2-7-q8',
        question: 'Which interpretation fits: "The robbers were caught red-handed at the warehouse"?',
        options: [
          'Their hands were stained with red paint',
          'They escaped before police arrived',
          'They were apprehended right in the middle of committing the crime',
          'They confessed months later',
        ],
        correctIndex: 2,
        explanation: '"Caught red-handed" means captured in the very act of wrongdoing.',
      },
    ],
  },
];
