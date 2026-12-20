import { TopicLesson } from './types';

export const CIVIC_SS3: TopicLesson[] = [
  {
    topicId: '10-3-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Universal Declaration of Human Rights (UDHR, Dec 10, 1948)',
        definition:
          'A landmark 30-Article charter adopted by the United Nations General Assembly in Paris after World War II atrocities (drafted under Eleanor Roosevelt’s committee), setting a common global standard of dignity, liberty, equality, and social justice for all human beings.',
      },
      {
        term: 'Seven Core Freedoms of UDHR',
        definition:
          'Fundamental universal guarantees highlighted in WAEC/JAMB Civic: Right to Life, Liberty & Security; Freedom from Slavery & Torture; Equality Before Law & Fair Trial; Freedom of Thought, Conscience & Religion; Freedom of Expression; Freedom of Peaceful Assembly; Right to Work, Education & Social Security.',
      },
      {
        term: 'Characteristics of Human Rights',
        definition:
          'Inherent (born with them, not bought), Inalienable (cannot be arbitrarily sold or stripped), Universal (apply to every person on Earth), Indivisible & Interdependent (civil rights & socio-economic welfare support each other).',
      },
    ],
    bigIdea:
      'Think of Human Rights before 1948: governments often claimed "What we do inside our own borders to our own citizens is nobody’s business!" The horrors of World War II and the Holocaust proved that unchecked brutality inside borders sparks global catastrophes. So on December 10, 1948—celebrated yearly as International Human Rights Day—the UN adopted the 30 Articles of the UDHR saying EVERY child, woman, and man everywhere carries equal inalienable dignity!',
    sections: [
      {
        title: '1. Origins, Characteristics & Generations of Human Rights',
        paragraphs: [
          'Trace how modern human rights evolved from historic charters into the three recognized "generations" of rights:',
        ],
        table: {
          headers: ['Generation / Era', 'Core Rights Included', 'Landmark Milestones & Nigerian Agencies'],
          rows: [
            ['Historical Roots', 'Magna Carta (1215), English Bill of Rights (1689), US Declaration of Independence (1776), French Declaration of Rights of Man (1789)', 'Limited monarch power and asserted natural equality'],
            ['1st Generation (Civil & Political)', 'Life, no torture, fair trial, speech, religion, assembly, vote ("Blue Rights")', 'UDHR (1948); ICCPR (1966); Nigeria Constitution Chapter IV (Sec. 33–46)'],
            ['2nd Generation (Socio-Economic & Cultural)', 'Work, fair wages, healthcare, food, housing, free basic education ("Red Rights")', 'ICESCR (1966); Nigeria Constitution Chapter II + UBEC free basic schooling goals'],
            ['3rd Generation (Solidarity / Collective)', 'Clean healthy environment, peace, development, self-determination ("Green Rights")', 'African Charter on Human and Peoples’ Rights (Banjul Charter, 1981)'],
          ],
        },
      },
      {
        title: '2. Seven Core Freedoms of UDHR & Citizen/State Protection Roles',
        paragraphs: [
          'Both government institutions and ordinary citizens share responsibility for defending human rights:',
        ],
        bullets: [
          {
            label: 'National Human Rights Commission (NHRC) & Legal Aid Council',
            detail: 'Nigeria’s NHRC investigates human rights abuses (police brutality, unlawful detention, child abuse) freely, while the Legal Aid Council provides free lawyers for poor citizens accused in court.',
          },
          {
            label: 'Public Complaints Commission (Ombudsman) & Civil Society (CSOs)',
            detail: 'The Ombudsman investigates administrative unfairness/delay in ministries; NGOs (CLO, Amnesty International, Human Rights Watch, FIDA) expose abuses and champion vulnerable victims.',
          },
          {
            label: 'Roles of Individuals in Promoting UDHR',
            detail: 'Knowing your constitutional rights, rejecting mob jungle-justice, reporting child trafficking/domestic abuse, respecting neighbours’ faiths, and peacefully petitioning lawmakers.',
          },
        ],
      },
      {
        title: '3. Watch Out for the Exact Date, City & Article Count of UDHR!',
        paragraphs: [
          'UDHR trivia shows up reliably in WAEC and JAMB Objective Sections:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'UDHR Quick Facts: 10–12–48 | 30 Articles | Paris!',
          body: '• Date Adopted: 10 December 1948 (hence Dec 10 = International Human Rights Day!).\n• City Adopted: Paris, France (Palais de Chaillot) by UN General Assembly Resolution 217A.\n• Structure: Preamble + 30 Articles (Article 1: "All human beings are born free and equal in dignity and rights").\n• Regional African Instrument: African Charter on Human and Peoples’ Rights (1981), domesticated directly into Nigerian law!',
        },
      },
    ],
    examTraps: [
      '"Inalienable" means human rights cannot be surrendered, sold, or arbitrarily taken away—NOT that criminals cannot lose liberty temporarily through lawful court sentencing!',
      'Human Rights Day is celebrated annually on DECEMBER 10 (commemorating UDHR 1948), whereas Democracy Day in Nigeria is JUNE 12.',
      'The UDHR has 30 Articles—Article 1 proclaims universal human dignity and equality, while Article 26 specifically declares the right to education.',
    ],
    recap: [
      'Human rights are inherent, universal, inalienable, and indivisible entitlements belonging to every person.',
      'The UN General Assembly adopted the 30-Article UDHR on 10 December 1948 in Paris following World War II.',
      'Rights span 1st-generation civil/political liberties, 2nd-generation socio-economic welfare, and 3rd-generation collective rights.',
      'In Nigeria, NHRC, Legal Aid Council, Ombudsman, Courts, and CSOs protect human rights.',
    ],
    quiz: [
      {
        id: '10-3-0-q1',
        question: 'On which exact date did the United Nations General Assembly adopt the Universal Declaration of Human Rights (UDHR), now celebrated annually as Human Rights Day?',
        options: [
          '24 October 1945',
          '10 December 1948',
          '1 October 1960',
          '12 June 1993',
        ],
        correctIndex: 1,
        explanation: 'The UN General Assembly adopted the UDHR in Paris on 10 December 1948.',
      },
      {
        id: '10-3-0-q2',
        question: 'How many Articles are contained in the Universal Declaration of Human Rights (UDHR)?',
        options: ['12 Articles', '20 Articles', '30 Articles', '50 Articles'],
        correctIndex: 2,
        explanation: 'The UDHR consists of a preamble and 30 substantive Articles covering civil, political, economic, social, and cultural rights.',
      },
      {
        id: '10-3-0-q3',
        question: 'What does it mean to say human rights are "inalienable"?',
        options: [
          'They apply only to foreigners (aliens)',
          'They cannot be arbitrarily bought, sold, surrendered, or stripped away by rulers',
          'They disappear once a citizen turns 60',
          'Only military officers enjoy them',
        ],
        correctIndex: 1,
        explanation: 'Inalienable means inseparable from human existence—subject only to fair lawful judicial restriction in exceptional cases.',
      },
      {
        id: '10-3-0-q4',
        question: 'Which Nigerian statutory institution was established specifically to investigate alleged human rights abuses (such as torture or unlawful detention) and advise government on compliance?',
        options: [
          'National Human Rights Commission (NHRC)',
          'Federal Inland Revenue Service (FIRS)',
          'Central Bank of Nigeria (CBN)',
          'JAMB',
        ],
        correctIndex: 0,
        explanation: 'The NHRC serves as Nigeria’s national watchdog for human rights promotion, investigation, and redress.',
      },
      {
        id: '10-3-0-q5',
        question: 'Which rights belong to the "Second Generation" of human rights?',
        options: [
          'Right to vote and fair criminal trial',
          'Socio-economic rights such as right to work, fair wages, healthcare, and education',
          'Right of kings to tax nobles',
          'Only freedom of movement',
        ],
        correctIndex: 1,
        explanation: 'First generation covers civil/political liberties; second generation covers economic, social, and cultural welfare.',
      },
      {
        id: '10-3-0-q6',
        question: 'What role does Nigeria’s Public Complaints Commission (Ombudsman) play in protecting citizens?',
        options: [
          'It prosecutes armed robbers in High Court',
          'It investigates complaints of administrative injustice, delay, bias, or abuse committed by government ministries and agencies',
          'It registers political parties',
          'It prints national currency',
        ],
        correctIndex: 1,
        explanation: 'The Ombudsman gives ordinary citizens free accessible redress against bureaucratic maladministration.',
      },
      {
        id: '10-3-0-q7',
        question: 'Which historic catalyst directly motivated the drafting and adoption of the UDHR in 1948?',
        options: [
          'Discovery of crude oil in West Africa',
          'Atrocities, genocide, and human-rights horrors committed during World War II',
          'Invention of the internet',
          'Collapse of the Roman Empire',
        ],
        correctIndex: 1,
        explanation: 'The Nazi Holocaust and WWII devastation convinced nations that protecting basic human rights internationally was essential for world peace.',
      },
      {
        id: '10-3-0-q8',
        question: 'Why does "jungle justice" (mob beating or burning suspected thieves without trial) blatantly violate both UDHR and Nigeria’s Constitution?',
        options: [
          'It delays market sales',
          'It violates the Right to Life (Sec. 33), Dignity (Sec. 34), and Presumption of Innocence / Fair Hearing (Sec. 36)',
          'It protects neighbourhood security',
          'It complies with Habeas Corpus',
        ],
        correctIndex: 1,
        explanation: 'Every suspect is constitutionally presumed innocent until proven guilty by a competent court—mob killings are criminal murder.',
      },
    ],
  },
  {
    topicId: '10-3-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Rule of Law Violations (Impunity)',
        definition:
          'Deliberate breaches of constitutional limits, court orders, and fair legal process by officials, security agents, or citizens—turning equal law into selective "might makes right" impunity.',
      },
      {
        term: 'Arbitrary Arrest, Extra-Judicial Killing & Jungle Justice',
        definition:
          'Detaining suspects without warrant or beyond 24/48-hour constitutional limits, executing suspects without judicial trial ("extra-judicial"), or mob violence bypassing lawful courts ("jungle justice").',
      },
      {
        term: 'Disobedience to Court Orders & Executive High-Handedness',
        definition:
          'Refusal by security agencies or governors to obey valid judicial writs (e.g., ignoring bail or habeas corpus orders), alongside press intimidation and emergency abuses.',
      },
    ],
    bigIdea:
      'What happens when the police or a governor ignores a valid High Court order releasing a detainee? That single moment breaks the entire democratic engine! Citizens stop trusting courts, foreign investors pull out money (because contracts won’t be enforced fairly!), desperate youths turn to jungle justice, and society slides from law-governed peace toward chaos. Upholding the Rule of Law isn’t just for lawyers—it keeps markets, streets, and freedoms safe.',
    sections: [
      {
        title: '1. Major Forms of Rule of Law Violations & Their Root Causes',
        paragraphs: [
          'Examine specific ways the Rule of Law is violated in developing and developed societies alike:',
        ],
        table: {
          headers: ['Violation Form', 'Concrete Example', 'Primary Consequences'],
          rows: [
            ['Disobedience of Court Orders', 'Security agencies continuing to hold an accused person after a High Court grants bail or habeas corpus', 'Destroys judicial authority and breeds executive tyranny'],
            ['Arbitrary / Prolonged Detention', 'Holding citizens "awaiting trial" for years without charge, or arresting innocent relatives in place of a fugitive ("arrest by proxy")', 'Robs liberty, crowds prisons, ruins innocent livelihoods'],
            ['Extra-Judicial Killings & Torture', 'Torturing suspects for forced confessions or shooting unarmed protesters/suspects instead of arraigning them in court', 'Violates Right to Life & Dignity; sparks civil unrest and international sanctions'],
            ['Jungle Justice (Mob Action)', 'Crowds lynching an alleged pickpocket or "witch" in markets without police/court investigation', 'Innocent people murdered; normalizes lawlessness and murder'],
            ['Selective Justice & Bribery', 'Jailing poor thieves swiftly while shielding wealthy/connected elites ("sacred cows") or delaying trials via bribes', 'Erodes public trust ("law is only for the weak"); encourages crime'],
          ],
        },
      },
      {
        title: '2. Why Violations Happen & How Citizens/Institutions Restore Compliance',
        paragraphs: [
          'Identify both structural drivers of impunity and concrete constitutional remedies:',
        ],
        bullets: [
          {
            label: 'Drivers of Violations',
            detail: 'Military-era hangover mentality ("command & obey"), weak judicial funding/slow courts ("justice delayed is justice denied"), citizen ignorance of constitutional rights, corruption in policing, and unchecked emergency powers.',
          },
          {
            label: 'Institutional & Civic Remedies',
            detail: 'Strict NJC & police disciplinary sanctions against officers violating court orders; expanding Legal Aid & fast-track courts; Administration of Criminal Justice Act (ACJA — bans arrest by proxy and mandates video-recorded confessions!); fearless investigative press & human rights NGOs.',
          },
        ],
      },
      {
        title: '3. Watch Out for "Arrest by Proxy" & Forced Confessions!',
        paragraphs: [
          'Notice what modern Nigerian criminal procedure law (ACJA 2015) explicitly outlawed:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'You Cannot Arrest a Suspect’s Mother or Sister!',
          body: '• Under Section 7 of Nigeria’s Administration of Criminal Justice Act (ACJA 2015), ARREST IN LIEU ("arrest by proxy"—arresting a wife, mother, or brother because the actual suspect ran away) is strictly ILLEGAL!\n• Likewise, under the Anti-Torture Act (2017) & Evidence Act, confessions obtained through torture or intimidation are inadmissible in court!',
        },
      },
    ],
    examTraps: [
      '"Justice delayed is justice denied" explains why congested courts and years-long "awaiting trial" custody themselves violate the Rule of Law—even if the suspect is eventually acquitted.',
      'Arresting a suspect’s innocent relative because police cannot locate the suspect ("arrest by proxy") is unlawful in Nigeria and directly breaches personal liberty.',
      'During an officially declared State of Emergency (Sec. 305), ONLY specific proportionate restrictions authorized by law apply—emergency rule never gives anyone a licence for torture or murder!',
    ],
    recap: [
      'Rule of law violations include disobeying court orders, arbitrary detention, torture, extra-judicial killings, selective justice, and mob jungle justice.',
      'Impunity stems from corruption, slow judicial processes, citizen ignorance, and executive overreach.',
      'Consequences include human rights trauma, public distrust, breakdown of order, and loss of economic investment.',
      'Remedies require independent funded courts, ACJA safeguards, police accountability, legal aid, and active citizen vigilance.',
    ],
    quiz: [
      {
        id: '10-3-1-q1',
        question: 'Which practice occurs when police arrest a suspect’s innocent mother or sibling solely to force a runaway suspect to surrender?',
        options: [
          'Habeas corpus',
          'Arrest by proxy (arrest in lieu), which is illegal under Nigerian criminal procedure law',
          'Diplomatic immunity',
          'Judicial review',
        ],
        correctIndex: 1,
        explanation: 'Criminal liability is strictly personal; Section 7 of ACJA (2015) explicitly forbids arresting relatives in place of a wanted suspect.',
      },
      {
        id: '10-3-1-q2',
        question: 'What does the legal maxim "Justice delayed is justice denied" criticize?',
        options: [
          'Fast electronic court filings',
          'Excessively slow court trials and endless "awaiting-trial" remand that punish suspects before guilt is ever proven',
          'Free legal aid for poor citizens',
          'Public court hearings',
        ],
        correctIndex: 1,
        explanation: 'Keeping an innocent person locked up for 6 years awaiting trial inflicts real punishment even if the court finally says "Not Guilty."',
      },
      {
        id: '10-3-1-q3',
        question: 'Under Nigeria’s Evidence Act and Anti-Torture Act, what is the legal status of a suspect’s "confession" extracted through police beating or threats?',
        options: [
          'Automatic proof of guilt',
          'Inadmissible in evidence because it was not given voluntarily',
          'Valid only in magistrate courts',
          'Valid if signed by two bystanders',
        ],
        correctIndex: 1,
        explanation: 'Confessions obtained via torture, oppression, or coercion violate Section 34 dignity and must be rejected by courts.',
      },
      {
        id: '10-3-1-q4',
        question: 'Why does executive refusal to obey a valid court bail order strike at the very heart of democracy?',
        options: [
          'It reduces prison overcrowding',
          'It signals rulers stand above the law, destroying judicial authority and citizens’ legal protection',
          'It speeds up elections',
          'It increases foreign direct investment',
        ],
        correctIndex: 1,
        explanation: 'Without compliance from security agencies and executives, court judgments become powerless pieces of paper.',
      },
      {
        id: '10-3-1-q5',
        question: 'Which economic consequence directly follows widespread Rule of Law violations and selective justice in a country?',
        options: [
          'Local and foreign investors hesitate or withdraw capital because contracts and property rights lack reliable legal protection',
          'Currency value rises sharply',
          'Tax compliance doubles voluntarily',
          'Borrowing costs drop to zero',
        ],
        correctIndex: 0,
        explanation: 'Businesses avoid jurisdictions where corrupt elites break contracts freely or officials ignore court injunctions.',
      },
      {
        id: '10-3-1-q6',
        question: 'Which combination best checks Rule of Law violations by security personnel?',
        options: [
          'Banning newspapers and cutting judicial salaries',
          'Independent courts, video-recorded interrogations, public oversight (NHRC), legal aid, and strict prosecution of erring officers',
          'Encouraging market mobs to punish suspects faster',
          'Abolishing defence lawyers',
        ],
        correctIndex: 1,
        explanation: 'Accountability mechanisms—recording interrogations, accessible legal defence, and punishing abusive officers—deter impunity.',
      },
      {
        id: '10-3-1-q7',
        question: 'What is "extra-judicial killing"?',
        options: [
          'Executing a convicted criminal after exhausting Supreme Court appeals',
          'Deliberately taking a suspect’s or civilian’s life by state agents or mobs without lawful court conviction and death sentence',
          'Acquitting an accused person for lack of evidence',
          'Releasing a prisoner on presidential pardon',
        ],
        correctIndex: 1,
        explanation: 'Killing outside lawful judicial trial (or strictly necessary self-defence) breaches the fundamental Right to Life.',
      },
      {
        id: '10-3-1-q8',
        question: 'How does ignorance of fundamental rights among citizens indirectly fuel Rule of Law abuses?',
        options: [
          'Ignorant citizens demand more Supreme Court sessions',
          'Citizens fail to demand arrest warrants, bail rights, or NHRC petitions—allowing corrupt officials to extort or detain them unchallenged',
          'Ignorant citizens never pay taxes',
          'It reduces crime rates automatically',
        ],
        correctIndex: 1,
        explanation: 'Civic literacy empowers ordinary people to insist calmly on lawful procedure and seek redress.',
      },
    ],
  },
  {
    topicId: '10-3-2',
    readMinutes: 10,
    diagramId: 'civic-agencies-matcher',
    definitions: [
      {
        term: 'Corruption',
        definition:
          'The dishonest abuse of entrusted public or private office, power, or trust for illicit personal, family, or partisan gain—including bribery, embezzlement, nepotism, extortion, kickbacks, and money laundering.',
      },
      {
        term: 'EFCC vs ICPC vs Code of Conduct Bureau (CCB)',
        definition:
          'Nigeria’s three premier anti-corruption pillars: EFCC (Economic and Financial Crimes Commission — 2003, prosecutes financial fraud, 419 cybercrime, money laundering, and public/private looting); ICPC (Independent Corrupt Practices and Other Related Offences Commission — 2000, targets public-sector bribery, gratification, and system audits); CCB (Constitution Fifth Schedule — collects asset declarations of public officers and refers defaulters to the Code of Conduct Tribunal).',
      },
      {
        term: 'Whistleblowing',
        definition:
          'Reporting suspected fraud, bribery, embezzlement, or misconduct within an organization or public ministry to authorized anti-graft regulators so stolen assets can be traced and recovered.',
      },
    ],
    bigIdea:
      'Why isn’t corruption just "stealing a few million"? Because corruption kills silently! When money budgeted for a rural highway or hospital generator gets kicked back into private pockets, ambulances crash on potholes and patients die in unlit wards. Know how Nigeria’s anti-graft triad splits duties: CCB checks politicians’ assets going IN and coming OUT; ICPC fights bribery and broken procedures inside government offices; EFCC hunts down money laundering, 419 scams, bank fraud, and looted funds!',
    sections: [
      {
        title: '1. Forms, Causes & Consequences of Corruption',
        paragraphs: [
          'Classify common manifestations of corruption alongside structural drivers and national damage:',
        ],
        table: {
          headers: ['Corruption Type', 'Specific Meaning / Example', 'National Cost'],
          rows: [
            ['Bribery & Kickbacks', 'Giving/receiving cash or gifts to bend public rules, award inflated contracts (e.g., 10% kickback), or pass unqualified applicants', 'Shoddy roads, collapsed bridges, inflated government debt'],
            ['Embezzlement & Ghost Workers', 'Stealing entrusted treasury cash outright or padding government payrolls with non-existent "ghost" names', 'Starves schools, healthcare, and genuine workers’ pensions'],
            ['Nepotism & Cronyism', 'Hiring/promoting relatives or friends over qualified merit candidates ("man-know-man")', 'Demoralizes competent youth ("brain drain") and cripples institutions'],
            ['Advance-Fee Fraud (419) & Money Laundering', 'Cyber fraud ("Yahoo-Yahoo") and disguising illegal criminal proceeds as clean business assets', 'Tarnishes national global reputation; freezes honest international business'],
            ['Academic / Exam Malpractice', 'Buying leaked papers, "miracle centres," or "sex-for-grades" in schools/universities', 'Produces incompetent doctors, engineers, and leaders'],
          ],
        },
      },
      {
        title: '2. Nigeria’s Institutional Anti-Corruption Architecture',
        paragraphs: [
          'Use the interactive Civic Agencies Matcher above to lock down exact creation years, acronyms, and mandates:',
        ],
        bullets: [
          {
            label: 'CCB & CCT (Code of Conduct Bureau & Tribunal — 1999 Constitution)',
            detail: 'Mandates every public officer to declare assets before assumption of office, every 4 years, and at end of tenure; bars secret foreign bank accounts by public officials and prosecutes false declarations at the CCT.',
          },
          {
            label: 'ICPC (2000) — Public Sector Bribery & System Prevention',
            detail: 'Probes bribery, gratification, and abuse of office among civil servants/officials AND reviews public agencies’ procedures to eliminate loopholes.',
          },
          {
            label: 'EFCC (2003/2004 Act) — Financial Crimes, Cybercrime & Money Laundering',
            detail: 'Investigates and prosecutes both public officials and private citizens/banks over money laundering, oil bunkering fraud, "419" scams, and stolen state assets.',
          },
          {
            label: 'BPP (Bureau of Public Procurement) & TSA (Treasury Single Account)',
            detail: 'Preventive transparency tools enforcing competitive open bidding ("Due Process") and routing federal revenues into one auditable CBN account instead of scattered secret accounts.',
          },
        ],
      },
      {
        title: '3. Distinguish EFCC from ICPC Quickly in Exams!',
        paragraphs: [
          'Students frequently mix up EFCC and ICPC mandates—use this clear boundary:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'ICPC (2000, Public Bribery/Systems) vs EFCC (2003, Financial/Cyber/Laundering)!',
          body: '• ICPC focuses specifically on PUBLIC-SECTOR corrupt practices (bribery, gratification, abuse of public office, systems review in ministries).\n• EFCC covers BOTH public AND private sector economic/financial crimes—including private bank fraud, Advance Fee Fraud ("419"), internet cyber-scams, and international money laundering!',
        },
      },
    ],
    examTraps: [
      'Both ICPC (2000) and EFCC (2003) were enacted under President Olusegun Obasanjo’s administration, whereas the Code of Conduct Bureau (CCB) is entrenched directly inside the 1999 Constitution (Fifth Schedule).',
      'Public officers in Nigeria are constitutionally barred (Code of Conduct, 5th Schedule) from operating foreign bank accounts or accepting gifts tied to official duties.',
      'True "Due Process" / Public Procurement reform stops inflated, no-bid secret contracts by requiring competitive open tenders.',
    ],
    recap: [
      'Corruption abuses entrusted power for illicit private gain via bribery, embezzlement, nepotism, extortion, and financial fraud.',
      'Root causes include greed, weak law enforcement, ostentatious materialism, job insecurity, and societal celebration of unexplained wealth.',
      'Nigeria fights corruption via CCB/CCT (asset declaration), ICPC (public-sector bribery & system prevention), EFCC (financial/cyber/money-laundering crimes), BPP, and TSA.',
      'Long-term cure pairs strict prosecution with value reorientation, whistleblowing protection, transparent e-governance, and meritocracy.',
    ],
    quiz: [
      {
        id: '10-3-2-q1',
        question: 'Which Nigerian constitutional body collects mandatory asset declarations from public officers upon taking office, every four years, and on leaving office?',
        options: [
          'Independent Corrupt Practices Commission (ICPC)',
          'Code of Conduct Bureau (CCB)',
          'Bureau of Public Enterprises',
          'National Boundary Commission',
        ],
        correctIndex: 1,
        explanation: 'Under the Fifth Schedule of the 1999 Constitution, the CCB enforces asset declarations and bans foreign bank accounts for public officers.',
      },
      {
        id: '10-3-2-q2',
        question: 'Which anti-corruption agency in Nigeria holds the explicit statutory mandate to investigate private-sector cybercrime ("419"), bank fraud, and money laundering alongside public looting?',
        options: ['EFCC', 'NAFDAC', 'FRSC', 'SON'],
        correctIndex: 0,
        explanation: 'The Economic and Financial Crimes Commission (EFCC) handles financial, cyber, and money-laundering offences across both private and public spheres.',
      },
      {
        id: '10-3-2-q3',
        question: 'When a government manager hires an unqualified cousin instead of the highest-scoring applicant on merit, what specific form of corruption has occurred?',
        options: [
          'Money laundering',
          'Nepotism',
          'Advance-fee fraud',
          'Whistleblowing',
        ],
        correctIndex: 1,
        explanation: 'Nepotism favours family/relatives over merit; cronyism similarly favours close friends/associates.',
      },
      {
        id: '10-3-2-q4',
        question: 'Why does the Treasury Single Account (TSA) reduce public-sector embezzlement?',
        options: [
          'It allows every ministry to keep unlimited secret commercial bank accounts',
          'It consolidates government revenues into one unified, auditable Central Bank structure, shutting down hidden slush accounts',
          'It cancels civil service salaries',
          'It privatizes tax collection',
        ],
        correctIndex: 1,
        explanation: 'Prior to TSA, idle funds hidden across thousands of commercial bank accounts were easily siphoned or used for unauthorized interest deals.',
      },
      {
        id: '10-3-2-q5',
        question: 'Which anti-graft agency created in 2000 focuses primarily on public-sector bribery, gratification, and reviewing ministry systems to close corruption loopholes?',
        options: ['ICPC', 'NAPTIP', 'NDLEA', 'JAMB'],
        correctIndex: 0,
        explanation: 'The Independent Corrupt Practices and Other Related Offences Commission (ICPC) pairs public-service enforcement with preventive system studies.',
      },
      {
        id: '10-3-2-q6',
        question: 'How does societal glorification of unexplained overnight wealth worsen corruption among youth?',
        options: [
          'It encourages patient savings and agricultural investment',
          'When communities bestow chieftaincy titles and applause regardless of wealth source, young people view honesty as foolish and embrace fraud',
          'It increases voluntary tax payments',
          'It eliminates cybercrime',
        ],
        correctIndex: 1,
        explanation: 'Social celebration without accountability ("no questions asked") weakens moral restraint and pressures youth toward illegal shortcuts.',
      },
      {
        id: '10-3-2-q7',
        question: 'What is "whistleblowing" in anti-corruption governance?',
        options: [
          'Referees managing football matches',
          'Reporting suspected financial fraud, bribery, or hidden stolen funds to regulators under legal protection and reward incentives',
          'Collecting kickbacks silently',
          'Destroying audit files',
        ],
        correctIndex: 1,
        explanation: 'Protected whistleblowers expose hidden fraud insiders would otherwise never know about.',
      },
      {
        id: '10-3-2-q8',
        question: 'Under the Fifth Schedule of Nigeria’s 1999 Constitution, what rule governs foreign bank accounts for serving Nigerian public officers?',
        options: [
          'All ministers must open Swiss bank accounts',
          'Public officers (excluding part-time/non-specified exceptions) are strictly prohibited from maintaining or operating bank accounts outside Nigeria',
          'Only governors may hold offshore accounts',
          'Foreign accounts are allowed if unnamed',
        ],
        correctIndex: 1,
        explanation: 'Banning offshore accounts prevents officials from hiding looted public treasury funds abroad.',
      },
    ],
  },
  {
    topicId: '10-3-3',
    readMinutes: 10,
    diagramId: 'civic-agencies-matcher',
    definitions: [
      {
        term: 'Drug Abuse (Substance Abuse)',
        definition:
          'The habitual, non-medical, or excessive self-administration of legal or illegal psychoactive substances (or exceeding prescribed dosages/purposes), harming physical health, mental sanity, and social functioning.',
      },
      {
        term: 'Drug Dependence / Addiction & Withdrawal',
        definition:
          'A chronic compulsive state where the body/brain adapts to a drug (tolerance: needing higher doses for the same effect) and suffers painful physical/psychological symptoms (withdrawal) when intake stops.',
      },
      {
        term: 'NDLEA vs NAFDAC',
        definition:
          'Two distinct Nigerian agencies: NDLEA (National Drug Law Enforcement Agency — 1989) fights ILLICIT narcotics trafficking, cannabis farms, cocaine/heroin smuggling, and abuse; NAFDAC (National Agency for Food and Drug Administration and Control — 1993) regulates quality, registration, and safety of LEGAL foods, medicines, cosmetics, bottled water, and fake/expired pharmaceutical drugs.',
      },
    ],
    bigIdea:
      'Wait—is "drug abuse" ONLY smoking hard illegal drugs like cocaine or Indian hemp? NO! Swallowing prescription Tramadol or Codeine cough syrup just to "feel high," taking antibiotics without a doctor’s test, or combining painkillers with alcohol is ALSO drug abuse! Memorize Nigeria’s clean regulatory split too: NDLEA hunts illegal narcotics and cartels; NAFDAC tests legal medicines, packaged foods, and fake/expired pharmacy drugs!',
    sections: [
      {
        title: '1. Classes of Commonly Abused Substances & Visible Warning Signs',
        paragraphs: [
          'Study major psychoactive categories, street examples, and physiological effects tested in Civic Education:',
        ],
        table: {
          headers: ['Drug Class', 'Common / Street Examples', 'Physiological & Social Effects'],
          rows: [
            ['Narcotics / Opioids (Painkillers)', 'Heroin, Morphine, Codeine syrup, non-medical Tramadol', 'Severe addiction, slowed breathing (fatal overdose!), drowsiness, liver/kidney damage'],
            ['Stimulants ("Uppers")', 'Cocaine, Amphetamines, Methamphetamine ("Mkpuru Mmiri"), excess caffeine/nicotine', 'Hyperactivity, paranoia, aggression, violent crime, heart failure/stroke'],
            ['Depressants ("Downers")', 'Alcohol, Barbiturates, Benzodiazepines (Valium/Rohypnol)', 'Slurred speech, impaired driving reflexes → fatal road crashes, liver cirrhosis'],
            ['Hallucinogens & Cannabinoids', 'Cannabis / Marijuana ("Igbo" / Indian hemp), LSD, inhalants (glue/petrol sniffing)', 'Distorted perception, memory loss, psychosis/madness, school dropout'],
          ],
        },
      },
      {
        title: '2. Causes, Effects & Prevention of Drug Abuse (NDLEA & NAFDAC)',
        paragraphs: [
          'Understand why teenagers slip into drug dependency and how society breaks the cycle cleanly:',
        ],
        bullets: [
          {
            label: 'Primary Drivers Among Youth',
            detail: 'Bad peer-group pressure ("try one puff so you belong"), academic/emotional stress, curiosity, parental neglect or broken homes, easy street access to cheap cough syrups/meth, and glorification in music/social media.',
          },
          {
            label: 'Behavioural Signs of Drug Abuse',
            detail: 'Sudden drop in school grades, chronic bloodshot eyes/secretive isolation, unexplained cash theft at home, violent mood swings, neglected personal hygiene, and ditching old wholesome friends.',
          },
          {
            label: 'NDLEA & NAFDAC Complementary Enforcement + Rehabilitation',
            detail: 'NDLEA intercepts smugglers at airports/borders, destroys cannabis plantations, and runs War Against Drug Abuse (WADA) sensitisation & counselling centres; NAFDAC bans toxic fake drugs, enforces prescription rules on codeine/tramadol, and inspects food/drug factories.',
          },
        ],
      },
      {
        title: '3. NEVER Swap NDLEA and NAFDAC in Objective Questions!',
        paragraphs: [
          'Both acronyms contain "Drug," making them the #1 pair swapped by distracted students:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'NDLEA (Narcotics Police) vs NAFDAC (Food & Medicine Safety Regulator)!',
          body: '• NDLEA (National Drug Law Enforcement Agency — Decree 48 of 1989): Arrests cocaine/heroin/cannabis/methamphetamine smugglers and illicit dealers.\n• NAFDAC (National Agency for Food and Drug Administration and Control — 1993): Approves NAFDAC numbers on bottled water, bread, cosmetics, and legitimate pharmacy medicines, and raids fake/expired medical drug markets!',
        },
      },
    ],
    examTraps: [
      'Self-medication (buying antibiotics or painkillers over the counter without proper medical prescription or stopping doses halfway) IS a form of drug abuse—it fuels dangerous antibiotic resistance.',
      'Rehabilitation + medical detoxification + family counselling—NOT stigma or beatings—recover addicted youth sustainably.',
      'Alcohol and tobacco are LEGAL for adults yet still count as psychoactive substances capable of severe addiction, organ disease, and road accidents when abused.',
    ],
    recap: [
      'Drug abuse covers both illicit narcotics (cocaine, cannabis, meth) and improper non-medical misuse of prescription medicines (tramadol, codeine).',
      'Peer pressure, curiosity, family breakdown, stress, and easy street availability trigger abuse.',
      'Consequences include psychosis, organ damage, school dropout, crime, cult violence, and fatal road accidents.',
      'NDLEA enforces illicit narcotics laws while NAFDAC guarantees legal food/medicine quality; WADA education and sympathetic rehabilitation curb addiction.',
    ],
    quiz: [
      {
        id: '10-3-3-q1',
        question: 'Which Nigerian agency is specifically mandated to arrest illicit cocaine, cannabis, and methamphetamine smugglers and eradicate illegal drug trafficking?',
        options: ['NAFDAC', 'NDLEA', 'NAPTIP', 'SON'],
        correctIndex: 1,
        explanation: 'NDLEA (National Drug Law Enforcement Agency) enforces narcotics laws against illicit trafficking and abuse.',
      },
      {
        id: '10-3-3-q2',
        question: 'How does NAFDAC’s primary mandate differ from that of NDLEA?',
        options: [
          'NAFDAC arrests border cocaine cartels while NDLEA inspects bakery flour',
          'NAFDAC regulates quality, safety, and registration of legal foods, cosmetics, water, and pharmaceutical medicines (fighting fake/expired drugs), whereas NDLEA combats illicit narcotics',
          'NAFDAC regulates elections',
          'They have identical laws with zero difference',
        ],
        correctIndex: 1,
        explanation: 'NAFDAC ensures legitimate consumables and medical drugs are safe and authentic; NDLEA polices illegal narcotic substances.',
      },
      {
        id: '10-3-3-q3',
        question: 'Which scenario represents drug abuse even though the medicine itself was bought from a licensed pharmacy?',
        options: [
          'Finishing a doctor-prescribed malaria course on schedule',
          'Drinking codeine cough syrup or swallowing strong tramadol pills recreationally to "get high" without medical need',
          'Taking prescribed insulin for diabetes',
          'Checking expiry dates before taking paracetamol',
        ],
        correctIndex: 1,
        explanation: 'Using legitimate prescription medicines for non-medical euphoria or excessive self-medication is drug abuse.',
      },
      {
        id: '10-3-3-q4',
        question: 'What is "drug tolerance" in substance dependency?',
        options: [
          'Being polite to pharmacists',
          'The body’s adaptation so a user requires progressively larger doses to feel the same initial effect, increasing overdose danger',
          'Complete immunity to all poisons',
          'Refusing peer pressure at parties',
        ],
        correctIndex: 1,
        explanation: 'Increasing tolerance traps users into higher toxic doses, risking respiratory failure or organ damage.',
      },
      {
        id: '10-3-3-q5',
        question: 'Which common teen influence ranks among the top triggers of initial substance experimentation?',
        options: [
          'Peer-group pressure and desire for acceptance',
          'Daily civic assemblies',
          'High library fines',
          'Strict balanced sports clubs',
        ],
        correctIndex: 0,
        explanation: 'Desire to fit into a cool peer clique pushes many adolescents toward their first cigarette, cannabis puff, or syrup mix.',
      },
      {
        id: '10-3-3-q6',
        question: 'Which behavioural pattern warns parents and teachers that a student may be struggling with substance abuse?',
        options: [
          'Consistent homework completion and healthy sports attendance',
          'Sudden steep drop in grades, unexplained cash missing at home, secretive isolation, and volatile mood swings',
          'Joining the debate club',
          'Wearing clean school uniforms',
        ],
        correctIndex: 1,
        explanation: 'Noticeable drops in academic commitment, inexplicable money demand, mood volatility, and secretive circles signal trouble.',
      },
      {
        id: '10-3-3-q7',
        question: 'Why does alcohol or depressant abuse directly endanger innocent third parties on public highways?',
        options: [
          'It improves night vision',
          'It slows reaction time, impairs judgment, and causes blurred vision, triggering fatal vehicular crashes',
          'It lowers tyre friction',
          'It doubles engine speed automatically',
        ],
        correctIndex: 1,
        explanation: 'Drink-driving kills sober passengers and pedestrians alongside intoxicated drivers.',
      },
      {
        id: '10-3-3-q8',
        question: 'What is the most effective holistic response to help a youth already caught in drug addiction?',
        options: [
          'Permanent banishment from school and public humiliation',
          'Supervised medical detoxification, psychological counselling, rehabilitation centres, and supportive family/community reintegration',
          'Giving them double money to buy calmer pills',
          'Ignoring the addiction completely',
        ],
        correctIndex: 1,
        explanation: 'Addiction is both a behavioural and physiological disorder requiring compassionate medical rehab and peer-environment reform.',
      },
    ],
  },
  {
    topicId: '10-3-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Peace (Negative vs Positive Peace)',
        definition:
          'Negative peace is simply the absence of open war, shooting, or physical violence; Positive peace (Johan Galtung) means presence of social justice, mutual respect, equitable opportunity, and non-violent mechanisms that prevent conflicts before they erupt.',
      },
      {
        term: 'Conflict & Conflict Resolution',
        definition:
          'Conflict is serious disagreement, clash of interests, or hostility between individuals, ethnic/religious communities, or nations; Conflict Resolution encompasses structured peaceful methods—Dialogue, Negotiation, Mediation, Arbitration, and Adjudication—to settle disputes fairly.',
      },
      {
        term: 'Alternative Dispute Resolution (ADR)',
        definition:
          'Out-of-court voluntary conflict-settlement processes (Negotiation, Mediation, Conciliation, Arbitration) that preserve relationships, save time/legal fees, and achieve win-win compromises.',
      },
    ],
    bigIdea:
      'Think every conflict is bad? Not always! Disagreements about school rules or state budgets are normal—what destroys a nation is turning disagreement into VIOLENCE! Know the escalation ladder of peaceful Alternative Dispute Resolution (ADR): 1) Negotiation = two sides talk directly; 2) Mediation = neutral third party facilitates dialogue (we choose the deal); 3) Arbitration = neutral umpire hears both sides and issues a binding award; 4) Litigation = full formal court judge!',
    sections: [
      {
        title: '1. Peaceful Conflict Resolution Ladder (Compare Every Method!)',
        paragraphs: [
          'Distinguish the five primary mechanisms used to settle interpersonal, communal, industrial, and international disputes:',
        ],
        table: {
          headers: ['Resolution Method', 'Who Makes the Final Decision?', 'Key Advantage / Setting'],
          rows: [
            ['Negotiation', 'The disputing parties themselves face-to-face (no outsider!)', 'Fastest, cheapest, preserves goodwill (e.g., union vs employer wage talk)'],
            ['Mediation', 'Disputing parties still agree voluntarily—neutral Mediator ONLY guides calm dialogue & softens deadlock', 'Ideal for family, community, & business disputes wanting win-win harmony'],
            ['Conciliation', 'Neutral Conciliator actively drafts and proposes settlement terms for parties to accept/reject', 'Used widely in labour/industrial disputes (Ministry of Labour conciliators)'],
            ['Arbitration', 'Neutral Arbitrator / Panel hears evidence and issues a binding decision ("Arbitral Award")', 'Faster & private vs public courts; common in commercial & international treaties'],
            ['Litigation (Adjudication)', 'Formal State Judge in an open Court of Law gives binding judgment enforced by state sheriffs', 'Necessary for serious crimes or constitutional rights; slow & adversarial'],
          ],
        },
      },
      {
        title: '2. Causes of Communal/National Conflict & Peace-Building Agents',
        paragraphs: [
          'Identify why communal clashes, farmer-herder tensions, and international wars break out, plus who prevents them:',
        ],
        bullets: [
          {
            label: 'Common Conflict Triggers in Nigeria & Africa',
            detail: 'Land/boundary & grazing-route disputes, ethnic/religious intolerance and hate speech, unequal resource allocation/marginalization, youth unemployment, disputed chieftaincy/election outcomes, and proliferation of small arms.',
          },
          {
            label: 'National & International Peacekeeping Institutions',
            detail: 'Institute for Peace and Conflict Resolution (IPCR, Abuja); Inter-Religious Councils (NIREC); Traditional Rulers & Elders; ECOWAS (ECOMOG peacekeeping in Liberia/Sierra Leone); African Union (AU); United Nations Security Council & UN Peacekeepers ("Blue Helmets").',
          },
        ],
      },
      {
        title: '3. Mediation vs Arbitration — Who Decides?',
        paragraphs: [
          'Never confuse a Mediator with an Arbitrator in WAEC/JAMB multiple-choice questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Mediator Helps You Decide; Arbitrator Decides For You!',
          body: '• MEDIATOR: A neutral referee/facilitator who cannot force any settlement—the two disputing parties retain full power to accept or walk away.\n• ARBITRATOR: Acts like a private judge chosen by the parties—hears evidence from both sides and hands down a legally binding ruling (an "Award")!',
        },
      },
    ],
    examTraps: [
      'A Mediator has NO authority to impose a binding verdict on disputing parties—only an Arbitrator or Court Judge issues binding rulings.',
      '"Negative peace" merely pauses shooting (like an uneasy ceasefire), whereas "Positive peace" resolves root injustices (poverty, discrimination, bias) so conflict does not restart.',
      'ECOMOG (ECOWAS Monitoring Group) represents West Africa’s landmark regional peacekeeping force initiated in 1990 with major Nigerian leadership.',
    ],
    recap: [
      'Negative peace is absence of war; positive peace pairs non-violence with justice, fairness, and inclusion.',
      'Conflicts stem from scarce land/resources, religious/ethnic prejudice, injustice, election fraud, and intolerance.',
      'ADR resolves disputes non-violently through Negotiation (direct), Mediation (facilitated), Conciliation (proposed terms), and Arbitration (binding private award).',
      'National and global peace depends on dialogue, tolerance, just governance, IPCR, AU, ECOWAS, and the UN.',
    ],
    quiz: [
      {
        id: '10-3-4-q1',
        question: 'What is the key legal difference between Mediation and Arbitration?',
        options: [
          'Mediation uses police force; arbitration uses street crowds',
          'A mediator merely helps disputing parties reach their own voluntary agreement, whereas an arbitrator hears both sides and issues a binding award',
          'Arbitration bans witnesses',
          'Mediation only occurs in Supreme Court',
        ],
        correctIndex: 1,
        explanation: 'In mediation, parties own the outcome; in arbitration, the chosen arbitrator renders a binding decision.',
      },
      {
        id: '10-3-4-q2',
        question: 'What distinguishes "Positive Peace" from "Negative Peace"?',
        options: [
          'Positive peace relies purely on military curfews',
          'Negative peace is merely the absence of open fighting, while positive peace adds social justice, fairness, and peaceful institutions removing root conflict drivers',
          'Positive peace eliminates all courts',
          'Negative peace means total prosperity',
        ],
        correctIndex: 1,
        explanation: 'Stopping gunfire alone leaves grievances simmering; positive peace addresses exclusion and injustice.',
      },
      {
        id: '10-3-4-q3',
        question: 'Which West African regional military/peacekeeping initiative helped restore stability during the Liberian and Sierra Leonean civil wars in the 1990s?',
        options: ['NATO', 'ECOMOG (ECOWAS Monitoring Group)', 'OPEC', 'NAFTA'],
        correctIndex: 1,
        explanation: 'ECOWAS deployed ECOMOG, heavily supported by Nigeria and Ghana, to halt West African civil conflicts.',
      },
      {
        id: '10-3-4-q4',
        question: 'Which conflict-resolution approach involves only the two disputing parties talking directly without any third-party outsider?',
        options: ['Litigation', 'Arbitration', 'Negotiation', 'Conciliation'],
        correctIndex: 2,
        explanation: 'Negotiation is bilateral direct dialogue between the involved parties themselves.',
      },
      {
        id: '10-3-4-q5',
        question: 'Which Nigerian federal institute located in Abuja specializes in researching conflict early-warning and promoting peaceful mediation across communities?',
        options: [
          'Institute for Peace and Conflict Resolution (IPCR)',
          'NAFDAC',
          'NNPC',
          'JAMB',
        ],
        correctIndex: 0,
        explanation: 'Established in 2000, IPCR serves as Nigeria’s official peace research and intervention think-tank.',
      },
      {
        id: '10-3-4-q6',
        question: 'How does religious tolerance prevent violent communal conflicts in plural societies?',
        options: [
          'By outlawing all faiths except one',
          'By teaching mutual respect for neighbours’ peaceful worship, refusing hate speech, and cooperating on shared civic needs',
          'By closing schools during festivals',
          'By segregating markets by religion',
        ],
        correctIndex: 1,
        explanation: 'Respecting constitutional freedom of conscience prevents manipulation of faith differences by selfish politicians.',
      },
      {
        id: '10-3-4-q7',
        question: 'Which factor commonly triggers recurring communal clashes in rural agricultural zones?',
        options: [
          'Unresolved land-boundary and scarce water/grazing-resource disputes worsened by inflammatory rumours',
          'Abundant universal high-speed internet',
          'Excessive public libraries',
          'Prompt neutral court settlements',
        ],
        correctIndex: 0,
        explanation: 'Competition over land boundaries, farm plots, and water access escalates rapidly without early fair mediation.',
      },
      {
        id: '10-3-4-q8',
        question: 'Why are traditional rulers and community elders often effective first-line mediators in local Nigerian disputes?',
        options: [
          'They command jet fighters',
          'They enjoy deep cultural legitimacy, understand local history, and prioritize restoring ongoing neighbourly harmony over punishing losers',
          'They bypass the Constitution entirely',
          'They charge higher legal fees than Senior Advocates',
        ],
        correctIndex: 1,
        explanation: 'Customary mediation restores community bonds quickly before bitterness hardens into formal lawsuits or clashes.',
      },
    ],
  },
  {
    topicId: '10-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Poverty (Absolute vs Relative)',
        definition:
          'A state of severe material deprivation where individuals lack adequate income or resources to meet basic needs (nutritious food, clean water, shelter, healthcare, basic schooling). Absolute poverty fails minimum biological survival thresholds (e.g., World Bank <$2.15/day); Relative poverty falls noticeably behind average living standards in one’s society.',
      },
      {
        term: 'Poverty Alleviation',
        definition:
          'Deliberate government, NGO, and private-sector policies and empowerment programmes aimed at reducing extreme deprivation, building marketable skills, generating employment, and breaking intergenerational poverty cycles.',
      },
      {
        term: 'Youth Empowerment & Vocational Skills',
        definition:
          'Equipping young citizens with practical trade, digital, agricultural, and entrepreneurial competencies—plus start-up micro-credit and tools—so they become self-reliant job creators rather than idle job seekers.',
      },
    ],
    bigIdea:
      'Think of the famous proverb: "Give a hungry person a fish, and they eat for one day; teach them how to fish and lend them a net, and they feed their whole street!" Cash handouts during elections keep people poor and dependent—REAL poverty alleviation combines quality basic education, vocational/digital skills (coding, solar installation, tailoring, mechanized farming), affordable micro-credit, steady electricity/roads, and corruption-free governance!',
    sections: [
      {
        title: '1. Causes of Poverty & Notable Nigerian Poverty Alleviation Initiatives',
        paragraphs: [
          'Link structural causes of poverty directly to Nigerian government agencies created to tackle unemployment and deprivation:',
        ],
        table: {
          headers: ['Nigerian Agency / Programme', 'Creation / Focus', 'Core Empowerment Mechanism'],
          rows: [
            ['NDE (National Directorate of Employment — 1986)', 'Vocational & Entrepreneurship Skills', 'Trains unemployed youth in carpentry, welding, ICT, tailoring & agribusiness, plus starter loans'],
            ['NAPEP (2001) & N-Power / NSIP (2016+)', 'Direct youth stipends & conditional social safety nets', 'Deploys graduates/non-graduates into teaching (N-Teach), health, agro-extension, & conditional cash transfers to poorest households'],
            ['SMEDAN & Bank of Industry (BOI) / NIRSAL', 'Micro, Small & Medium Enterprises (MSMEs) & Agric', 'Business registration coaching, single-digit credit, and agricultural risk-sharing loans for farmers'],
            ['UBEC (Universal Basic Education Commission)', 'Free compulsory 9-year schooling (Primary + JSS)', 'Breaks long-term illiteracy—the strongest root driver of intergenerational poverty'],
          ],
        },
      },
      {
        title: '2. Why Some Poverty Programmes Failed — and What Actually Works',
        paragraphs: [
          'WAEC essays often ask why poverty persists despite decades of multi-billion-naira empowerment schemes:',
        ],
        bullets: [
          {
            label: 'Key Causes of Persistent Poverty',
            detail: 'Poor basic infrastructure (unreliable electricity kills small barbers/welders!), educational mismatch (certificates without practical skills), corruption/diversion of empowerment funds to political loyalists, rapid population growth outpacing jobs, and inflation.',
          },
          {
            label: 'Why Empowerment Programmes Sometimes Fail',
            detail: '"Politicization" (sharing sewing machines only to party thugs who immediately sell them), lack of post-training start-up capital, poor monitoring, and abrupt abandonment whenever a new Governor/President takes office.',
          },
          {
            label: 'Sustainable Solutions',
            detail: 'Fix power/transport infrastructure, integrate hands-on vocational/tech skills inside secondary schools, give transparent merit-based micro-loans (no political middlemen), modernize agriculture value chains, and curb inflation.',
          },
        ],
      },
      {
        title: '3. Absolute vs Relative Poverty — Know the Exact Threshold Idea!',
        paragraphs: [
          'Check how economists and civic textbooks contrast these two terms:',
        ],
        callout: {
          kind: 'example',
          title: 'Absolute Poverty vs Relative Poverty',
          body: '• ABSOLUTE POVERTY: Unable to afford basic human survival essentials (daily calories, clean water, basic shelter, essential medicine)—measured against a fixed international survival poverty line.\n• RELATIVE POVERTY: Having basic food and shelter, yet earning far below the prevailing standard of living in your own city/country (unable to afford internet, safe transport, or normal schooling peers take for granted).',
        },
      },
    ],
    examTraps: [
      'NDE stands for "National Directorate of Employment" (1986)—focused specifically on practical vocational/self-employment training—do NOT confuse with NAPEP or NAFDAC.',
      'Poverty alleviation is NOT sustainable via one-off cash handouts alone; true empowerment pairs SKILL ACQUISITION + MICRO-CREDIT + INFRASTRUCTURE (electricity, roads, security).',
      'Lack of reliable electricity directly drives poverty by inflating costs for small artisans (welders, tailors, cold-room sellers, cybercafés) who must burn expensive generator fuel.',
    ],
    recap: [
      'Absolute poverty deprives people of basic biological essentials; relative poverty measures exclusion compared to societal averages.',
      'Root causes include unemployment, illiteracy, corruption, poor infrastructure (power/roads), inflation, and violent instability.',
      'Nigeria’s poverty reduction toolkit includes NDE, SMEDAN, BOI, UBEC, and conditional social investment programmes.',
      'Empowerment succeeds when transparent merit delivery, practical vocational/digital skills, access to cheap credit, and steady infrastructure work together.',
    ],
    quiz: [
      {
        id: '10-3-5-q1',
        question: 'Which statement accurately distinguishes Absolute Poverty from Relative Poverty?',
        options: [
          'Absolute poverty only affects wealthy nations',
          'Absolute poverty is inability to afford basic biological survival essentials (food, clean water, shelter), whereas relative poverty compares one’s living standard to the average in one’s society',
          'Relative poverty means having zero food or water',
          'Both terms mean identical things',
        ],
        correctIndex: 1,
        explanation: 'Absolute poverty measures survival deprivation against a fixed basket; relative poverty tracks inequality within a specific community.',
      },
      {
        id: '10-3-5-q2',
        question: 'Which Nigerian federal agency established in 1986 specializes in training unemployed youth in practical vocational skills and promoting self-employment?',
        options: [
          'NDE (National Directorate of Employment)',
          'NAFDAC',
          'INEC',
          'FRSC',
        ],
        correctIndex: 0,
        explanation: 'NDE equips youth with artisanal, agricultural, and entrepreneurial skills to become self-employed.',
      },
      {
        id: '10-3-5-q3',
        question: 'Why does erratic electricity supply act as a direct driver of urban poverty in Nigeria?',
        options: [
          'Artisans like tailors, welders, hairdressers, and ICT operators waste tiny profits buying petrol/diesel for generators or shut down entirely',
          'Electricity makes crops grow too fast',
          'Solar panels become free',
          'It reduces bank interest rates',
        ],
        correctIndex: 0,
        explanation: 'Reliable grid power lowers operating expenses for MSMEs, letting small businesses hire apprentices and expand output.',
      },
      {
        id: '10-3-5-q4',
        question: 'What is the most frequent reason government youth-empowerment programmes fail to achieve lasting poverty reduction?',
        options: [
          'Youths prefer long-term training',
          'Politicization, diversion of funds/equipment to party loyalists, and failure to follow up after one-off distributions',
          'Too many vocational skills offered',
          'Excessive transparent auditing',
        ],
        correctIndex: 1,
        explanation: 'Diverting starter kits to partisan cronies rather than trained merit applicants undermines genuine empowerment.',
      },
      {
        id: '10-3-5-q5',
        question: 'Which agency specifically provides business advisory support and capacity building for Micro, Small, and Medium Enterprises (MSMEs) in Nigeria?',
        options: ['SMEDAN', 'NDLEA', 'NAPTIP', 'NHRC'],
        correctIndex: 0,
        explanation: 'Small and Medium Enterprises Development Agency of Nigeria (SMEDAN) nurtures small businesses across Nigeria.',
      },
      {
        id: '10-3-5-q6',
        question: 'How does free compulsory 9-year Universal Basic Education (UBEC) combat intergenerational poverty?',
        options: [
          'It guarantees automatic civil service jobs to 10-year-olds',
          'Literacy, numeracy, and foundational skills allow children of poor parents to access higher vocational/professional earnings rather than inheriting poverty',
          'It bans private schools',
          'It replaces agriculture completely',
        ],
        correctIndex: 1,
        explanation: 'Education builds human capital—raising productivity, health awareness, and lifetime earning mobility.',
      },
      {
        id: '10-3-5-q7',
        question: 'Which approach offers the most sustainable way to empower a young school-leaver out of poverty?',
        options: [
          'Giving them a one-time ₦5,000 election gift',
          'Providing market-relevant vocational/digital training alongside mentorship and accessible low-interest start-up micro-credit',
          'Promising future employment after four years without training',
          'Discouraging self-employment',
        ],
        correctIndex: 1,
        explanation: 'Combining skills + start-up capital + market access transforms unemployed youth into productive entrepreneurs.',
      },
      {
        id: '10-3-5-q8',
        question: 'What is the "vicious cycle of poverty"?',
        options: [
          'A recycling factory in Lagos',
          'Low income → poor nutrition/education/savings → low productivity → back to low income across generations unless interrupted',
          'Paying regular municipal taxes',
          'Saving income in cooperatives',
        ],
        correctIndex: 1,
        explanation: 'Without outside intervention (education, healthcare, credit, infrastructure), poverty reproduces itself from parent to child.',
      },
    ],
  },
  {
    topicId: '10-3-6',
    readMinutes: 11,
    diagramId: 'civic-agencies-matcher',
    definitions: [
      {
        term: 'Human Trafficking (NAPTIP)',
        definition:
          'The illegal recruitment, transportation, harbouring, or receipt of human beings by force, fraud, deception, or abduction for exploitation (forced labour, domestic servitude, sexual prostitution, or organ harvesting)—combated in Nigeria by NAPTIP (National Agency for the Prohibition of Trafficking in Persons, 2003).',
      },
      {
        term: 'Cultism (Campus & Street Secret Confraternities)',
        definition:
          'Unlawful secret groups operating through hidden oaths, nocturnal initiations, intimidation, violence, and weapon clashes—banned under Section 38(4) of Nigeria’s Constitution and university regulations.',
      },
      {
        term: 'HIV/AIDS Awareness, Stigmatization & Road Safety (FRSC)',
        definition:
          'HIV (Human Immunodeficiency Virus) weakens CD4 immune cells leading to AIDS; CANNOT spread via handshakes, hugging, shared utensils, or mosquitoes! Stigmatization (shunning PLWHA) drives people away from life-saving testing and Antiretroviral Therapy (ART). Separately, FRSC enforces traffic safety and highway discipline.',
      },
    ],
    bigIdea:
      'These social issues share ONE huge civic truth: silence, ignorance, and shame keep them alive! Human traffickers lure desperate teens with fake "European hairdressing/football scholarships" until NAPTIP intercepts them; secret cult groups exploit lonely freshmen craving "protection" before trapping them in blood oaths; and HIV stigma makes frightened patients skip free ART pills that let HIV-positive citizens live full, healthy lives with zero transmission! Education + empathy + strong agencies break every single one.',
    sections: [
      {
        title: '1. Four Major Social Issues, Root Causes & Responsible Agencies',
        paragraphs: [
          'Use the interactive Civic Agencies Matcher above and master the distinctions across all four high-yield WAEC social issues:',
        ],
        table: {
          headers: ['Social Issue', 'Root Causes & Warning Signs', 'Prevention & Lead Nigerian Agency'],
          rows: [
            ['Human Trafficking', 'Extreme poverty, fake job/Europe promises ("japa" traps), broken homes, greed, porous borders', 'NAPTIP (2003) prosecutes traffickers, rescues/rehabilitates victims; verify overseas jobs; public awareness'],
            ['Cultism (Secret Societies)', 'Desire for false power/campus protection, peer pressure, weak parenting, poor exam preparation, politician sponsorship as thugs', 'University expulsions, moral orientation, strong parental oversight, police/anti-cult laws (Const. Sec. 38(4))'],
            ['HIV/AIDS & Stigmatization', 'Unprotected sexual contact, unscreened blood transfusion, shared unsterilized needles/razors, mother-to-child transmission', 'ABC prevention, free confidential testing, Antiretroviral Therapy (ART via NACA), strict ban on workplace/school stigma'],
            ['Road Crashes & Indiscipline', 'Over-speeding, drunk driving, phone distraction, underage driving, bad roads, unroadworthy tyres', 'FRSC (Federal Road Safety Corps — 1988): licences, speed limits, seatbelts, highway rescue'],
          ],
        },
      },
      {
        title: '2. HIV/AIDS Myths vs Medical Facts (Crucial Exam Check!)',
        paragraphs: [
          'WAEC/JAMB questions regularly test which transmission routes are REAL versus MYTH, plus how stigma harms society:',
        ],
        bullets: [
          {
            label: 'Four True Transmission Routes ONLY',
            detail: '1) Unprotected sexual intercourse with an infected partner; 2) Transfusion of unscreened infected blood; 3) Sharing infected needles, syringes, razors, or piercing tools; 4) Infected mother to baby during pregnancy, childbirth, or breastfeeding (preventable via medical PMTCT care!).',
          },
          {
            label: 'How HIV Is NEVER Transmitted',
            detail: 'Shaking hands, hugging, sharing plates/spoons/toilet seats, mosquito bites, coughing/sneezing, or sitting in the same classroom or church!',
          },
          {
            label: 'Why Stigmatization Is Dangerous & Unconstitutional',
            detail: 'Firing HIV-positive workers or shunning students violates Section 42 (Freedom from Discrimination) AND frightens untested citizens from seeking free ART treatment that suppresses viral load.',
          },
        ],
      },
      {
        title: '3. Remember What NAPTIP Stands For & Why Cults Target Freshmen!',
        paragraphs: [
          'Keep these exact exam specifics sharp:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Human Trafficking ≠ Legal Migration; Cults Target Vulnerable Newcomers!',
          body: '• NAPTIP = National Agency for the Prohibition of Trafficking in Persons (established 2003, championed by WOTCLEF).\n• Smuggling of migrants vs Trafficking: Even when a young victim initially "consents" out of deception ("you’ll work in an Italian salon"), once fraud/coercion/exploitation is involved, it is legally HUMAN TRAFFICKING!\n• Campus Cults rarely announce themselves as cults—they pose as "helpful social clubs" helping stressed freshers register or find hostels before trapping them in secret nocturnal oaths!',
        },
      },
    ],
    examTraps: [
      'HIV cannot be transmitted by mosquito bites, handshakes, hugging, or sharing cups/toilets—stigma rooted in those myths violates human dignity.',
      'NAPTIP handles HUMAN TRAFFICKING and forced labour/child abuse—NEVER confuse NAPTIP with NDLEA (illicit narcotics) or FRSC (highway safety).',
      'University cultism traces back historically in Nigeria to the Pyrates Confraternity (1952, UI—originally a non-violent anti-colonial literary group) before degenerating in later decades into violent armed street/campus cults.',
    ],
    recap: [
      'Human trafficking exploits poverty and false migration promises; NAPTIP arrests traffickers and rehabilitates victims.',
      'Campus cultism relies on peer pressure, false promises of protection, and secret violent oaths; education, values, and law enforcement eradicate it.',
      'HIV spreads strictly through infected bodily fluids (unprotected sex, unscreened blood, shared sharps, mother-to-child)—never casual contact; ending stigma saves lives through ART.',
      'FRSC enforces road discipline, seatbelts, speed limits, and highway rescue to curb traffic fatalities.',
    ],
    quiz: [
      {
        id: '10-3-6-q1',
        question: 'Which Nigerian federal agency was established in 2003 specifically to combat human trafficking, child labour exploitation, and rehabilitate rescued victims?',
        options: ['NDLEA', 'NAPTIP', 'FRSC', 'EFCC'],
        correctIndex: 1,
        explanation: 'NAPTIP (National Agency for the Prohibition of Trafficking in Persons) leads Nigeria’s fight against trafficking.',
      },
      {
        id: '10-3-6-q2',
        question: 'Which activity poses ZERO risk of transmitting HIV between two classmates?',
        options: [
          'Sharing unsterilized razor blades or syringes',
          'Receiving unscreened blood transfusion',
          'Shaking hands, sharing lunch plates, and sitting side by side in class',
          'Unprotected sexual intercourse',
        ],
        correctIndex: 2,
        explanation: 'HIV does not survive casually on skin, plates, toilet seats, or via mosquito bites; only specific blood/fluid exchanges transmit it.',
      },
      {
        id: '10-3-6-q3',
        question: 'Why does discriminating against and shunning People Living With HIV/AIDS (PLWHA) worsen public health?',
        options: [
          'It cures the virus faster',
          'Fear of stigma discourages people from getting tested and starting life-saving Antiretroviral Therapy (ART), increasing hidden spread',
          'It lowers hospital drug supplies',
          'Mosquitoes spread HIV faster during isolation',
        ],
        correctIndex: 1,
        explanation: 'Safe, supportive non-discriminatory testing allows early ART treatment, keeping patients healthy and halting transmission.',
      },
      {
        id: '10-3-6-q4',
        question: 'How do traffickers most commonly lure vulnerable youths into human trafficking?',
        options: [
          'Transparently announcing slavery plans upfront',
          'Using deceptive promises of lucrative overseas jobs, modelling contracts, or foreign scholarships to trap victims into debt bondage',
          'Publishing contracts through NAPTIP',
          'Paying high local university fees openly',
        ],
        correctIndex: 1,
        explanation: 'Fraud and false "abroad opportunity" promises lure victims into forced labour or sexual exploitation.',
      },
      {
        id: '10-3-6-q5',
        question: 'Which factor ranks high among causes of campus cultism among Nigerian secondary and tertiary students?',
        options: [
          'Strict balanced study habits',
          'Peer pressure, craving false security/protection, broken home upbringing, and political thuggery patronage',
          'Abundant sports scholarships',
          'Mandatory civic classes',
        ],
        correctIndex: 1,
        explanation: 'Insecurity, bad peers, weak family guidance, and politicians hiring students as thugs sustain campus cult groups.',
      },
      {
        id: '10-3-6-q6',
        question: 'Which Nigerian agency is responsible for enforcing highway speed limits, driver licensing, seatbelt compliance, and road accident rescue?',
        options: [
          'NACA',
          'FRSC (Federal Road Safety Corps)',
          'ICPC',
          'SMEDAN',
        ],
        correctIndex: 1,
        explanation: 'Created in 1988, the Federal Road Safety Corps (FRSC) regulates highway traffic safety and emergency rescue.',
      },
      {
        id: '10-3-6-q7',
        question: 'What does Antiretroviral Therapy (ART) accomplish for someone living with HIV?',
        options: [
          'It spreads the virus faster',
          'It suppresses viral replication dramatically, protects the immune system, and enables a long, productive, healthy life',
          'It eliminates the need for blood screening in hospitals',
          'It replaces all food nutrients',
        ],
        correctIndex: 1,
        explanation: 'Modern consistent ART suppresses HIV viral load to undetectable levels, preserving immunity and preventing transmission.',
      },
      {
        id: '10-3-6-q8',
        question: 'Which effective measure helps schools and parents prevent students from joining secret cults?',
        options: [
          'Ignoring bullying and threatening quiet students',
          'Early value education, vigilant counselling/mentoring, swift disciplinary sanctions against cult violence, and positive extracurricular clubs',
          'Banning all student debates',
          'Allowing nocturnal secret campus initiations',
        ],
        correctIndex: 1,
        explanation: 'Supportive mentorship, healthy campus clubs, and firm law enforcement strip secret cults of appeal and impunity.',
      },
    ],
  },
];
