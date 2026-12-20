import { LessonEnrichment } from './chemEnrichSs1';

export const DIGITAL_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '11-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'ASCII & Unicode',
        definition: 'Character encoding standards mapping text symbols to binary codes; ASCII uses 7/8 bits (128/256 chars), while Unicode (UTF-8) supports global scripts and emojis.',
      },
    ],
    sections: [
      {
        title: '4. Data-Size Conversions, Binary ↔ Decimal Math & Generation Matrix',
        paragraphs: [
          'Paper 1 & Paper 2 routinely test **storage unit calculations** (`bits → bytes → KB → MB → GB → TB`) AND **converting between binary, octal, hex, and decimal**! Always divide/multiply by **8** between bits and bytes, and by **1,024** (binary KiB/MiB exam standard) or **1,000** (decimal SI — state clearly!) between larger units.',
        ],
        equation: '1 Byte = 8 bits | 1 Nibble = 4 bits | 1 KB = 1,024 Bytes | 1 MB = 1,024 KB | 1 GB = 1,024 MB',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Storage & ASCII Calculation',
          body: 'Problem A: How many **bytes** and **bits** are needed to store the plain-text word **“SCHOOL”** (using 8-bit ASCII)?\n• Count characters = **6 characters**.\n• Bytes = 6 × 1 = **6 bytes**.\n• Bits = 6 × 8 = **48 bits**.\n\nProblem B: Convert **101101₂** to base 10.\n1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 8 + 4 + 1 = **45₁₀**.\n\nGenerations recall: 1st = **Vacuum tubes** | 2nd = **Transistors** | 3rd = **ICs** | 4th = **Microprocessors (VLSI)** | 5th = **AI / ULSI**!',
        },
      },
    ],
    examTraps: [
      'A lowercase **b** means **bits** (Mbps = megabits/sec internet speed), while an uppercase **B** means **Bytes** (MB = megabytes file size — divide Mbps by **8** to get MB/s!).',
    ],
  },
  '11-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. CPU Fetch–Decode–Execute Cycle & RAM vs ROM vs Cache',
        paragraphs: [
          'Inside the CPU, **Control Unit (CU)** fetches & coordinates instructions, **Arithmetic Logic Unit (ALU)** handles maths (`+ − × ÷`) & comparisons (`> < =`), and **Registers** hold the active data/instruction instantaneously. **Speed pyramid (fastest → slowest)**: *Registers → L1/L2/L3 Cache → RAM → SSD → HDD*!',
        ],
        equation: 'Memory Speed: Registers > Cache (SRAM) > RAM (DRAM, volatile) > SSD > HDD (magnetic, non-volatile)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Memory & I/O Devices',
          body: '• **RAM** = Volatile working memory (wiped when power cuts!).\n• **ROM** = Non-volatile permanent firmware (holds **BIOS/UEFI** startup instructions!).\n• **Dual I/O Devices**: Touchscreen, Headset, Network Card (NIC), Fax/Modem, Flash Drive.\n• **System Software** (OS, Device Drivers, Translators, Utilities) runs the hardware; **Application Software** (Word, Excel, Browser, Canva) serves the user!',
        },
      },
    ],
    examTraps: [
      'Never classify a **printer** or **monitor** as input — a **normal monitor** is Output, while a **touchscreen** is **Dual (Input + Output)**!',
    ],
  },
  '11-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. OS Process Scheduling, File Extensions & Cold vs Warm Boot',
        paragraphs: [
          'Practical exams test **common file extensions** and **boot types**: **Cold Boot** starts a completely powered-off computer; **Warm Boot (Restart)** reboots an already-running computer using software (`Ctrl + Alt + Del` / Restart) without cutting main power to all hardware!',
        ],
        equation: 'Power On → BIOS/UEFI → POST (hardware check) → Bootloader → OS Kernel → Login/Desktop',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Identifying File Extensions by Software',
          body: '• `.docx` / `.odt` → Word Processing | `.xlsx` / `.csv` → Spreadsheet | `.pptx` → Presentation\n• `.pdf` → Portable Document | `.jpg / .png / .svg` → Images | `.mp3 / .mp4` → Audio / Video\n• `.html / .css / .js / .py` → Web & Programming Code | `.zip` → Compressed Archive | `.exe` → Windows Executable!',
        },
      },
    ],
    examTraps: [
      '**POST** (*Power-On Self-Test*) runs inside **BIOS/UEFI** *before* Windows/Linux even starts loading — repeated motherboard beeps signal faulty **RAM** or **display hardware**!',
    ],
  },
  '11-1-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. WAEC Word Processing Shortcuts, Tabs & 3-Step Mail Merge Scheme',
        paragraphs: [
          'In Paper 2 & Practical Word Processing, examiners test **Save vs Save As**, **Header/Footer vs Footnote**, **Find & Replace (`Ctrl + H`)**, **Page Break (`Ctrl + Enter`)**, and **Mail Merge** — combining a **Main Document** (letter template) with a **Data Source** (Excel/CSV names & addresses list) to print 500 personalised letters in seconds!',
        ],
        equation: 'Mail Merge = Main Document (template w/ «placeholders») + Data Source (names/addresses) → Merged Letters',
        callout: {
          kind: 'example',
          title: 'Worked Practical Scheme: Essential Shortcuts Audit',
          body: '• `Ctrl + C / X / V` → Copy / Cut / Paste   |   `Ctrl + Z / Y` → Undo / Redo\n• `Ctrl + B / I / U` → Bold / Italic / Underline   |   `Ctrl + A` → Select All\n• `Ctrl + E / L / R / J` → Centre / Left / Right / **Justify** alignment\n• `Ctrl + S` → Save   |   `F12` → Save As (new name/format/location!)   |   `Ctrl + P` → Print.',
        },
      },
    ],
    examTraps: [
      '**Cut + Paste** *moves* text (deletes original), whereas **Copy + Paste** *duplicates* it! And **`Ctrl + E`** centres text (**NOT `Ctrl + C`**, which copies!).',
    ],
  },
  '11-1-4': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Worked Excel Formulas, Functions, `$` Absolute Refs & IF() Logic',
        paragraphs: [
          'EVERY Excel formula MUST begin with **`=`**! WAEC Practical exams grade **exact syntax** of `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `COUNTA`, `IF`, and **absolute cell references (`$B$1`)** so copied formulas stay locked onto a fixed tax/discount/grade cell!',
        ],
        equation: '=SUM(B2:B10) | =AVERAGE(B2:B10) | =IF(B2>=50,"Pass","Fail") | $A$1 locks column & row',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Spreadsheet Problem (10 Marks)',
          body: 'Suppose cell **C1** holds VAT rate **7.5% (`0.075`)**, and cells **B2:B5** hold product prices (₦1,000, ₦2,000, ₦4,000, ₦5,000):\n1. **Total before VAT** in `B6`: **`=SUM(B2:B5)`** → **₦12,000**.\n2. **Average price** in `B7`: **`=AVERAGE(B2:B5)`** → **₦3,000**.\n3. **VAT formula** in `C2` (copied down safely!): **`=B2*$C$1`** (locks `C1` with `$` signs!).\n4. **Highest / Lowest**: **`=MAX(B2:B5)`** (₦5,000) / **`=MIN(B2:B5)`** (₦1,000).\n5. **Status check** in `D2`: **`=IF(B2>=3000,"Premium","Standard")`**. ',
        },
      },
    ],
    examTraps: [
      '`COUNT()` counts **ONLY numbers** inside a range, whereas **`COUNTA()`** counts **all non-empty cells** (including text names & labels)!',
    ],
  },
};
