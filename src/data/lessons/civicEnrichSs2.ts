import { LessonEnrichment } from './chemEnrichSs1';

export const CIVIC_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '10-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. WAEC Paper 2 Scheme: Pillars of Democracy & Popular Participation',
        paragraphs: [
          'Democracy (*demos* = people, *kratos* = rule) rests on **Abraham Lincoln’s** classic definition: *“government of the people, by the people, for the people.”* WAEC expects **six pillars** in every essay: (1) **Popular sovereignty & free/fair elections**, (2) **Rule of Law**, (3) **Fundamental Human Rights**, (4) **Free & independent press**, (5) **Multi-party system & strong opposition**, and (6) **Separation of powers & independent judiciary**.',
        ],
        equation: 'Popular Participation = Voting + Joining Parties/CSOs + Town Halls + Peaceful Protests + Paying Taxes + Standing for Office',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Why Citizens Become Politically Apathetic (15 Marks)',
          body: 'Causes of Political Apathy:\n1. **Electoral rigging & violence** (voters feel “my vote won’t count”).\n2. **Broken campaign promises** & unpunished corruption.\n3. **Poverty & illiteracy** (pushing people toward vote-buying or ignorance).\n4. **Lack of civic education** & weak party internal democracy.\n\nRemedies: Electronic accreditation/BVAS transparency, strict punishment for electoral offenders, grassroots civic education, and credible independent judiciary.',
        },
      },
    ],
    examTraps: [
      'Ancient **Athenian Direct Democracy** was **NOT** universal — **women, slaves, and foreign residents (*metics*)** were completely excluded from voting!',
    ],
  },
  '10-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. A.V. Dicey’s Three Principles, Habeas Corpus & Section 308 Immunity',
        paragraphs: [
          'Memorise **Professor A.V. Dicey’s (1885)** three pillars verbatim: (1) **Supremacy of the Law** (no person punished except for a proven breach of law in regular court), (2) **Equality Before the Law** (no one is above the law regardless of rank or wealth), and (3) **Individual Liberties / Civil Rights** (rights originate from judicial precedents and constitution, protected by courts).',
        ],
        equation: 'Dicey (1885): Supremacy of Law + Equality Before Law + Fundamental Rights Protection',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Legitimate Limitations to the Rule of Law (12 Marks)',
          body: '1. **Executive Immunity (Sec. 308, 1999 Const.)**: Sitting President, VP, Governors & Deputy Governors cannot face **civil/criminal prosecution while in office** (immunity lifts the day they leave office!).\n2. **Parliamentary Privilege**: Lawmakers enjoy immunity for words spoken during legislative debates.\n3. **Diplomatic Immunity**: Foreign ambassadors cannot be arrested/tried locally (can be declared *persona non grata*).\n4. **State of Emergency / Curfew**: Temporary limits on movement & assembly for national security.\n5. **Delegated Legislation & Administrative Tribunals**: Speedier specialised rulings (subject to judicial review!).',
        },
      },
    ],
    examTraps: [
      '**Sec. 308 Executive Immunity** shields sitting Presidents/Governors from prosecution — **NOT from investigation** or impeachment by the legislature!',
    ],
  },
  '10-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Political Parties vs Pressure Groups & Constitutional Rules (Secs. 221–229)',
        paragraphs: [
          'Always anchor the sharp contrast: **Political Parties** aim to **win elections and control government power directly** using broad manifestos; **Pressure/Interest Groups** (e.g. **NLC, ASUU, NBA, NMA**) **do NOT contest elections** — they lobby/protest/strike to influence policy in favour of members or public causes.',
        ],
        equation: 'Party = Seeks Government Power (broad manifesto)   |   Pressure Group = Influences Policy (lobby/strike, NO ballot)',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Comparing Party Systems (15 Marks)',
          body: '• **One-Party System**: Only 1 legal party (fast decisions, zero coalition friction — *danger: dictatorship, weak accountability*).\n• **Two-Party System**: 2 dominant contenders (clear choice, strong opposition, stable govt — e.g. US/UK style).\n• **Multi-Party System**: 3+ competitive parties (broad ethnic/ideological representation — *danger: unstable coalitions, fragmented votes*).\n• **Sec. 222–229 checks**: Nigerian parties MUST maintain national spread (no tribal/religious names/logos!), HQ in **Abuja (FCT)**, periodic democratic congresses, and audited finances submitted to **INEC**!',
        },
      },
    ],
    examTraps: [
      '**Section 221** forbids ANY association *other than a registered political party* from canvassing votes or funding a candidate’s election directly!',
    ],
  },
  '10-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Electoral Systems, INEC vs SIEC & Ending Electoral Malpractice',
        paragraphs: [
          'Compare **Simple Plurality (First-Past-The-Post)** — winner simply gets the *highest* votes even under 50% — with **Absolute Majority** (requires **> 50%**; uses second-round run-off if missed) and **Proportional Representation (PR)** (seats awarded strictly in proportion to % of total votes won!). For Nigeria’s 1999 Constitution, **Presidential winner** needs **highest votes + at least 25% in at least 2/3 of the 36 states (24 states)!**',
        ],
        equation: 'INEC = Federal + State Elections (Pres/NASS/Gov/HoA)   |   SIEC = Local Government Council Elections ONLY',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Forms & Remedies of Electoral Malpractice (15 Marks)',
          body: 'Forms: Ballot-box snatching/stuffing, **vote-buying**, underage voting, falsifying result sheets, voter intimidation, gerrymandering, and **impersonation**.\nRemedies:\n1. **Biometric accreditation & transparent electronic result transmission**.\n2. True **financial/administrative independence for INEC**.\n3. Swift **Electoral Offences Tribunal** jail terms without option of fine.\n4. Civic education empowering citizens to reject cash inducements.',
        },
      },
    ],
    examTraps: [
      'Remember **SIEC (State Independent Electoral Commission)** conducts **ONLY Local Government elections** — INEC handles Presidential, Senate, House of Reps, Governorship, and State Houses of Assembly!',
    ],
  },
  '10-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Nigeria’s Three Arms of Government & Bicameral Legislature Numbers',
        paragraphs: [
          'Memorise exact **seat counts & leadership** inside Nigeria’s **National Assembly (bicameral)** and **State Houses of Assembly (unicameral)** plus exact **Checks & Balances** between the three arms!',
        ],
        equation: 'NASS = 109 Senators (3/state + 1 FCT) + 360 House of Reps = 469 Total   |   Supreme Court = CJN + up to 21 Justices',
        table: {
          headers: ['Arm of Government', 'Key Federal Composition', 'Check On Other Arms'],
          rows: [
            ['**Legislature (NASS)**', '109 **Senate** (Senate President) + 360 **Reps** (Speaker)', 'Overrides veto (**2/3 both houses**), approves budget & ministers, **impeachment**'],
            ['**Executive**', 'President, VP, Ministers (FEC), Civil Service', 'Assents/vetoes bills, appoints judges (on NJC nod), commands military'],
            ['**Judiciary**', 'Supreme Court, Appeal, Federal/State High Courts', '**Judicial review** (strikes down unconstitutional laws/executive orders!)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: How a Bill Becomes Law in Nigeria',
          body: '1. **First Reading** (title read formally).\n2. **Second Reading** (debate on general principles).\n3. **Committee Stage** (clause-by-clause scrutiny & public hearings).\n4. **Third Reading** (final vote in chamber → repeated in other house).\n5. **Presidential Assent** (becomes Act within **30 days** — if President vetoes, **⅔ majority of BOTH houses** can override veto!).',
        },
      },
    ],
    examTraps: [
      'Nigeria’s **Federal** legislature is **bicameral** (Senate + Reps), while **ALL 36 State Houses of Assembly** are **unicameral** (one single chamber)!',
    ],
  },
};
