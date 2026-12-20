import { TopicLesson } from './types';

export const CIVIC_SS2: TopicLesson[] = [
  {
    topicId: '10-2-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Democracy (Greek: Demos + Kratos = "Rule by the People")',
        definition:
          'A system of government in which supreme political sovereignty resides in the people—defined famously by Abraham Lincoln as "government of the people, by the people, for the people"—exercised through free periodic elections, majority rule, and protected minority rights.',
      },
      {
        term: 'Direct vs Indirect (Representative) Democracy',
        definition:
          'Direct democracy (ancient Athens, modern Swiss referendums) allows citizens to gather or vote directly on every law; Indirect / Representative democracy elects deputies (Senators, MPs, Presidents) to make laws and govern on citizens’ behalf.',
      },
      {
        term: 'Capitalist / Liberal Democracy',
        definition:
          'Representative democracy paired with private property ownership, free market enterprise, multi-party competition, independent courts, and broad civil liberties.',
      },
    ],
    bigIdea:
      'Think democracy just means "51% of voters can bully the other 49%"? Wrong! If 51% voted to jail the minority or silence critics, that wouldn’t be democracy—it would be MOBOCRACY (tyranny of the majority)! Real democracy pairs MAJORITY RULE in elections with CONSTITUTIONAL PROTECTION of minority rights, opposition parties, free press, and peaceful power transfer when incumbents lose.',
    sections: [
      {
        title: '1. Core Pillars & Characteristics of Genuine Democracy',
        paragraphs: [
          'Distinguish true constitutional democracy from sham "rubber-stamp" elections using these essential criteria:',
        ],
        table: {
          headers: ['Democratic Pillar', 'How It Works in Practice', 'What Happens If Missing'],
          rows: [
            ['Popular Sovereignty & Periodic Elections', 'Free, fair, secret-ballot elections held on fixed constitutional schedules (e.g., every 4 years in Nigeria/USA)', 'Leaders cling to power indefinitely via sit-tight dictatorships'],
            ['Majority Rule WITH Minority Rights', 'Winning coalition governs, yet religious/ethnic/political minorities retain full equal constitutional protection', 'Oppression of minority regions, sparking rebellion or secession'],
            ['Multi-Party System & Credible Opposition', 'Citizens hold genuine alternative choices; opposition parties criticize policies openly without arrest', 'One-party authoritarian monopoly masquerading as elections'],
            ['Independent Judiciary & Press Freedom', 'Unbiased judges annul rigged polls or illegal decrees; investigative media expose government corruption', 'Citizens cannot check executive abuse or verify election results'],
            ['Accountability & Peaceful Handover', 'Elected officials answer to voters and step down gracefully when defeated at the ballot box', 'Violence, coups, or civil conflict over disputed succession'],
          ],
        },
      },
      {
        title: '2. Direct vs Representative Democracy & Popular Participation',
        paragraphs: [
          'Why did modern countries switch from ancient Athenian direct assemblies to representative parliaments—and how do citizens still participate daily?',
        ],
        bullets: [
          {
            label: 'Why Representative Democracy Replaced Direct Assemblies',
            detail: 'Modern populations run into tens/hundreds of millions (impossible to fit in one village square!), issues like tax law require full-time specialists, and rapid crisis decisions demand elected executives.',
          },
          {
            label: 'Direct Tools Still Used Today',
            detail: '1) Referendum / Plebiscite (citizens vote Yes/No on constitutional changes or secession); 2) Recall (constituents petitioning to remove an underperforming legislator before term ends — Sec. 69/110 Nigeria); 3) Town-hall petitions.',
          },
          {
            label: 'Political Apathy — Democracy’s Quiet Killer',
            detail: 'Voter apathy (refusal to register, vote, or join civic life due to vote-rigging disillusionment, violence fear, or illiteracy) lets corrupt minorities capture power cheaply!',
          },
        ],
      },
      {
        title: '3. Watch Out for Athenian "Direct Democracy" Exclusions!',
        paragraphs: [
          'Notice one historical caveat examiners love asking about Ancient Athens:',
        ],
        callout: {
          kind: 'example',
          title: 'Who Could Vote in Ancient Athenian Direct Democracy?',
          body: 'Ancient Athens invented direct assembly democracy (~5th century BC), yet suffrage was NOT universal: ONLY free adult native Athenian MEN participated—women, enslaved persons, and resident foreigners (metics) were completely excluded! Modern universal adult suffrage (men and women ≥18) is vastly broader.',
        },
      },
    ],
    examTraps: [
      'True democracy requires BOTH majority rule AND minority-rights protection—majority rule without minority rights degenerates into "tyranny of the majority."',
      'Recall (removing an elected lawmaker mid-term via constituency petition, e.g., Sections 69 & 110 of Nigeria’s 1999 Constitution) and Referendum are remnants of DIRECT democracy inside a representative system.',
      'Abraham Lincoln delivered the famous "government of the people, by the people, for the people" definition in the 1863 Gettysburg Address.',
    ],
    recap: [
      'Democracy vests sovereign authority in the people ("demos + kratos").',
      'Direct democracy uses citizen assemblies/referendums; representative democracy uses elected deputies across periodic free elections.',
      'Core pillars include universal adult suffrage, multi-party choice, rule of law, press freedom, minority protection, and accountability.',
      'Political apathy weakens democracy by surrendering power to unqualified or corrupt cliques.',
    ],
    quiz: [
      {
        id: '10-2-0-q1',
        question: 'Who coined the classic definition of democracy as "government of the people, by the people, for the people"?',
        options: [
          'Baron de Montesquieu',
          'Abraham Lincoln (1863 Gettysburg Address)',
          'A.V. Dicey',
          'Thomas Hobbes',
        ],
        correctIndex: 1,
        explanation: 'US President Abraham Lincoln defined democracy memorably at Gettysburg in 1863.',
      },
      {
        id: '10-2-0-q2',
        question: 'Which civic tool in a modern representative democracy lets voters in a constituency remove an underperforming legislator before their term expires (e.g., Section 69 of Nigeria’s Constitution)?',
        options: ['Impeachment by judges', 'Recall', 'Coup d’état', 'Gerrymandering'],
        correctIndex: 1,
        explanation: 'Recall allows registered voters in a constituency (over 50% petition + INEC verification referendum) to withdraw a sitting representative’s mandate.',
      },
      {
        id: '10-2-0-q3',
        question: 'Why did modern nation-states adopt Indirect (Representative) Democracy instead of the pure direct city-assembly model of ancient Athens?',
        options: [
          'Citizens hate voting',
          'Large modern populations, vast territory, and complex technical legislation make gathering every citizen daily impracticable',
          'Kings prohibited parliaments',
          'Modern citizens cannot read ballots',
        ],
        correctIndex: 1,
        explanation: 'Millions of citizens spread across entire countries require elected full-time representatives to deliberate and legislate.',
      },
      {
        id: '10-2-0-q4',
        question: 'What distinguishes constitutional democracy from "tyranny of the majority"?',
        options: [
          'Majority leaders cancel all future elections',
          'Majority winners govern within constitutional limits while minority ethnic, religious, and opposition rights remain strictly protected',
          'Only one political party exists',
          'Judges obey campaign donors',
        ],
        correctIndex: 1,
        explanation: 'Protecting civil liberties and minority dignity prevents 51% from stripping fundamental rights from 49%.',
      },
      {
        id: '10-2-0-q5',
        question: 'What is "political apathy" and why is it dangerous in a democracy?',
        options: [
          'Holding two elections per year',
          'Citizens’ indifference and refusal to register, vote, or monitor governance—enabling corrupt minorities to win power easily',
          'Forming opposition coalitions',
          'Respecting the national anthem',
        ],
        correctIndex: 1,
        explanation: 'When honest citizens stay home on election day, mediocre or corrupt candidates capture office with tiny vote shares.',
      },
      {
        id: '10-2-0-q6',
        question: 'Which two ancient Greek root words combine to form "democracy"?',
        options: [
          'Polis (city) + Logos (word)',
          'Demos (the people) + Kratos (power/rule)',
          'Ethnos (tribe) + Nomos (law)',
          'Rex (king) + Civitas (state)',
        ],
        correctIndex: 1,
        explanation: 'Demos ("people") + Kratos ("power/authority") literally means rule by the people.',
      },
      {
        id: '10-2-0-q7',
        question: 'Which type of direct democratic vote asks the entire electorate to approve or reject a specific constitutional amendment or territorial decision (Yes/No)?',
        options: ['Bye-election', 'Referendum (or Plebiscite)', 'Primary election', 'Electoral college'],
        correctIndex: 1,
        explanation: 'A referendum submits a concrete legal/constitutional question directly to voters for a binding or advisory Yes/No verdict.',
      },
      {
        id: '10-2-0-q8',
        question: 'Which condition is essential for press freedom to strengthen democracy?',
        options: [
          'Journalists must publish only government-written speeches',
          'Media outlets can investigate corruption, inform voters objectively, and criticize public officials without arbitrary censorship or arrest',
          'Only state television may operate',
          'Newspapers are barred from covering courts',
        ],
        correctIndex: 1,
        explanation: 'Often called the "Fourth Estate," an independent press keeps citizens informed and holds officials accountable.',
      },
    ],
  },
  {
    topicId: '10-2-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Rule of Law (A.V. Dicey, 1885)',
        definition:
          'The constitutional principle that absolute supremacy of regular law governs every person and authority—meaning nobody is above the law and nobody can be punished arbitrarily without a proven breach in an ordinary court.',
      },
      {
        term: 'Dicey’s Three Pillars of the Rule of Law',
        definition:
          '(1) Supremacy of Regular Law over arbitrary power (no detention or punishment without explicit statutory crime proven in court); (2) Equality Before the Law (ministers and farmers stand before identical ordinary courts); (3) Predominance of Legal Spirit (rights protected through enforceable court remedies, not empty paper slogans).',
      },
      {
        term: 'Writ of Habeas Corpus',
        definition:
          'Latin: "You shall have the body"—a judicial court order commanding police or jailers to physically bring a detained person before a judge immediately to justify lawful grounds for detention or release them.',
      },
    ],
    bigIdea:
      'Compare "Rule OF Law" with "Rule BY Law": A military dictator can pass a crazy decree saying "Anyone who criticizes me gets jailed without trial!"—that’s rule BY decree, NOT the Rule of Law! Under A.V. Dicey’s genuine Rule of Law, the law sits higher than the Governor’s convoy and the President’s pen: even police must get a court warrant, obey court orders, and face the same criminal code as an ordinary citizen.',
    sections: [
      {
        title: '1. Prof. A.V. Dicey’s Three Principles & Essential Safeguards',
        paragraphs: [
          'In his 1885 classic "Introduction to the Study of the Law of the Constitution," British jurist Albert Venn Dicey laid out three core pillars tested in virtually every Civic/Government paper:',
        ],
        table: {
          headers: ['Dicey’s Pillar', 'Core Meaning', 'Practical Civic Safeguard'],
          rows: [
            ['1. Supremacy of Regular Law (No Arbitrary Power)', 'Citizens can ONLY be punished for a clear, pre-existing breach of law proven before an ordinary open court—never retrospective punishment ("ex post facto" ban, Sec. 36(8))', 'No secret arrest without charge; suspects informed of offence in language understood; bail within 24/48 hrs'],
            ['2. Equality Before the Law', 'All citizens—Presidents, Generals, billionaires, street vendors—are equally subject to the same ordinary laws administered by ordinary courts', 'Police/ministers have no private secret courts shielding misconduct from ordinary liability'],
            ['3. Rights Grounded in Enforceable Remedies (Spirit of Law)', 'Constitutional rights are meaningful ONLY when courts possess effective power (Habeas Corpus, Mandamus, Injunction) to enforce them swiftly', 'Legal Aid Council helps indigent accused get lawyers; judges enjoy tenure security'],
          ],
        },
      },
      {
        title: '2. Legitimate Exceptions / Limitations to the Rule of Law',
        paragraphs: [
          'Wait—does "Equality Before the Law" mean the sitting President gets arrested by a traffic warden on his way to the UN? Know the strict legal exceptions:',
        ],
        bullets: [
          {
            label: 'Executive Constitutional Immunity (Section 308, 1999 Constitution)',
            detail: 'While IN OFFICE ONLY, Nigeria’s President, Vice-President, Governors, and Deputy Governors cannot be arrested, sued civilly, or prosecuted criminally—to protect state administration from vexatious lawsuits. Note: Immunity ends the second they leave office (and never blocks investigation or legislative impeachment!).',
          },
          {
            label: 'Diplomatic Immunity & Parliamentary Privilege',
            detail: 'Foreign ambassadors/diplomats enjoy immunity under the Vienna Convention (host country can only declare them "persona non grata" and expel them). Legislators enjoy free-speech immunity for debates spoken ON THE FLOOR of Parliament.',
          },
          {
            label: 'Judicial Immunity, Delegated Legislation & State of Emergency',
            detail: 'Judges cannot be sued for honest rulings made in court; Special Tribunals (e.g., Code of Conduct, Election Petition Tribunals) handle specialized cases; Armed Forces face Courts-Martial; States of Emergency allow curfews.',
          },
        ],
      },
      {
        title: '3. Watch Out for Section 308 & Habeas Corpus!',
        paragraphs: [
          'Master these two high-frequency Civic Exam traps:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'What Section 308 Immunity Does NOT Cover!',
          body: '• Section 308 shields the President, VP, Governor, and Deputy Governor ONLY while serving—NOT lawmakers (Senators/Reps can be arrested/prosecuted anytime outside legislative floor privilege!), NOT Local Government Chairmen, and NOT ex-Governors after leaving office!\n• Also, Section 308 does NOT ban EFCC/police from INVESTIGATING a sitting Governor—only from arresting or filing criminal charges against him in court until tenure ends (Supreme Court ruling in Fawehinmi v. IGP)!',
        },
      },
    ],
    examTraps: [
      'A.V. Dicey formulated the classic three-part exposition of the Rule of Law in 1885 (NOT Montesquieu—Montesquieu formulated Separation of Powers!).',
      'Nigeria’s Section 308 Immunity applies strictly to FOUR office-holders while in office: President, Vice-President, State Governor, and Deputy Governor—NEVER to Senators, Ministers, or Commissioners.',
      'Retroactive (ex post facto) criminal legislation—punishing an act that was legal when committed—directly violates Dicey’s first principle and Section 36(8) of the 1999 Constitution.',
    ],
    recap: [
      'A.V. Dicey’s Rule of Law stands on supremacy of regular law, equality before the law, and enforceable judicial protection of rights.',
      'Habeas corpus protects citizens against unlawful secret or prolonged detention without trial.',
      'Key exceptions include Section 308 executive immunity (President/VP/Governor/Deputy while in office), diplomatic immunity, parliamentary privilege, judicial immunity, and emergency powers.',
      'Judicial independence and press freedom are essential conditions allowing the Rule of Law to survive.',
    ],
    quiz: [
      {
        id: '10-2-1-q1',
        question: 'Which constitutional scholar popularized the classic three-pillar definition of the "Rule of Law" in 1885?',
        options: ['Baron de Montesquieu', 'Prof. A.V. Dicey', 'Jean-Jacques Rousseau', 'Karl Marx'],
        correctIndex: 1,
        explanation: 'British jurist Albert Venn Dicey set out Supremacy of Law, Equality Before the Law, and Rights through Legal Remedies.',
      },
      {
        id: '10-2-1-q2',
        question: 'Which legal writ orders police or prison authorities to bring an arrested detainee immediately before a judge to test whether detention is lawful?',
        options: ['Writ of Certiorari', 'Writ of Habeas Corpus', 'Writ of Quo Warranto', 'Executive Order'],
        correctIndex: 1,
        explanation: 'Habeas corpus ("you shall have the body") prevents arbitrary secret detention without judicial scrutiny.',
      },
      {
        id: '10-2-1-q3',
        question: 'Under Section 308 of Nigeria’s 1999 Constitution, which set of officials enjoys temporary immunity from arrest and court prosecution ONLY while in office?',
        options: [
          'Senators, Ministers, and Local Government Chairmen',
          'President, Vice-President, State Governors, and Deputy Governors',
          'Only Supreme Court Justices',
          'All Civil Servants above Grade Level 12',
        ],
        correctIndex: 1,
        explanation: 'Section 308(3) grants temporary immunity exclusively to the President, Vice-President, Governors, and Deputy Governors during their tenure.',
      },
      {
        id: '10-2-1-q4',
        question: 'If Parliament passes a new criminal law today making an activity punishable that was completely legal two years ago when a citizen did it, which principle of the Rule of Law is violated?',
        options: [
          'Diplomatic immunity',
          'Ban on retroactive / ex post facto criminal punishment (Supremacy of known regular law)',
          'Parliamentary privilege',
          'Delegated legislation',
        ],
        correctIndex: 1,
        explanation: 'People can only be convicted for acts clearly prohibited by law AT THE TIME the act occurred (Sec. 36(8) Nigerian Constitution).',
      },
      {
        id: '10-2-1-q5',
        question: 'How does host Nigeria legally handle a foreign ambassador caught committing a serious criminal offence while covered by Vienna Convention Diplomatic Immunity?',
        options: [
          'Detain them indefinitely without bail',
          'Declare the diplomat "persona non grata" and expel them back to their home country',
          'Try them in a magistrate court immediately',
          'Revoke the Rule of Law nationwide',
        ],
        correctIndex: 1,
        explanation: 'Diplomatic immunity shields envoys from local arrest; the host state cancels accreditation ("persona non grata") and demands recall/expulsion.',
      },
      {
        id: '10-2-1-q6',
        question: 'Which statement accurately describes Dicey’s second pillar: "Equality Before the Law"?',
        options: [
          'Every citizen earns the exact same salary',
          'All persons—rich, poor, rulers, and ordinary citizens—are subject to the same ordinary laws and courts without aristocratic privilege',
          'Ministers never pay traffic fines',
          'Every accused person receives the identical sentence regardless of crime',
        ],
        correctIndex: 1,
        explanation: 'Equality before the law means equal subjection to ordinary law and equal protection—not equal wealth or identical penalties for unrelated crimes.',
      },
      {
        id: '10-2-1-q7',
        question: 'Why does Judicial Independence form an indispensable foundation for the Rule of Law?',
        options: [
          'It allows judges to run in political party campaigns',
          'Unbiased judges free from executive intimidation can strike down unlawful arrests and unconstitutional statutes fearlessly',
          'Judges can write new criminal budgets',
          'It removes the need for lawyers',
        ],
        correctIndex: 1,
        explanation: 'If Presidents could fire or starve judges who rule against them, citizens would have zero practical protection against abuse.',
      },
      {
        id: '10-2-1-q8',
        question: 'Does Section 308 constitutional immunity stop police or anti-graft agencies from INVESTIGATING a sitting State Governor accused of fraud?',
        options: [
          'Yes—not even a witness may be interviewed',
          'No—investigation is lawful while in office, though actual arrest and court prosecution wait until the Governor’s tenure ends',
          'Yes—the Constitution permanently erases any offence committed in office',
          'Only the United Nations may investigate',
        ],
        correctIndex: 1,
        explanation: 'Nigeria’s Supreme Court held (Fawehinmi v. IGP) that police may investigate a sitting executive so evidence isn’t lost before tenure expires.',
      },
    ],
  },
  {
    topicId: '10-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Political Party',
        definition:
          'An organized association of citizens sharing similar political ideology and policy programmes (manifesto) formed legally for the primary purpose of contesting elections, winning governmental power, and running the state.',
      },
      {
        term: 'Manifesto',
        definition:
          'A public written declaration issued by a political party or candidate detailing its concrete pledges, economic policies, and governance programme if elected into office.',
      },
      {
        term: 'Party Systems (Zero, One, Two & Multi-Party)',
        definition:
          'Zero-party (no parties; individuals contest personally); One-party (single legal party monopolizes power); Two-party (two major parties dominate alternation of power, e.g., USA/SDP-NRC); Multi-party (three or more registered parties legally compete, e.g., Nigeria’s current system).',
      },
    ],
    bigIdea:
      'People often mix up a Political Party and a Pressure Group (like NLC Labour Union, ASUU, or NBA Lawyers)! Here is the one-second rule: BOTH organize citizens to shape public decisions, BUT a Pressure Group only wants to INFLUENCE government policy from outside (strike, lobby, protest), whereas a Political Party directly fields candidates on ballots to CAPTURE AND RUN government power!',
    sections: [
      {
        title: '1. Functions of Political Parties & Comparison with Pressure Groups',
        paragraphs: [
          'Understand why competitive political parties are called the lifeblood of modern representative democracy:',
        ],
        table: {
          headers: ['Key Role / Function', 'How Political Parties Perform It', 'Contrast with Pressure Groups'],
          rows: [
            ['Contesting Elections & Governing', 'Screen aspirants via primaries, submit candidate lists to INEC, form Cabinet & execute manifesto if victorious', 'Pressure groups (NLC, NMA, NBA) do NOT field candidates to form government'],
            ['Political Education & Mobilization', 'Organize rallies, town halls, and TV debates explaining national budgets, voter registration, and policies', 'Pressure groups educate mainly around one narrow sector (wages, doctors, human rights)'],
            ['Recruiting & Training Leaders', 'Groom youth leaders, councillors, governors, and legislators through party structures', 'Pressure groups build union/professional advocacy leaders'],
            ['Constructive Opposition ("Shadow Government")', 'Defeated parties critique ruling-party waste, propose alternative budgets, and wait peacefully for next ballot', 'Pressure groups petition whoever is in power regardless of party label'],
            ['National Integration', 'Federal laws (Sec. 222–223 Nigeria) require parties to reflect national spread (no single-tribe/religion restriction!)', 'Sectional pressure groups may legitimately represent one trade or ethnic/regional interest'],
          ],
        },
      },
      {
        title: '2. Comparing Party Systems (One vs Two vs Multi-Party)',
        paragraphs: [
          'Compare advantages and dangers of each party structure studied across WAEC Civic & Government:',
        ],
        bullets: [
          {
            label: 'One-Party System (e.g., China CCP, historical post-colonial Africa)',
            detail: 'Pros: Rapid unified decisions without opposition gridlock; lower campaign waste. Cons: Breeds dictatorship, suppresses dissent, encourages corruption, zero voter choice.',
          },
          {
            label: 'Two-Party System (e.g., USA Democrats/Republicans; Nigeria’s 1992–93 Babangida SDP vs NRC)',
            detail: 'Pros: Clear choice between ruling party & credible alternative; stable majority governments (rare weak coalitions); smooth accountability. Cons: Narrows ideological choice; risks sharp polarized "us vs them" division.',
          },
          {
            label: 'Multi-Party System (e.g., Nigeria’s current Fourth Republic: APC, PDP, LP, NNPP, etc.)',
            detail: 'Pros: Reflects rich ethnic, regional & ideological diversity; protects minorities; discourages authoritarian dominance. Cons: Risk of hung parliaments, unstable fragile coalitions, high ballot complexity/cost.',
          },
        ],
      },
      {
        title: '3. Constitutional Rules Governing Nigerian Parties (Sections 221–229)',
        paragraphs: [
          'Remember how Nigeria’s 1999 Constitution explicitly guards against tribal/violent party militias:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Strict Constitutional Bans on Political Parties in Nigeria!',
          body: '• NO Tribal/Religious Exclusivity (Sec. 222): A party’s name, symbol, motto, and headquarters (must be in FCT Abuja!) cannot have ethnic, religious, or sectional connotations; membership must be open to ALL Nigerians.\n• NO Quasi-Military Youth Wings / Thugs (Sec. 227): Parties are strictly barred from maintaining armed militias or violent vigilante wings.\n• NO Anonymous/Foreign Funding (Sec. 225): Parties cannot hold funds outside Nigeria and must publish audited accounts to INEC!',
        },
      },
    ],
    examTraps: [
      'A Manifesto is a party’s official written policy pledge to voters—NOT the country’s Constitution!',
      'Nigeria does NOT operate a two-party system right now (that was strictly 1992–1993 SDP/NRC under Babangida); Nigeria currently operates a MULTI-PARTY system regulated by INEC.',
      'Carpet-crossing (defection from the party that sponsored a legislator to another party before term ends) causes automatic seat loss under Sections 68(1)(g) & 109(1)(g) UNLESS there is a genuine division/merger in the original party!',
    ],
    recap: [
      'Political parties are organized groups seeking constitutional governmental power through elections and manifestos.',
      'Unlike pressure groups that lobby from outside, parties nominate candidates and form governments or official opposition.',
      'One-party risks tyranny; two-party ensures clear accountability; multi-party reflects broad diversity (used in Nigeria today).',
      'Nigeria’s Constitution requires national character, Abuja headquarters, open membership, financial transparency, and bans party militias.',
    ],
    quiz: [
      {
        id: '10-2-2-q1',
        question: 'What is the fundamental distinction between a Political Party and a Pressure Group (e.g., Nigeria Labour Congress)?',
        options: [
          'Pressure groups hold national elections while parties hold strikes',
          'Political parties contest elections directly to capture and exercise governmental power, whereas pressure groups seek to influence policy from outside government',
          'Political parties ban citizens from voting',
          'Pressure groups always write national constitutions',
        ],
        correctIndex: 1,
        explanation: 'Capturing governmental power via ballots defines political parties; influencing officeholders defines pressure groups.',
      },
      {
        id: '10-2-2-q2',
        question: 'What is a political party’s "manifesto"?',
        options: [
          'Its secret military training manual',
          'A published statement of the party’s ideology, programmes, and policy promises if elected',
          'The voter register compiled by INEC',
          'The judicial oath sworn by Supreme Court justices',
        ],
        correctIndex: 1,
        explanation: 'Voters judge competing parties using their manifestos—concrete policy commitments on economy, education, health, and security.',
      },
      {
        id: '10-2-2-q3',
        question: 'Under Section 222 of the 1999 Constitution, where must every registered Nigerian political party locate its national headquarters?',
        options: [
          'In the party founder’s home village',
          'In Lagos',
          'In the Federal Capital Territory, Abuja',
          'In any state capital of choice',
        ],
        correctIndex: 2,
        explanation: 'Section 222(f) requires every Nigerian political party’s headquarters to sit in Abuja to reinforce national unity.',
      },
      {
        id: '10-2-2-q4',
        question: 'Which Nigerian constitutional ban directly targets political thuggery and party militias (Section 227)?',
        options: [
          'Ban on television adverts',
          'Prohibition on any association retaining, organizing, training, or equipping quasi-military groups or violent wings',
          'Ban on youth voting at age 18',
          'Prohibition on party rallies',
        ],
        correctIndex: 1,
        explanation: 'Section 227 forbids parties from maintaining armed thugs or military-style coercion squads.',
      },
      {
        id: '10-2-2-q5',
        question: 'What is a major advantage of a Two-Party System compared to a fragmented Multi-Party System?',
        options: [
          'Total ban on criticism',
          'Voters face a clear choice between an incumbent government and a single strong alternative, producing stable legislative majorities without fragile coalitions',
          'Zero campaign spending',
          'Only one ethnic region can contest',
        ],
        correctIndex: 1,
        explanation: 'Two-party systems clarify accountability (one clear winner governs, one clear loser forms shadow opposition).',
      },
      {
        id: '10-2-2-q6',
        question: 'What is a primary danger of a One-Party System?',
        options: [
          'Too many presidential candidates on the ballot',
          'Suppression of political dissent, lack of voter choice, and drift into authoritarian dictatorship',
          'Frequent unstable coalition collapses',
          'Excessive opposition filibusters',
        ],
        correctIndex: 1,
        explanation: 'Without legal competition, a single ruling party easily silences critics and ignores voter grievances.',
      },
      {
        id: '10-2-2-q7',
        question: 'How do political parties promote national unity in a diverse country like Nigeria?',
        options: [
          'By restricting party symbols to one tribe',
          'By uniting citizens from diverse ethnic, religious, and state backgrounds around shared national policies and Abuja-centred leadership',
          'By abolishing state governors',
          'By banning cross-state campaigns',
        ],
        correctIndex: 1,
        explanation: 'Section 222–223 compel Nigerian parties to reflect federal character in national executive committees and open membership.',
      },
      {
        id: '10-2-2-q8',
        question: 'Under Section 68(1)(g) of the 1999 Constitution, what generally happens if a sitting Senator defects ("carpet-crosses") to another party when there is NO division or merger in their sponsoring party?',
        options: [
          'They receive a double salary',
          'They must vacate their legislative seat because the mandate belonged to the sponsoring party platform',
          'They automatically become Senate President',
          'INEC bans both parties immediately',
        ],
        correctIndex: 1,
        explanation: 'Anti-defection clauses protect voters’ mandate unless a genuine national split or merger occurred in the original party.',
      },
    ],
  },
  {
    topicId: '10-2-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Election & Suffrage (Franchise)',
        definition:
          'Election is the formal democratic process by which qualified voters choose leaders or decide public questions by ballot; Suffrage (Franchise) is the legal right to vote—in Nigeria, Universal Adult Suffrage grants voting rights to citizens aged 18+ regardless of gender, tribe, or wealth.',
      },
      {
        term: 'Electoral Commission (INEC in Nigeria)',
        definition:
          'An independent constitutional body (Independent National Electoral Commission — established Sec. 153) empowered to register voters, register/monitor political parties, demarcate constituencies, organize federal/state polls, deploy BVAS/technology, and announce authentic results.',
      },
      {
        term: 'Electoral Malpractice',
        definition:
          'Illegal, dishonest interference with the electoral process before, during, or after voting—including underage voting, ballot-box snatching, vote-buying, falsifying result sheets, thuggery, multiple voting, and partisan manipulation.',
      },
    ],
    bigIdea:
      'An election is NOT just one Saturday of queueing with a PVC—it is a full three-stage cycle! Before voting: voter registration, party primaries, and civic education. On election day: transparent accreditation (BVAS), secret ballot voting, and open public counting at the polling unit. After voting: verified collation and independent Election Petition Tribunals. Break ANY link in that chain (say, vote-buying or snatching collation sheets), and legitimacy collapses!',
    sections: [
      {
        title: '1. Electoral Systems: Direct vs Indirect & Simple Plurality vs Majority',
        paragraphs: [
          'Know the exact electoral systems used in Nigeria and democratic nations worldwide:',
        ],
        table: {
          headers: ['Electoral System', 'How Winner Is Decided', 'Nigerian / Global Example & Note'],
          rows: [
            ['Simple Majority (First-Past-the-Post)', 'Candidate with the highest single tally wins—even with <50% of total votes!', 'Nigerian Senate, House of Representatives, & State Assemblies (fast & simple, yet minority-vote winner possible)'],
            ['Absolute Majority + Geographical Spread', 'Needs >50% (or highest votes PLUS 25% of votes in at least 2/3 of states/LGAs)', 'Nigerian President (highest votes + ≥25% in at least 24 states + FCT) & Governors (highest + ≥25% in 2/3 of LGAs); run-off if unmet!'],
            ['Proportional Representation (PR)', 'Parties win legislative seats strictly proportional to % of total national votes cast', 'South Africa, Germany; ensures tiny parties win fair representation without wasted votes'],
            ['Direct vs Indirect Election', 'Direct: citizens cast votes personally for candidate. Indirect: citizens choose electors/delegates who then vote (Electoral College)', 'Nigeria uses Direct for general elections & Indirect delegate primaries; USA President uses Indirect Electoral College'],
          ],
        },
      },
      {
        title: '2. Causes, Forms & Remedies for Electoral Malpractice',
        paragraphs: [
          'WAEC essay questions frequently link electoral malpractice to poverty, weak institutions, and political desperation:',
        ],
        bullets: [
          {
            label: 'Common Forms of Malpractice',
            detail: 'Vote-buying ("see and buy"), ballot-box stuffing/snatching, underage/ghost voter registration, thuggery/intimidation, false declaration of results at collation centres, and unconstitutional "gerrymandering" (skewing constituency boundaries unfairly).',
          },
          {
            label: 'Root Causes',
            detail: '"Do-or-die" winner-takes-all politics (huge salaries/looting incentives), extreme poverty making poor voters sell PVCs/votes for food/cash, weak prosecution of electoral offenders, and voter apathy.',
          },
          {
            label: 'Practical Remedies for Free & Fair Elections',
            detail: 'Genuine INEC financial/appointment independence, biometric verification (BVAS) + real-time electronic result upload (IReV), strict prosecution of Electoral Offenders, public voter education, and unbiased Election Petition Tribunals.',
          },
        ],
      },
      {
        title: '3. Notice the Difference: INEC vs SIEC!',
        paragraphs: [
          'Students frequently confuse federal/state election conductors with local-government polls:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Who Conducts Local Government Council Polls in Nigeria?',
          body: '• INEC (Independent National Electoral Commission) conducts Presidential, National Assembly (Senate & Reps), Governorship, State House of Assembly, and FCT Area Council elections.\n• SIEC (State Independent Electoral Commission — created by each of the 36 states) conducts Local Government Chairmanship & Councillorship elections inside its state!',
        },
      },
    ],
    examTraps: [
      'A "By-election" (Bye-election) fills a single vacant seat mid-term caused by death, resignation, or recall—NOT a nationwide run-off!',
      'Winning Nigeria’s Presidential election does NOT merely require the highest national vote total—under Section 134, the winner must ALSO score at least 25% (one-quarter) of votes cast in at least two-thirds (24) of the 36 States and FCT!',
      'Gerrymandering specifically means manipulating constituency boundary lines unfairly to favour one party—distinct from stuffing ballot boxes.',
    ],
    recap: [
      'Free, fair, periodic secret-ballot elections under Universal Adult Suffrage (18+ in Nigeria) legitimize democratic leadership.',
      'INEC manages national and state elections while SIECs manage state Local Government elections.',
      'Simple plurality picks the single highest vote-getter; Nigerian Presidential/Governorship rules require broad geographical spread (≥25% in 2/3 states/LGAs).',
      'Combating electoral malpractice requires independent INEC funding, biometric verification, poverty reduction, civic education, and prosecuting offenders.',
    ],
    quiz: [
      {
        id: '10-2-3-q1',
        question: 'Which age qualification governs Universal Adult Suffrage for Nigerian voters under the 1999 Constitution and Electoral Act?',
        options: ['16 years and above', '18 years and above', '21 years and above', '25 years and above'],
        correctIndex: 1,
        explanation: 'Every Nigerian citizen aged 18 years or above registered with INEC is entitled to vote.',
      },
      {
        id: '10-2-3-q2',
        question: 'Under Section 134 of Nigeria’s 1999 Constitution, besides scoring the highest national votes, what geographical spread must a Presidential candidate achieve to win on the first ballot?',
        options: [
          'At least 10% in 12 states',
          'At least one-quarter (25%) of votes cast in each of at least two-thirds (24) of all states in the Federation and FCT',
          '50% in every single state',
          'Highest votes in Lagos and Kano alone',
        ],
        correctIndex: 1,
        explanation: 'The 25%-in-2/3-states requirement prevents a candidate from winning Nigeria purely on dense votes from just one or two ethnic regions.',
      },
      {
        id: '10-2-3-q3',
        question: 'Which body constitutionally conducts Local Government Council elections within Nigeria’s 36 states (outside FCT)?',
        options: [
          'INEC directly',
          'State Independent Electoral Commissions (SIECs)',
          'Code of Conduct Bureau',
          'The Supreme Court',
        ],
        correctIndex: 1,
        explanation: 'INEC handles federal, state-governorship/assembly, and FCT area councils; SIECs conduct LGA elections in the 36 states.',
      },
      {
        id: '10-2-3-q4',
        question: 'What is "gerrymandering" in electoral politics?',
        options: [
          'Recounting ballots after a tie',
          'Deliberately redrawing electoral constituency boundaries to give one political party an unfair electoral advantage',
          'Holding a run-off election between top two candidates',
          'Using electronic card readers',
        ],
        correctIndex: 1,
        explanation: 'Named after US Governor Elbridge Gerry, gerrymandering twists constituency maps to pack or split opponent voters.',
      },
      {
        id: '10-2-3-q5',
        question: 'When is a "Bye-election" (By-election) held?',
        options: [
          'Every four years nationwide',
          'Between general elections to fill a single legislative/executive seat left vacant by death, resignation, or recall',
          'Whenever two presidential candidates tie',
          'Only during military transitions',
        ],
        correctIndex: 1,
        explanation: 'A bye-election fills an unexpected mid-term vacancy in one constituency rather than resetting all offices.',
      },
      {
        id: '10-2-3-q6',
        question: 'Why does "vote-buying" undermine good governance even after election day passes?',
        options: [
          'Voters become wealthier permanently',
          'Politicians who buy offices treat governance as an investment to recover cash via looting rather than serving voters who already took upfront bribes',
          'INEC finishes counting faster',
          'Opposition parties win more seats',
        ],
        correctIndex: 1,
        explanation: 'Selling a 4-year governance mandate for one meal or small cash breaks democratic accountability.',
      },
      {
        id: '10-2-3-q7',
        question: 'Which electoral system awards legislative seats in proportion to each party’s percentage of total national votes cast?',
        options: [
          'First-Past-the-Post (Simple Plurality)',
          'Proportional Representation (PR)',
          'Zero-party system',
          'Electoral College winner-take-all',
        ],
        correctIndex: 1,
        explanation: 'Under PR, a party winning 20% of national votes receives roughly 20% of parliamentary seats, preventing wasted minority votes.',
      },
      {
        id: '10-2-3-q8',
        question: 'How does the Secret Ballot protect ordinary citizens during elections?',
        options: [
          'Results are never announced publicly',
          'Because voters mark ballots privately inside screened booths, employers, landlords, or violent thugs cannot verify how they voted and retaliate',
          'Only party officials enter the booth',
          'Ballots carry voters’ full names on front',
        ],
        correctIndex: 1,
        explanation: 'Privacy at the ballot box shields poor and vulnerable citizens from intimidation and coercion.',
      },
    ],
  },
  {
    topicId: '10-2-4',
    readMinutes: 11,
    diagramId: 'arms-checks-explorer',
    definitions: [
      {
        term: 'Separation of Powers (Baron de Montesquieu, 1748)',
        definition:
          'Constitutional division of state authority among three distinct, coordinate branches—Legislature (law-making), Executive (law-execution), and Judiciary (law-interpretation)—so no single ruler or body holds absolute power ("Power corrupts...").',
      },
      {
        term: 'Checks and Balances',
        definition:
          'Interlocking constitutional mechanisms letting each arm restrain excesses by the other two—e.g., Presidential veto vs 2/3 Legislative override, Senate confirmation of Ministers/Judges, Impeachment, and Judicial Review.',
      },
      {
        term: 'Judicial Review',
        definition:
          'The constitutional power of superior courts (High Court → Court of Appeal → Supreme Court) to review acts of the Legislature and Executive and declare unconstitutional laws or actions null and void.',
      },
    ],
    bigIdea:
      'Imagine if ONE single person wrote the school rules, enforced the punishments, AND acted as judge when students protested! That would guarantee tyranny. Montesquieu’s cure was two rules working like Scissors-Rock-Paper: 1) SEPARATION OF POWERS splits law-making, execution, and judging into three separate buildings; 2) CHECKS AND BALANCES gives each building just enough brakes to stop the other two from turning into dictators!',
    sections: [
      {
        title: '1. Structure & Functions of Nigeria’s Three Arms of Government (1999 Constitution)',
        paragraphs: [
          'Review exact compositions and duties under Nigeria’s Presidential Federal Republic:',
        ],
        table: {
          headers: ['Arm of Government', 'Nigerian Federal Composition', 'Core Constitutional Functions'],
          rows: [
            ['Legislature (National Assembly — Bicameral)', 'Senate: 109 Senators (3 per 36 states + 1 FCT = equality!) + House of Representatives: 360 Members (population-based)', 'Passes Bills into Acts; approves national Budget ("Power of the Purse"); confirms Ambassadors/Ministers/Chief Justice; oversees Ministries; Impeachment (Sec. 143)'],
            ['Executive', 'President (Head of State + Head of Gov’t + C-in-C), Vice-President, Federal Executive Council (Ministers), Civil Service, Police & Armed Forces', 'Implements laws & budgets; formulates domestic/foreign policy; signs treaties; commands military; grants Prerogative of Mercy (pardon); presents annual Appropriation Bill'],
            ['Judiciary', 'Supreme Court (CJN + up to 21 Justices), Court of Appeal, Federal/State High Courts, National Industrial Court, Sharia/Customary Courts of Appeal', 'Interprets Constitution & statutes; settles disputes (citizen vs citizen, state vs state, citizen vs gov’t); exercises Judicial Review; punishes offenders; adjudicates Election Petitions'],
          ],
        },
      },
      {
        title: '2. Mutual Checks & Balances in Action (Use Simulator Above!)',
        paragraphs: [
          'Test every mutual check in the interactive explorer and memorize concrete Nigerian constitutional examples:',
        ],
        bullets: [
          {
            label: 'How Legislature Checks Executive',
            detail: 'Senate confirms Ministerial/Judicial/INEC nominees; NASS approves budgets and foreign loans; NASS overrides Presidential veto with 2/3 majority of BOTH chambers within 30 days (Sec. 58(5)); Impeachment for gross misconduct (Sec. 143).',
          },
          {
            label: 'How Executive Checks Legislature & Judiciary',
            detail: 'President assents to or withholds assent (vetoes) Bills; appoints Justices on NJC recommendation; exercises Prerogative of Mercy (Sec. 175) commuting criminal sentences.',
          },
          {
            label: 'How Judiciary Checks BOTH Executive & Legislature',
            detail: 'Judicial Review strikes down unconstitutional statutes or illegal executive actions (Section 4(8) & 6(6)); removes unlawfully elected politicians via Election Tribunals; orders release of illegally detained citizens via Habeas Corpus.',
          },
        ],
      },
      {
        title: '3. Watch Out for Bicameral Numbers & State Houses!',
        paragraphs: [
          'Keep Federal vs State legislative structures crystal clear:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Federal is Bicameral (109 + 360), States are Unicameral!',
          body: '• Federal National Assembly = BICAMERAL (2 houses): 109 Senators (3×36 + 1 FCT) + 360 House of Reps = 469 total federal lawmakers!\n• Every Nigerian STATE House of Assembly (Sec. 90) = UNICAMERAL (1 chamber only—no State Senate!).\n• Who vets and recommends Nigerian Judges for appointment/discipline? The NJC (National Judicial Council), shielding judges from pure political control!',
        },
      },
    ],
    examTraps: [
      'Montesquieu ("The Spirit of the Laws", 1748) authored the modern doctrine of Separation of Powers—NOT A.V. Dicey.',
      'Under Section 58(5) of Nigeria’s 1999 Constitution, if the President refuses assent (vetoes) a Bill, a TWO-THIRDS (2/3) majority of EACH chamber (Senate AND House of Reps) passes it into law WITHOUT the President’s signature!',
      'At State level in Nigeria, legislatures are UNICAMERAL (State House of Assembly only), whereas the Federal National Assembly is BICAMERAL (Senate + House of Representatives).',
    ],
    recap: [
      'Separation of Powers divides law-making (Legislature), execution (Executive), and adjudication (Judiciary) to prevent tyranny.',
      'Nigeria’s bicameral National Assembly has 109 Senators and 360 House of Reps members; all 36 State Assemblies are unicameral.',
      'Checks and balances—veto/override, budget approval, Senate confirmation, impeachment, NJC oversight, and judicial review—keep all three arms accountable.',
      'An independent Judiciary safeguards constitutional supremacy and citizen liberties against legislative or executive overreach.',
    ],
    quiz: [
      {
        id: '10-2-4-q1',
        question: 'Which political philosopher articulated the modern theory of Separation of Powers in "The Spirit of the Laws" (1748)?',
        options: ['A.V. Dicey', 'Baron de Montesquieu', 'Plato', 'Thomas Hobbes'],
        correctIndex: 1,
        explanation: 'Montesquieu argued liberty vanishes whenever legislative, executive, and judicial powers concentrate in the same hands.',
      },
      {
        id: '10-2-4-q2',
        question: 'What is the exact total membership of Nigeria’s bicameral National Assembly (Senate + House of Representatives)?',
        options: [
          '36 Senators + 109 Reps = 145',
          '109 Senators (3 per state + 1 FCT) + 360 Representatives = 469',
          '774 Senators + 360 Reps = 1,134',
          '108 Senators + 300 Reps = 408',
        ],
        correctIndex: 1,
        explanation: 'Nigeria’s Senate comprises 3 × 36 states + 1 FCT = 109 Senators, while the House of Representatives has 360 members.',
      },
      {
        id: '10-2-4-q3',
        question: 'Under Section 58(5) of the 1999 Constitution, how can the National Assembly pass a Bill into law if the President withholds assent (vetoes it)?',
        options: [
          'By asking the Chief Justice to sign instead',
          'If both Senate and House of Representatives pass the Bill again by a two-thirds (2/3) majority each',
          'By simple majority in the Senate alone',
          'A vetoed bill can never become law in Nigeria',
        ],
        correctIndex: 1,
        explanation: 'A 2/3 override vote in both NASS chambers checks executive veto power and turns the Bill into an Act without Presidential signature.',
      },
      {
        id: '10-2-4-q4',
        question: 'Which arm of government exercises the power of "Judicial Review" to strike down unconstitutional statutes or illegal executive actions?',
        options: ['The Legislature', 'The Executive Cabinet', 'The Judiciary', 'The Civil Service Commission'],
        correctIndex: 2,
        explanation: 'Superior courts guard constitutional supremacy by annulling laws or executive directives that breach the Constitution.',
      },
      {
        id: '10-2-4-q5',
        question: 'How does the Nigerian Senate act as a check on the President’s appointment of Ministers, Ambassadors, and Supreme Court Justices?',
        options: [
          'The Senate nominates candidates directly without the President',
          'Presidential nominees require Senate screening and confirmation before taking office',
          'The Senate pays ministers directly from private funds',
          'The Senate has no role in appointments',
        ],
        correctIndex: 1,
        explanation: 'Confirmation hearings force executive nominees to pass public legislative scrutiny and Federal Character compliance.',
      },
      {
        id: '10-2-4-q6',
        question: 'Which constitutional body recommends Nigerian judges for appointment and handles judicial discipline to protect judicial independence?',
        options: [
          'INEC',
          'National Judicial Council (NJC)',
          'Ministry of Information',
          'Economic and Financial Crimes Commission (EFCC)',
        ],
        correctIndex: 1,
        explanation: 'The NJC insulates judicial appointments, promotions, and discipline from partisan executive control.',
      },
      {
        id: '10-2-4-q7',
        question: 'What structure do Nigerian State Legislatures (State Houses of Assembly) operate under the 1999 Constitution?',
        options: [
          'Bicameral (Upper and Lower House in every state)',
          'Unicameral (a single House of Assembly per state)',
          'Tricameral',
          'Zero-chamber advisory council',
        ],
        correctIndex: 1,
        explanation: 'While the Federal NASS is bicameral, every State House of Assembly in Nigeria has one single chamber (unicameral).',
      },
      {
        id: '10-2-4-q8',
        question: 'Which check does the Executive exercise over criminal convictions handed down by courts under Section 175 of the 1999 Constitution?',
        options: [
          'Impeachment of Senators',
          'Prerogative of Mercy (granting pardons, reprieves, or commuting sentences)',
          'Judicial Review',
          'Dissolving the Supreme Court',
        ],
        correctIndex: 1,
        explanation: 'On consultation with the Council of State, the President can grant pardons or commute punishments via the Prerogative of Mercy.',
      },
    ],
  },
];
