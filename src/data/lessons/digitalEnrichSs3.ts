import { LessonEnrichment } from './chemEnrichSs1';

export const DIGITAL_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '11-3-0': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Compiler vs Interpreter, Data Types & Worked Pseudocode/Python Trace',
        paragraphs: [
          'Compare all three language translators cold: **Assembler** converts **Assembly → Machine Code**; **Compiler** translates the **entire high-level program** at once into an executable file (fast runtime, e.g. C/C++/Rust); **Interpreter** translates & runs **one line at a time** (easy debugging, stops at first error, e.g. Python!). Know **Syntax error** (breaks grammar rules — won’t run), **Runtime error** (crash mid-run, e.g. ÷ 0), and **Logic error** (runs cleanly but gives **wrong answer!**).',
        ],
        equation: 'Compiler = All at once (executable) | Interpreter = Line by line | Assembler = Assembly → Binary',
        callout: {
          kind: 'example',
          title: 'Worked Code Trace: Loops & Conditionals (Python)',
          body: 'Code:\n`total = 0`\n`for i in range(1, 5):`\n`    if i % 2 == 0:`\n`        total = total + i`\n`print(total)`\n\nStep-by-step trace (`range(1, 5)` yields **1, 2, 3, 4** — stops *before* 5!):\n• `i=1`: odd → skip\n• `i=2`: even → `total = 0 + 2 = 2`\n• `i=3`: odd → skip\n• `i=4`: even → `total = 2 + 4 = 6`\nOutput printed: **`6`**!',
        },
      },
    ],
    examTraps: [
      'A **Logic Error** (e.g. writing `avg = a + b / 2` instead of `(a + b) / 2`) produces **ZERO error message** — always verify outputs using known test cases!',
    ],
  },
  '11-3-1': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Flowchart Shapes, Search Efficiency & Complete Boolean Truth Tables',
        paragraphs: [
          'Every algorithm exam tests **standard flowchart shapes** (`Oval` = Start/Stop, `Parallelogram` = Input/Output, `Rectangle` = Process, `Diamond` = Decision Yes/No, `Arrows` = Flow!) plus **Boolean Logic Gates (`AND, OR, NOT, NAND, NOR, XOR`)** and **Linear vs Binary Search**!',
        ],
        equation: 'Linear Search: O(n) (any list) | Binary Search: O(log₂ n) (MUST be SORTED first!) | De Morgan: NOT(A·B) = NOT A + NOT B',
        table: {
          headers: ['Input A, B', 'AND (A·B)', 'OR (A+B)', 'NAND', 'NOR', 'XOR (A⊕B)'],
          rows: [
            ['0, 0', '0', '0', '1', '1', '0'],
            ['0, 1', '0', '1', '1', '0', '1'],
            ['1, 0', '0', '1', '1', '0', '1'],
            ['1, 1', '1', '1', '0', '0', '0'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Search Comparison: 1,024 Sorted Items',
          body: '• **Linear Search** checks one by one → worst case = **1,024 checks**.\n• **Binary Search** halves the list each step → worst case = `log₂(1024)` = **10 checks** (100× faster!).\nRequirement: Binary Search **FAILS** if the list is unsorted!',
        },
      },
    ],
    examTraps: [
      'A **Parallelogram** represents **Input/Output**, while a **Rectangle** represents **Processing/Calculations** — never swap them on WAEC Paper 2 flowchart drawings!',
    ],
  },
  '11-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Semantic HTML5 Skeleton, CSS Box Model & Responsive Layout',
        paragraphs: [
          'Web Design exams check clean **HTML5 structure** (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`, `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) and **CSS Box Model** from inside out: **`Content → Padding → Border → Margin`**. Note: **ID (`#hero`)** targets *one unique element*, while **Class (`.btn`)** styles *many reusable elements*!',
        ],
        equation: 'CSS Box Model (inside → out): Content → Padding → Border → Margin   |   #id (unique) vs .class (reusable)',
        callout: {
          kind: 'example',
          title: 'Worked Example: Clean Accessible Image & Hyperlink Markup',
          body: '• Image with required screen-reader alt text:\n`<img src="campus.jpg" alt="School science laboratory">` \n• Hyperlink opening safely:\n`<a href="https://example.org">Visit Portal</a>` \n• Total box width (with default `content-box`): `width 200px + padding 20px×2 + border 2px×2` = **244px** (use `box-sizing: border-box;` so padding/border stay inside 200px!).',
        },
      },
    ],
    examTraps: [
      'Never use `<h1>` purely to make text big — use semantic headings (`<h1>` once per page title, `<h2>` sections) and control visual size with CSS!',
    ],
  },
  '11-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Machine Learning Paradigms, AI Evaluation & Safe Responsible Use',
        paragraphs: [
          'Separate the three Machine Learning paradigms cleanly: **Supervised Learning** learns from **labelled data** (e.g. spam vs non-spam email, housing price prediction), **Unsupervised Learning** finds hidden clusters inside **unlabelled data** (e.g. customer segmentation), and **Reinforcement Learning** learns via **trial, reward, and penalty** (e.g. game-playing bots & robotics).',
        ],
        equation: 'Narrow AI (1 task, real today) vs AGI (human-level general, theoretical) | Supervised (labelled) vs Unsupervised (unlabelled)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: AI Hallucinations, Bias & Safe Verification',
          body: '• **Hallucination**: Generative AI confidently invents fake citations, dates, or formulas — ALWAYS verify against textbooks, WAEC syllabus, or primary sources!\n• **Algorithmic Bias**: If training data under-represents a group, AI predictions repeat unfair bias (e.g. skewed loan/hiring screening).\n• **Privacy rule**: Never paste **passwords, BVN, NIN, or private student records** into public AI tools.',
        },
      },
    ],
    examTraps: [
      'Current AI tools (chatbots, voice assistants, medical image classifiers) are **Narrow (Weak) AI** — none today possess human-equivalent consciousness or **AGI**!',
    ],
  },
  '11-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Cloud Computing (IaaS / PaaS / SaaS), Big Data 5Vs & IoT/VR/AR',
        paragraphs: [
          'Use the classic **Pizza-as-a-Service analogy** for Cloud models: **IaaS** (*rent raw servers/storage/networks* — AWS EC2, Azure VMs — like buying dough/oven!), **PaaS** (*managed platform to deploy your own code* — Heroku, Firebase — like takeaway pizza!), and **SaaS** (*ready-to-use software in browser* — Google Docs, Gmail, Canva — like dining out!).',
        ],
        equation: 'Big Data 5Vs: Volume · Velocity · Variety · Veracity · Value   |   VR (100% digital) vs AR (digital overlay on real world)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: IoT, Blockchain & Quantum Preview',
          body: '• **IoT (Internet of Things)**: Everyday sensors connected online (smart soil-moisture probes, CCTV, smart meters).\n• **Blockchain**: Decentralised, tamper-evident **cryptographically linked ledger** (used beyond crypto for supply-chain tracking & verified certificates!).\n• **Quantum Computing**: Uses **qubits** (*superposition & entanglement*) to tackle optimisation/chemistry problems beyond classical bits.',
        },
      },
    ],
    examTraps: [
      '**AR (Augmented Reality)** *layers* graphics onto the real camera view (e.g. phone navigation arrows), whereas **VR (Virtual Reality)** *replaces* reality inside a headset!',
    ],
  },
  '11-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. CIA Triad, Hashing vs Encryption, Malware & Defense-in-Depth',
        paragraphs: [
          'Anchor every cybersecurity answer on the **CIA Triad**: **Confidentiality** (only authorised users read — *encryption, MFA*), **Integrity** (data not secretly altered — *hashing, digital signatures*), and **Availability** (systems stay online — *backups, DDoS protection, UPS*). Know **Encryption** is **two-way/reversible** with a key, while **Hashing** (e.g. SHA-256) is **one-way/irreversible** (used to verify passwords & file integrity!).',
        ],
        equation: 'CIA Triad: Confidentiality + Integrity + Availability   |   Hashing = 1-way (passwords)   |   Encryption = 2-way (key)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Malware & Attacks to Best Defences',
          body: '• **Ransomware** (encrypts files, demands money) → **Offline 3-2-1 backups** + zero-click suspicion!\n• **Worm** (self-replicates across networks *without* user click!) vs **Trojan** (disguised as useful free app!).\n• **DDoS** (floods server with junk traffic, attacking **Availability**!) → rate-limiting / CDN scrubbing.\n• **Strong Cyber Hygiene**: Unique **12+ char passphrase** + **2FA/MFA** + prompt OS/app **security patching** + **VPN** on public Wi-Fi.',
        },
      },
    ],
    examTraps: [
      'A **Virus** attaches to a host file and needs user action to run; a **Worm** **spreads automatically across networks with NO human click!**',
    ],
  },
};
