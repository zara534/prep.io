import { TopicLesson } from './types';

export const IGBO_SS3: TopicLesson[] = [
  {
    topicId: '7-3-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Edemede Igbo (Igbo Essay & Composition Writing)',
        definition:
          'Structured written Igbo composition organized around an introduction (Mbido), well-paragraphed body (Ahụ edemede), and concise conclusion (Mmechi)—spanning Narrative (Akụkọ), Descriptive (Nkọwa), Argumentative (Mkparịtaụka / Arụmarụ ụka), Expository (Nkọwami), and Letter Writing (Akwụkwọ ozi).',
      },
      {
        term: 'Akwụkwọ Ozi Nke Enyi / Ezinụlọ (Informal Letter) vs Nke Ọrụ / Gọọmentị (Formal Letter)',
        definition:
          'Informal letters (to friends/parents) take ONE address (writer’s top right), casual greeting ("Enyi m ọma"), and warm close ("Ọ bụ m enyi gị, Chike"); Formal letters (to Principals/Commissioners/Editors) take TWO addresses (writer top-right, recipient top-left), official salutation ("Maazị / Oriakụ"), underlined Title (Isiokwu), and formal signature/full name ("Nke gị n’eziokwu").',
      },
      {
        term: 'Nka Edemede (Mechanics & Richness of Igbo Style)',
        definition:
          'Using Standard Igbo (Igbo Izugbe), accurate SPILC spelling (sub-dots, n’ elision, na- hyphens), appropriate proverbs (Ilu) and idioms (Akpaalaokwu), and clean paragraph transitions (nkebi ahịrịokwu).',
      },
    ],
    bigIdea:
      'Think of Edemede Igbo like building a house: your Title/Isiokwu is the signboard, Mbido (Intro) is the clean front gate, Ahụ edemede (3–4 body paragraphs, ONE main idea each!) are the rooms, and Mmechi (Conclusion) locks the gate neatly! And NEVER mix up Informal vs Formal Igbo letters: Informal has 1 address + first-name sign-off; Formal has 2 addresses + bold/underlined Isiokwu title + surname signature!',
    sections: [
      {
        title: '1. Five Main Types of Igbo Essays & Letter Layout Rules',
        paragraphs: [
          'Know exact Igbo names, structures, and opening strategies for every WAEC Paper 2 essay option:',
        ],
        table: {
          headers: ['Essay / Letter Type', 'Igbo Name', 'Key Structural / Stylistic Requirement'],
          rows: [
            ['Narrative Essay', 'Edemede Akụkọ', 'Clear sequence of events (past "-rV" tense!), vivid suspense, realistic characters & moral'],
            ['Descriptive Essay', 'Edemede Nkọwa', 'Sensory details describing a market, New Yam festival, or village cleanly'],
            ['Argumentative / Debate', 'Edemede Arụmarụ ụka / Mkparịtaụka', 'Pick ONE clear stand early ("Akwado m..." or "Akwadoghị m..."), address audience ("Ndiisi oche..."), give 3–4 strong proofs'],
            ['Informal Letter', 'Akwụkwọ Ozi Nke Ezinụlọ / Enyi', '1 Address (top right) + Date + "Nne m ọma" + warm personal tone + first name ONLY at end'],
            ['Formal Letter', 'Akwụkwọ Ozi Nke Ọrụ / Ọchịchị', '2 Addresses + Date + Official Salutation + Underlined Isiokwu (Title) + polite concise register + signature + full name'],
          ],
        },
      },
      {
        title: '2. High-Scoring Mechanics Checklist (WAEC Marking Guide)',
        paragraphs: [
          'Examiners award marks across four weighted buckets: Content (Ọdịnaya), Organization (Nhazi), Expression (Asụsụ), and Mechanical Accuracy (Nsoroedide):',
        ],
        bullets: [
          {
            label: '1. Clean Igbo Paragraphing (Nkebi Ahịrịokwu)',
            detail: 'Indent or skip a clean line for each paragraph; never cram an entire 300-word essay into one giant wall of text!',
          },
          {
            label: '2. Drop Proverbs Naturally in Informal/Argumentative/Narrative Essays',
            detail: 'Sprinkling 1–2 well-placed proverbs or idioms lifts Expression (Asụsụ) marks dramatically—just skip slangy proverbs inside strict business applications (Formal Letters)!',
          },
          {
            label: '3. Watch Punctuation & Sub-Dots Every Line',
            detail: 'Missing sub-dots (ị, ọ, ụ), wrong "n’" elision, or missing hyphens ("na-eme") cost Mechanical Accuracy marks fast—always proofread!',
          },
        ],
      },
      {
        title: '3. Igbo Date & Address Style in Letters!',
        paragraphs: [
          'Remember how Igbo formats dates cleanly in formal and informal letters:',
        ],
        callout: {
          kind: 'example',
          title: 'Clean Igbo Letter Date & Sign-Off Examples',
          body: '• Date Example: "Ụbọchị iri abụọ n’ọnwa Ọktoba, 2026" or "20 Ọktoba, 2026".\n• Informal Close: "Ọ bụ m enyi gị, / Ngozi." (No signature needed!)\n• Formal Close: "Nke gị n’eziokwu, / [Signature] / Maazị Chinedu Okeke."',
        },
      },
    ],
    examTraps: [
      'NEVER include a Title/Isiokwu inside an Informal Letter to a parent or friend—Titles belong strictly to Formal Letters and standard essays.',
      'In a Debate / Speech ("Edemede Okwu n’ihu ọha"), greet the Chairman, Judges, Timekeeper, and Audience formally ("Onyeisi oche, ndị ọkaikpe, ndị na-ege ntị, ekelee m unu!") BEFORE stating your clear side.',
      'Switching midway from Igbo into raw untranslated English sentences loses heavy Expression marks—use Igbo Izugbe terms throughout.',
    ],
    recap: [
      'Every Edemede Igbo needs clear Mbido (intro), structured Ahụ edemede (body paragraphs), and Mmechi (conclusion).',
      'Informal letters use 1 address and first-name sign-off; Formal letters require 2 addresses, underlined Isiokwu, formal tone, and full name + signature.',
      'Debates/Argumentative essays demand formal vocative greetings and one committed standpoint backed by logical reasons.',
      'Clean SPILC spelling (sub-dots, n’ elision, na- hyphens) protects Mechanical Accuracy marks.',
    ],
    quiz: [
      {
        id: '7-3-0-q1',
        question: 'Which formatting feature distinguishes a Formal Igbo Letter (Akwụkwọ Ozi Nke Ọrụ) from an Informal Letter?',
        options: [
          'Only one address and no date',
          'Two addresses (writer top-right and recipient top-left), formal salutation, underlined Isiokwu (Title), and signature + full name',
          'Starting with proverbs about tortoises',
          'Signing with a nickname only',
        ],
        correctIndex: 1,
        explanation: 'Formal letters follow official correspondence etiquette: two addresses, clear subject heading, formal tone, and signature with full name.',
      },
      {
        id: '7-3-0-q2',
        question: 'What is the Igbo term for an Argumentative / Debate Essay?',
        options: [
          'Edemede Akụkọ',
          'Edemede Arụmarụ ụka / Mkparịtaụka',
          'Akụkọ Ifo',
          'Abụ Ọdịnala',
        ],
        correctIndex: 1,
        explanation: 'Edemede Arụmarụ ụka argues a reasoned position for or against a motion.',
      },
      {
        id: '7-3-0-q3',
        question: 'Which opening element is MANDATORY when writing an Igbo Debate Speech (Okwu Arụmarụ ụka)?',
        options: [
          'Two recipient mailing addresses',
          'Vocative greeting acknowledging Chairman (Onyeisi oche), Judges (Ndị ọkaikpe), and Audience before stating your stand',
          'Listing ten proverbs with zero argument',
          'Ending without a conclusion',
        ],
        correctIndex: 1,
        explanation: 'Public debate format requires respectful greeting of officials and listeners before defending one clear side.',
      },
      {
        id: '7-3-0-q4',
        question: 'Why should writers avoid injecting casual slang or personal jokes into a formal Igbo application letter to a Ministry?',
        options: [
          'Ministries forbid sub-dots',
          'Formal letters require respectful, objective, polite register (Asụsụ nkwanye ùgwù) suited to official business',
          'Proverbs lower word count',
          'Informal letters also ban greetings',
        ],
        correctIndex: 1,
        explanation: 'Matching linguistic register to audience is essential in WAEC Essay Expression scoring.',
      },
      {
        id: '7-3-0-q5',
        question: 'In an Informal Igbo letter to your mother ("Akwụkwọ Ozi Nke Ezinụlọ"), how many addresses should appear at the top?',
        options: ['Zero addresses', 'One address (the writer’s own address at top right)', 'Two addresses', 'Three addresses'],
        correctIndex: 1,
        explanation: 'Informal letters include only the sender’s address and date at the top right corner.',
      },
      {
        id: '7-3-0-q6',
        question: 'Which aspect of Igbo Essay grading evaluates correct sub-dots, hyphens ("na-"), and elision ("n’")?',
        options: [
          'Ọdịnaya (Content)',
          'Nsoroedide / Nkà Edemede (Mechanical Accuracy)',
          'Nhazi (Paragraph length only)',
          'Handwriting colour',
        ],
        correctIndex: 1,
        explanation: 'Mechanical accuracy checks orthography, grammar, punctuation, and SPILC spelling rules.',
      },
      {
        id: '7-3-0-q7',
        question: 'Which tense dominates a Narrative Essay (Edemede Akụkọ) recounting an event that already happened last holiday?',
        options: [
          'Future auxiliary "ga-"',
          'Past / Factative "-rV" tense forms (e.g., gara, hụrụ, mere)',
          'Imperative commands only',
          'Negative "-ghị" in every sentence',
        ],
        correctIndex: 1,
        explanation: 'Recounting completed past events relies mainly on "-rV" past-tense verbs.',
      },
      {
        id: '7-3-0-q8',
        question: 'What are the three structural pillars ("Mbido", "Ahụ", "Mmechi") of any good Igbo composition?',
        options: [
          'Title, Signature, Stamp',
          'Introduction, Body paragraphs, and Conclusion',
          'Proverb, Song, Riddle',
          'Noun, Verb, Pronoun',
        ],
        correctIndex: 1,
        explanation: 'Mbido introduces the topic, Ahụ develops organized paragraphs, and Mmechi closes concisely.',
      },
    ],
  },
  {
    topicId: '7-3-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Olumba (Regional Dialects) vs Igbo Izugbe (Standard Igbo)',
        definition:
          'Olumba are regional spoken varieties of Igbo (e.g., Owerri/Mbaise, Onitsha/Anambra, Nsukka, Abakaliki/Izii, Ngwa, Ohafia/Umuahia, Anioma/Delta) differing in accent, vocabulary, or verb affixes—all united by shared grammar and mutual intelligibility under Standard Igbo Izugbe.',
      },
      {
        term: 'Nka Okwu & Omenala Asụsụ (Sociolinguistics & Language Registers)',
        definition:
          'Adapting Igbo vocabulary, politeness formulas, and tone to context—e.g., palace/chieftaincy register (Igwe/Eze), market bargaining, mourning/consolation ("Ndo!"), child-naming ceremonies, and modern science/legal terminology.',
      },
      {
        term: 'Mgbakwunye Okwu (Lexical Expansion: Loanwords, Calques & Coinages)',
        definition:
          'How Igbo grows to name modern realities: (1) Borrowing & Nativisation ("kọmpụta", "tebụl", "ọpịsị"), (2) Descriptive Coinage ("ụgbọelu" = aircraft, "igwe okwu" = microphone, "ekwentị" = telephone), and (3) Semantic Extension ("ọkụ" = fire → electricity!).',
      },
    ],
    bigIdea:
      'Wait—when an Onitsha speaker says "Mmili" or "kedu ife i na-eme?", an Owerri speaker says "Mmiri" or "olee ihe ị na-eme?", and a Delta Anioma speaker says "kedu ife i na-eme", are they speaking three different languages? NO! Those are colourful regional OLUMBA (dialects) of ONE Igbo language! And when we write exams or broadcast news from Enugu to Asaba, everyone converges on IGBO IZUGBE ("Mmiri", "Gịnị ka ị na-eme?") while respecting local dialects as living heritage!',
    sections: [
      {
        title: '1. Olumba (Dialects) vs Igbo Izugbe & Sociolinguistic Registers',
        paragraphs: [
          'Compare authentic dialect variations alongside how Igbo expands its vocabulary cleanly:',
        ],
        table: {
          headers: ['Concept / English', 'Dialect Examples (Olumba)', 'Standard Igbo (Igbo Izugbe)'],
          rows: [
            ['What? / How?', 'Gịnị? / Nịị? / Keife? / Olee?', 'Gịnị? / Kedụ?'],
            ['Water', 'Mmili (Onitsha/Anioma) · Mmiri (Owerri/Umuahia)', 'Mmiri'],
            ['Negative Suffix', '-rọ / -họ (Owerri: "Abịaghọ m") · -ghọ / -ghị', '-ghị ("Abịaghị m")'],
            ['Modern Technology Coinage', 'Loaned raw English in casual speech', 'Descriptive Igbo: "ekwentị" (phone), "kọmpụta" (computer), "igwe onyonyo" (TV), "ụgbọelu" (aeroplane)'],
            ['Respect & Greeting Register', 'Ọdịnala polite salutations', '"Ụtụtụ ọma", "Igweee!", "Ndewo", "Ndo" (sympathy), "Daalụ / Imela" (thanks)'],
          ],
        },
      },
      {
        title: '2. Why Languages Change & How to Preserve Igbo Heritage',
        paragraphs: [
          'Examine threats facing Nigerian indigenous languages today and active preservation strategies:',
        ],
        bullets: [
          {
            label: 'Code-Switching ("Engli-Igbo") & Language Endangerment',
            detail: 'Mixing English mid-sentence unnecessarily ("Gaa mee wash that efere") weakens children’s Igbo vocabulary; UNESCO warns languages vanish when parents stop speaking them at home.',
          },
          {
            label: 'How Igbo Expands Without Dying',
            detail: '1) Semantic extension: "ọkụ" (fire → electric power); "ụgbọ" (canoe → car/plane/train); 2) Compounding: "ụgbọ-ala" (car), "ụgbọ-mmiri" (ship), "ụgbọ-oloko" (train); 3) Nativized phonetic borrowing: "redio", "bọọlụ", "shọọpụ".',
          },
          {
            label: 'Preserving Igbo in Digital Age',
            detail: 'Speaking Igbo consistently in families, Igbo apps/keyboards with sub-dots (ị, ọ, ụ, ṅ), teaching Igbo in all schools, Igbo literature competitions (Odenigbo lectures), and media broadcasting.',
          },
        ],
      },
      {
        title: '3. Compounding Power of "Ụgbọ" & "Igwe"!',
        paragraphs: [
          'Notice how two native roots generate an entire modern dictionary cleanly:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Two Productive Igbo Roots: "Ụgbọ" (Craft/Vehicle) & "Igwe" (Iron/Machine)!',
          body: '• Ụgbọ + ala (land) = ụgbọala (car)\n• Ụgbọ + mmiri (water) = ụgbọmmiri (boat/ship)\n• Ụgbọ + elu (sky) = ụgbọelu (aeroplane)\n• Igwe + okwu (speech) = igwe okwu (microphone/loudspeaker)\n• Igwe + onyonyo (shadow/image) = igwe onyonyo (television)',
        },
      },
    ],
    examTraps: [
      'A Dialect (Olumba) is NOT an inferior or corrupted language—it is a legitimate regional variety; Igbo Izugbe simply serves as the shared written and educational bridge across dialects.',
      'Code-switching / Code-mixing (Ngwakọ asụsụ — inserting random English words into Igbo sentences) is a major stylistic flaw penalized in WAEC Igbo Composition.',
      'When nativizing foreign loanwords into Igbo ("nativisation / nnabata okwu"), insert vowels between consonant clusters so every syllable obeys Igbo’s open V/CV pattern: "class → klaasị", "bread → bredị / achịcha".',
    ],
    recap: [
      'Olumba are regional spoken Igbo dialects, while Igbo Izugbe provides the common formal literary standard.',
      'Igbo updates its vocabulary gracefully via semantic extension, compounding (ụgbọala, igwe okwu), and phonetically nativized loans.',
      'Sociolinguistic registers adapt expressions cleanly for elders, royalty, bereavement, and everyday commerce.',
      'Speaking Igbo at home, avoiding lazy code-mixing, and supporting Igbo literacy sustain the language across generations.',
    ],
    quiz: [
      {
        id: '7-3-1-q1',
        question: 'What is the accurate relationship between "Olumba" (dialects like Onitsha, Owerri, Nsukka, Ngwa) and "Igbo Izugbe"?',
        options: [
          'Olumba are completely unrelated foreign languages',
          'Olumba are regional spoken varieties of Igbo, while Igbo Izugbe is the mutually accepted standard written/educational form across all Igbo areas',
          'Igbo Izugbe is spoken only in Lagos',
          'Dialects are forbidden in oral folk songs',
        ],
        correctIndex: 1,
        explanation: 'All Olumba belong to the Igbo language family; Igbo Izugbe harmonizes formal education, exams, and publishing.',
      },
      {
        id: '7-3-1-q2',
        question: 'Which vocabulary expansion method created "ụgbọelu" (aeroplane), "ụgbọala" (car), and "ụgbọmmiri" (ship)?',
        options: [
          'Raw unadapted English borrowing',
          'Compounding native Igbo root "ụgbọ" (vessel/conveyance) with location nouns (sky, land, water)',
          'Omitting all vowels',
          'Code-mixing with French',
        ],
        correctIndex: 1,
        explanation: 'Compounding productive native roots builds transparent, self-explanatory modern terms.',
      },
      {
        id: '7-3-1-q3',
        question: 'Why must English loanwords like "school" or "glass" gain final or medial vowels when nativized into Igbo ("ụlọakwụkwọ / sukulu", "gilaasị")?',
        options: [
          'Because Igbo forbids native nouns',
          'Because native Igbo phonological rules require open syllables ending in vowels (no closed word-final consonants)',
          'To hide the meaning',
          'To make words harder to spell',
        ],
        correctIndex: 1,
        explanation: 'Igbo phonotactics prohibit closed consonant codas (save syllabic m/n), so borrowed clusters open with epenthetic vowels.',
      },
      {
        id: '7-3-1-q4',
        question: 'Which expression best exemplifies "semantic extension" (ịgbatị nghọta okwu) in Igbo?',
        options: [
          'Using "ọkụ" (traditionally fire/flame) to also mean modern electric power / light',
          'Inventing a nonsense syllable',
          'Translating every word into Latin',
          'Dropping tone marks completely',
        ],
        correctIndex: 0,
        explanation: 'Extending an existing word’s meaning ("ọkụ" → electricity, "ego" → modern naira currency) keeps vocabulary rooted.',
      },
      {
        id: '7-3-1-q5',
        question: 'What is "Ngwakọ asụsụ" (Code-mixing / Code-switching), and why is it discouraged in formal Igbo writing?',
        options: [
          'Writing pure proverbs in Standard Igbo',
          'Inserting untranslated English words inside Igbo sentences ("Gaa buy-ta m water"), weakening Igbo fluency and precision',
          'Comparing two Igbo dialects politely',
          'Singing traditional moonlight songs',
        ],
        correctIndex: 1,
        explanation: 'Habitual code-mixing erodes active Igbo lexicon and lowers WAEC Expression scores.',
      },
      {
        id: '7-3-1-q6',
        question: 'Which respectful Igbo expression is used specifically to comfort or sympathize with someone hurt or bereaved ("Sorry / Take heart")?',
        options: ['Daalụ', 'Ndo', 'Kedụ', 'Ndewo'],
        correctIndex: 1,
        explanation: '"Ndo" expresses heartfelt sympathy ("sorry for your pain/loss"), whereas "Daalụ/Imela" means thank you.',
      },
      {
        id: '7-3-1-q7',
        question: 'What is the single most effective step preventing Igbo language endangerment among young urban families?',
        options: [
          'Banning English dictionaries',
          'Consistent intergenerational transmission—speaking, reading, and singing Igbo naturally at home and in schools',
          'Forbidding technology completely',
          'Using only one village dialect globally',
        ],
        correctIndex: 1,
        explanation: 'Languages survive vigorously when children speak them daily at home alongside digital/educational support.',
      },
      {
        id: '7-3-1-q8',
        question: 'Which modern Igbo term correctly names "television"?',
        options: [
          'Igwe okwu',
          'Igwe onyonyo',
          'Ụgbọ oloko',
          'Mkpịsị odee',
        ],
        correctIndex: 1,
        explanation: '"Igwe onyonyo" = television (screen/image machine); "igwe okwu" = microphone/phone speaker; "ụgbọ oloko" = train.',
      },
    ],
  },
  {
    topicId: '7-3-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Abụ na Egwu Igbo (Igbo Poetry & Traditional Music)',
        definition:
          'Rhythmic oral or written poetic expression celebrating life milestones, satire, heroism, love, and mourning—accompanied in performance by authentic Igbo instruments (Ọjà flute, Ekwe wooden slit drum, Igba membrane drum, Ịchaka/Ọyọ rattle, Udu clay-pot drum, Ogene metal gong).',
      },
      {
        term: 'Ejije Igbo (Igbo Drama: Traditional & Written)',
        definition:
          'Dramatic enactment of conflict, ritual, festival, or social satire before a live audience—ranging from traditional masquerade/ritual drama (Mmanwụ, Ikoro dances) to modern scripted plays (Ejije ederede) featuring dialogue (Mkparịtaụka), acts/scenes (Nkeji), and stage directions.',
      },
      {
        term: 'Nkeji Abụ Ọdịnala (Types of Traditional Oral Songs)',
        definition:
          'Specialized songs for every stage of life: Abụ Nwa (lullabies/birth), Abụ Alụmdinanwunye (marriage), Abụ Ikpe / Njakịrị (satire correcting public vice!), Abụ Agha / Odimma (war/heroic praise like Ohafia war dance), and Abụ Akwa / Otito ọnwụ (funeral dirges).',
      },
    ],
    bigIdea:
      'In traditional Igbo communities, music and drama were NOT mere Spotify background noise—they were community newspapers, courts of public opinion, and history books rolled into one! When a thief or stingy husband misbehaved, women’s dance groups composed "Abụ Ikpe" (satirical songs) naming his shame publicly at the market until he reformed! Meanwhile, masquerade festivals (Mmanwụ), Atilogwu acrobatics, and modern written Igbo plays (Ejije) keep Igbo rhythm, costume, and drama alive.',
    sections: [
      {
        title: '1. Traditional Igbo Musical Instruments & Oral Song Categories',
        paragraphs: [
          'Distinguish wind, percussion, idiophone, and membrane instruments plus song genres tested in WAEC Igbo:',
        ],
        table: {
          headers: ['Instrument / Song Type', 'Classification / Occasion', 'Social Role & Cultural Meaning'],
          rows: [
            ['Ọjà (Wooden Flute)', 'Wind instrument (Aerophone)', '"Speaks" proverb-tunes motivating wrestlers, masqerades, and war dancers'],
            ['Ogene / Ekwe / Ikoro', 'Idiophones (Metal Gong / Slit Wood Drums)', 'Ogene gathers announcements; giant village Ikoro summons emergency meetings or hero celebrations'],
            ['Igba & Udu', 'Membranophone (Leather Drum) & Clay Pot', 'Igba leads rhythmic dance tempo; Udu creates deep bass resonance played chiefly by women'],
            ['Abụ Nwa & Abụ Alụmdinanwunye', 'Lullabies & Marriage Songs', 'Soothe babies, celebrate new brides, and instruct couples on marital fidelity'],
            ['Abụ Ikpe / Njakịrị', 'Satirical / Correction Songs', 'Mocks laziness, gossip, or theft musically—non-violent social policing!'],
          ],
        },
      },
      {
        title: '2. Elements of Ejije Igbo (Traditional Mmanwụ & Written Drama)',
        paragraphs: [
          'Compare traditional festival theatre with modern scripted Igbo drama:',
        ],
        bullets: [
          {
            label: 'Mmanwụ (Masquerade Theatre)',
            detail: 'Masked ancestral spirits embodying community awe, justice, beauty (Agbọghọ Mmanwụ maiden spirit), or fierceness (Ijele — giant UNESCO-recognized Anambra masquerade!), complete with costume (Ejiji), music, and ritual secrecy.',
          },
          {
            label: 'Written Igbo Drama (Ejije Ederede)',
            detail: 'Uses dialogue (Mkparịtaụka), characters (Ndị ejije), Acts & Scenes (Agba na Nkeji), Stage Directions (Ntụziaka n’elu ihe nkiri), and genres: Tragedy (Ejije Dị Egwu / Mbibi), Comedy (Ejije Ọchị), and Tragi-comedy.',
          },
          {
            label: 'Notable Modern Igbo Playwrights & Poets',
            detail: 'Eneore ("Onye Kpaa Nkụ Ahụhụ"), Inno Uzoma Nwadike ("Nwata Rie Awọ"), R.M. Ekechukwu ("Akpa Uche" poetry anthology), and J.C. Maduekwe.',
          },
        ],
      },
      {
        title: '3. How "Ọjà" & "Ikoro" Communicate Without Words!',
        paragraphs: [
          'Remember how tonal Igbo lets wooden instruments literally "talk":',
        ],
        callout: {
          kind: 'example',
          title: 'Talking Instruments in Tonal Igbo Culture',
          body: '• Because Igbo uses High, Low, and Downstep pitches, skilled Ọjà flutists and Ikoro drummers imitate exact speech tone melodies ("Nwa m, jisie ike!" or praise titles)—so knowledgeable villagers hear spoken encouragement directly inside the music!',
        },
      },
    ],
    examTraps: [
      'Udu is a clay-pot percussive idiophone/aerophone played traditionally by Igbo women, whereas Igba is a leather-covered wooden membrane drum and Ogene is a metal gong—never mix up their materials.',
      'Igbo satire ("Abụ Ikpe / Njakịrị") functioned peacefully to shame social offenders (thieves, lazy youths, gossips) into good behaviour without physical violence.',
      'Dialogue ("Mkparịtaụka") is the defining structural feature separating Drama (Ejije) from Prose novels (Iduuazị) and Poetry (Abụ).',
    ],
    recap: [
      'Igbo oral songs (Abụ Ọdịnala) cover birth lullabies, work chants, marriage celebrations, satirical moral songs, heroic praise, and funeral dirges.',
      'Traditional instruments include Ọjà (flute), Ogene (metal gong), Ekwe/Ikoro (slit wooden drums), Igba (membrane drum), Udu (clay pot), and Ịchaka (gourd rattle).',
      'Ejije spans traditional masquerade performances (Mmanwụ/Ijele) and modern scripted plays organized by dialogue, acts, and scenes.',
      'Both music and drama transmit history, social discipline, entertainment, and communal solidarity.',
    ],
    quiz: [
      {
        id: '7-3-2-q1',
        question: 'Which traditional Igbo wind instrument mimics tonal speech to praise wrestlers, dancers, and titled elders?',
        options: ['Ogene', 'Ọjà (Wooden flute)', 'Udu', 'Ịchaka'],
        correctIndex: 1,
        explanation: 'The Ọjà wooden flute produces tonal melodies mimicking praise names and encouraging performers.',
      },
      {
        id: '7-3-2-q2',
        question: 'What social purpose does "Abụ Ikpe / Njakịrị" (satirical song) serve in traditional Igbo communities?',
        options: [
          'Solely mourning dead kings',
          'Publicly ridiculing vices like theft, laziness, or greed so offenders reform their behaviour',
          'Lulling babies to sleep',
          'Teaching multiplication tables',
        ],
        correctIndex: 1,
        explanation: 'Satirical songs acted as musical social accountability without needing courts or violence.',
      },
      {
        id: '7-3-2-q3',
        question: 'Which structural element distinguishes a written Igbo Play (Ejije Ederede) from an Igbo Novel (Iduuazị)?',
        options: [
          'Presence of chapters only',
          'Primary reliance on spoken Dialogue (Mkparịtaụka), Acts/Scenes, and Stage Directions for live performance',
          'Use of Igbo vowels',
          'Presence of proverbs',
        ],
        correctIndex: 1,
        explanation: 'Drama tells its story directly through character dialogue and stage action rather than extended third-person prose narration.',
      },
      {
        id: '7-3-2-q4',
        question: 'Which Igbo percussion instrument is crafted from fired clay pot with an open side hole to generate rich bass rhythm?',
        options: ['Ikoro', 'Udu', 'Ogene', 'Ọjà'],
        correctIndex: 1,
        explanation: 'The Udu clay-pot drum is an iconic Igbo idiophone producing resonant low bass beats.',
      },
      {
        id: '7-3-2-q5',
        question: 'What giant Anambra masquerade is celebrated internationally (including UNESCO Intangible Heritage recognition) as a pinnacle of Igbo Mmanwụ artistry?',
        options: ['Udu', 'Ijele masquerade', 'Atilogwu', 'Ikoro'],
        correctIndex: 1,
        explanation: 'Ijele towers several metres high with intricate cloth figures celebrating Igbo cosmology, leadership, and artistry.',
      },
      {
        id: '7-3-2-q6',
        question: 'What is "Ejije Mbibi" (or Ejije Dị Egwu) in Igbo drama classification?',
        options: [
          'A purely funny comedy',
          'Tragedy—serious drama ending in sorrow, downfall, or death of a major character',
          'A short lullaby',
          'A marketplace announcement',
        ],
        correctIndex: 1,
        explanation: 'Tragic drama (Ejije Mbibi/Dị egwu) explores grave moral conflicts culminating in catastrophe.',
      },
      {
        id: '7-3-2-q7',
        question: 'Which massive hollowed tree-trunk slit drum traditionally sits in a village square to summon emergencies or announce hero returns?',
        options: ['Ịchaka', 'Ikoro', 'Ọjà', 'Udu'],
        correctIndex: 1,
        explanation: 'Whereas smaller Ekwe serves dance/announcements, the giant sacred Ikoro booms across entire clans.',
      },
      {
        id: '7-3-2-q8',
        question: 'Which anthology edited by R.M. Ekechukwu stands as a classic school text in modern written Igbo poetry (Abụ Ederede)?',
        options: ['Omenụkọ', 'Akpa Uche', 'Eke na Orie', 'Mbediọgụ'],
        correctIndex: 1,
        explanation: '"Akpa Uche" (Bag of Wisdom/Thought) collects landmark Igbo poems studied across WAEC/NECO.',
      },
    ],
  },
  {
    topicId: '7-3-3',
    readMinutes: 11,
    definitions: [
      {
        term: 'Omenala Igbo (Igbo Culture, Customs & Moral Order)',
        definition:
          'The ancestral body of customs, etiquette, rituals, sacred norms (Nsọ ala — taboos), and social institutions governing hospitality, marriage, governance, calendar, and community harmony across Igbo society.',
      },
      {
        term: 'Ịwa Ọjị (Breaking of Kola Nut) & Izu Igbo (4-Day Market Week)',
        definition:
          'Ọjị Igbo (Cola acuminata—with 2+ cotyledons/lobes, NEVER 2-lobed Hausa gworo!) is the supreme symbol of life, peace, and welcome ("Onye wetara ọjị wetara ndụ"); the Igbo calendar cycles across four sacred market days: Eke, Orie, Afọ, Nkwọ (making 4 days = 1 Izu; 7 Izus = 1 month / 28 days!).',
      },
      {
        term: 'Igba Nkwụ Nwanyi (Traditional Marriage) & Iri Ji Ọhụrụ (New Yam Festival)',
        definition:
          'Igba Nkwụ completes traditional Igbo marriage through parental consent (Ịjụ ese), bridewealth (Ime ego), and the bride’s joyful wine-carrying search for her groom; Iri Ji Ọhụrụ gives communal thanksgiving to Chukwu/Ani before tasting new yams.',
      },
    ],
    bigIdea:
      'Walk into any Igbo home as a guest, and you immediately witness three bedrock pillars of Omenala: 1) First comes ỌJỊ (Kola nut)—broken strictly in Igbo language ("Ọjị anaghị anụ Bekee!"), prayed over by the eldest, and counted by lobes (3 lobes = Ọjị Ikenga; 4 = peace across the 4 market days Eke-Orie-Afọ-Nkwọ!); 2) Four market days organize every birth name ("Nwaeke", "Mgbafor", "Okonkwo") and commercial week; 3) Ozo title holders, Umunna (patrilineal kinsmen), and Umuada (married daughters) settle disputes democratically without an absolute monarch!',
    sections: [
      {
        title: '1. Core Pillars of Omenala Igbo (Tested Every Year!)',
        paragraphs: [
          'Master exact ritual meanings, numbers, and social institutions of traditional Igbo life:',
        ],
        table: {
          headers: ['Cultural Institution', 'Key Elements & Sequence', 'Sacred / Social Meaning'],
          rows: [
            ['Ịwa Ọjị (Kola Nut Ritual)', 'Presented with clean hands/plate + chalk (Nzu); "Ọjị Igbo" (Cola acuminata); prayed by eldest; passed youngest/host → guests', '"He who brings kola brings life!" Note lobe meanings: 2 lobes = rejected/inauspicious in rituals (split-less? No—2-lobed is gworo!); 3 = Ọjị Ikenga (valour); 4 = 4 market days (peace); 5/6 = wealth & fertility; 1-lobed = Ọjị ogbi (dumb kola—thrown away!)'],
            ['Izu Igbo (4 Market Days)', 'Eke → Orie → Afọ → Nkwọ (4 days = 1 Izu; 7 Izus = 1 Ọnwa / 28 days)', 'Structures trade cycles, farm rest days, and traditional birth names (Okezie/Nwaeke, Okorie, Okafor, Okonkwo)'],
            ['Igba Nkwụ (Marriage Steps)', '1) Ịkụ aka n’ụzọ (Knocking); 2) Ịjụ ese (Family inquiry); 3) Ime ego / Ịkwụ ụgwọ isi (Bridewealth); 4) Igba nkwụ (Wine-carrying ritual)', 'Unites two whole families (Ọgọ), confirms compatibility, and seals legitimate union publicly'],
            ['Iri Ji Ọhụrụ (New Yam)', 'Old yams cleared out; eldest/Eze Ji thanks God (Chukwu) & Earth (Ani); feasts of roasted/pounded yam + palm oil/ofe', 'Celebrates food security, yam as King of Crops (Eze ihe ọkụkụ), gratitude & peace'],
            ['Ọchịchị Ọdịnala (Governance)', 'Ọha na Eze (Village Assembly), Umunna, Ndị Nze na Ọzọ (titled elders), Ụmụada (daughters), Age Grades (Ebiri/Ọgbọ)', '"Igbo enwe eze" (historically acephalous/republican consensus democracy, except riverine kingdoms like Nri/Onitsha/Aro!)'],
          ],
        },
      },
      {
        title: '2. Nsọ Ala (Taboos / Abominations) vs Nzisa Omume (Moral Norms)',
        paragraphs: [
          'Traditional Igbo ethics separated minor missteps from severe sacred violations against Ani (the Earth goddess/moral order):',
        ],
        bullets: [
          {
            label: 'Arụ / Nsọ Ala (Severe Abominations)',
            detail: 'Murder of kin (Ọchụ), incest (Iru ala), stealing seed yams (Izu ji), suicide, or maltreating widows—believed to pollute the land until ritual cleansing (Ikpu alụ) occurred.',
          },
          {
            label: 'Role of Ụmụada (Lineage Daughters) & Ọgbọ (Age Grades)',
            detail: 'Ụmụada act as fierce impartial peacemakers and moral judges in their fathers’ villages; Age Grades construct roads, markets, guard security, and enforce fines.',
          },
        ],
      },
      {
        title: '3. Watch the Market-Day Order & Kola Lobe Counts!',
        paragraphs: [
          'Remember both the strict order of the 4 days and kola nut rules:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'E–O–A–N (Eke, Orie, Afọ, Nkwọ) & Kola Lobe Rules!',
          body: '• Market Days Order: Eke → Orie → Afọ → Nkwọ (4 days = 1 Izu; 2 Izu = Izu asatọ / 8 days).\n• Ọjị Igbo (multi-lobed red/pink nut) is authentic; Ọjị Awụsa (2-lobed Cola nitida / gworo) is NEVER used for traditional Igbo Ịwa Ọjị ceremonies!\n• Ọjị dị ibe atọ = Ọjị Ikenga (valour/strength); Ọjị dị ibe anọ = Peace & 4 Market Days; Ọjị dị ibe ise = Wealth & Children!',
        },
      },
    ],
    examTraps: [
      'The four Igbo market days ALWAYS run in sequence: Eke, Orie, Afọ, Nkwọ—do NOT reorder them.',
      'Ọjị Awụsa (Cola nitida, 2 lobes) is NOT accepted for sacred Igbo Ịwa Ọjị prayers—only Ọjị Igbo (Cola acuminata) is blessed and broken in Igbo.',
      'In Igbo traditional marriage, "Ịjụ ese" (discreet background inquiry into health, character, and kinship compatibility—to prevent incest/hereditary strife) precedes formal bridewealth negotiation ("Ime ego").',
    ],
    recap: [
      'Ịwa Ọjị celebrates hospitality, life, and goodwill using native Ọjị Igbo prayed over exclusively in Igbo.',
      'The 4-day Igbo week (Eke, Orie, Afọ, Nkwọ) governs trade, ritual cycles, and traditional naming.',
      'Igba Nkwụ seals marriage through family investigation, bridewealth, and public palm-wine presentation.',
      'Iri Ji Ọhụrụ honours yam ("King of Crops") while consensus governance relies on Ọha na Eze, Umunna, Nze na Ọzọ, Age Grades, and Ụmụada.',
    ],
    quiz: [
      {
        id: '7-3-3-q1',
        question: 'In what strict chronological order do the four days of the traditional Igbo market week (Izu Igbo) fall?',
        options: [
          'Orie, Eke, Nkwọ, Afọ',
          'Eke, Orie, Afọ, Nkwọ',
          'Afọ, Nkwọ, Eke, Orie',
          'Eke, Afọ, Orie, Nkwọ',
        ],
        correctIndex: 1,
        explanation: 'The Igbo four-day week cycles perpetually: Eke → Orie → Afọ → Nkwọ (seven cycles = 28-day month).',
      },
      {
        id: '7-3-3-q2',
        question: 'Which kola species is strictly required for sacred traditional Igbo Ịwa Ọjị blessing, and in what language is it blessed?',
        options: [
          'Ọjị Awụsa (Cola nitida), blessed in English',
          'Ọjị Igbo (Cola acuminata), blessed strictly in Igbo ("Ọjị anaghị anụ Bekee")',
          'Bitter kola (Akị ilu) only',
          'Any imported nut in French',
        ],
        correctIndex: 1,
        explanation: 'Authentic Igbo rituals require native multi-lobed Ọjị Igbo and conduct prayers exclusively in Igbo.',
      },
      {
        id: '7-3-3-q3',
        question: 'What does a 3-lobed kola nut ("Ọjị dị ibe atọ") traditionally symbolize in Igbo culture?',
        options: [
          'Bad luck / dumb kola',
          'Ọjị Ikenga—symbolizing uprightness, strength, and achievement',
          'Death of an elder',
          'Banishment from the clan',
        ],
        correctIndex: 1,
        explanation: '3 lobes = Ọjị Ikenga (valour/achievement); 4 lobes = peace & 4 market days; 5–6 lobes = prosperity/progeny; 1 lobe (ogbi) is discarded.',
      },
      {
        id: '7-3-3-q4',
        question: 'During traditional Igbo marriage preparations, what is the purpose of "Ịjụ ese" (inquiry)?',
        options: [
          'Buying wedding clothes in the city',
          'Quietly investigating both families’ character, health, and ancestry to ensure compatibility and avoid taboo kinship',
          'Pouring palm wine on the ground',
          'Naming the first child',
        ],
        correctIndex: 1,
        explanation: 'Both families verify character, absence of hereditary/moral taboos, and blood separation before sealing marriage.',
      },
      {
        id: '7-3-3-q5',
        question: 'Which powerful group of married-out lineage daughters acts as respected moral arbiters and peacemakers in traditional Igbo governance?',
        options: ['Ọgbọ', 'Ụmụada', 'Mmanwụ', 'Ndị ohi'],
        correctIndex: 1,
        explanation: 'Ụmụada wield immense moral authority to resolve stubborn family, spousal, and clan conflicts back in their natal community.',
      },
      {
        id: '7-3-3-q6',
        question: 'Which crop holds the honoured title "King of Crops" (Eze ihe ọkụkụ) celebrated during the annual Iri Ji Ọhụrụ thanksgiving?',
        options: ['Cassava (Akpu)', 'Yam (Ji)', 'Cocoyam (Ede)', 'Maize (Ọka)'],
        correctIndex: 1,
        explanation: 'Historically associated with male prestige and survival, yam sits at the centre of Iri Ji Ọhụrụ.',
      },
      {
        id: '7-3-3-q7',
        question: 'What does the Igbo adage "Ọjị eze dị n’aka eze" or "Onye wetara ọjị wetara ndụ" highlight?',
        options: [
          'Kola nuts are expensive to export',
          'Presenting kola nut to a guest signifies sincere welcome, peace, and wish for long life',
          'Guests should eat before greeting',
          'Only kings eat cassava',
        ],
        correctIndex: 1,
        explanation: '"He who brings kola brings life"—welcoming guests with kola confirms absence of malice.',
      },
      {
        id: '7-3-3-q8',
        question: 'In traditional Igbo society, what are severe sacred offences against morality and earth—such as incest or kin murder—called?',
        options: ['Ilu', 'Arụ / Nsọ ala', 'Egwu ọnwa', 'Ọrụ ugbo'],
        correctIndex: 1,
        explanation: 'Arụ or Nsọ ala ("abomination against the Earth") demanded purification rituals ("Ikpu alụ") to restore communal order.',
      },
    ],
  },
  {
    topicId: '7-3-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Nkà na Ụzụ Igbo (Igbo Indigenous Crafts, Arts & Technology)',
        definition:
          'Traditional Igbo technical mastery across metalwork/blacksmithing (Ịkpụ ụzụ), cloth weaving (Ikwe akwa), wood/ivory carving (Ịtụ ihe / Ịkpụ akụkụ), pottery (Ịkpụ ite), body/wall painting (Uli), ancient ideographic writing (Nsibidi), and food/oil processing.',
      },
      {
        term: 'Ụzụ Awka na Nkwerre (Awka & Nkwerre Blacksmithing)',
        definition:
          'Centuries-old metallurgical craft (evidenced as far back as 9th-century Igbo-Ukwu bronze castings!) where Awka, Abiriba, and Nkwerre smiths smelted/forged iron into hoes (ọgụ), cutlasses (mma), Ogene gongs, ceremonial staffs (Ọfọ), and hunting guns.',
      },
      {
        term: 'Akwa Akwete & Ịkpụ Ite (Akwete Weaving & Inyi/Afikpo Pottery)',
        definition:
          'Renowned textile weaving by Akwete women in Abia State using vertical looms for intricate geometric motifs ("Ikaki" tortoise pattern), alongside durable clay water-pots (Ite mmiri) and musical Udu pots from Inyi, Ishiagu, and Afikpo.',
      },
    ],
    bigIdea:
      'Long before imported factory iron or printed fabrics reached West Africa, Igbo artisans built sophisticated industrial clusters! Excavations at Igbo-Ukwu revealed breathtaking 9th-century lost-wax bronze treasures; Awka and Nkwerre blacksmiths supplied hoes and gongs across Nigeria; Akwete women wove ceremonial cloths so fine they rivalled royal silk; and women painted delicate Uli symbols while secret societies communicated with Nsibidi signs. Knowing which town specialized in WHICH craft guarantees fast exam points!',
    sections: [
      {
        title: '1. Famous Igbo Craft Centres & Indigenous Technologies',
        paragraphs: [
          'Connect every major traditional industry directly to its celebrated Igbo town and signature output:',
        ],
        table: {
          headers: ['Craft / Technology', 'Igbo Name', 'Renowned Centres & Products'],
          rows: [
            ['Blacksmithing & Metallurgy', 'Ịkpụ ụzụ / Ọrụ igwe', 'Awka (Anambra), Nkwerre (Imo), Abiriba (Abia) — hoes (ọgụ), machetes (mma), Ogene, hunters’ traps, bronze Igbo-Ukwu heritage'],
            ['Traditional Textile Weaving', 'Ikwe akwa', 'Akwete (Abia) & Nsukka — thick patterned wrappers ("Akwa Akwete", Ikaki motif) woven by women'],
            ['Pottery & Ceramics', 'Ịkpụ ite / Ọrụ ụrọ', 'Inyi (Enugu), Ishiagu (Ebonyi), Afikpo — cooling water pots (ite mmiri), cooking pots, Udu drums'],
            ['Wood & Ivory Carving', 'Ịtụ / Ịpị osisi', 'Awka, Amawbia, Umudioka (Ikenga, Ozo doors, Ekwe drums, Mmanwụ masks, walking staffs)'],
            ['Traditional Art & Writing', 'Uli na Nsibidi', 'Uli: plant-dye curving body/wall murals by women; Nsibidi: indigenous graphic communication symbols (Cross River/Abia/Igbo)'],
          ],
        },
      },
      {
        title: '2. Traditional Agriculture, Palm Processing & Preservation Tech',
        paragraphs: [
          'Igbo indigenous technology wasn’t limited to art—it powered food production and preservation without grid electricity:',
        ],
        bullets: [
          {
            label: 'Palm Oil & Palm Kernel Extraction (Ịkwụ nkwụ & Ịpị mmanụ)',
            detail: 'Climbing tall palms with woven rope slings ("Ete"), fermenting/boiling fruitlets, pounding in wooden troughs ("Ịkwụ"), pressing oil cleanly ("mmanụ nri"), and cracking kernels ("akị") for kernel oil ("ude akị") and soap ("ncha nkọta").',
          },
          {
            label: 'Yam Barn Storage (Ọbá Ji) & Fermentation',
            detail: 'Tying harvested yams vertically on shaded airy bamboo racks ("Ọbá ji") prevented rot for 6+ months without refrigerators; cassava soaking/pressing produced garri and akpụ safely removing cyanide.',
          },
          {
            label: 'Modern Value of Nkà na Ụzụ Igbo',
            detail: 'Creates jobs/tourism exports (Akwete cloth, Awka gates/doors), reduces import dependency, preserves cultural identity, and inspires modern Igbo fabrication hubs (like Nnewi/Aba manufacturing!).',
          },
        ],
      },
      {
        title: '3. Watch Out for "Ete" vs "Ogene" vs "Uli" vs "Nsibidi"!',
        paragraphs: [
          'Keep these four traditional craft terms completely distinct:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Know Each Term’s Exact Domain!',
          body: '• ETE: Strong woven palm-frond climbing belt used to scale tall oil palms or raffia palms safely.\n• ULI: Artistic indigo/plant-juice curvilinear body and shrine-wall painting tradition.\n• NSIBIDI: Ancient indigenous ideographic symbols (e.g., crossed arcs for marriage/unity) used in southeastern Nigeria before Roman script.\n• IGBO-UKWU (9th Century AD): World-famous archaeological bronze/copper casting site excavated by Thurstan Shaw!',
        },
      },
    ],
    examTraps: [
      'Akwete (Abia State) is famous specifically for hand-woven CLOTH (Akwa Akwete), whereas Awka & Nkwerre are famous for BLACKSMITHING (Ụzụ), and Inyi/Afikpo/Ishiagu for POTTERY (Ịkpụ ite).',
      'Traditional soap ("ncha nkọta") is produced chemically using potash-rich ash from burned palm-bunch chaff ("ngu") saponified with palm oil/kernel oil.',
      'Igbo-Ukwu bronzes date back to ~9th century AD (much earlier than European arrival!)—proving ancient indigenous metallurgical sophistication.',
    ],
    recap: [
      'Nkà na Ụzụ Igbo encompasses iron-smithing (Awka/Nkwerre), Akwete cloth weaving, pottery (Inyi/Ishiagu), wood carving, Uli painting, and Nsibidi symbols.',
      'Igbo-Ukwu bronze artifacts demonstrate over a millennium of advanced lost-wax casting in Igboland.',
      'Indigenous agro-technology mastered palm oil/kernel processing, traditional black soap saponification, and ventilated yam barns (Ọbá ji).',
      'Modernizing and investing in local crafts drives self-reliance, tourism, and industrial innovation.',
    ],
    quiz: [
      {
        id: '7-3-4-q1',
        question: 'Which two Igbo communities are historically most renowned across West Africa for blacksmithing and iron tool fabrication (Ịkpụ ụzụ)?',
        options: [
          'Akwete and Inyi',
          'Awka and Nkwerre',
          'Afikpo and Ishiagu',
          'Nsukka and Ogoja',
        ],
        correctIndex: 1,
        explanation: 'Awka and Nkwerre smiths supplied iron farm hoes, machetes, Ogene gongs, and metalwork across wide trade networks.',
      },
      {
        id: '7-3-4-q2',
        question: 'Which craft brought international fame to the town of Akwete in Abia State?',
        options: [
          'Clay-pot baking',
          'Hand-woven patterned cloth (Akwa Akwete) crafted by women on vertical looms',
          'Bronze spear forging',
          'Palm climbing ropes',
        ],
        correctIndex: 1,
        explanation: 'Akwete women’s richly woven geometric textiles ("Akwa Akwete") are prized ceremonial garments nationwide.',
      },
      {
        id: '7-3-4-q3',
        question: 'What was revealed by the famous archaeological excavations at Igbo-Ukwu (Anambra State) dating to around the 9th century AD?',
        options: [
          'Early European steam engines',
          'Highly sophisticated indigenous lost-wax bronze and leaded-copper castings, beads, and royal regalia',
          'Modern plastic bottles',
          'Written Roman books',
        ],
        correctIndex: 1,
        explanation: 'Igbo-Ukwu bronzes rank among the oldest and finest metal artworks in sub-Saharan Africa.',
      },
      {
        id: '7-3-4-q4',
        question: 'What is "Uli" in traditional Igbo visual arts?',
        options: [
          'A metal agricultural plough',
          'Curvilinear body and mud-wall mural art painted with natural indigo/plant dyes primarily by women',
          'A wooden boat paddle',
          'A carved masquerade mask',
        ],
        correctIndex: 1,
        explanation: 'Uli designs use flowing natural motifs extracted from Rothmannia/plant pods for skin and shrine decoration.',
      },
      {
        id: '7-3-4-q5',
        question: 'Which indigenous Nigerian craft relies on "Ete" (woven climbing rope)?',
        options: [
          'Pottery moulding',
          'Safely climbing tall oil-palm and raffia trees to harvest palm fruits and tap palm wine',
          'Blacksmithing bellows',
          'Weaving Akwete cloth',
        ],
        correctIndex: 1,
        explanation: 'Palm harvesters wrap the sturdy woven Ete sling around trunk and waist to climb safely.',
      },
      {
        id: '7-3-4-q6',
        question: 'How does the traditional ventilated "Ọbá Ji" (Yam Barn) preserve harvested yams for months without refrigeration?',
        options: [
          'Submerging yams deep underwater',
          'Tying individual tubers vertically onto shaded bamboo frames where constant airflow prevents moisture buildup and rot',
          'Burying yams inside hot ash',
          'Freezing tubers with ice',
        ],
        correctIndex: 1,
        explanation: 'Free air circulation and shade in an Ọbá ji keep tubers dry and inspectable against rot or pests.',
      },
      {
        id: '7-3-4-q7',
        question: 'What are "Nsibidi" in southeastern Nigerian heritage?',
        options: [
          'Imported steel knives',
          'Ancient indigenous graphic/ideographic communication symbols used on cloths, calabashes, and body art',
          'Clay cooking stoves',
          'Four market days',
        ],
        correctIndex: 1,
        explanation: 'Nsibidi conveys ideas, court rulings, love, and unity visually without Latin alphabets.',
      },
      {
        id: '7-3-4-q8',
        question: 'Which alkaline ingredient extracted from burned empty oil-palm fruit bunches ("ngu") enables traditional Igbo soap-making ("ncha nkọta")?',
        options: [
          'Table salt',
          'Potash-rich ash filtrate reacting with palm/kernel oil (saponification)',
          'Raw limestone chalk',
          'Cassava starch',
        ],
        correctIndex: 1,
        explanation: 'Traditional black soap combines potassium-rich palm-bunch ash lye with palm kernel oil.',
      },
    ],
  },
];
