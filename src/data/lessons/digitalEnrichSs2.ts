import { LessonEnrichment } from './chemEnrichSs1';

export const DIGITAL_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '11-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. URL Anatomy, Email Protocols & Boolean Search Operators',
        paragraphs: [
          'Every URL breaks into clean parts: **`https://`** (Protocol — HTTP + TLS encryption!) + **`www.waec.org.ng`** (Subdomain + Domain + Top-Level Domain `.ng`/`.edu`/`.gov`/`.org`) + **`/results/2026`** (Path). Remember **SMTP sends** mail OUT; **IMAP syncs** mail across all devices keeping server copies; **POP3 downloads** mail to one device!',
        ],
        equation: 'SMTP (Send, Port 587/465) | IMAP (Sync multi-device, Port 993) | POP3 (Download 1 device, Port 995)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Email Fields (`To`, `Cc`, `Bcc`) & Search Operators',
          body: '• **`To`**: Primary recipient(s) expected to reply.\n• **`Cc` (Carbon Copy)**: Copied recipients — **everyone sees their addresses**.\n• **`Bcc` (Blind Carbon Copy)**: Hidden recipients — **protects privacy** in mass emails!\n• **Search shortcuts**: `"exact phrase"` (exact match), `site:edu.ng` (limit domain), `filetype:pdf` (PDFs only), `-game` (exclude word).',
        },
      },
    ],
    examTraps: [
      '**HTTP** sends data in **plain unencrypted text** (port 80); **HTTPS** encrypts traffic via **SSL/TLS** (port 443) — NEVER log into banks on plain `http://`!',
    ],
  },
  '11-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Network Topologies, OSI 7 Layers & IPv4 vs IPv6 Address Scheme',
        paragraphs: [
          'Memorise the **7 OSI Layers** top-to-bottom (*All People Seem To Need Data Processing* — **Application, Presentation, Session, Transport, Network, Data Link, Physical**), exact **hardware layer match** (Hub = Physical, Switch = Data Link/MAC, Router = Network/IP!), and **IPv4 vs IPv6 bit length**!',
        ],
        equation: 'IPv4 = 32 bits (4.3 billion, dotted decimal e.g. 192.168.1.1) | IPv6 = 128 bits (hexadecimal, ~3.4×10³⁸ addresses!)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Comparing Network Hardware & Transmission Media',
          body: '• **Hub**: Broadcasts data to *every* port (slow, insecure!).\n• **Switch**: Uses **MAC addresses** to send frames *only* to the right device!\n• **Router**: Connects *different* networks (e.g. LAN to Internet) using **IP addresses**.\n• **Media speed**: **Fibre Optic** (pulses of light — fastest, immune to EMI!) > **UTP/STP Copper** (RJ-45, cheap LAN) > **Coaxial**.',
        },
      },
    ],
    examTraps: [
      'Each octet of an **IPv4 address** ranges strictly from **`0` to `255`** — so `192.168.300.5` is **INVALID**!',
    ],
  },
  '11-2-2': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Relational Keys, Normalisation & Worked SQL Queries',
        paragraphs: [
          'Master the database hierarchy: **`Bit → Byte/Character → Field (Column) → Record (Row) → Table (File) → Database`**. Every table needs a **Primary Key** (unique, NEVER `NULL` — e.g. `StudentID`), linked across tables via a **Foreign Key** to eliminate duplicate data redundancy!',
        ],
        equation: 'SELECT col FROM table WHERE condition ORDER BY col DESC   |   INSERT / UPDATE / DELETE (CRUD)',
        callout: {
          kind: 'example',
          title: 'Worked WAEC SQL Query Examples (Students Table)',
          body: 'Table `Students (StudentID, FullName, Class, Score)`:\n1. **All SS3 students scoring ≥ 70** (highest first):\n`SELECT FullName, Score FROM Students WHERE Class = \'SS3\' AND Score >= 70 ORDER BY Score DESC;`\n2. **Add a new record**:\n`INSERT INTO Students VALUES (105, \'Chidi Okafor\', \'SS2\', 84);`\n3. **Update one student’s score**:\n`UPDATE Students SET Score = 88 WHERE StudentID = 105;`\n4. **Count students per class**:\n`SELECT Class, COUNT(*) FROM Students GROUP BY Class;`',
        },
      },
    ],
    examTraps: [
      'Never run **`UPDATE` or `DELETE` without a `WHERE` clause** — leaving out `WHERE` overwrites or wipes **every single row** in the table!',
    ],
  },
  '11-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Phishing Detection, Intellectual Property & Ergonomics Rules',
        paragraphs: [
          'Know the exact differences between **Copyright** (protects creative works: books, code, music, art), **Patent** (protects technical inventions), **Trademark** (protects brand logos/names), **Plagiarism** (claiming another’s work as your own without credit), and **Fair Use / Creative Commons** (limited educational use / open licences).',
        ],
        equation: '20–20–20 Eye Rule: Every 20 min, look 20 ft away for 20 sec   |   Screen top = at or slightly below eye level',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Spotting a Phishing Message Fast',
          body: 'Red flags inside a fake bank SMS/email:\n1. **Artificial urgency/fear** (“Account blocked in 2 hours — click now!”).\n2. **Lookalike sender domain** (`support@zen1th-verify.xyz`, NOT `@zenithbank.com`).\n3. **Asks for OTP, PIN, BVN, or password** (legitimate banks NEVER ask for PIN/OTP via link!).\n4. Grammar mistakes & generic greeting (“Dear Valued Customer”).',
        },
      },
    ],
    examTraps: [
      'Even **free images online** are usually **copyrighted** unless explicitly marked **Public Domain** or **Creative Commons (CC)** with proper attribution!',
    ],
  },
  '11-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Slide-Design Rules, Transitions vs Animations & Presenting Best Practices',
        paragraphs: [
          'Practical exam traps love mixing up **Slide Transitions** (visual effect moving from **one slide to the next slide**) with **Animations** (movement of **individual text/images/charts *inside* one slide**)! Keep slides crisp using the **6×6 Rule** (≤ 6 bullets per slide, ≤ 6 words per bullet) and high foreground/background contrast.',
        ],
        equation: 'Transition = Between Slides (F5 starts from Slide 1, Shift+F5 from current slide) | Animation = Elements inside 1 Slide',
        callout: {
          kind: 'example',
          title: 'Worked Practical Scheme: Essential PowerPoint Shortcuts & Views',
          body: '• **Normal View** (edit slides + speaker notes) | **Slide Sorter** (reorder/delete slides visually) | **Slide Show** (`F5` from start; `Shift + F5` from current slide; `B` blacks out screen during talk!).\n• **Slide Master**: Edit logo, font, or footer **ONCE** so it applies uniformly across ALL slides automatically!',
        },
      },
    ],
    examTraps: [
      'Use **`Slide Master`** (NOT copy-pasting on every slide!) when asked to place a school logo or consistent footer across an entire presentation.',
    ],
  },
};
