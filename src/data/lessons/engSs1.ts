import { TopicLesson } from './types';

export const ENG_SS1: TopicLesson[] = [
  {
    topicId: '4-1-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Open vs Closed Word Classes',
        definition:
          'Open classes (Nouns, Verbs, Adjectives, Adverbs) continuously accept new words into English; closed classes (Pronouns, Prepositions, Conjunctions, Interjections/Determiners) have a fixed grammatical set.',
      },
      {
        term: 'Uncountable (Mass) Nouns',
        definition:
          'Nouns that cannot take "a/an" or a plural "-s" in standard usage—including information, advice, equipment, furniture, luggage, baggage, machinery, stationary/stationery, and news.',
      },
      {
        term: 'Order of Adjectives (OSASCOMP)',
        definition:
          'When multiple adjectives precede a noun, English arranges them by: Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + Noun.',
      },
    ],
    bigIdea:
      'In English, a word’s part of speech is NEVER permanently stamped on it—it depends on the JOB that word performs inside a specific sentence! ("Fast" can be an adjective, adverb, verb, OR noun depending on where it sits.)',
    sections: [
      {
        title: '1. The Eight Parts of Speech & Core Exam Rules',
        paragraphs: [
          'Identify each word class by its grammatical work inside the sentence:',
        ],
        table: {
          headers: ['Part of Speech', 'Function in Sentence', 'Critical Exam Rule'],
          rows: [
            ['Noun', 'Names person, place, thing, idea', 'Mass nouns (equipment, advice, luggage) NEVER take "-s" or "many"'],
            ['Pronoun', 'Replaces a noun to prevent repetition', 'Use object forms (me, him, her, us, them) after prepositions ("between you and me")'],
            ['Verb', 'Expresses action or state of being', 'Transitive verbs take direct objects; linking verbs (seem, smell, look) take ADJECTIVES, not adverbs!'],
            ['Adjective', 'Modifies a noun or pronoun', 'Follow OSASCOMP order; never double-compare ("more taller" is wrong)'],
            ['Adverb', 'Modifies a verb, adjective, or another adverb', 'Answers how, when, where, how often; "well" is adverb of "good"'],
            ['Preposition', 'Shows relationship in time, space, or direction', 'Fixed collocations: "congratulate ON", "insist ON", "angry WITH (a person)"'],
            ['Conjunction', 'Joins words, phrases, or clauses', 'Correlative pairs must match: Neither…nor, Either…or, Hardly…when, No sooner…than'],
            ['Interjection', 'Expresses sudden emotion', 'Followed by exclamation mark or comma ("Alas!", "Hurrah!")'],
          ],
        },
      },
      {
        title: '2. High-Frequency Noun, Pronoun & Adjective Traps',
        paragraphs: [
          'Avoid the everyday spoken errors most frequently tested in Objective Lexis & Structure:',
        ],
        bullets: [
          {
            label: 'Mass Nouns Always Take Singular Verbs',
            detail: 'Say "The information IS useful" and "My luggage WAS lost"—NEVER "informations", "furnitures", or "advices". To count them, write "a piece of advice" or "items of furniture".',
          },
          {
            label: 'Linking Verbs Take Adjectives (Not -ly Adverbs)',
            detail: 'After sensory/linking verbs (taste, smell, feel, look, sound, appear, become), describe the subject with an adjective: "The soup smells GOOD" (not "well"), "She felt BAD" (not "badly").',
          },
          {
            label: 'Preposition Object Pronouns',
            detail: 'Always test by dropping the first person: "Between you and ME" (you wouldn’t say "between I"!). Similarly, "Let YOU and ME go" and "Everyone except HIM came".',
          },
        ],
      },
      {
        title: '3. Correlative Conjunctions & Order of Adjectives',
        paragraphs: [
          'Correlative conjunctions come in locked pairs. Swapping them costs easy marks in Objective Lexis & Structure.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Locked Conjunction Pairs & OSASCOMP',
          body: 'Memorise these exact pairs: "No sooner… THAN" (never "when"), "Hardly / Scarcely… WHEN" (never "than"), "Not only… BUT ALSO", and "Prefer X TO Y" (never "than"). For adjectives: "a lovely (Opinion) small (Size) old (Age) brown (Colour) Nigerian (Origin) leather (Material) bag".',
        },
      },
    ],
    examTraps: [
      'NEVER write "informations", "equipments", "furnitures", "luggages", or "advices" — they are uncountable!',
      '"Between you and ME" (object pronoun after preposition), NOT "between you and I".',
      '"Hardly/Scarcely" pairs with WHEN, whereas "No sooner" pairs with THAN.',
    ],
    recap: [
      'A word’s part of speech is determined by its syntactic role in the sentence.',
      'Uncountable nouns like advice, equipment, furniture, information, and news take singular verbs and "much/little".',
      'Linking verbs (look, smell, taste, seem) take adjectives; action verbs take adverbs.',
      'Correlative pairs: Neither…nor, Either…or, Hardly…when, No sooner…than, Prefer…to.',
    ],
    quiz: [
      {
        id: '4-1-0-q1',
        question: 'Which sentence uses uncountable nouns correctly?',
        options: [
          'The laboratory needs three new equipments.',
          'She gave me many helpful advices before the exam.',
          'All the furniture in the hall was damaged by rain.',
          'He carried several heavy luggages to the station.',
        ],
        correctIndex: 2,
        explanation: 'Furniture, equipment, advice, and luggage are mass nouns; they never take "-s" and always take singular verbs ("was").',
      },
      {
        id: '4-1-0-q2',
        question: 'Choose the grammatically correct option: "This secret must remain strictly between ___."',
        options: ['you and I', 'you and me', 'I and you', 'we and them'],
        correctIndex: 1,
        explanation: '"Between" is a preposition and requires object-case pronouns ("you and me").',
      },
      {
        id: '4-1-0-q3',
        question: 'Complete correctly: "No sooner had the bell rung ___ the students rushed out."',
        options: ['when', 'that', 'than', 'before'],
        correctIndex: 2,
        explanation: 'The correlative partner of "No sooner" is ALWAYS "than" ("Hardly/Scarcely" takes "when").',
      },
      {
        id: '4-1-0-q4',
        question: 'Identify the part of speech of the word "fast" in: "Muslims fast from dawn to dusk during Ramadan."',
        options: ['Adjective', 'Adverb', 'Noun', 'Verb'],
        correctIndex: 3,
        explanation: 'Here "fast" expresses the action performed by the subject ("Muslims"), making it a verb.',
      },
      {
        id: '4-1-0-q5',
        question: 'Which adjective sequence follows standard OSASCOMP order?',
        options: [
          'a wooden old round brown table',
          'a brown small old wooden table',
          'a small old round brown wooden table',
          'an old small brown round wooden table',
        ],
        correctIndex: 2,
        explanation: 'Order: Size (small) → Age (old) → Shape (round) → Colour (brown) → Material (wooden).',
      },
      {
        id: '4-1-0-q6',
        question: 'Choose the best option: "The jollof rice tastes ___ after adding fresh thyme."',
        options: ['delicious', 'deliciously', 'more deliciously', 'well'],
        correctIndex: 0,
        explanation: '"Tastes" functions as a linking verb here, so it takes the adjective "delicious" to describe the subject.',
      },
      {
        id: '4-1-0-q7',
        question: 'Select the correct pair: "Hardly had the governor arrived ___ the crowd began cheering."',
        options: ['than', 'then', 'when', 'while'],
        correctIndex: 2,
        explanation: '"Hardly" and "scarcely" always pair with "when" (never "than").',
      },
      {
        id: '4-1-0-q8',
        question: 'Which sentence correctly uses a preposition collocation?',
        options: [
          'We congratulated her for her brilliant result.',
          'She prefers reading novels than watching films.',
          'The principal insisted on punctuality.',
          'He is very angry on his younger brother.',
        ],
        correctIndex: 2,
        explanation: '"Insist on" and "congratulate on" are standard; we say "prefer X to Y" and "angry with a person".',
      },
    ],
  },
  {
    topicId: '4-1-1',
    readMinutes: 11,
    definitions: [
      {
        term: 'Phrase vs Clause',
        definition:
          'A PHRASE is a group of related words WITHOUT a finite verb (e.g. "under the mango tree"). A CLAUSE contains BOTH a subject and a finite verb (main/independent or subordinate/dependent).',
      },
      {
        term: 'Sentence Types by Structure',
        definition:
          'Simple (1 independent clause), Compound (2+ independent clauses joined by FANBOYS), Complex (1 independent + 1+ dependent clauses), Compound-Complex (2+ independent + 1+ dependent clauses).',
      },
      {
        term: 'Grammatical Name & Function (WAEC Paper 2)',
        definition:
          'Every underlined subordinate clause has a two-part answer: (1) its exact NAME (Noun, Adjectival/Relative, or Adverbial clause of time/reason/etc.) and (2) its exact FUNCTION relative to the main clause.',
      },
    ],
    bigIdea:
      'Think of a finite verb as the "engine" of a clause. No finite verb = Phrase! One engine = Simple sentence! Two equal engines joined by FANBOYS = Compound! Main engine towing dependent trailers = Complex!',
    sections: [
      {
        title: '1. Mastering WAEC "Grammatical Name & Function"',
        paragraphs: [
          'Follow this exact two-part pattern whenever Paper 2 underlines a clause or phrase:',
        ],
        table: {
          headers: ['Subordinate Clause Type', 'Clue / Question Answered', 'Exact WAEC Function Formula'],
          rows: [
            ['Noun Clause', 'Answers "WHAT?" / "WHO?" (introduced by that, what, whether, whoever)', '"Subject of the verb X" / "Object of the verb X" / "Object of preposition X" / "Complement of verb X"'],
            ['Adjectival (Relative) Clause', 'Follows a noun directly; starts with who, whom, whose, which, that', '"Qualifies / modifies the noun phrase [exact noun]"'],
            ['Adverbial Clause (Time / Reason / Condition / Concession / Manner)', 'Starts with when, while, because, since, if, although, unless, as though', '"Modifies the verb [exact verb] in the main clause"'],
          ],
        },
      },
      {
        title: '2. Phrases vs Clauses Spot-Test',
        paragraphs: [
          'Check for a finite verb first to separate phrases from true subordinate clauses:',
        ],
        bullets: [
          {
            label: 'Noun Phrase vs Noun Clause',
            detail: '"The tall boy in blue" has NO finite verb → Noun Phrase. "What the tall boy said" HAS finite verb "said" → Noun Clause!',
          },
          {
            label: 'Prepositional Phrase vs Adverbial Clause',
            detail: '"During the heavy rain" (no finite verb) → Prepositional Phrase (functions adverbially). "While it was raining heavily" (subject + finite verb) → Adverbial Clause of time!',
          },
          {
            label: 'Appositive vs Relative Clause',
            detail: 'Comma-set renaming noun: "Dr. Okonkwo, the chief surgeon, arrived." Function: "In apposition to the noun Dr. Okonkwo."',
          },
        ],
      },
      {
        title: '3. Sentence Structural Varieties (FANBOYS vs Subordinators)',
        paragraphs: [
          'Coordinating conjunctions (For, And, Nor, But, Or, Yet, So) build COMPOUND sentences; subordinating conjunctions (because, although, when, if, who, which, that) build COMPLEX sentences.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'How to Write 100%-Mark WAEC Paper 2 Grammatical Answers!',
          body: 'Never write just "Adverbial clause"—state the exact sub-type ("Adverbial clause of concession") AND name the specific verb it modifies ("Modifies the verb \'went\'")! For Noun clauses, name the exact verb/preposition it acts as subject/object of. For Adjectival clauses, name the exact antecedent noun!',
        },
      },
    ],
    examTraps: [
      'A phrase NEVER contains a finite verb; infinitives ("to run"), participles ("running fast"), and gerunds are NON-FINITE verbs!',
      'Writing "Modifies the noun" without naming the specific noun or writing "Qualifies the verb" (verbs are MODIFIED; nouns are QUALIFIED/MODIFIED) loses marks.',
      '"When he arrives" looks like a question word, yet can be a Noun Clause ("I know when he arrives" = object of "know") OR Adverbial Clause ("Call me when he arrives" = modifies "call")—always test what question it answers!',
    ],
    recap: [
      'Clause = Subject + Finite Verb; Phrase = Group of words without a finite verb.',
      'Simple (1 main), Compound (2+ main with FANBOYS), Complex (1 main + 1+ subordinate).',
      'Noun clause replaces a noun (subject, object, or complement of a specific verb).',
      'Adjectival (relative) clause qualifies a noun; Adverbial clause modifies a verb.',
    ],
    quiz: [
      {
        id: '4-1-1-q1',
        question: 'Identify the grammatical name and function of the capitalised section: "WHAT THE PRINCIPAL SAID SURPRISED ALL THE STUDENTS."',
        options: [
          'Adjectival clause qualifying "students"',
          'Noun phrase, subject of the verb "surprised"',
          'Noun clause, subject of the verb "surprised"',
          'Adverbial clause modifying "surprised"',
        ],
        correctIndex: 2,
        explanation: '"What the principal said" has a subject + finite verb ("said") and acts as the subject ("What surprised them?") of the verb "surprised".',
      },
      {
        id: '4-1-1-q2',
        question: 'Identify the underlined/capitalised part: "The textbook THAT I BOUGHT YESTERDAY has clear diagrams."',
        options: [
          'Noun clause, object of "has"',
          'Adjectival (relative) clause qualifying the noun phrase "The textbook"',
          'Adverbial clause of time modifying "has"',
          'Prepositional phrase',
        ],
        correctIndex: 1,
        explanation: 'Introduced by "that" right after "The textbook", containing subject "I" and finite verb "bought", it qualifies the noun phrase "The textbook".',
      },
      {
        id: '4-1-1-q3',
        question: 'Classify the sentence: "Although the traffic was heavy, we arrived before the gates closed."',
        options: ['Simple sentence', 'Compound sentence', 'Complex sentence', 'Phrase fragment'],
        correctIndex: 2,
        explanation: 'It contains one independent clause ("we arrived") and two dependent clauses ("Although…" and "before…"), making it a complex sentence.',
      },
      {
        id: '4-1-1-q4',
        question: 'Identify the grammatical name of: "BECAUSE IT RAINED ALL NIGHT, the match was postponed."',
        options: [
          'Adverbial phrase of reason',
          'Adverbial clause of reason',
          'Noun clause',
          'Compound clause',
        ],
        correctIndex: 1,
        explanation: 'It starts with the subordinator "because", contains subject "it" + finite verb "rained", and explains why "was postponed" happened.',
      },
      {
        id: '4-1-1-q5',
        question: 'Which of the following is a PHRASE rather than a clause?',
        options: [
          'While she waited at the bus stop',
          'In spite of his impressive academic qualifications',
          'Whoever finds the missing laboratory key',
          'Because the generator failed suddenly',
        ],
        correctIndex: 1,
        explanation: '"In spite of his impressive academic qualifications" contains NO finite verb, so it is a prepositional phrase.',
      },
      {
        id: '4-1-1-q6',
        question: 'Identify the grammatical function of: "The students celebrated AFTER THEY HEARD THE NEWS."',
        options: [
          'Qualifies the noun "students"',
          'Object of the verb "celebrated"',
          'Modifies the verb "celebrated"',
          'In apposition to "news"',
        ],
        correctIndex: 2,
        explanation: '"After they heard the news" is an adverbial clause of time modifying the verb "celebrated".',
      },
      {
        id: '4-1-1-q7',
        question: 'Which sentence is a COMPOUND sentence?',
        options: [
          'She studied hard and passed every paper.',
          'Tunde swept the compound, while Ada washed the dishes.',
          'Because he felt ill, he went home.',
          'Standing by the door, the prefect blew his whistle.',
        ],
        correctIndex: 1,
        explanation: 'Two complete independent clauses ("Tunde swept…" and "Ada washed…") are joined by a coordinating conjunction.',
      },
      {
        id: '4-1-1-q8',
        question: 'What is the grammatical function of the noun phrase "a dedicated scientist" in "Professor Eze, A DEDICATED SCIENTIST, won the award"?',
        options: [
          'Direct object of "won"',
          'Subject complement',
          'In apposition to the noun "Professor Eze"',
          'Adjectival modifier of "award"',
        ],
        correctIndex: 2,
        explanation: 'Placed directly beside and renaming "Professor Eze" between commas, it stands in apposition to "Professor Eze".',
      },
    ],
  },
  {
    topicId: '4-1-2',
    readMinutes: 10,
    diagramId: 'concord-checker',
    definitions: [
      {
        term: 'Tense vs Aspect',
        definition:
          'Tense locates time (Past, Present, Future), while Aspect shows completion or duration (Simple, Continuous/Progressive, Perfect, Perfect Continuous).',
      },
      {
        term: 'Subjunctive & Unreal Past',
        definition:
          'Expressions like "It is high time…", "I wish…", and "I would rather…" require the PAST tense verb to express an unreal, overdue, or hypothetical present situation ("It is high time we LEFT").',
      },
      {
        term: 'Sequence of Tenses',
        definition:
          'When a main reporting verb is in the past ("She said that…"), subordinate verbs shift one step into the past (Present → Past; Past Simple → Past Perfect; will → would), EXCEPT for universal scientific truths.',
      },
    ],
    bigIdea:
      'Don’t translate tenses word-for-word—match TIME MARKERS! "Since 2020" demands Perfect aspect ("has lived"), "yesterday" demands Simple Past ("saw", NEVER "has seen"), and unreal expressions like "It is high time" travel one step back into Past Simple!',
    sections: [
      {
        title: '1. High-Yield Tense Combinations & Time Anchors',
        paragraphs: [
          'Let explicit time expressions guide tense and conditional selection:',
        ],
        table: {
          headers: ['Tense / Structure', 'Core Usage', 'Classic Exam Example'],
          rows: [
            ['Present Simple', 'Habits, general truths, timetables', 'Water boils at 100°C.'],
            ['Present Perfect (has/have + V₃)', 'Past action linked to NOW ("already, just, since, for, yet")', 'I have lived in Enugu since 2019. (NEVER with "yesterday"!)'],
            ['Past Perfect (had + V₃)', 'Earlier of TWO past actions', 'When we arrived, the train HAD already left.'],
            ['Conditional Type 2 (Unreal Present)', 'If + Past Simple (were), … would + V₁', 'If I WERE the principal, I would extend break time.'],
            ['Conditional Type 3 (Unreal Past)', 'If + Past Perfect, … would have + V₃', 'If she had studied, she would have passed.'],
            ['Unreal Past Idioms', 'It is high time / I wish / Would rather + Past Simple', 'It is high time the government BUILT better roads.'],
          ],
        },
      },
      {
        title: '2. "Since" & "For" + "Used to" vs "Be used to"',
        paragraphs: [
          'Distinguish duration markers, discontinued past habits, and present familiarity:',
        ],
        bullets: [
          {
            label: 'Since (Starting Point) vs For (Duration)',
            detail: 'Use SINCE + exact point ("since Tuesday", "since 2015", "since I met him"). Use FOR + total duration ("for five years", "for two hours").',
          },
          {
            label: 'Used to + V₁ vs Be/Get used to + V-ing',
            detail: '"I used to play football" = discontinued past habit (+ bare infinitive). "I am used to waking up early" = accustomed to (+ gerund -ing)!',
          },
          {
            label: 'Stative Verbs Resist Continuous "-ing"',
            detail: 'Verbs of mental state or possession (know, believe, understand, belong, own, resemble, love) normally stay Simple: "I KNOW the answer" (never "I am knowing").',
          },
        ],
      },
      {
        title: '3. Watch Out for Irregular Past Participles!',
        paragraphs: [
          'WAEC/JAMB routinely tests verbs whose Past Simple and Past Participle look deceptively similar.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Deadly Irregular Verb Traps!',
          body: '• LIE (recline) → lay → lain (intransitive: "She has LAIN down"), whereas LAY (put down an object) → laid → laid ("He LAID the book down").\n• HANG (suspend a picture) → hung → hung, whereas HANG (execute by rope) → hanged → hanged!\n• BROADCAST / BURST / CAST / COST / SPLIT / SPREAD stay unchanged in all three forms (no "-ed"!).',
        },
      },
    ],
    examTraps: [
      '"It is high time we GO" is WRONG—always use Past Simple ("It is high time we WENT").',
      'Present Perfect ("has visited") CANNOT co-occur with finished past time adverbs like "yesterday" or "last year".',
      '"Would rather + subject" uses Past Simple ("I’d rather you DIDN’T shout"), not "don’t" or "didn’t shouted"!',
    ],
    recap: [
      'Past Perfect (had + V₃) always marks the earlier of two completed past actions.',
      'Conditionals: Type 1 (Present → will + V₁), Type 2 (Past/were → would + V₁), Type 3 (had + V₃ → would have + V₃).',
      '"It is high time", "I wish", and "would rather + different subject" take Past Simple.',
      '"Be/get used to" takes -ing gerund, whereas "used to" (past habit) takes bare infinitive.',
    ],
    quiz: [
      {
        id: '4-1-2-q1',
        question: 'Complete accurately: "It is high time the students ___ preparing for their final papers."',
        options: ['start', 'started', 'have started', 'will start'],
        correctIndex: 1,
        explanation: 'The structure "It is high time + subject" takes the unreal Past Simple ("started").',
      },
      {
        id: '4-1-2-q2',
        question: 'Choose the right verb: "By the time the firefighters arrived, the warehouse ___ completely."',
        options: ['burnt', 'has burnt', 'had burnt', 'was burning'],
        correctIndex: 2,
        explanation: 'Two past events: burning happened earlier than arriving, requiring Past Perfect ("had burnt").',
      },
      {
        id: '4-1-2-q3',
        question: 'Complete the Type 3 Conditional: "If the driver had checked the brakes, the accident ___."',
        options: ['would not happen', 'will not happen', 'would not have happened', 'did not happen'],
        correctIndex: 2,
        explanation: 'Type 3 conditional pattern: If + had + V₃, … would (not) have + V₃.',
      },
      {
        id: '4-1-2-q4',
        question: 'Which sentence is grammatically sound?',
        options: [
          'I have seen my uncle yesterday at the market.',
          'She has been living in Kano since six years.',
          'They have waited at the gate for two hours.',
          'I am knowing the formula very well now.',
        ],
        correctIndex: 2,
        explanation: '"For" correctly pairs with a duration ("two hours") and Present Perfect; "yesterday" cannot go with "have seen", and "know" is stative.',
      },
      {
        id: '4-1-2-q5',
        question: 'Complete: "Nurse Amaka is already used to ___ the night shift at the clinic."',
        options: ['work', 'worked', 'working', 'works'],
        correctIndex: 2,
        explanation: '"Be used to" (meaning accustomed to) takes a noun or -ing gerund ("working").',
      },
      {
        id: '4-1-2-q6',
        question: 'Choose the correct form of the verb "lie": "Exhausted after the marathon, Musa has ___ on the mat all afternoon."',
        options: ['laid', 'lied', 'lain', 'lay'],
        correctIndex: 2,
        explanation: 'Intransitive "lie" (recline) conjugates: lie → lay → lain ("has lain").',
      },
      {
        id: '4-1-2-q7',
        question: 'Choose the correct option: "If I ___ the Minister of Education, I would equip every school library."',
        options: ['am', 'was', 'were', 'had been'],
        correctIndex: 2,
        explanation: 'Hypothetical Type 2 conditional uses subjunctive "were" for all subjects ("If I were…").',
      },
      {
        id: '4-1-2-q8',
        question: 'Complete correctly: "The committee ___ the new timetable three days ago."',
        options: ['broadcasted', 'broadcast', 'has broadcast', 'had broadcasted'],
        correctIndex: 1,
        explanation: '"Broadcast" stays "broadcast" in Simple Past (never "broadcasted"), and "three days ago" requires Simple Past.',
      },
    ],
  },
  {
    topicId: '4-1-3',
    readMinutes: 11,
    diagramId: 'concord-checker',
    definitions: [
      {
        term: 'Grammatical Concord',
        definition:
          'A finite verb must agree in number and person with its TRUE grammatical subject: singular subjects take singular verbs (-s in present); plural subjects take plural verbs.',
      },
      {
        term: 'Proximity Rule (Neither…nor / Either…or)',
        definition:
          'When subjects are linked by "either…or" or "neither…nor", the verb agrees strictly with the subject CLOSEST to the verb.',
      },
      {
        term: 'Parenthetical & Collective Noun Concord',
        definition:
          'Phrases like "as well as", "along with", "together with", and "in addition to" do NOT pluralise the subject—the verb obeys the FIRST subject alone.',
      },
    ],
    bigIdea:
      'Conquer concord by crossing out every distracting prepositional phrase and parenthetical tag between the real subject and the verb! In "The stack of dusty old books on the shelf IS missing", the true subject is singular "stack", NOT "books"!',
    sections: [
      {
        title: '1. The 8 Golden Concord Rules Tested Every Year',
        paragraphs: [
          'Apply these subject–verb agreement rules across complex sentences:',
        ],
        table: {
          headers: ['Subject Pattern', 'Required Verb', 'Example'],
          rows: [
            ['Indefinite pronouns (each, every, everyone, everybody, nobody, neither, either)', 'SINGULAR', 'Everyone HAS a ticket. Neither of the boys IS ready.'],
            ['Subject + as well as / along with / together with + Noun', 'Agrees with FIRST subject', 'The principal, along with his teachers, WAS cheered.'],
            ['Either A or B / Neither A nor B', 'Agrees with NEAREST subject (B)', 'Neither the coach nor the players WERE happy.'],
            ['"One of the + plural noun + who/that…"', 'PLURAL verb inside relative clause', 'She is one of the girls who PLAY hockey. ("the ONLY one… who PLAYS")'],
            ['"A number of + plural noun" vs "The number of…"', 'A number = PLURAL; The number = SINGULAR', 'A number of students ARE absent; The number IS rising.'],
            ['Two nouns forming ONE idea / single person', 'SINGULAR', 'Bread and butter IS ready. My friend and mentor HAS arrived. ("My friend and MY mentor" = 2 people = PLURAL)'],
            ['Quantities, sums of money, distances, time treated as a unit', 'SINGULAR', 'Five million naira IS a huge sum. Ten kilometres IS far.'],
            ['Subjunctive / Prayer / "Many a…"', '"Many a + singular noun" → SINGULAR verb', 'Many a candidate HAS failed this trap!'],
          ],
        },
      },
      {
        title: '2. Pronoun & Collective Noun Consistency',
        paragraphs: [
          'Match pronouns, collective nouns, and paired clothing/tool nouns cleanly:',
        ],
        bullets: [
          {
            label: 'Collective Nouns Acting Together vs Divided',
            detail: 'When a group (team, committee, jury, family) acts as ONE unit, use singular: "The jury HAS reached its verdict." When members disagree or act individually, use plural: "The jury WERE divided in their opinions."',
          },
          {
            label: 'Always Plural Nouns vs Looks-Plural Singular Nouns',
            detail: 'Scissors, trousers, spectacles, pliers take PLURAL verbs ("My trousers ARE torn") unless preceded by "A pair of…" ("A pair of scissors IS on the desk"). Physics, mathematics, news, measles, billiards take SINGULAR verbs ("Mathematics IS enjoyable").',
          },
          {
            label: '"One" Must Keep "One" as Its Pronoun!',
            detail: '"One must respect ONE’S elders" — NEVER mix "one" with "his" or "their" in formal WAEC English!',
          },
        ],
      },
      {
        title: '3. Watch the "Only One" Determiner Shift!',
        paragraphs: [
          'Compare these two lookalike sentences carefully:',
        ],
        callout: {
          kind: 'exam-trap',
          title: '"One of the…" vs "The Only One of the…"',
          body: '• "Tolu is one of the students who STUDY hard" → plural antecedent "students" ⇒ plural verb STUDY.\n• "Tolu is the ONLY one of the students who STUDIES hard" → singular antecedent "the only one" ⇒ singular verb STUDIES!',
        },
      },
    ],
    examTraps: [
      '"Neither of the two girls ARE…" is WRONG — "neither" alone without "nor" is always SINGULAR ("Neither of the two girls IS…").',
      '"The man together with his children ARE coming" is WRONG — ignore "together with his children"; singular "man" demands "IS".',
      'Always keep pronoun agreement with "one": "One should do ONE’S best", never "his best".',
    ],
    recap: [
      'Indefinite pronouns (each, every, everyone, somebody, neither, either) always take singular verbs.',
      'Phrases introduced by "as well as / along with / accompanied by" do not change subject number.',
      'With "either…or" / "neither…nor", match the verb to the closer noun.',
      '"A number of" = plural verb; "The number of" = singular verb; "Many a" = singular verb.',
    ],
    quiz: [
      {
        id: '4-1-3-q1',
        question: 'Choose the correct verb: "The manager, as well as the three supervisors, ___ attending the summit."',
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation: '"As well as the three supervisors" is parenthetical; the verb agrees with the singular first subject "The manager" → "is".',
      },
      {
        id: '4-1-3-q2',
        question: 'Complete correctly: "Neither the captain nor the defenders ___ pleased with the referee."',
        options: ['was', 'were', 'is', 'has been'],
        correctIndex: 1,
        explanation: 'By the proximity rule with "neither…nor", the verb agrees with the nearer plural subject "defenders" → "were".',
      },
      {
        id: '4-1-3-q3',
        question: 'Choose the correct option: "The number of candidates applying for Medicine ___ doubled this year."',
        options: ['have', 'are', 'has', 'were'],
        correctIndex: 2,
        explanation: '"The number of…" focuses on one statistical figure and always takes a singular verb ("has").',
      },
      {
        id: '4-1-3-q4',
        question: 'Complete: "Ayo is the only one of the choir members who ___ soprano fluently."',
        options: ['sing', 'sings', 'are singing', 'have sung'],
        correctIndex: 1,
        explanation: 'Because of "the only one", the verb agrees with singular "one" rather than "members" → "sings".',
      },
      {
        id: '4-1-3-q5',
        question: 'Which sentence obeys formal pronoun concord?',
        options: [
          'One must always keep his promises.',
          'One must always keep their promises.',
          'One must always keep one’s promises.',
          'Everyone must bring their own ruler (formal WAEC standard).',
        ],
        correctIndex: 2,
        explanation: 'Formal concord requires matching "one" consistently with "one’s".',
      },
      {
        id: '4-1-3-q6',
        question: 'Select the correct verb: "A pair of sharp tailor’s scissors ___ missing from the drawer."',
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation: 'While "scissors" alone is plural, "A pair of…" makes singular "pair" the head noun → "is".',
      },
      {
        id: '4-1-3-q7',
        question: 'Complete accurately: "Many a brilliant student ___ lost marks by misreading instructions."',
        options: ['have', 'has', 'are', 'were'],
        correctIndex: 1,
        explanation: '"Many a + singular noun" always takes a singular verb ("has").',
      },
      {
        id: '4-1-3-q8',
        question: 'Choose the right option: "Ten thousand naira ___ enough to purchase all the set books."',
        options: ['are', 'were', 'is', 'have been'],
        correctIndex: 2,
        explanation: 'Sums of money, distances, and time treated as a single total unit take a singular verb ("is").',
      },
    ],
  },
  {
    topicId: '4-1-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Comma Splice Error',
        definition:
          'Joining two independent clauses with ONLY a comma instead of a full stop, semicolon, or comma + coordinating conjunction (e.g. "I studied hard, I passed" is a comma splice error).',
      },
      {
        term: 'Semicolon (;) vs Colon (:)',
        definition:
          'A semicolon links two closely related independent clauses OR separates complex list items containing commas; a colon introduces a list, explanation, definition, or formal quotation after a complete clause.',
      },
      {
        term: 'Apostrophe (’) Ownership & Contraction',
        definition:
          'Marks omission in contractions (don’t, it’s = it is) and possession (boy’s hat; boys’ hats; children’s toys). NEVER used on possessive pronouns (its, hers, ours, theirs, yours).',
      },
    ],
    bigIdea:
      'Punctuation marks are road signs for your reader’s voice: a comma is a brief yield, a semicolon equals a period connecting twin thoughts, a colon announces "here it comes!", and an apostrophe NEVER marks simple plurals!',
    sections: [
      {
        title: '1. Essential Punctuation Marks & Precision Rules',
        paragraphs: [
          'Use each punctuation mark accurately to safeguard Mechanical Accuracy:',
        ],
        table: {
          headers: ['Mark', 'Correct Role', 'Common Mistake to Avoid'],
          rows: [
            ['Comma (,)', 'Lists, introductory clauses, non-restrictive appositives ("Mr. Obi, our coach, arrived")', 'NEVER join two full sentences with just a comma (comma splice!)'],
            ['Semicolon (;)', 'Joins two related independent clauses without FANBOYS ("She read all night; her sister slept.")', 'Do NOT use a semicolon where a comma introduces a dependent clause'],
            ['Colon (:)', 'Introduces lists, formal quotes, or explanations after a COMPLETE statement', 'Do NOT put a colon right after a verb ("The subjects are: Maths…" is wrong!)'],
            ['Apostrophe (’)', 'Contraction (didn’t) or Possession (Kemi’s pen, girls’ hostel)', 'NEVER confuse "it’s" (it is) with "its" (belonging to it), or write "1990’s" plural'],
            ['Hyphen (-) vs Dash (—)', 'Hyphen joins compound words ("well-known author", "twenty-one"); Dash marks dramatic pause', 'Compound adjectives need hyphens BEFORE a noun ("up-to-date map")'],
          ],
        },
      },
      {
        title: '2. Mastering Singular vs Plural Possessives',
        paragraphs: [
          'Place apostrophes cleanly based on whether ownership is singular, plural, or shared:',
        ],
        bullets: [
          {
            label: 'Singular Noun Ending in -s vs Plural Noun Ending in -s',
            detail: 'One boy: "the boy’s bag". Many boys: "the boys’ bags". Plural NOT ending in -s (children, men, women): ALWAYS put ’s BEFORE nothing extra → "children’s", "women’s" (NEVER "childrens’").',
          },
          {
            label: 'Shared vs Separate Ownership',
            detail: '"Bola and Kemi’s hostel" = they share ONE hostel. "Bola’s and Kemi’s hostels" = each owns a separate hostel.',
          },
          {
            label: 'Direct Speech Quotation Rules',
            detail: 'Punctuation inside quotes: Ada asked, "Have you finished?" Notice the comma BEFORE the opening quote and the question mark INSIDE the closing quote.',
          },
        ],
      },
      {
        title: '3. Watch Out for "Its" vs "It’s" & Mechanical Accuracy!',
        paragraphs: [
          'Every single Mechanical Accuracy slip in WAEC Essay/Letter Writing deducts 0.5 marks immediately—and apostrophe errors are the #1 deduction.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'The "It Is" Expansion Test',
          body: 'Before writing "it’s", mentally expand it to "it is" or "it has". If expansion ruins the sentence ("The dog wagged it is tail" → nonsense!), then you MUST write "its" with NO apostrophe!',
        },
      },
    ],
    examTraps: [
      'NEVER write "childrens’" or "mens’" — irregular plurals take ’s: "children’s", "men’s".',
      'Possessive pronouns (its, yours, hers, ours, theirs, whose) NEVER take apostrophes.',
      'A comma alone between two complete independent clauses creates a comma splice error—use a semicolon, full stop, or comma + FANBOYS.',
    ],
    recap: [
      'Semicolons join closely linked independent clauses; colons follow complete clauses to introduce lists or explanations.',
      'Singular possessive adds ’s; regular plural possessive adds ’ after s; irregular plurals add ’s.',
      'No apostrophe on possessive pronouns (its, theirs, whose) or simple plural nouns.',
      'Hyphens link compound modifiers placed before nouns ("five-year-old boy").',
    ],
    quiz: [
      {
        id: '4-1-4-q1',
        question: 'Which sentence uses apostrophes correctly?',
        options: [
          'The childrens’ playground was recently painted.',
          'The cat licked it’s paws after eating.',
          'All the students’ results have been published.',
          'Those bags are their’s, not ours.',
        ],
        correctIndex: 2,
        explanation: 'Regular plural "students" takes the apostrophe after the s ("students’"). "Children’s", "its", and "theirs" are the other correct forms.',
      },
      {
        id: '4-1-4-q2',
        question: 'Identify the punctuation error in: "The bell rang at noon, everyone hurried to the dining hall."',
        options: ['Missing hyphen', 'Comma splice error', 'Misused colon', 'Missing apostrophe'],
        correctIndex: 1,
        explanation: 'Two independent clauses are joined by only a comma; replace it with a semicolon, full stop, or ", and".',
      },
      {
        id: '4-1-4-q3',
        question: 'Which sentence uses a colon correctly?',
        options: [
          'We packed: rice, beans, yam, and palm oil.',
          'You need three items for the lab: goggles, gloves, and a coat.',
          'Because he missed the bus: he arrived late.',
          'She asked me: whether I had eaten.',
        ],
        correctIndex: 1,
        explanation: 'A colon must follow a complete independent clause ("You need three items for the lab") before introducing the list.',
      },
      {
        id: '4-1-4-q4',
        question: 'Choose the properly punctuated direct quotation:',
        options: [
          'Tunde shouted "Look out for the cyclist"!',
          'Tunde shouted, "Look out for the cyclist!"',
          'Tunde shouted "Look out for the cyclist!",',
          'Tunde shouted: "look out for the cyclist".',
        ],
        correctIndex: 1,
        explanation: 'Use a comma after the reporting verb, capitalise the quote, and keep the exclamation mark inside the closing quotation marks.',
      },
      {
        id: '4-1-4-q5',
        question: 'Select the correctly hyphenated sentence:',
        options: [
          'He submitted an up to date report.',
          'My sister is twenty four years old.',
          'We attended a two-hour workshop on first aid.',
          'The novel is very well-written by her.',
        ],
        correctIndex: 2,
        explanation: 'Compound numbers and multi-word modifiers placed directly BEFORE a noun ("two-hour workshop") require hyphens.',
      },
      {
        id: '4-1-4-q6',
        question: 'Which mark links two closely related independent clauses WITHOUT needing "and" or "but"?',
        options: ['Comma', 'Apostrophe', 'Semicolon', 'Hyphen'],
        correctIndex: 2,
        explanation: 'A semicolon (;) cleanly joins two independent clauses that share a close logical connection.',
      },
      {
        id: '4-1-4-q7',
        question: 'Where should the apostrophe go to indicate a hostel owned by TWO sisters, Lola and Bimpe, individually (separate ownership)?',
        options: [
          'Lola and Bimpes’ hostels',
          'Lola and Bimpe’s hostels',
          'Lola’s and Bimpe’s hostels',
          'Lolas’ and Bimpes’ hostels',
        ],
        correctIndex: 2,
        explanation: 'Separate ownership attaches ’s to BOTH names ("Lola’s and Bimpe’s hostels").',
      },
      {
        id: '4-1-4-q8',
        question: 'Fill in the blank correctly: "___ unclear ___ wallet was found in the library."',
        options: [
          'Its / who’s',
          'It’s / whose',
          'Its / whose',
          'It’s / who’s',
        ],
        correctIndex: 1,
        explanation: '"It’s" expands to "It is", and possessive "whose" modifies "wallet".',
      },
    ],
  },
  {
    topicId: '4-1-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Denotation vs Connotation',
        definition:
          'Denotation is the literal dictionary meaning of a word; Connotation is the emotional or cultural attitude attached (e.g. "thrifty" [positive] vs "stingy" [negative]).',
      },
      {
        term: 'Morphemes (Prefix, Root, Suffix)',
        definition:
          'Prefixes modify meaning before a root (un-, mis-, anti-, bio-, sub-); Suffixes usually shift word class after a root (-tion → noun, -ous → adjective, -ify/-ise → verb, -ly → adverb).',
      },
      {
        term: 'Homophones, Homographs & Homonyms',
        definition:
          'Homophones share SOUND only (stationery/stationary); Homographs share SPELLING only (lead [metal] / lead [guide]); Homonyms share both spelling and sound with unrelated meanings (bank of river / money bank).',
      },
    ],
    bigIdea:
      'You never need to guess blind when facing unfamiliar vocabulary in an exam! Break long words into Prefix + Root + Suffix clues, AND scan the surrounding sentence for contrast words ("however, despite, unlike") or restatements!',
    sections: [
      {
        title: '1. Word Formation & High-Frequency Exam Roots',
        paragraphs: [
          'Decode unfamiliar exam words quickly by recognising Latin and Greek prefixes and roots:',
        ],
        table: {
          headers: ['Affix / Root', 'Meaning', 'Examples'],
          rows: [
            ['bene- / mal-', 'good / bad', 'benevolent, beneficial / malicious, malnutrition'],
            ['omni- / poly- / mono-', 'all / many / one', 'omniscient, polygamy, monologue'],
            ['ante- / post- / pre-', 'before / after / before', 'antecedent, postmortem, precaution'],
            ['in- / im- / il- / ir-', 'not / opposite', 'illegible, irresponsible, impartial, inadequate'],
            ['-logy / -phobia / -cracy', 'study / fear / rule', 'ecology, xenophobia, democracy'],
          ],
        },
      },
      {
        title: '2. Commonly Confused Exam Pairs (Homophones & Near-Lookalikes)',
        paragraphs: [
          'Lock down spelling and usage for the sound-alike word pairs tested repeatedly:',
        ],
        bullets: [
          {
            label: 'Stationery vs Stationary',
            detail: 'StationERy (pEpER, pEn = E!) means writing materials. StationAry (pArked, stAnding = A!) means not moving.',
          },
          {
            label: 'Principal vs Principle',
            detail: 'PrinciPAL (head of school = your PAL) or main; PrinciPLE (ruLE = ends in LE) is a fundamental rule or belief.',
          },
          {
            label: 'Compliment vs Complement',
            detail: 'ComplIment (praise: "I like that!"); ComplEment (completes a whole, e.g. complementary angles).',
          },
          {
            label: 'Elicit vs Illicit / Emigrate vs Immigrate',
            detail: 'Elicit = draw out a response; Illicit = illegal. Emigrate = EXIT a country; Immigrate = move INTO a country.',
          },
        ],
      },
      {
        title: '3. Opposite-in-Meaning (Antonyms) & Nearest-in-Meaning Discipline',
        paragraphs: [
          'When answering WAEC/JAMB Synonym and Antonym items, NEVER pick a word just because you recognise it—check BOTH meaning AND part of speech!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Golden Rules for Lexis Questions!',
          body: '1. Word-class lock: If the underlined word is an ADJECTIVE ("frugal"), its synonym or antonym MUST also be an adjective ("extravagant"), NEVER a noun ("extravagance")!\n2. Beware fake opposites: "Invaluable" means PRICELESS (exceedingly valuable)—its opposite is "worthless", NOT valuable! Similarly, "inflammable" means EASILY CATCHES FIRE (same as flammable!), NOT non-flammable!',
        },
      },
    ],
    examTraps: [
      '"Inflammable" and "flammable" BOTH mean catches fire easily; the opposite is "non-flammable"!',
      '"Invaluable" means priceless (extremely valuable), NOT lacking value.',
      'A synonym or antonym option MUST match the underlined word’s exact part of speech and tense in the sentence.',
    ],
    recap: [
      'Denotation = dictionary definition; Connotation = positive, neutral, or negative emotional tone.',
      'Use prefixes (bene-, mal-, ante-, il-), roots, and suffixes (-tion, -ous, -ise) to unlock unknown words.',
      'Use context clues (contrast, definition, example) before eliminating wrong choices.',
      'Distinguish homophones like stationery/stationary, compliment/complement, and principal/principle.',
    ],
    quiz: [
      {
        id: '4-1-5-q1',
        question: 'Choose the word OPPOSITE in meaning to the capitalised word: "Despite his huge wealth, Chief Okafor leads a FRUGAL lifestyle."',
        options: ['humble', 'extravagant', 'careful', 'quiet'],
        correctIndex: 1,
        explanation: '"Frugal" means economical/thrifty; its direct adjective opposite is "extravagant" (wasteful/lavish).',
      },
      {
        id: '4-1-5-q2',
        question: 'Which sentence correctly uses "stationery"?',
        options: [
          'The broken bus remained stationery by the highway.',
          'The bursar ordered envelopes, rulers, and other stationery for exams.',
          'Soldiers must stand stationery during the national anthem.',
          'A stationery crane blocked the construction entrance.',
        ],
        correctIndex: 1,
        explanation: '"Stationery" (-ery) refers to paper, pens, and office writing supplies.',
      },
      {
        id: '4-1-5-q3',
        question: 'What does the word "invaluable" mean in: "Your advice during my project was invaluable"?',
        options: ['completely useless', 'lacking clarity', 'priceless and extremely helpful', 'not worth considering'],
        correctIndex: 2,
        explanation: 'Despite the prefix "in-", "invaluable" means beyond price—extremely valuable.',
      },
      {
        id: '4-1-5-q4',
        question: 'Select the option NEAREST in meaning: "The witness gave a LUCID account of what transpired."',
        options: ['confused', 'brief', 'clear', 'secret'],
        correctIndex: 2,
        explanation: '"Lucid" means crystal clear and easy to understand.',
      },
      {
        id: '4-1-5-q5',
        question: 'Fill in the blanks correctly: "The school ___ insisted on maintaining high moral ___."',
        options: [
          'principle / principals',
          'principal / principles',
          'principal / principals',
          'principle / principles',
        ],
        correctIndex: 1,
        explanation: '"Principal" = head of a school; "principles" = moral rules/standards.',
      },
      {
        id: '4-1-5-q6',
        question: 'Which pair are HOMOPHONES?',
        options: [
          'bow (ribbon) and bow (bend forward)',
          'complement and compliment',
          'hot and cold',
          'teacher and instructor',
        ],
        correctIndex: 1,
        explanation: 'Homophones sound alike despite different spellings and meanings (complement / compliment).',
      },
      {
        id: '4-1-5-q7',
        question: 'Based on the prefix "mal-", what does a "malevolent" character possess?',
        options: ['Great wisdom', 'Ill will or wish to harm others', 'Extreme generosity', 'Deep sadness'],
        correctIndex: 1,
        explanation: 'The Latin root "mal-" means bad or evil ("malevolent" = wishing evil on others, opposite of "benevolent").',
      },
      {
        id: '4-1-5-q8',
        question: 'Choose the right word: "Police raided the warehouse storing ___ timber felled without permits."',
        options: ['elicit', 'illicit', 'explicit', 'implicit'],
        correctIndex: 1,
        explanation: '"Illicit" means unlawful or forbidden ("elicit" means to draw out information).',
      },
    ],
  },
  {
    topicId: '4-1-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Skimming vs Scanning',
        definition:
          'Skimming reads quickly for the main theme and writer’s tone; Scanning searches rapidly for specific names, dates, numbers, or quoted phrases.',
      },
      {
        term: 'Literal vs Inferential Questions',
        definition:
          'Literal questions ask facts directly stated in the passage; Inferential questions require deducing unstated attitudes, causes, or consequences strictly supported by passage clues (never outside knowledge!).',
      },
      {
        term: 'Word-Replacement Rule (WAEC Paper 2)',
        definition:
          'Any replacement word or phrase for a highlighted passage word MUST fit the sentence smoothly in BOTH exact meaning AND exact grammatical class/tense/number.',
      },
    ],
    bigIdea:
      'Think of a comprehension passage like a locked courtroom exhibit: NEVER bring outside opinions! Every answer lives inside the text—read the questions FIRST to turn your reading into a targeted treasure hunt, and obey word-replacement grammar strictly!',
    sections: [
      {
        title: '1. The 5-Step Exam Comprehension Strategy',
        paragraphs: [
          'Use this structured reading workflow to extract evidence accurately under exam timing:',
        ],
        bullets: [
          {
            label: 'Step 1 — Preview Questions First',
            detail: 'Skim the questions before reading the passage so your brain spots dates, motives, and underlined expressions automatically.',
          },
          {
            label: 'Step 2 — Read Once for Flow, Second for Evidence',
            detail: 'Notice shift words like "however", "nevertheless", "ironically", and "consequently"—examiners love setting questions right around tone shifts.',
          },
          {
            label: 'Step 3 — Answer Strictly From the Passage',
            detail: 'Write concise answers in your own words unless asked to quote; never import real-world assumptions contradicting the author.',
          },
          {
            label: 'Step 4 — Check Grammatical Name & Function + Replacement',
            detail: 'Re-read the sentence with your replacement plugged in! Does it sound natural without changing surrounding words?',
          },
        ],
      },
      {
        title: '2. Word-Replacement Substitution Checklist',
        paragraphs: [
          'Verify every replacement word for both exact contextual sense and matching grammar:',
        ],
        table: {
          headers: ['Original Passage Word', 'Valid Replacement', 'Why Traps Fail'],
          rows: [
            ['…the storm SUBSISED… (past verb)', 'died down / abated / lessened', '"calm" fails (adjective, not past verb!)'],
            ['…his RELENTLESS effort… (adjective)', 'unstoppable / persistent / tireless', '"persist" fails (verb, not adjective!)'],
            ['…she spoke CANDIDLY… (adverb)', 'frankly / honestly / openly', '"honest" fails (adjective, missing -ly!)'],
            ['…a MYRIAD OF challenges… (plural sense)', 'countless / numerous', '"a lot" may sound overly informal if single word exists'],
          ],
        },
      },
      {
        title: '3. Decoding Tone, Attitude & Author Purpose',
        paragraphs: [
          'Distinguish neutral informative tone from satirical/sarcastic, nostalgic, cautionary, or optimistic attitudes by examining verbs and adjectives.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Costly Comprehension Blunders!',
          body: '1. Giving MORE than one replacement word separated by slashes if unsure—if one word is wrong, examiners reject BOTH! Pick your ONE strongest match.\n2. Using a replacement that requires rewriting surrounding prepositions (e.g. replacing "entered" with "went" fails because "went the room" lacks "into"!).',
        },
      },
    ],
    examTraps: [
      'Replacing a past-tense verb with a present-tense verb or noun scores ZERO—plug your replacement back into the sentence to verify!',
      'Using outside general knowledge instead of what the passage actually states invalidates inferential answers.',
      'Offering two alternative words where one is weak voids the mark—commit to one precise fit.',
    ],
    recap: [
      'Read questions first, read the passage for gist and tone, then locate evidence line-by-line.',
      'Inferential questions require logical deduction grounded solely in textual evidence.',
      'Word replacements MUST match meaning, word class, tense, singular/plural form, and fit without editing neighbouring words.',
      'Identify figurative expressions (metaphor, irony, hyperbole) and explain their literal meaning in context.',
    ],
    quiz: [
      {
        id: '4-1-6-q1',
        question: 'In a comprehension test, why should you skim the questions BEFORE deeply reading the passage?',
        options: [
          'So you can skip reading the passage altogether',
          'So your brain knows which facts, attitudes, and expressions to look out for while reading',
          'To count how many words to copy verbatim',
          'To ignore the concluding paragraph',
        ],
        correctIndex: 1,
        explanation: 'Previewing questions turns reading into focused, purposeful scanning and saves exam time.',
      },
      {
        id: '4-1-6-q2',
        question: 'In the sentence "After the riots, peace gradually RETURNED to the town", which word can replace RETURNED?',
        options: ['restore', 'resumed', 'returned back', 'peaceful'],
        correctIndex: 1,
        explanation: '"Resumed" matches both past-tense verb grammar and contextual meaning ("came back"). "Restore" is wrong tense/transitive; "returned back" is tautological.',
      },
      {
        id: '4-1-6-q3',
        question: 'Which question type requires deducing the writer’s implied meaning using clues from the passage?',
        options: ['Literal question', 'Mechanical question', 'Inferential question', 'Spelling question'],
        correctIndex: 2,
        explanation: 'Inferential questions test reading between the lines using textual evidence.',
      },
      {
        id: '4-1-6-q4',
        question: 'Select the best single replacement for the capitalised word: "The chairman gave an IMPROMPTU speech because the guest speaker fell ill."',
        options: ['boring', 'unplanned', 'unpreparedness', 'lengthy'],
        correctIndex: 1,
        explanation: '"Impromptu" is an adjective meaning spontaneous/unrehearsed; "unplanned" matches both meaning and adjective class.',
      },
      {
        id: '4-1-6-q5',
        question: 'An author writes: "Our new stadium is truly a marvel—twenty million spent on seats that crumble after one rainy season." What is the author’s tone?',
        options: ['Enthusiastic and proud', 'Objective and neutral', 'Sarcastic / Ironical', 'Nostalgic'],
        correctIndex: 2,
        explanation: 'Calling crumbling seats "a marvel" uses biting verbal irony/sarcasm to criticise wasteful spending.',
      },
      {
        id: '4-1-6-q6',
        question: 'Why does replacing "confronted" with "faced up" fail in: "She bravely confronted the problem"?',
        options: [
          'They have opposite meanings',
          '"Faced up" requires the extra preposition "to" ("faced up to"), breaking the sentence grammar',
          '"Confronted" is a noun',
          'Both words are informal',
        ],
        correctIndex: 1,
        explanation: 'Plugging "faced up" in yields "She bravely faced up the problem", which lacks "to" and fails the substitution test.',
      },
      {
        id: '4-1-6-q7',
        question: 'When asked "What does the writer mean by the metaphor \'a mountain of debt\'?", what should you write?',
        options: [
          'Quote "a mountain of debt" again',
          'Write "It is a simile"',
          'Explain the literal meaning simply: "a huge / overwhelming amount of money owed"',
          'Draw a mountain beside the answer',
        ],
        correctIndex: 2,
        explanation: 'Figurative-expression questions ask for the plain literal idea conveyed in that context.',
      },
      {
        id: '4-1-6-q8',
        question: 'If a passage disagrees with a fact you learned in Biology class, how should you answer the comprehension question?',
        options: [
          'Correct the author using your Biology textbook',
          'Answer strictly based on what the passage itself states',
          'Leave the question blank',
          'Combine both views in a long essay',
        ],
        correctIndex: 1,
        explanation: 'Reading comprehension tests understanding of the given text, never outside knowledge.',
      },
    ],
  },
  {
    topicId: '4-1-7',
    readMinutes: 10,
    definitions: [
      {
        term: 'Summary Writing',
        definition:
          'Distilling the core points of a passage into brief, clear, grammatically complete sentences using your OWN words without examples, repetitions, or commentary.',
      },
      {
        term: 'Topic Sentence & Supporting Details',
        definition:
          'The topic sentence states a paragraph’s single main point; supporting details give examples, statistics, quotes, or anecdotes that MUST be stripped out during summarising.',
      },
      {
        term: 'Mindless Lifting (Verbatim Copying)',
        definition:
          'Copying long chunks word-for-word directly from the passage instead of paraphrasing concisely—penalised heavily in WAEC/NECO summary marking.',
      },
    ],
    bigIdea:
      'Summarising is like packing an emergency suitcase: throw out the decorative clothes (examples, adjectives, repetitions, statistics) and keep ONLY the essential skeleton facts written in crisp, complete sentences!',
    sections: [
      {
        title: '1. WAEC/NECO Summary Golden Rules (Worth ~30 Marks!)',
        paragraphs: [
          'Follow every formatting and paraphrasing discipline tested in Summary Writing:',
        ],
        table: {
          headers: ['Rule', 'What Examiners Reward', 'Instant Penalty'],
          rows: [
            ['Complete Sentences', 'Subject + Finite Verb starting with capital letter, ending with full stop', 'Phrases/bullet fragments lose half marks immediately!'],
            ['Exact Sentence Count', '"In three sentences, one for each, state three causes…" → EXACTLY 3 numbered sentences', 'Writing 2 points inside 1 sentence or exceeding sentence limit!'],
            ['Zero Lifting', 'Paraphrase key ideas cleanly in simple, clear words', 'Copying whole sentences word-for-word ("mindless lifting")'],
            ['Strip Extraneous Matter', 'Omit examples ("such as…"), lists, statistics, metaphors, and personal opinions', 'Including irrelevant illustrations or side stories deducts marks!'],
            ['Model Preamble Rule', 'Only use a preamble if your sentence would otherwise lack a subject/verb; better yet, make EACH sentence stand alone!', 'Writing a preamble that forms a half-sentence + fragment!'],
          ],
        },
      },
      {
        title: '2. Worked Paraphrase Transformation',
        paragraphs: [
          'Compare a wordy paragraph, a weak lifted attempt, and crisp full-mark summary sentences:',
        ],
        bullets: [
          {
            label: 'Original Passage Paragraph (48 words)',
            detail: '"Farmers lose huge harvests every season because rural roads turn into muddy trenches during heavy downpours, preventing trucks from reaching markets on time; furthermore, tiny village huts lack solar cold rooms, so tomatoes rot within forty-eight hours."',
          },
          {
            label: 'Weak "Lifted" Attempt (Penalised)',
            detail: '"Rural roads turn into muddy trenches during heavy downpours, preventing trucks from reaching markets on time." (Copied verbatim + includes descriptive fluff!)',
          },
          {
            label: 'Crisp Full-Mark Summary Points (2 Sentences)',
            detail: '"1. Poor rural roads delay the transport of farm produce to markets. 2. Villages lack modern storage facilities to preserve perishable crops."',
          },
        ],
      },
      {
        title: '3. Watch Out for Preamble Fragments!',
        paragraphs: [
          'If a question asks: "In four sentences, one for each, state four benefits of reading", avoid awkward preambles that turn points into fragments.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Write Self-Contained Sentences!',
          body: 'BAD (Fragment): "The benefits are: (i) Expanding vocabulary. (ii) Improving focus." ❌\nGOOD (Complete Sentences): "1. Reading expands a student’s vocabulary. 2. Reading improves mental concentration." ✔ Every single numbered point has its own subject + finite verb!',
        },
      },
    ],
    examTraps: [
      'Writing phrases/clauses instead of complete sentences (Subject + Finite Verb) automatically slashes marks in half.',
      'Combining two requested points into a single long sentence causes the examiner to grade only one and miss the second.',
      'Never include illustrations ("for instance, tomatoes and mangoes"), statistics, or your own personal advice in a summary!',
    ],
    recap: [
      'Read summary questions first so you strip out only the specific information asked for.',
      'Strip away examples, adjectives, anecdotes, statistics, and repetitions.',
      'Write exact numbered, grammatically complete sentences—one idea per sentence.',
      'Paraphrase using simple own words without changing the author’s original factual meaning.',
    ],
    quiz: [
      {
        id: '4-1-7-q1',
        question: 'Which statement violates the golden rules of WAEC/NECO Summary Writing?',
        options: [
          'Each numbered point must be a grammatically complete sentence.',
          'Examples, analogies, and statistics should be omitted.',
          'You should add your own advice at the end if the passage missed a point.',
          'Ideas should be expressed concisely in your own words.',
        ],
        correctIndex: 2,
        explanation: 'Summaries must reflect ONLY the passage content—never personal opinions or external advice.',
      },
      {
        id: '4-1-7-q2',
        question: 'The question states: "In three sentences, one for each, state three effects of deforestation." Which response obeys the format rule best?',
        options: [
          'It causes erosion, destroys wildlife habitats, and reduces rainfall.',
          '(a) Erosion of topsoil. (b) Loss of wildlife habitats. (c) Reduced rainfall.',
          '1. Deforestation accelerates soil erosion. 2. It destroys natural wildlife habitats. 3. It reduces local rainfall levels.',
          'Firstly, trees are nice because they stop erosion and also give shade and fruits to children.',
        ],
        correctIndex: 2,
        explanation: 'Option 3 provides three separate, numbered, grammatically complete sentences—one distinct point per sentence.',
      },
      {
        id: '4-1-7-q3',
        question: 'What is "mindless lifting" in summary writing?',
        options: [
          'Using a dictionary during preparation',
          'Copying long phrases or whole sentences word-for-word directly from the passage',
          'Writing shorter sentences than the original paragraph',
          'Numbering your summary points 1, 2, 3',
        ],
        correctIndex: 1,
        explanation: 'Mindless lifting copies verbatim text without distilling or paraphrasing the core point.',
      },
      {
        id: '4-1-7-q4',
        question: 'Which detail should be LEFT OUT when summarising the causes of road accidents from a long paragraph?',
        options: [
          'Over-speeding by commercial drivers',
          'Driving poorly maintained vehicles with worn tyres',
          'The colourful description of a specific crash involving a red bus in Ore last Tuesday',
          'Driving under the influence of alcohol',
        ],
        correctIndex: 2,
        explanation: 'Specific anecdotes and illustrative examples ("a red bus in Ore last Tuesday") are extraneous details to strip out.',
      },
      {
        id: '4-1-7-q5',
        question: 'Why does the answer "The causes of malaria include: (1) Dirty gutters." lose marks if presented as a standalone sentence?',
        options: [
          'It uses too many big words',
          '"Dirty gutters." is a noun phrase lacking a finite verb, so it is NOT a complete sentence',
          'It fails to use a metaphor',
          'It has only two words',
        ],
        correctIndex: 1,
        explanation: 'Each numbered point must stand as a complete sentence with subject + finite verb (e.g. "Dirty gutters breed mosquitoes.").',
      },
      {
        id: '4-1-7-q6',
        question: 'Which sentence best summarises: "Although computers are expensive to purchase initially, they process large volumes of data rapidly, store files securely, and automate repetitive tasks"?',
        options: [
          'Computers are expensive.',
          'Computers speed up data processing, provide secure storage, and automate routine work.',
          'Computers process huge volumes rapidly and store files securely despite initial expense.',
          'Even though laptops cost money, everyone loves automation.',
        ],
        correctIndex: 1,
        explanation: 'It captures all three core benefits crisply in a single clean, paraphrased sentence without extra filler.',
      },
      {
        id: '4-1-7-q7',
        question: 'Which element inside a paragraph usually introduces its main point for summary extraction?',
        options: [
          'The concluding anecdote',
          'The topic sentence',
          'Parenthetical statistics',
          'A rhetorical footnote',
        ],
        correctIndex: 1,
        explanation: 'The topic sentence states the paragraph’s primary idea before supporting examples follow.',
      },
      {
        id: '4-1-7-q8',
        question: 'What happens if a candidate writes TWO required points inside ONE sentence when asked for "two sentences, one for each"?',
        options: [
          'They earn double bonus marks for speed',
          'Examiners penalise the violation of "one point per sentence" and may award credit for only one point',
          'It passes mechanical accuracy automatically',
          'It counts as a preamble',
        ],
        correctIndex: 1,
        explanation: 'WAEC explicitly instructs "one sentence for each" so each numbered sentence delivers a single clear point.',
      },
    ],
  },
];
