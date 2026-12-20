import { LessonEnrichment } from './chemEnrichSs1';

export const CIVIC_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '10-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Jus Sanguinis vs Jus Soli',
        definition: 'Jus sanguinis (“right of blood”) grants citizenship through parent/grandparent descent (used by Nigeria), while jus soli (“right of soil”) grants citizenship purely by place of birth.',
      },
    ],
    sections: [
      {
        title: '4. WAEC Paper 2 Scheme: Citizenship Acquisition & Conditions (Ss. 25–32)',
        paragraphs: [
          'Always cite the **exact three constitutional routes** under Chapter III of Nigeria’s 1999 Constitution: **Birth (Sec. 25)**, **Registration (Sec. 26 — foreign wife of a Nigerian man or grandparent link)**, and **Naturalisation (Sec. 27 — 15 years continuous residence, good character, acceptable to local community, oath of allegiance)**. Remember **Sec. 28 permits Dual Citizenship ONLY for citizens by Birth**!',
        ],
        equation: '1999 Const. Ch. III: Sec. 25 (Birth) | Sec. 26 (Registration) | Sec. 27 (Naturalisation — 15 yrs) | Sec. 28 (Dual)',
        callout: {
          kind: 'example',
          title: 'Model WAEC Marking Scheme: Loss/Deprivation of Citizenship (12 Marks)',
          body: '• **Citizenship by Birth**: CANNOT be forcibly revoked — only lost by voluntary **renunciation** (Sec. 29, age ≥ 18, sound mind)!\n• **Registration / Naturalisation**: President can **deprive** citizenship (Sec. 30) if: (1) jailed **≥ 3 years** within **7 years** of naturalisation, (2) proved **disloyal** to Nigeria, (3) traded with/aided an **enemy state** during war, or (4) obtained citizenship via fraud/false statement.',
        },
      },
    ],
    examTraps: [
      'Being born inside Nigeria to two foreign parents does **NOT** automatically make you a Nigerian citizen — Nigeria practises **jus sanguinis (descent)**, NOT *jus soli*!',
    ],
  },
  '10-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Chapter IV Rights vs Section 24 Duties & Constitutional Limitations',
        paragraphs: [
          'WAEC essays sharply distinguish **Chapter II** (*Fundamental Objectives & Directive Principles* — e.g. free education, jobs, healthcare — **NON-justiciable** in court!) from **Chapter IV** (*Fundamental Human Rights*, **Secs. 33–44** — **enforceable** via Federal/State High Courts under Sec. 46!).',
        ],
        equation: 'Ch. IV (Secs. 33–44) = Enforceable Rights   |   Sec. 24 = 6 Citizen Duties   |   Sec. 45 = Public Safety/Health Limits',
        table: {
          headers: ['Chapter IV Right (1999 Const.)', 'Section', 'Lawful Limitation (Sec. 45 / Specific)'],
          rows: [
            ['Right to Life', 'Sec. 33', 'Death sentence by competent court; self-defence; lawful arrest/riot suppression'],
            ['Dignity of Human Person', 'Sec. 34', 'NO torture, slavery, or forced labour (except court sentence/NYSC!)'],
            ['Personal Liberty', 'Sec. 35', 'Charge to court within **24–48 hrs** (bail for non-capital offences)'],
            ['Fair Hearing', 'Sec. 36', 'Presumption of innocence, open court, legal counsel'],
            ['Freedom of Expression / Assembly', 'Secs. 39–40', 'Slander, libel, official secrets, public order/safety'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: 6 Civic Duties Under Section 24',
          body: '1. Abide by the **Constitution** and respect national ideals/symbols.\n2. Help enhance power, prestige & good name of Nigeria (and **defend it**).\n3. Respect the dignity/rights of fellow citizens without discrimination.\n4. Make positive contributions to community advancement.\n5. Render honest assistance to lawful agencies (**reporting crime**).\n6. Declare income honestly and **pay taxes promptly**.',
        },
      },
    ],
    examTraps: [
      'A citizen’s **right to freedom of movement (Sec. 41)** may be legally restricted during a **declared state of emergency, quarantine, curfew, or valid court warrant**!',
    ],
  },
  '10-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. WAEC Paper 2 Scheme: Core Values & Agents of Value Formation',
        paragraphs: [
          'Every Civic Education Paper 2 question on **Values** expects **concrete definitions + societal impact** of **Integrity, Honesty, Contentment, Discipline, Courage, Selflessness, and Cooperation**. Notice *Positive Values* build trust and development, while *Negative Values* (greed, tribalism, exam malpractice, cultism) cripple institutions.',
        ],
        equation: 'Key Agents of Value Socialisation: Family → School → Religion → Peer Group → Mass Media → Community',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Benefits of Contentment & Selflessness (15 Marks)',
          body: '• **Contentment** (*satisfaction with what one earns honestly*): (1) Curbs bribery, armed robbery & cyber-fraud; (2) Fosters peace of mind & humility; (3) Eliminates unhealthy envy & keeping-up-with-the-Joneses debt; (4) Promotes gratitude and diligence.\n• **Selflessness**: Putting community/national good above selfish profit (e.g. volunteers, honest whistleblowers, dedicated teachers & medics).',
        },
      },
    ],
    examTraps: [
      '**Contentment** does **NOT** mean laziness or refusing ambition — a contented person works hard to improve honestly *without* resorting to envy, fraud, or corruption!',
    ],
  },
  '10-1-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Decoding Every Nigerian National Symbol & Section 23 Ethics',
        paragraphs: [
          'Objective exams test exact colours, figures, and meanings of Nigeria’s national symbols! **Section 23** lists Nigeria’s 7 National Ethics: **Discipline, Integrity, Dignity of Labour, Social Justice, Religious Tolerance, Self-Reliance, and Patriotism**. Remember **Green** = agriculture/fertile soil; **White** = peace & unity; **Black shield** = fertile soil; **Silver Y-bands** = Rivers **Niger & Benue** merging at Lokoja; **Red Eagle** = strength; **Two White Horses** = dignity!',
        ],
        equation: 'Sec. 23 Motto/Ethics: Discipline · Integrity · Dignity of Labour · Social Justice · Religious Tolerance · Self-Reliance · Patriotism',
        callout: {
          kind: 'example',
          title: 'Worked MCQ & Essay Quick-Check: Coat of Arms & Flag Facts',
          body: '• **Nigerian Flag**: Designed in **1959** by **Michael Taiwo Akinkunmi** (adopted Oct 1, 1960).\n• **Coat of Arms motto**: **“Unity and Faith, Peace and Progress”** (exact order!).\n• **Flowers (*Costus spectabilis*)** on base: Nigeria’s national flower — beauty of the nation.\n• **Flag etiquette**: Always hoist **Green next to flagpole**, lower by sunset, fly **half-mast** only for official national mourning!',
        },
      },
    ],
    examTraps: [
      'Always keep the exact **Coat of Arms motto sequence**: **Unity and Faith, Peace and Progress** — swapping “Peace” and “Faith” costs objective marks!',
    ],
  },
  '10-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Evolution of Nigerian Constitutions (1922–1999) & Legislative Lists',
        paragraphs: [
          'Memorise the **headline landmark** of every Nigerian constitution from **Clifford (1922)** to **1999** — WAEC/JAMB Objective papers test these year-by-landmark pairs every single session!',
        ],
        equation: 'Clifford (1922) → Richards (1946) → Macpherson (1951) → Lyttelton (1954) → Indep. (1960) → Repub. (1963) → Pres. (1979/1999)',
        table: {
          headers: ['Constitution', 'Landmark Feature Examined Every Year'],
          rows: [
            ['**Clifford (1922)**', 'First **elective principle** in British West Africa (3 Lagos, 1 Calabar seats)'],
            ['**Richards (1946)**', 'Introduced **3 Regionalism** (North, West, East) & united North/South in one council'],
            ['**Macpherson (1951)**', 'Wide public consultation; quasi-federal ministerial system'],
            ['**Lyttelton (1954)**', 'Established **TRUE Federalism** & office of Regional Premiers'],
            ['**1960 / 1963**', 'Independence (Queen as Head) / **First Republic** (President replaced Queen; Supreme Court final!)'],
            ['**1979 / 1999**', '**Executive Presidential System** replacing Parliamentary system; bicameral NASS'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Exclusive vs Concurrent vs Residual Lists',
          body: '• **Exclusive List (68 items — Federal ONLY)**: Currency, Defence/Army, Customs, Foreign Affairs, Aviation, Mines/Oil, Police.\n• **Concurrent List (30 items — Federal + State)**: Education, Health, Agriculture, Taxes, Roads (if laws clash, **Federal law prevails** — doctrine of *covering the field*!).\n• **Residual List (State ONLY)**: Chieftaincy matters, local markets, primary/local governance.',
        },
      },
    ],
    examTraps: [
      'A **Rigid Constitution** (like Nigeria’s 1999 Constitution) requires a **special supermajority amendment process** (⅔ of NASS + ⅔ of State Houses of Assembly — **24/36 states**!), NOT an ordinary parliamentary vote.',
    ],
  },
};
