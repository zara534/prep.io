import { TopicLesson } from './types';

export const CIVIC_SS1: TopicLesson[] = [
  {
    topicId: '10-1-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Citizenship',
        definition:
          'The legal status of being a recognized member of a sovereign political state (country), conferring full civil, political, and social rights alongside reciprocal duties and allegiance to the constitution.',
      },
      {
        term: 'Modes of Acquiring Nigerian Citizenship (1999 Constitution, Chapter III)',
        definition:
          'Three constitutional pathways: (1) By Birth (Section 25 — jus sanguinis via parent/grandparent belonging to an indigenous Nigerian community); (2) By Registration (Section 26 — foreign woman married to a Nigerian man, or person born outside Nigeria with a Nigerian grandparent); (3) By Naturalisation (Section 27 — foreign adult residing in Nigeria ≥15 years, good character, assimilated into local community, President’s approval).',
      },
      {
        term: 'Honorary Citizenship vs Dual Citizenship',
        definition:
          'Honorary citizenship is a symbolic honour without full voting/passport rights; Dual citizenship allows a Nigerian BY BIRTH (not by registration/naturalisation!) to legally hold another country’s nationality simultaneously (Section 28).',
      },
    ],
    bigIdea:
      'Being a Nigerian citizen is NOT merely living inside Lagos or Abuja—foreign diplomats and tourists live there too as ALIENS! Citizenship is a two-way constitutional passport: the State guarantees your dignity, vote, and protection, while you owe loyalty, taxes, and lawful service. Most importantly for WAEC/JAMB: only a citizen BY BIRTH can keep dual citizenship in Nigeria—someone who naturalises must renounce their former nationality!',
    sections: [
      {
        title: '1. Constitutional Pathways to Nigerian Citizenship (Sections 25–32)',
        paragraphs: [
          'Compare all modes of acquiring citizenship under Chapter III of the 1999 Constitution of the Federal Republic of Nigeria:',
        ],
        table: {
          headers: ['Mode (Section)', 'Eligibility & Requirements', 'Can Hold Dual Citizenship? / Deprivation?'],
          rows: [
            ['By Birth (Sec. 25)', 'Born in Nigeria before/on/after Oct 1, 1960 if either parent or any grandparent belongs to an indigenous Nigerian community; or born outside Nigeria with a Nigerian parent', 'YES — dual citizenship allowed; CANNOT be involuntarily stripped or deprived'],
            ['By Registration (Sec. 26)', 'Any woman married to a Nigerian citizen, OR adult of full age born outside Nigeria with any Nigerian grandparent; requires good character, oath of allegiance, intention to reside', 'NO — must renounce former nationality within 12 months; CAN be deprived for disloyalty'],
            ['By Naturalisation (Sec. 27)', 'Foreigner ≥18 yrs, continuous residence in Nigeria for 15 years (or 12 yrs in the last 15 yrs + 12 months straight), good character, Governor’s certification of local acceptance, tax compliance, Oath of Allegiance', 'NO — must renounce previous citizenship; CAN be deprived if jailed ≥3 yrs within 7 yrs or disloyal in war'],
            ['By Descent / Blood vs Soil', 'Jus Sanguinis (by blood/parentage — Nigeria’s rule!) vs Jus Soli (by birthplace soil — USA rule)', 'Simply being born on Nigerian soil to two foreign tourists does NOT grant Nigerian citizenship!'],
          ],
        },
      },
      {
        title: '2. Citizen vs Alien (Foreign National) & Loss of Citizenship',
        paragraphs: [
          'Know how rights differ between full citizens and lawful resident aliens, plus how citizenship can be lost:',
        ],
        bullets: [
          {
            label: 'Privileges Exclusive to Citizens',
            detail: 'Voting and contesting elective offices (President, Governor, NASS), holding top sensitive national-security/public appointments, owning land unconditionally in certain jurisdictions, and protection from arbitrary deportation.',
          },
          {
            label: 'Voluntary Renunciation (Sec. 29)',
            detail: 'Any citizen of full age (≥18 years, or any married woman deemed full age for this section) may submit a declaration renouncing Nigerian citizenship (President may withhold registration during active wartime).',
          },
          {
            label: 'Deprivation by the President (Sec. 30)',
            detail: 'Applies ONLY to citizens by Registration or Naturalisation who trade with enemies in wartime, show disloyalty in speech/act, or receive a prison sentence ≥3 years within 7 years of naturalisation.',
          },
        ],
      },
      {
        title: '3. Watch Out for the Jus Soli Birthplace Myth!',
        paragraphs: [
          'Many students assume being born inside a Lagos hospital automatically makes any baby Nigerian—check Section 25 carefully:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Nigeria Follows Jus Sanguinis (Blood), NOT Pure Soil!',
          body: 'If two Ghanaian or British tourists give birth inside Abuja General Hospital, that baby is NOT automatically a Nigerian citizen by birth! Under Section 25(1)(a), at least ONE parent or grandparent must belong to a community indigenous to Nigeria.',
        },
      },
    ],
    examTraps: [
      'Naturalisation in Nigeria requires 15 YEARS total residence (not 5 or 10 years!) alongside acceptance by the local community certified by the State Governor.',
      'A citizen BY BIRTH can NEVER be deprived of Nigerian citizenship by the President and is legally permitted to hold dual citizenship.',
      'A foreign MAN married to a Nigerian woman does NOT qualify for citizenship by Registration under Section 26—he must apply via Naturalisation (a classic constitutional gender-asymmetry question!).',
    ],
    recap: [
      'Citizenship is legal membership in a state conferring rights alongside civic duties.',
      'Nigeria recognizes citizenship by Birth (Sec. 25), Registration (Sec. 26), and Naturalisation (Sec. 27).',
      'Nigeria operates jus sanguinis (citizenship through indigenous parentage/ancestry), not pure birthplace jus soli.',
      'Only citizens by birth may retain dual citizenship and are immune from presidential deprivation.',
    ],
    quiz: [
      {
        id: '10-1-0-q1',
        question: 'Under Section 27 of the 1999 Constitution, how many years must a foreigner reside in Nigeria to qualify for citizenship by Naturalisation?',
        options: ['5 years', '10 years', '15 years (continuous or 12 of previous 15 + immediate 12 months)', '25 years'],
        correctIndex: 2,
        explanation: 'Section 27(2)(g) requires continuous residence in Nigeria for 15 years (or 12 months immediately preceding plus aggregate 12 years over the previous 15).',
      },
      {
        id: '10-1-0-q2',
        question: 'A child is born inside a Lagos hospital to two Togolese parents who are both non-Nigerians. Under Section 25 of Nigeria’s 1999 Constitution, what is the child’s citizenship status?',
        options: [
          'Automatically a Nigerian citizen by birth',
          'Not a Nigerian citizen by birth, because neither parent nor grandparent belongs to an indigenous Nigerian community',
          'Citizen by registration',
          'Dual Nigerian-Togolese citizen automatically',
        ],
        correctIndex: 1,
        explanation: 'Nigeria follows jus sanguinis (descent), requiring at least one parent or grandparent from an indigenous Nigerian community.',
      },
      {
        id: '10-1-0-q3',
        question: 'Which category of Nigerian citizen is legally permitted under Section 28 to retain dual citizenship without forfeiting Nigerian nationality?',
        options: [
          'Citizen by Naturalisation',
          'Citizen by Registration',
          'Citizen by Birth only',
          'Honorary citizen',
        ],
        correctIndex: 2,
        explanation: 'Only Nigerian citizens by birth may keep another nationality; registered and naturalised citizens must renounce former citizenships.',
      },
      {
        id: '10-1-0-q4',
        question: 'Under Section 30 of the 1999 Constitution, which citizen can NEVER be involuntarily deprived of Nigerian citizenship by the President?',
        options: [
          'A naturalised citizen convicted of treason',
          'A citizen by registration trading with enemies',
          'A citizen by birth',
          'A dual naturalised applicant',
        ],
        correctIndex: 2,
        explanation: 'Presidential deprivation powers under Section 30 apply solely to citizens by registration or naturalisation—never citizens by birth.',
      },
      {
        id: '10-1-0-q5',
        question: 'Under Section 26 of Nigeria’s 1999 Constitution, which spouse of a Nigerian citizen qualifies directly for citizenship by Registration?',
        options: [
          'Any foreign man married to a Nigerian woman',
          'Any foreign woman who is or has been married to a citizen of Nigeria',
          'Both foreign husbands and wives equally under Section 26',
          'Foreign tourists staying over 2 years',
        ],
        correctIndex: 1,
        explanation: 'Section 26(2)(a) specifies any woman married to a citizen of Nigeria; a foreign husband must apply under Section 27 Naturalisation.',
      },
      {
        id: '10-1-0-q6',
        question: 'What is the Latin legal term for acquiring citizenship through bloodline/parentage rather than birthplace territory?',
        options: ['Jus soli', 'Jus sanguinis', 'Habeas corpus', 'Ultra vires'],
        correctIndex: 1,
        explanation: 'Jus sanguinis ("right of blood") bases citizenship on parents’/ancestors’ nationality, whereas jus soli ("right of soil") bases it on birthplace.',
      },
      {
        id: '10-1-0-q7',
        question: 'Which right distinguishes a full Nigerian citizen from a lawful foreign resident alien?',
        options: [
          'Protection of physical life under criminal law',
          'Right to vote and contest elective political office such as President or Governor',
          'Right to buy food in local markets',
          'Right to fair court hearing in civil contracts',
        ],
        correctIndex: 1,
        explanation: 'While basic human dignity and legal fair hearing protect everyone, political suffrage and elective offices belong exclusively to citizens.',
      },
      {
        id: '10-1-0-q8',
        question: 'What additional official endorsement must a foreign naturalisation applicant obtain under Section 27(2)(d) regarding integration into the host community?',
        options: [
          'Letter from their foreign embassy only',
          'Confirmation by the Governor of the State where they propose to reside that they are acceptable to the local community and assimilated',
          'Certificate from a private bank',
          'Approval from the United Nations',
        ],
        correctIndex: 1,
        explanation: 'The State Governor confirms the applicant is assimilated into the way of life of Nigerians in that part of the Federation.',
      },
    ],
  },
  {
    topicId: '10-1-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Rights (Fundamental Human Rights)',
        definition:
          'Legal, moral, and constitutional claims/entitlements citizens enjoy simply by being human and members of the state—enshrined in Chapter IV (Sections 33–46) of Nigeria’s 1999 Constitution.',
      },
      {
        term: 'Civic Duties vs Obligations',
        definition:
          'Mandatory legal and moral responsibilities citizens owe the state and society (e.g., obeying laws, paying taxes, voting, defending the nation, National Youth Service Corps, respecting national symbols).',
      },
      {
        term: 'Limitations / Derogations on Rights (Section 45)',
        definition:
          'Circumstances where the state lawfully restricts certain rights (e.g., free movement or expression) in the interest of national defence, public safety, public health (quarantine), public morality, court orders, or a declared State of Emergency.',
      },
    ],
    bigIdea:
      'Think of Rights and Obligations like the two pedals on a bicycle: press ONLY "Rights" ("I demand free speech and security!") while refusing "Obligations" ("I won’t pay tax, won’t vote, and will jump traffic lights!"), and the state crashes! Even fundamental rights aren’t absolute—your right to swing your fist stops where my nose begins, and your right to move freely pauses during an epidemic quarantine or curfew.',
    sections: [
      {
        title: '1. Chapter IV Fundamental Rights in Nigeria’s 1999 Constitution',
        paragraphs: [
          'Every Nigerian citizen should know the exact sections and categories of constitutional rights:',
        ],
        table: {
          headers: ['Category', 'Specific Constitutional Rights (1999 Const.)', 'Core Guarantee / Limit'],
          rows: [
            ['Civil / Personal Rights', 'Right to Life (Sec. 33); Dignity of Human Person — no torture/slavery (Sec. 34); Personal Liberty (Sec. 35); Fair Hearing — presumption of innocence (Sec. 36); Private & Family Life (Sec. 37)', 'Life may only be lost by lawful court death sentence, self-defence, or riot suppression'],
            ['Civil Liberties / Freedoms', 'Thought, Conscience & Religion (Sec. 38); Expression & Press (Sec. 39); Peaceful Assembly & Association (Sec. 40); Movement (Sec. 41); Freedom from Discrimination (Sec. 42)', 'Curtailed by libel/slander laws, curfews, contagious disease quarantine, or bans on secret cults (Sec. 38(4))'],
            ['Economic / Property Rights', 'Acquire & own immovable property anywhere in Nigeria (Sec. 43); No compulsory acquisition without prompt compensation & court access (Sec. 44)', 'Land Use Act / public road construction still permits compulsory acquisition WITH fair compensation'],
            ['Political Rights', 'Right to vote (universal adult suffrage ≥18 yrs), stand for election, petition government, join political parties', 'Belongs specifically to qualified citizens (not underage minors or foreign aliens)'],
          ],
        },
      },
      {
        title: '2. Core Duties and Obligations of Citizens (Section 24)',
        paragraphs: [
          'Chapter II Section 24 of the 1999 Constitution explicitly spells out six citizen duties:',
        ],
        bullets: [
          {
            label: 'Obey Laws & Respect National Symbols',
            detail: 'Abide by the Constitution, respect its ideals, the National Flag, National Anthem, National Pledge, and legitimately constituted authorities.',
          },
          {
            label: 'Declare Honest Income & Pay Taxes Promptly',
            detail: 'Taxes fund schools, hospitals, roads, police, and civil servants—tax evasion weakens the very state citizens rely upon.',
          },
          {
            label: 'Enhance Nigeria’s Power, Prestige & Good Name',
            detail: 'Defend Nigeria, render national service (such as NYSC), protect public infrastructure against vandalism, and uphold national reputation abroad.',
          },
          {
            label: 'Live in Harmony & Assist Law Enforcement',
            detail: 'Respect fellow citizens’ dignity regardless of ethnic/religious background, report crimes/security threats, and participate responsibly in elections.',
          },
        ],
      },
      {
        title: '3. Chapter II (Non-Justiciable) vs Chapter IV (Enforceable in Court)',
        paragraphs: [
          'This distinction between Directive Principles and Fundamental Rights is one of the sharpest WAEC/JAMB questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Can You Sue Government for Free Education Under Chapter II?',
          body: '• CHAPTER IV (Sections 33–46 — Fundamental Rights: Life, Liberty, Fair Hearing, Speech): JUSTICIABLE! Under Section 46, any citizen whose right is breached can sue directly in High Court.\n• CHAPTER II (Sections 13–24 — Fundamental Objectives: right to free education, jobs, healthcare): NON-JUSTICIABLE under Section 6(6)(c)—meant as moral/policy goals rather than immediately enforceable court claims against government!',
        },
      },
    ],
    examTraps: [
      'A person arrested by police MUST be brought before a court within 24 HOURS (if a court is within 40 km radius) or 48 HOURS (otherwise)—holding suspects endlessly without charge violates Section 35!',
      'Right to Freedom of Thought, Conscience & Religion (Sec. 38) explicitly states it does NOT entitle anyone to form, join, or take part in a SECRET SOCIETY (cultism).',
      'Freedom of Expression does NOT protect defamation (libel/slander), hate speech inciting violence, or divulging classified official state secrets.',
    ],
    recap: [
      'Rights are legally protected claims enabling human dignity, liberty, and participation; obligations are duties keeping society functional.',
      'Chapter IV (Sec. 33–46) of the 1999 Constitution protects enforceable rights including life, dignity, fair hearing, speech, movement, religion, and property.',
      'Under Section 24, citizens owe allegiance, tax payment, law obedience, symbol respect, and civic participation.',
      'Rights are limited by defamation laws, court orders, public health/safety, secret-society bans, and emergency declarations (Sec. 45).',
    ],
    quiz: [
      {
        id: '10-1-1-q1',
        question: 'Under Section 35 of Nigeria’s 1999 Constitution, within what maximum time must an arrested suspect be brought before a court of law when a court is located within a 40 km radius?',
        options: ['12 hours', '24 hours', '7 days', '14 days'],
        correctIndex: 1,
        explanation: 'Section 35(5) defines "a reasonable time" as 1 day (24 hours) where a court of competent jurisdiction is within 40 km, or 2 days (48 hours) otherwise.',
      },
      {
        id: '10-1-1-q2',
        question: 'Which constitutional right specifically prohibits Nigerians from forming or belonging to secret societies on campuses or in public life?',
        options: [
          'Section 33 (Right to Life)',
          'Section 38(4) (Limit on Freedom of Thought, Conscience & Religion)',
          'Section 43 (Right to Own Property)',
          'Section 25 (Citizenship by Birth)',
        ],
        correctIndex: 1,
        explanation: 'Section 38(4) clarifies that freedom of religion/conscience does NOT entitle any person to form, take part in, or be a member of a secret society.',
      },
      {
        id: '10-1-1-q3',
        question: 'Why are citizen duties such as paying taxes and obeying traffic laws considered essential companions to human rights?',
        options: [
          'Only rich citizens need rights while poor citizens pay taxes',
          'Rights and obligations are reciprocal: duties generate the revenue, order, and security needed to protect everyone’s rights',
          'Obligations cancel out all constitutional rights',
          'Duties apply only during military regimes',
        ],
        correctIndex: 1,
        explanation: 'No state can protect citizens’ life, property, or courts without citizens obeying laws, paying taxes, and upholding order.',
      },
      {
        id: '10-1-1-q4',
        question: 'Which legal consequence limits a citizen’s Right to Freedom of Expression (Section 39) if they publish false damaging accusations ruining an innocent person’s reputation?',
        options: [
          'Double jeopardy',
          'Defamation (libel or slander)',
          'Habeas corpus',
          'Diplomatic immunity',
        ],
        correctIndex: 1,
        explanation: 'Free speech never shields false defamatory publications (libel in print/online, slander spoken) or incitement to violence.',
      },
      {
        id: '10-1-1-q5',
        question: 'In which part of the 1999 Constitution are enforceable Fundamental Human Rights enshrined?',
        options: [
          'Chapter II (Sections 13–24)',
          'Chapter IV (Sections 33–46)',
          'First Schedule',
          'Chapter VIII',
        ],
        correctIndex: 1,
        explanation: 'Chapter IV (Sections 33–46) houses justiciable Fundamental Rights enforceable in High Court via Section 46.',
      },
      {
        id: '10-1-1-q6',
        question: 'Under what condition may government lawfully acquire a citizen’s private land for building an expressway or hospital (Section 44)?',
        options: [
          'Without telling or paying the owner anything',
          'Only in the manner prescribed by law WITH prompt payment of fair compensation and access to court to determine adequacy',
          'Only if the landowner refuses to vote',
          'Never under any circumstances',
        ],
        correctIndex: 1,
        explanation: 'Section 44 bars arbitrary confiscation and mandates statutory authority, prompt compensation, and judicial determination rights.',
      },
      {
        id: '10-1-1-q7',
        question: 'During a severe infectious pandemic or violent curfew, which section of the 1999 Constitution permits temporary restrictions on freedom of movement and assembly?',
        options: [
          'Section 45 (Derogations in interest of defence, public safety, public health, or State of Emergency)',
          'Section 29 (Renunciation)',
          'Section 34 (Dignity)',
          'Section 42 (Discrimination)',
        ],
        correctIndex: 0,
        explanation: 'Section 45 authorizes reasonable laws restricting Sections 37–41 for public safety, public order, public morality, public health, or emergency.',
      },
      {
        id: '10-1-1-q8',
        question: 'Which statement accurately describes a citizen’s duty listed in Section 24 of the 1999 Constitution?',
        options: [
          'Every citizen must join the ruling political party',
          'Abide by the Constitution, respect the National Flag/Anthem/Pledge, declare income honestly, and pay taxes promptly',
          'Refuse to pay local council levies',
          'Ignore lawful police assistance requests',
        ],
        correctIndex: 1,
        explanation: 'Section 24 explicitly binds citizens to obey the Constitution, respect national symbols, work conscientiously, and pay honest taxes.',
      },
    ],
  },
  {
    topicId: '10-1-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Values',
        definition:
          'Deeply held beliefs, moral principles, ideals, and standards of behaviour that a society considers worthwhile, desirable, and essential for guiding right choices and harmonious living.',
      },
      {
        term: 'Positive / Core Civic Values',
        definition:
          'Constructive ideals promoting trust and national development—including Integrity, Honesty, Contentment, Justice/Fairness, Discipline, Courage, Selflessness, Cooperation, and Tolerance.',
      },
      {
        term: 'Negative Values',
        definition:
          'Destructive attitudes undermining social trust and progress—such as Greed, Dishonesty, Examination Malpractice, Tribalism/Nepotism, Cultism, Bribery, and Laziness.',
      },
    ],
    bigIdea:
      'Think of Values as the invisible operating system inside a person or nation. Laws say "Don’t steal or you go to jail," so a person without inner values still steals whenever nobody is looking! Values (integrity, contentment, fairness, hard work) work silently when the lights are off, CCTV is broken, and nobody will ever know—holding families, schools, and entire economies together.',
    sections: [
      {
        title: '1. Core Categories & Types of Human Values (WAEC Civic Core)',
        paragraphs: [
          'Study both the major classifications of values and the specific Nigerian civic virtues tested repeatedly in exams:',
        ],
        table: {
          headers: ['Key Value', 'Precise Definition', 'Concrete Behavioural Indicator'],
          rows: [
            ['Integrity (Probity)', 'Wholeness of character—doing what is morally right consistently even when nobody watches or bribery tempts you', 'Returning excess change mistakenly given, refusing exam leakage, keeping confidential trust'],
            ['Contentment', 'Satisfied, grateful peace with what one legitimately earns without greedy envy or desperate shortcuts', 'Rejecting "get-rich-quick" cybercrime (Yahoo-Yahoo) or embezzlement; living within honest means'],
            ['Justice & Fairness', 'Impartial treatment giving every individual their rightful due without favouritism, bribery, or tribal bias', 'Promoting employees strictly on merit; standing up for a bullied classmate'],
            ['Discipline & Selflessness', 'Self-control over impulses/schedules + sacrificing personal comfort for public welfare', 'Punctuality, following queues, volunteering community cleanup, soldiers/medics serving selflessly'],
            ['Courage (Moral & Physical)', 'Strength to confront danger, injustice, or peer pressure rather than conforming out of fear', 'Whistleblowing corruption; saying NO to peer pressure toward cultism or hard drugs'],
          ],
        },
      },
      {
        title: '2. Intrinsic vs Extrinsic Values & Agents of Value Formation',
        paragraphs: [
          'How do young people absorb values, and how do philosophers/civic educators classify them?',
        ],
        bullets: [
          {
            label: 'Intrinsic vs Extrinsic (Instrumental) Values',
            detail: 'Intrinsic values are treasured for their own sake (honesty, love, truth, human life). Extrinsic/Instrumental values are prized as means to get something else (money, certificates, cars—which become dangerous if chased at the expense of intrinsic integrity!).',
          },
          {
            label: 'Primary Agents Shaping Values',
            detail: '1) The Family (earliest foundation—parental modelling of honesty & respect); 2) Schools & Teachers (discipline, academic honesty); 3) Religious Institutions (moral conscience); 4) Peer Group (positive study clubs vs dangerous gangs); 5) Mass/Social Media & National Role Models.',
          },
          {
            label: 'Why Positive Values Matter for Nation-Building',
            detail: 'Reduce crime and corruption, attract foreign investment via trustworthy contracts, foster ethnic/religious tolerance across diverse tribes, and nurture dependable future leaders.',
          },
        ],
      },
      {
        title: '3. Contentment Does NOT Mean Laziness!',
        paragraphs: [
          'Clarify one popular exam misconception immediately:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Contentment vs Ambition vs Greed',
          body: '• CONTENTMENT = Gratitude for what you presently have + working patiently and honestly to improve your future.\n• GREED / AVARICE = Insatiable craving to grab wealth by trampling laws and cheating others.\n• Being content does NOT forbid healthy hard work or education—it simply refuses dishonest shortcuts ("cut corners")!',
        },
      },
    ],
    examTraps: [
      'Honesty = truthfulness in speech/facts; Integrity = wholeness of moral character (living out honesty consistently even when tempted secretly)—distinguish the two clearly in definitions.',
      'Values are NOT static biological genes—they are LEARNED and reinforced through socialization (family, school, religion, peers, media).',
      'Selflessness differs from selfishness: prioritizing communal/national good (e.g., whistleblowing fraud or returning lost property) over personal gain.',
    ],
    recap: [
      'Values are enduring standards determining how people judge right/wrong and prioritize choices.',
      'Core civic virtues include integrity, honesty, contentment, justice, discipline, courage, selflessness, and cooperation.',
      'Family, school, religion, peers, and media transmit values across generations.',
      'Societies lacking positive values suffer corruption, mistrust, malpractice, and stunted national development.',
    ],
    quiz: [
      {
        id: '10-1-2-q1',
        question: 'Which civic value is demonstrated when a bank cashier notices a customer overpaid by ₦50,000 and immediately calls the customer back to return it?',
        options: ['Tribalism', 'Integrity and honesty', 'Apathy', 'Nepotism'],
        correctIndex: 1,
        explanation: 'Acting truthfully and returning unmerited gain even without supervision exemplifies integrity and honesty.',
      },
      {
        id: '10-1-2-q2',
        question: 'What is the accurate difference between "contentment" and "greed"?',
        options: [
          'Contentment rejects hard work completely',
          'Contentment combines gratitude for honest earnings with ethical ambition, while greed seeks excessive wealth regardless of harm or legality',
          'Greed builds stronger communities',
          'Contentment means refusing formal education',
        ],
        correctIndex: 1,
        explanation: 'Contentment does not oppose diligent progress; it eliminates dishonest impatience and envy.',
      },
      {
        id: '10-1-2-q3',
        question: 'Which agent is universally recognized as the FIRST and primary foundation for instilling moral values in a child?',
        options: ['Political parties', 'The Family', 'The Supreme Court', 'Stock exchanges'],
        correctIndex: 1,
        explanation: 'Through daily parental care, discipline, and example, the family forms a child’s foundational moral compass long before school.',
      },
      {
        id: '10-1-2-q4',
        question: 'A student refuses to join classmates cheating in WAEC even when laughed at as "old-fashioned." Which two values does this student display?',
        options: [
          'Moral courage and integrity',
          'Cowardice and apathy',
          'Nepotism and contentment',
          'Indiscipline and greed',
        ],
        correctIndex: 0,
        explanation: 'Standing alone against peer pressure to do what is ethically right demonstrates moral courage alongside integrity.',
      },
      {
        id: '10-1-2-q5',
        question: 'Why is justice/fairness vital to peaceful coexistence in a multi-ethnic country like Nigeria?',
        options: [
          'It ensures one region dominates all public offices',
          'It eliminates favouritism and ensures resources, protection, and opportunities are distributed by merit and equity',
          'It removes all courts of law',
          'It encourages nepotism',
        ],
        correctIndex: 1,
        explanation: 'Fairness builds mutual trust among diverse groups because citizens know merit and equity govern rewards and punishments.',
      },
      {
        id: '10-1-2-q6',
        question: 'Which pair lists ONLY negative values harmful to national progress?',
        options: [
          'Discipline and punctuality',
          'Nepotism and examination malpractice',
          'Selflessness and courage',
          'Contentment and cooperation',
        ],
        correctIndex: 1,
        explanation: 'Nepotism (favouring relatives over merit) and exam malpractice erode competence and public trust.',
      },
      {
        id: '10-1-2-q7',
        question: 'Which distinction correctly contrasts Intrinsic and Extrinsic values?',
        options: [
          'Money is an intrinsic value, while human life is extrinsic',
          'Intrinsic values (e.g., truth, love) are treasured for their own sake; extrinsic values (e.g., money, status) are instruments toward other ends',
          'Extrinsic values cannot be measured',
          'Only politicians hold intrinsic values',
        ],
        correctIndex: 1,
        explanation: 'Integrity and human dignity are ends in themselves; material wealth is merely an instrument that must serve ethical goals.',
      },
      {
        id: '10-1-2-q8',
        question: 'How does lack of discipline among drivers and pedestrians directly harm society?',
        options: [
          'It speeds up emergency ambulances',
          'Traffic chaos, gridlock, avoidable accidents, and loss of productive hours increase across cities',
          'It lowers fuel prices',
          'It eliminates the need for traffic lights',
        ],
        correctIndex: 1,
        explanation: 'Indiscipline—driving against one-way traffic, jumping queues, littering drains—creates collective disorder harming everyone.',
      },
    ],
  },
  {
    topicId: '10-1-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'National Ethics (Section 23, 1999 Constitution)',
        definition:
          'The official seven-pillar moral standard enshrined in Section 23 of Nigeria’s Constitution to guide both rulers and citizens: "The national ethics shall be Discipline, Integrity, Dignity of Labour, Social Justice, Religious Tolerance, Self-reliance, and Patriotism."',
      },
      {
        term: 'Patriotism vs Nationalism',
        definition:
          'Patriotism is deep, constructive love, loyalty, and willingness to sacrifice for one’s country (paying taxes, patronizing home goods, defending unity) without hating other nations; extreme chauvinistic nationalism elevates one nation above all others aggressively.',
      },
      {
        term: 'National Symbols',
        definition:
          'Visual, musical, and ceremonial emblems representing national sovereignty, shared history, and unity—chiefly Nigeria’s Flag, Coat of Arms, National Anthem, National Pledge, Constitution, and Naira currency.',
      },
    ],
    bigIdea:
      'Every piece of Nigeria’s Coat of Arms tells a geographic and moral story! Don’t just stare at the picture on Naira notes—read its code: the Black Shield is Nigeria’s fertile soil; the silver wavy "Y" is Rivers Niger and Benue meeting at Lokoja; the Two White Horses are dignity; the Red Eagle is strength; the green wreath + yellow Costus spectabilis flower is national beauty; and "Unity and Faith, Peace and Progress" is our national motto!',
    sections: [
      {
        title: '1. The Seven Constitutional Pillars of National Ethics (Section 23)',
        paragraphs: [
          'WAEC expects you to name and explain Nigeria’s seven official National Ethics from Chapter II Section 23:',
        ],
        table: {
          headers: ['National Ethic (Sec. 23)', 'Civic Meaning', 'Practical National Expression'],
          rows: [
            ['1. Discipline', 'Orderly lawful self-restraint in public & private conduct', 'Obeying traffic rules, queuing patiently, respecting schedules'],
            ['2. Integrity', 'Upright incorruptible transparency in office & commerce', 'Refusing bribery, falsified budgets, or counterfeit products'],
            ['3. Dignity of Labour', 'Honouring every lawful manual or mental occupation equally', 'Valuing farmers, artisans, and cleaners alongside doctors & engineers'],
            ['4. Social Justice', 'Fair access to law, resources, & opportunity without bias', 'Federal Character equity + merit + protecting vulnerable groups'],
            ['5. Religious Tolerance', 'Mutual respect for peaceful worship across Christian, Islamic & traditional faiths', 'Rejecting sectarian violence; protecting minority worshippers'],
            ['6. Self-Reliance', 'Developing domestic skills, industry & food rather than total import dependence', 'Patronizing Made-in-Nigeria manufacturing & local agriculture'],
            ['7. Patriotism', 'Devoted love, loyalty & active protection of the nation', 'Protecting public assets, serving honestly in NYSC, celebrating national honours'],
          ],
        },
      },
      {
        title: '2. Decoding Nigeria’s National Symbols (Zero Guesswork!)',
        paragraphs: [
          'Examiners love testing exact symbolism of Nigerian national emblems and historical creators:',
        ],
        bullets: [
          {
            label: 'The Nigerian Flag (Designed by Michael Taiwo Akinkunmi, 1959)',
            detail: 'Two vertical GREEN bands (lush agriculture & fertile natural wealth) sandwiching one central WHITE band (peace and unity). Adopted at Independence on Oct 1, 1960.',
          },
          {
            label: 'The Coat of Arms (Adopted May 1960)',
            detail: 'Black Shield = good fertile soil; Silver wavy "Y" = Rivers Niger & Benue merging at Lokoja; Two White Horses = dignity; Red Eagle = national strength/pride; Green/white twisted band + yellow Costus spectabilis flower = national beauty; Motto below = "Unity and Faith, Peace and Progress."',
          },
          {
            label: 'The National Pledge & National Anthem',
            detail: 'Pledge (written by Prof. Felicia Adebola Adedoyin, 1976): "I pledge to Nigeria my country, to be faithful, loyal and honest..." — recited standing at attention with right hand over heart. "Nigeria, We Hail Thee" (re-adopted 2024; originally 1960, lyrics by Lillian Jean Williams, music by Frances Berda) replaced "Arise, O Compatriots" (1978).',
          },
          {
            label: 'NOA (National Orientation Agency) & NYSC (1973)',
            detail: 'Institutional vehicles built to promote national ethics, patriotism, and cross-cultural unity across Nigeria’s 36 states and FCT.',
          },
        ],
      },
      {
        title: '3. How to Respect National Symbols & Motto Sequence',
        paragraphs: [
          'Check these exact details so multiple-choice options cannot trick you:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Coat of Arms Motto & Flag Protocol!',
          body: '• Coat of Arms Motto order: "Unity and Faith, Peace and Progress" (added "Peace and Progress" in 1978—originally just "Unity and Faith").\n• Flag Protocol: Never allow the green-white-green flag to touch the ground, never use it as furniture cloth, and fly it at half-mast ONLY during official national mourning!\n• Who designed the flag? Student engineer Michael Taiwo Akinkunmi in 1959 (originally had a red sun at the centre, removed by judges leaving clean green-white-green).',
        },
      },
    ],
    examTraps: [
      'Section 23 of the 1999 Constitution names EXACTLY SEVEN national ethics: Discipline, Integrity, Dignity of Labour, Social Justice, Religious Tolerance, Self-Reliance, and Patriotism.',
      'On Nigeria’s Coat of Arms, the SILVER "Y" band represents Rivers NIGER and BENUE (NOT the Atlantic Ocean and Lake Chad), and the BLACK shield represents FERTILE SOIL (NOT oil/coal).',
      'NYSC (National Youth Service Corps) was established in 1973 (by General Yakubu Gowon’s administration via Decree No. 24) specifically to promote post-civil-war national unity and cultural integration.',
    ],
    recap: [
      'Nigeria’s seven constitutional National Ethics (Sec. 23) provide the moral blueprint for responsible citizenship and governance.',
      'Taiwo Akinkunmi designed the Nigerian flag: Green stands for agriculture/wealth, White for peace and unity.',
      'The Coat of Arms unites fertile black soil, Niger-Benue silver Y, white horses (dignity), red eagle (strength), Costus spectabilis flower, and "Unity and Faith, Peace and Progress."',
      'Patriotism shows in respecting symbols, buying local goods, guarding public infrastructure, and living peacefully across faiths.',
    ],
    quiz: [
      {
        id: '10-1-3-q1',
        question: 'Which section of the 1999 Nigerian Constitution explicitly declares the seven National Ethics (Discipline, Integrity, Dignity of Labour, Social Justice, Religious Tolerance, Self-Reliance, and Patriotism)?',
        options: ['Section 1', 'Section 23', 'Section 33', 'Section 45'],
        correctIndex: 1,
        explanation: 'Section 23 under Chapter II enshrines Nigeria’s seven official National Ethics.',
      },
      {
        id: '10-1-3-q2',
        question: 'On the Nigerian Coat of Arms, what do the silver wavy "Y" lines inside the black shield symbolize?',
        options: [
          'Two national highways from Lagos to Kano',
          'Rivers Niger and Benue meeting at their confluence in Lokoja',
          'Crude oil pipelines in the Niger Delta',
          'Railways built in 1960',
        ],
        correctIndex: 1,
        explanation: 'The silver wavy pall represents Nigeria’s two largest rivers, Niger and Benue, meeting at Lokoja.',
      },
      {
        id: '10-1-3-q3',
        question: 'Who designed the green-white-green Nigerian National Flag in 1959?',
        options: [
          'Prof. Felicia Adebola Adedoyin',
          'Michael Taiwo Akinkunmi',
          'Sir Abubakar Tafawa Balewa',
          'Benedict Odiase',
        ],
        correctIndex: 1,
        explanation: 'Engineering student Michael Taiwo Akinkunmi won the 1959 flag competition; his green stands for agriculture and white for peace/unity.',
      },
      {
        id: '10-1-3-q4',
        question: 'What do the Red Eagle and the Two White Horses on the Nigerian Coat of Arms represent respectively?',
        options: [
          'Wealth and education',
          'National strength (Eagle) and national dignity (White Horses)',
          'Peace and agriculture',
          'Justice and democracy',
        ],
        correctIndex: 1,
        explanation: 'The red eagle perched atop represents Nigeria’s strength, while the two supporting white chargers symbolize dignity.',
      },
      {
        id: '10-1-3-q5',
        question: 'When is the Nigerian National Flag properly flown at half-mast?',
        options: [
          'Every rainy season',
          'During an officially declared period of national mourning (e.g., death of a sitting/former Head of State)',
          'Only on Democracy Day',
          'Every Friday evening',
        ],
        correctIndex: 1,
        explanation: 'Half-mast flying is an international sign of official state mourning; ordinarily, the flag flies proudly at full mast.',
      },
      {
        id: '10-1-3-q6',
        question: 'Which civic ethic promotes patronizing locally produced Nigerian textiles, agriculture, and technology rather than excessive foreign import dependency?',
        options: ['Religious tolerance', 'Self-reliance', 'Social anarchy', 'Nepotism'],
        correctIndex: 1,
        explanation: 'Self-reliance emphasizes harnessing domestic creativity, industry, and farming for national economic resilience.',
      },
      {
        id: '10-1-3-q7',
        question: 'Why was the National Youth Service Corps (NYSC) introduced in Nigeria in 1973?',
        options: [
          'To replace secondary schools',
          'To foster post-civil-war national reconciliation, cross-cultural understanding, and youth integration across states',
          'To collect federal income taxes',
          'To organize political rallies',
        ],
        correctIndex: 1,
        explanation: 'Deploying graduates outside their home states promotes mutual respect, national unity, and community development.',
      },
      {
        id: '10-1-3-q8',
        question: 'What is the exact official motto inscribed on the scroll beneath Nigeria’s Coat of Arms?',
        options: [
          '"Peace, Unity and Justice"',
          '"Unity and Faith, Peace and Progress"',
          '"Truth, Freedom and Democracy"',
          '"Forward Ever, Backward Never"',
        ],
        correctIndex: 1,
        explanation: 'The Coat of Arms motto reads "Unity and Faith, Peace and Progress."',
      },
    ],
  },
  {
    topicId: '10-1-4',
    readMinutes: 11,
    diagramId: 'arms-checks-explorer',
    definitions: [
      {
        term: 'Constitution',
        definition:
          'The fundamental supreme body of written or unwritten laws, customs, and principles establishing how a state is governed, distributing powers among government organs, and guaranteeing citizens’ fundamental rights.',
      },
      {
        term: 'Supremacy of the Constitution (Section 1(1) & 1(3))',
        definition:
          'The constitutional rule that the Constitution stands above President, Parliament, Governors, and citizens alike—and if ANY other law is inconsistent with the Constitution, that other law is void to the extent of its inconsistency.',
      },
      {
        term: 'Constitutionalism',
        definition:
          'Limited government in practice—meaning rulers obey the boundaries, procedures, and rights written in the Constitution rather than ruling arbitrarily by personal whim.',
      },
    ],
    bigIdea:
      'Imagine playing a Champions League match where the referee makes up new rules every 5 minutes to help his favourite team—nobody would trust the match! A Constitution is the supreme rulebook written BEFORE the political match begins. Even the President cannot tear out a page; Nigeria’s 1999 Constitution is written, rigid (requires tough 2/3 & state-assembly votes to amend), federal (power shared between Abuja, 36 States & 774 LGAs), and presidential.',
    sections: [
      {
        title: '1. Classifications & Features of Constitutions',
        paragraphs: [
          'Distinguish constitutional types along four key dimensions tested across WAEC/JAMB:',
        ],
        table: {
          headers: ['Classification Pair', 'Definition & Real Country Example', 'Key Strength / Weakness'],
          rows: [
            ['Written vs Unwritten', 'Written: codified in one single formal document (Nigeria, USA). Unwritten: spread across statutes, Magna Carta, court rulings & conventions (United Kingdom)', 'Written offers high clarity & citizen protection; unwritten adapts fast without formal referendums'],
            ['Rigid vs Flexible', 'Rigid: needs special complex amendment rules (Sec. 9 Nigeria: 2/3 of Senate + Reps + 2/3 of 36 State Houses!). Flexible: amended like ordinary laws by simple majority (UK, New Zealand)', 'Rigid prevents hasty selfish tampering by ruling parties, though slower to reform'],
            ['Federal vs Unitary vs Confederal', 'Federal: constitutional division into Exclusive, Concurrent & Residual lists (Nigeria, USA). Unitary: all power sits in one central capital (UK, Ghana). Confederal: loose alliance of sovereign states (AU/ECOWAS style)', 'Federalism balances unity with regional diversity in large multi-ethnic states like Nigeria'],
            ['Presidential vs Parliamentary', 'Presidential: clear separation—President is both Head of State & Head of Government (Nigeria 1979/1999). Parliamentary: fused executive/legislature—Prime Minister + Ceremonial President/Monarch (Nigeria 1963 First Republic, UK)', 'Presidential avoids frequent cabinet collapses; Parliamentary improves daily legislative accountability'],
          ],
        },
      },
      {
        title: '2. Evolution of Nigerian Constitutions (1922–1999 Snapshot)',
        paragraphs: [
          'Know the defining milestone introduced by each pre- and post-independence Nigerian constitution:',
        ],
        bullets: [
          {
            label: 'Colonial Era Highlights (Clifford 1922 → Richards 1946 → Macpherson 1951 → Lyttelton 1954)',
            detail: 'Clifford (1922): introduced elective principle (4 seats: 3 Lagos, 1 Calabar) + sparked NNDP; Richards (1946): divided Nigeria into 3 Regions (North, West, East); Macpherson (1951): wider consultation; Lyttelton (1954): formally established true FEDERALISM in Nigeria!',
          },
          {
            label: 'Independence (1960) & Republican (1963) Constitutions',
            detail: '1960 Independence kept Queen Elizabeth II as Ceremonial Head of State (Prime Minister Tafawa Balewa); 1963 Republican Constitution replaced Queen with Nigerian President Nnamdi Azikiwe and abolished Privy Council appeals in favour of Nigeria’s Supreme Court.',
          },
          {
            label: '1979 & 1999 Presidential Constitutions',
            detail: 'Switched Nigeria from British parliamentary model to American-style EXECUTIVE PRESIDENTIAL system, introducing Federal Character Commission and unified local government system.',
          },
        ],
      },
      {
        title: '3. Exclusive vs Concurrent vs Residual Lists (Who Legislates What?)',
        paragraphs: [
          'Explore the interactive simulator above and lock down Nigeria’s three legislative power lists under the 1999 Constitution:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Whose Law Wins When Federal & State Clash on Concurrent List?',
          body: '• EXCLUSIVE List (68 items — Federal NASS ONLY): Currency, Defence, Foreign Affairs, Immigration, Customs, Aviation, Police, Oil Mining.\n• CONCURRENT List (Federal + State): University/Post-primary education, Electricity, Taxes, Agriculture. RULE (Sec. 4(5)): If a valid Federal Act conflicts with a State Law on a Concurrent item, the FEDERAL LAW PREVAILS ("covering the field")!\n• RESIDUAL List (States ONLY): Chieftaincy matters, local markets, primary sanitation—items omitted from Exclusive & Concurrent lists!',
        },
      },
    ],
    examTraps: [
      'A country having an "Unwritten Constitution" (like Britain) does NOT mean it has zero written laws—it means its constitutional rules are not compiled into ONE single codified booklet.',
      'The 1954 LYTTELTON Constitution—not Richards 1946—formally established true federalism in Nigeria with clear federal/regional power division.',
      'Amending ordinary sections of Nigeria’s 1999 Constitution (Section 9) requires TWO-THIRDS (2/3) majority in BOTH NASS chambers PLUS approval by resolutions of at least 24 out of 36 State Houses of Assembly (2/3)—creation of states or amending Sec. 9/Chapter IV requires FOUR-FIFTHS (4/5)!',
    ],
    recap: [
      'A constitution is the supreme fundamental law defining state institutions, powers, and citizen rights.',
      'Nigeria’s 1999 Constitution is written, rigid, federal, and presidential, proclaiming constitutional supremacy under Section 1.',
      'Key historical landmarks: Clifford 1922 (elective principle), Lyttelton 1954 (federalism), 1963 (Republic/Supreme Court), 1979/1999 (Presidential).',
      'Federal laws override conflicting State laws on the Concurrent List; residual unlisted matters belong to States.',
    ],
    quiz: [
      {
        id: '10-1-4-q1',
        question: 'Which pre-independence constitution formally introduced true FEDERALISM into Nigeria by dividing powers clearly between the centre and the three regions?',
        options: [
          'Clifford Constitution (1922)',
          'Richards Constitution (1946)',
          'Macpherson Constitution (1951)',
          'Lyttelton Constitution (1954)',
        ],
        correctIndex: 3,
        explanation: 'The 1954 Lyttelton Constitution established Nigeria’s federal structure with Exclusive, Concurrent, and Residual lists.',
      },
      {
        id: '10-1-4-q2',
        question: 'Under Section 1(3) of Nigeria’s 1999 Constitution, what happens if an Act passed by the National Assembly contradicts a clear provision of the Constitution?',
        options: [
          'The Constitution automatically changes to match the Act',
          'That inconsistent Act is null and void to the extent of its inconsistency',
          'Both laws operate side by side',
          'Only the President decides which applies',
        ],
        correctIndex: 1,
        explanation: 'Constitutional supremacy renders any conflicting statute void ("ultra vires" the Constitution).',
      },
      {
        id: '10-1-4-q3',
        question: 'Why is Nigeria’s 1999 Constitution classified as "rigid"?',
        options: [
          'It forbids elections',
          'Its amendment under Section 9 requires an extraordinary special procedure (2/3 of NASS + 2/3 of State Houses of Assembly) rather than a simple legislative majority',
          'It was carved on stone tablets',
          'Only the armed forces can read it',
        ],
        correctIndex: 1,
        explanation: 'Rigidity describes special, harder-than-ordinary amendment rules protecting core constitutional provisions from hasty change.',
      },
      {
        id: '10-1-4-q4',
        question: 'Which item belongs strictly to Nigeria’s EXCLUSIVE Legislative List (Federal Government only)?',
        options: [
          'Chieftaincy affairs',
          'Currency, national defence, and foreign affairs',
          'Secondary school management',
          'Local market sanitation',
        ],
        correctIndex: 1,
        explanation: 'National currency, defence, immigration, customs, and foreign policy sit solely on the Exclusive Legislative List.',
      },
      {
        id: '10-1-4-q5',
        question: 'If a Nigerian State House of Assembly and the National Assembly both pass laws on a Concurrent List subject (e.g., higher education) and their provisions conflict, which law prevails?',
        options: [
          'The State law prevails',
          'The Federal National Assembly Act prevails, making the conflicting State portion void',
          'Whichever law was passed later wins',
          'Neither applies until citizens vote in a referendum',
        ],
        correctIndex: 1,
        explanation: 'Under Section 4(5) ("doctrine of covering the field"), Federal law overrides conflicting State law on Concurrent items.',
      },
      {
        id: '10-1-4-q6',
        question: 'Which milestone was achieved by the 1963 Republican Constitution of Nigeria?',
        options: [
          'Introduction of the elective principle for Lagos and Calabar',
          'Removal of the British Queen as Nigeria’s Head of State, replacement by an indigenous President, and making Nigeria’s Supreme Court the final court of appeal',
          'Switch to the American presidential executive model',
          'Creation of 36 states',
        ],
        correctIndex: 1,
        explanation: 'In 1963 Nigeria became a Republic within the Commonwealth, ending Privy Council appeals to London.',
      },
      {
        id: '10-1-4-q7',
        question: 'What does "constitutionalism" mean in civic governance?',
        options: [
          'Printing free constitution booklets for tourists',
          'Governance strictly limited by and conducted according to constitutional law and citizen rights rather than rulers’ arbitrary wishes',
          'Allowing a president unlimited emergency rule',
          'Eliminating all opposition political parties',
        ],
        correctIndex: 1,
        explanation: 'A nation can have a paper constitution yet lack constitutionalism if leaders ignore legal limits; constitutionalism means rule-bound limited government.',
      },
      {
        id: '10-1-4-q8',
        question: 'Why does the United Kingdom’s constitutional system count as "unwritten"?',
        options: [
          'Britain has no laws at all',
          'Its constitutional rules are scattered across multiple statutes, judicial decisions, historic charters (Magna Carta), and conventions rather than one single codified document',
          'British citizens memorize laws orally only',
          'Parliament cannot pass written Acts',
        ],
        correctIndex: 1,
        explanation: 'An unwritten constitution contains many written statutes and charters, simply uncollected in one single supreme codified text.',
      },
    ],
  },
];
