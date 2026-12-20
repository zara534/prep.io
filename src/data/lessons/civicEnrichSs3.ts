import { LessonEnrichment } from './chemEnrichSs1';

export const CIVIC_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '10-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. UDHR (1948) Milestones & Three Generations of Human Rights',
        paragraphs: [
          'Memorise the exact **Universal Declaration of Human Rights (UDHR)** anchor facts: adopted **December 10, 1948** by the UN General Assembly in **Paris, France**, containing **30 Articles** (hence **Dec 10 = International Human Rights Day**!).',
        ],
        equation: 'UDHR: Dec 10, 1948 · Paris, France · 30 Articles   |   Characteristics: Universal · Inalienable · Indivisible · Inherent',
        table: {
          headers: ['Generation of Rights', 'Focus', 'Examples'],
          rows: [
            ['**1st Generation**', 'Civil & Political (Liberty)', 'Life, free speech, fair trial, vote, religion'],
            ['**2nd Generation**', 'Economic, Social & Cultural', 'Education, work, healthcare, housing, social security'],
            ['**3rd Generation**', 'Collective / Solidarity', 'Clean environment, peace, development, self-determination'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: 7 Core UDHR Freedoms & Protection Roles',
          body: '1. Equality & freedom from discrimination (Art. 1–2).\n2. Right to life, liberty & security (Art. 3).\n3. Freedom from slavery & torture (Art. 4–5).\n4. Fair trial & presumption of innocence (Art. 10–11).\n5. Freedom of thought, conscience, religion & expression (Art. 18–19).\n6. Right to peaceful assembly & political participation (Art. 20–21).\n7. Right to education & decent work (Art. 23, 26).\n**Protection roles**: State enforces courts + **NHRC** (National Human Rights Commission); citizens report abuses, support legal aid, & avoid violating others’ rights!',
        },
      },
    ],
    examTraps: [
      'UDHR was adopted in **Paris (Palais de Chaillot), December 10, 1948** — NOT New York or Geneva! (Though the UN HQ is New York.)',
    ],
  },
  '10-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Major Rule-of-Law Violations & Legal Remedies (Habeas Corpus / Mandamus)',
        paragraphs: [
          'Paper 2 essays examine **extrajudicial killings, arbitrary detention beyond 24–48 hrs, disobeying court orders, arrest by proxy, torture/forced confessions, and selective prosecution**. Pair every violation with its exact **judicial writ remedy**!',
        ],
        equation: 'Writs: Habeas Corpus (bring detained body!) | Mandamus (compel public duty) | Injunction (stop unlawful act) | Prohibition',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Fighting Rule-of-Law Abuse (15 Marks)',
          body: '• **Habeas Corpus**: Court order forcing police/detainers to produce a detained citizen and prove lawful cause for detention.\n• **Arrest by Proxy (ILLEGAL)**: Police detaining a suspect’s brother/mother/spouse to force the suspect to turn themselves in — blatantly breaches **Sec. 35** & the Administration of Criminal Justice Act (ACJA)!\n• **Institutional Fixes**: True **judicial financial autonomy**, body-cams/recorded interrogations stopping torture, active **NHRC / Public Complaints Commission**, and brave free press.',
        },
      },
    ],
    examTraps: [
      'Under Nigeria’s Constitution & ACJA, **forced/tortured confessions are inadmissible** in court and **arresting a relative in place of a suspect (proxy arrest)** is strictly illegal!',
    ],
  },
  '10-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. EFCC vs ICPC vs CCB/CCT (Nigeria’s Anti-Corruption Architecture)',
        paragraphs: [
          'WAEC/JAMB Objective questions constantly swap **EFCC**, **ICPC**, and **CCB/CCT**! Memorise exact **launch years** and **distinct mandates** so you never miss a match.',
        ],
        equation: 'ICPC (2000): Public-Sector Bribery & Systems | EFCC (2003): Financial Crimes, Fraud & Money Laundering | CCB: Asset Declaration',
        table: {
          headers: ['Agency', 'Year', 'Exact Core Mandate'],
          rows: [
            ['**CCB / CCT** (Code of Conduct Bureau/Tribunal)', '1979/1999 Const.', 'Mandatory **asset declaration** & conflict-of-interest checks for **public officers**'],
            ['**ICPC** (Indep. Corrupt Practices Comm.)', '2000', 'Bribery, abuse of office & corruption **inside public institutions** + systemic prevention'],
            ['**EFCC** (Economic & Financial Crimes Comm.)', '2003', 'Advance-fee fraud (**419**), money laundering, embezzlement, cybercrime (**public & private!**)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: 5 Practical Ways to Curb Corruption (15 Marks)',
          body: '1. Strengthen **whistleblower protection** & anonymous reporting.\n2. **Digitize government payments & procurement** (TSA, e-bidding) to cut ghost workers & cash theft.\n3. Enforce **swift, impartial prosecution & asset forfeiture** with zero sacred cows.\n4. Pay **living wages** & teach civic integrity in schools/homes.\n5. Uphold **Freedom of Information (FOI Act 2011)** transparency for investigative media.',
        },
      },
    ],
    examTraps: [
      'A private internet fraudster (“yahoo boy”) or private bank launderer falls primarily under **EFCC**, whereas bribery/kickbacks inside a public ministry fall directly under **ICPC** (and undeclared assets under **CCB**)!',
    ],
  },
  '10-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Drug Classes, Warning Signs & NDLEA vs NAFDAC Distinction',
        paragraphs: [
          'Classify commonly abused substances cleanly: **Stimulants** (cocaine, amphetamine, caffeine, nicotine — speed up CNS), **Depressants** (alcohol, barbiturates, sleeping pills — slow down CNS), **Narcotics/Opioids** (heroin, codeine, tramadol, morphine — numb pain, severe addiction!), **Hallucinogens** (LSD, inhalants/glue/petrol fumes), and **Cannabinoids** (marijuana/Indian hemp).',
        ],
        equation: 'NDLEA (1989) = Illicit/Hard Drugs & Trafficking   |   NAFDAC (1993) = Fake/Substandard Foods, Medicines & Cosmetics',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Signs, Effects & Prevention of Drug Abuse (15 Marks)',
          body: 'Warning Signs: Sudden grade drop, red/glassy eyes, erratic mood swings, stealing money, secretive peer shifts, neglected hygiene.\nSocietal Effects: Road crashes, mental illness/psychosis, liver/lung failure, violent crime, dropped-out workforce.\nPrevention: Assertive **“Say NO” refusal skills**, active parental monitoring, school counselling, strict border control by **NDLEA**, and regulating prescription tramadol/codeine via **NAFDAC**.',
        },
      },
    ],
    examTraps: [
      '**NDLEA** combats *illicit narcotics/trafficking* (**Indian hemp, cocaine, heroin, meth**); **NAFDAC** regulates *legal food, bottled water, medicines & cosmetics* against **fake/expired/unregistered products**!',
    ],
  },
  '10-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Conflict Resolution Ladder & Peace-Building Scheme',
        paragraphs: [
          'Rank peaceful conflict resolution methods by **third-party power to decide**: **Negotiation** (no third party — disputants talk directly!) → **Mediation** (neutral third party *helps dialogue*, **NO binding decision!**) → **Conciliation** (neutral mediator *proposes compromises*) → **Arbitration** (neutral arbiter listens & gives **legally binding award**) → **Litigation/Adjudication** (formal **law court** judgement!).',
        ],
        equation: 'Negotiation (direct) → Mediation (guides, non-binding) → Arbitration (binding award) → Litigation (law court)',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Causes & Remedies of Communal Conflicts (15 Marks)',
          body: 'Major Causes: **Land/boundary disputes**, chieftaincy tussles, resource inequality (water/oil/grazing routes), ethnic/religious intolerance, hate speech & youth unemployment.\nPeace-Building Agents: **Traditional rulers, religious leaders, CSOs/NGOs, courts, National Peace Committee, Inter-Faith Councils**, and fair inclusive resource sharing.',
        },
      },
    ],
    examTraps: [
      'A **Mediator** NEVER imposes a decision — only an **Arbitrator** (binding award) or a **Judge** (court verdict) can issue a binding ruling!',
    ],
  },
  '10-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Poverty Alleviation Programmes, Multidimensional Poverty & Real Fixes',
        paragraphs: [
          'Distinguish **Absolute Poverty** (unable to afford **basic survival needs** — food, safe water, shelter, basic health; e.g. World Bank extreme poverty line) from **Relative Poverty** (poor *compared to the average living standard* of one’s society!). Memorise Nigeria’s flagship agencies: **NDE (1986 — National Directorate of Employment)**, **NAPEP (2001)**, **SURE-P (2012)**, **N-Power / Social Investment Programme (2016+)**, and **SMEDAN**.',
        ],
        equation: 'Absolute Poverty = Below survival minimum   |   Relative Poverty = Below society’s average standard',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Sustainable Poverty Reduction (15 Marks)',
          body: 'Why Handouts Fail vs What Works:\n1. **Skills & Vocational Training** (coding, welding, solar, agro-processing via **NDE/SMEDAN**) beats one-time cash handouts.\n2. **Microcredit & Cooperative Access** with fair interest unlocks small business growth.\n3. **Reliable Power, Roads & Healthcare** lowers business cost & prevents medical bankruptcy.\n4. **Quality Free Basic Education + Transparency** stops elite diversion of poverty-relief funds.',
        },
      },
    ],
    examTraps: [
      '**NDE (National Directorate of Employment)** focuses specifically on **youth job creation & vocational skills acquisition**, whereas **SMEDAN** supports **small & medium enterprises (MSMEs)**!',
    ],
  },
  '10-3-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Responsible Parenthood, HIV/AIDS Facts, Cultism & NAPTIP (2003)',
        paragraphs: [
          'This closing WAEC Civic topic merges **four major contemporary issues**: (1) **HIV/AIDS** (transmitted via *unprotected sex, infected blood/sharp objects, mother-to-child* — **NEVER** by *shaking hands, hugging, sharing plates, toilets, or mosquito bites!*), (2) **Human Trafficking** (**NAPTIP**, est. 2003 — *National Agency for the Prohibition of Trafficking in Persons*), (3) **Cultism** (secret oaths, violent intimidation, drug use, extortion), and (4) **Responsible Parenthood & Youth Empowerment**.',
        ],
        equation: 'HIV Transmission: Unprotected Sex · Infected Blood/Sharps · Mother-to-Child   |   ART = Controls Virus, Extends Healthy Life',
        callout: {
          kind: 'example',
          title: 'Model WAEC Scheme: Combating Human Trafficking & Cultism (15 Marks)',
          body: '• **Human Trafficking root causes**: Poverty, greed/“japa” deception, unemployment, weak borders, broken homes. Remedies: **NAPTIP** prosecution, border surveillance, victim rehab, public awareness, and **skills-based youth empowerment**.\n• **Why cultists lure freshmen**: Fake promises of academic grades, campus protection, status, & party clout — combat via firm parental guidance, active school counselling, strict legal expulsion/prosecution, and healthy sports/tech clubs.\n• **HIV Care**: Ending **stigmatisation** encourages early testing & free **Antiretroviral Therapy (ART)** so people living with HIV live full, productive lives!',
        },
      },
    ],
    examTraps: [
      'Always write **NAPTIP**’s exact full name cleanly: **National Agency for the Prohibition of Trafficking in Persons** — note **NO** “and Other Related Matters” in its original acronym letters!',
    ],
  },
};
