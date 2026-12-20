import { LessonEnrichment } from './chemEnrichSs1';

export const ENG_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '4-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Question Tags, Indirect Questions, Comparatives & Redundancy Fixes',
        paragraphs: [
          'Master four guaranteed Lexis & Structure score-builders: (1) Positive statement → negative tag, negative statement (including barely, hardly, scarcely, seldom, rarely, never, little, few!) → POSITIVE tag; (2) Indirect/embedded questions NEVER invert verb and subject (“Tell me where the station IS”, NOT “where IS the station”); (3) “Prefer A TO B” (not “than”), “Would rather + past tense”, “No sooner had…THAN”; (4) Eliminate tautology/redundancy (“return back”, “reverse back”, “repeat again”, “reason is because”).',
        ],
        equation: 'Hardly/Seldom/Never → POSITIVE tag   |   Prefer X TO Y   |   Indirect Q: wh-word + Subject + Verb',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Question Tags & Embedded Clauses',
          body: 'Q1: He seldom visits his grandparents, ___?\nStep 1 (“seldom” makes the statement NEGATIVE!).\nStep 2 (Use POSITIVE tag + same simple-present auxiliary “does”): **does he?**\n\nQ2: I am your class captain, ___?\nException rule: Tag for “I am” is **aren’t I?** (for “I am not”, tag is **am I?**).\n\nQ3: Can you tell me where ___?\n(A) is the museum  (B) the museum is  (C) does the museum locate\nIndirect question rule: Keep Subject + Verb order — never invert! Answer: **(B) the museum is**.',
        },
      },
    ],
    examTraps: [
      'Use “let’s…” → tag “shall we?”, and imperative commands (“Close the door!”) → tag “will you?” — never guess randomly on special tags!',
    ],
  },
  '4-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Domain-Specific Cloze Passages & Precision Collocations',
        paragraphs: [
          'In WAEC Paper 1 Cloze passages, every blank tests whether you know the exact technical vocabulary (register) and natural collocation of a specific field — Medicine, Law/Judiciary, Banking/Finance, Agriculture, Journalism, Aviation, or Government. Read the ENTIRE paragraph once before choosing ANY word so the domain cues lock into place.',
        ],
        equation: 'Cloze Rule: Identify Domain → Match Collocation → Verify Grammar & Tense',
        table: {
          headers: ['Field / Register', 'Key Exam Words'],
          rows: [
            ['Law / Court', 'plaintiff, defendant, prosecutor, verdict, adjourn, acquit, bail, subpoena, appeal'],
            ['Medicine / Health', 'diagnosis, prognosis, symptom, prescription, ward, theatre, anaesthesia, epidemic'],
            ['Banking / Finance', 'collateral, overdraft, dividend, interest, ledger, teller, debit, insolvent, audit'],
            ['Journalism / Press', 'headline, editorial, byline, correspondent, dispatch, censorship, column, press release'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Law-Register Cloze Line',
          body: '“After reviewing the evidence, the judge ___ the accused of all charges, and the ___ cheered inside the courtroom.”\nSlot 1: “acquitted” (found NOT guilty; contrast “convicted” = found guilty). Note exact preposition: **acquitted OF**!\nSlot 2: “gallery / spectators” (NOT “audience” — theatres have audiences; courts have the gallery/public; churches have congregations!).',
        },
      },
    ],
    examTraps: [
      'Match collective/domain nouns accurately: stadium → **spectators**, church → **congregation**, court → **gallery/jury**, lecture hall → **audience**, ship → **crew/passengers**.',
    ],
  },
  '4-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Point of View, Characterisation & Prose Analysis Framework',
        paragraphs: [
          'When answering Literature-in-English prose essays or objective questions, distinguish sharply between Narrator (the voice telling the story — e.g. First-person “I” vs Third-person omniscient vs Limited) and Author (the real writer). Characters are revealed through Direct Characterisation (the narrator states a trait plainly) and Indirect Characterisation (speech, actions, thoughts, appearance, and reactions of other characters).',
        ],
        equation: 'Prose Analysis = Plot + Setting + Conflict + Point of View + Characterisation (Round/Flat, Dynamic/Static) + Themes',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Spot-Checking Literary Prose Terms',
          body: '• **Foreshadowing**: An early hint of future disaster or twist (e.g. storm clouds gathering before a betrayal).\n• **Flashback (Analepsis)**: Interrupting the present timeline to narrate an earlier memory.\n• **In medias res**: Opening a story right in the middle of intense action before filling in background.\n• **Bildungsroman**: A coming-of-age novel tracking a protagonist’s moral/emotional growth from youth to maturity.\n• **Round vs Flat**: A round character has complex, contradictory traits; a flat character has a single dominant trait.',
        },
      },
    ],
    examTraps: [
      'Never confuse **Setting** (both TIME and PLACE + cultural atmosphere) with **Plot** (the causal sequence of events driving conflict to climax and denouement).',
    ],
  },
  '4-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Classical Tragedy Terms, Dramatic Devices & African Drama Conventions',
        paragraphs: [
          'Literature questions on Drama hinge on precise Greek/Aristotelian tragedy concepts and stagecraft terms. Distinguish clearly between: **Soliloquy** (character alone on stage speaking private thoughts aloud), **Monologue** (long uninterrupted speech addressed to other characters on stage), and **Aside** (short remark aimed straight at the audience that other characters on stage supposedly cannot hear).',
        ],
        equation: 'Tragedy Arc: Hamartia (fatal flaw) + Hubris (excessive pride) → Peripeteia (reversal) → Anagnorisis (discovery) → Catharsis',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Dramatic Irony vs Tragic Flaw',
          body: 'Scene: A proud king boasts publicly that he will punish the unknown murderer of the previous king—yet the audience ALREADY knows the king himself killed that man unknowingly years ago.\n• What device occurs in the audience’s extra knowledge? **Dramatic irony**.\n• What flaw blinds the king’s judgement? **Hubris** (arrogant overconfidence) / **Hamartia** (tragic flaw).\n• What happens when he finally learns the truth? **Anagnorisis** (recognition) leading to **Peripeteia** (reversal of fortune).',
        },
      },
    ],
    examTraps: [
      'Remember **Comic Relief** (a funny scene inside a tragedy to temporarily release tension) does NOT turn a tragedy into a tragicomedy!',
    ],
  },
  '4-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Poetic Forms, Rhyme Scheme Labelling & Scansion Basics',
        paragraphs: [
          'To label a rhyme scheme, assign “a” to the end sound of line 1, assign the same letter to every later line sharing that exact end sound, and introduce the next letter (b, c, d…) for each new sound. A **Shakespearean (English) sonnet** has 14 lines (3 quatrains + 1 rhyming couplet: abab cdcd efef gg) with a turn (**volta**) near line 9 or 13; a **Petrarchan (Italian) sonnet** has an octave (abbaabba) + sestet (cdecde / cdcdcd) with the volta at line 9.',
        ],
        equation: 'Shakespearean Sonnet: 14 lines (abab cdcd efef gg)   |   Iambic Pentameter: 5 × (unstressed + STRESSED) = 10 syllables',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Unseen Poetry Line Analysis',
          body: 'Stanza:\n“The wind raged loud against the door, (a)\nAnd drove the leaves across the floor, (a)\nThe night was dark and fiercely cold, (b)\nWhile ancient shadows grew more bold.” (b)\n• Rhyme scheme: **aabb** (two rhyming couplets).\n• Rhythm: “The WIND | raged LOUD | a-GAINST | the DOOR” → **iambic tetrameter** (4 unstressed-stressed feet = 8 syllables).\n• Device in “The wind raged”: **Personification** (giving human emotion “raged” to wind).',
        },
      },
    ],
    examTraps: [
      '**Blank Verse** has regular metre (usually unrhymed iambic pentameter) but NO rhyme; **Free Verse** has NEITHER regular metre NOR regular rhyme scheme!',
    ],
  },
  '4-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Article vs Formal Committee Report Structure & Checklist',
        paragraphs: [
          'Do NOT mix up a Newspaper/Magazine Article with a Letter to the Editor! An **Article** has (1) a catchy centred/underlined TITLE, (2) direct topical body paragraphs (expository/persuasive), and (3) closing name + class/town/position at the bottom right (NO postal address, NO “Dear Editor”, NO “Yours faithfully”!).',
          'A **Formal Report** (to the Principal, Chairman, or Ministry) uses clear section headings: **Title**, **1. Terms of Reference / Introduction**, **2. Methodology / Findings**, **3. Conclusion**, **4. Recommendations**, followed by **Submitted by / Signature / Full Name / Designation / Date**. Keep tone strictly objective, factual, and past-tense for findings!',
        ],
        equation: 'Article = Title + Body + By-line (Name/Town)   |   Report = Title + Intro + Findings + Conclusion + Recommendations + Sign-off',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Formal Report Sign-Off & Title Format',
          body: 'Title:\n**REPORT ON THE RECENT OUTBREAK OF MALARIA IN THE SCHOOL HOSTELS**\n\nClosing block (bottom left or right, consistent):\nSubmitted by:\n[Signature]\nAmaka Eze\nSecretary, Investigation Committee\n14th October, 2026.',
        },
      },
    ],
    examTraps: [
      'A newspaper article that opens with “The Editor, Daily Sun…” and ends “Yours faithfully,” is penalised under Organisation for confusing an Article with a Letter to the Editor!',
    ],
  },
  '4-3-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Exam-Day Time Management, Paper 2 Strategy & Final Proofreading Audit',
        paragraphs: [
          'Time discipline separates A1 scripts from C6 scripts in WAEC English! Allocate Paper 2 (120 minutes) strictly: **Essay = 50 min** (5 min outline + 40 min writing + 5 min edit), **Comprehension = 30 min**, **Summary = 30 min**, **Final Proofread = 10 min**. Never spend 80 minutes perfecting your essay and rush Summary in 10 minutes — Summary is worth ~30 marks!',
        ],
        equation: 'Paper 2 (120 min): Essay (50 min) → Comprehension (30 min) → Summary (30 min) → Proofread (10 min)',
        table: {
          headers: ['Final 5-Minute Proofread Check', 'What to Hunt For Immediately'],
          rows: [
            ['Concord & Tenses', 'Singular subject with plural verb; random jumps from past to present tense'],
            ['Pronoun/Apostrophe', '“its” vs “it’s”, “their/there/they’re”, plural owners (“boys’ hostel”)'],
            ['Spelling Hot-Spots', 'accommodation, embarrassment, necessary, separate, privilege, receive, rhythm, committee'],
            ['Format Integrity', 'Word count ≥ 450, proper addresses/titles, exact number of summary sentences'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: High-ROI Multiple-Choice Elimination (Paper 1 & 3)',
          body: 'When stuck between two options in Lexis & Structure or Test of Orals:\n1. Eliminate grammatically broken or wrong-part-of-speech distractors first.\n2. Whisper oral-phonetic choices softly to feel tongue/lip/voicing vibration (e.g. touch throat to test /s/ vs /z/ or /θ/ vs /ð/).\n3. On JAMB CBT (no negative marking), NEVER leave a question blank — flag hard passages, finish easy Lexis/Orals first to lock guaranteed marks, then return with calm focus!',
        },
      },
    ],
    examTraps: [
      'Always spend the final 5 minutes scanning your essay for “accommodation” (two c’s, two m’s), “separate” (a-r-a), “receive” (e-i after c), and “necessary” (one c, two s’s) — easy ½-mark saves!',
    ],
  },
};
