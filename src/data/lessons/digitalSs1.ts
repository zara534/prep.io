import { TopicLesson } from './types';

export const DIGITAL_SS1: TopicLesson[] = [
  {
    topicId: '11-1-0',
    readMinutes: 9,
    diagramId: 'computer-architecture-sim',
    definitions: [
      {
        term: 'Computer',
        definition:
          'An electronic, programmable machine that accepts raw facts (Input), manipulates them according to stored instructions (Processing), stores results (Storage), and produces meaningful results (Output) at high speed and accuracy — the IPO cycle.',
      },
      {
        term: 'Data vs. Information',
        definition:
          'Data are raw, unorganized facts, figures, or symbols (e.g., "42, 78, 91, Musa") without context. Information is processed, structured, and meaningful data ready for decision-making (e.g., "Musa scored an average of 70.3% and earned Distinction").',
      },
      {
        term: 'Generations of Computers',
        definition:
          'Five historical eras classified by their core switching/processing technology: 1st (Vacuum Tubes), 2nd (Transistors), 3rd (Integrated Circuits / ICs), 4th (Microprocessors / VLSI), and 5th (AI, Parallel Processing & ULSI).',
      },
    ],
    bigIdea:
      'A computer is NOT smart on its own — it obeys the Garbage In, Garbage Out (GIGO) law! Whatever instructions and raw data you feed in, it follows blindly at millions of operations per second. Knowing why computers shrunk from a room-sized vacuum-tube ENIAC (1st Generation) down to a pocket smartphone microprocessor (4th/5th Generation) unlocks every WAEC Computer Studies history and fundamentals question.',
    sections: [
      {
        title: '1. Characteristics & Classification of Computers',
        paragraphs: [
          'Unlike humans, electronic computers excel at Speed (nanoseconds/gigahertz), Accuracy (error-free hardware unless input/code is wrong), Diligence (no tiredness or boredom), Versatility, and Huge Storage — yet they possess Zero IQ (no independent common sense without software).',
        ],
        table: {
          headers: ['Classification Basis', 'Categories', 'Real-World Examples & Key Traits'],
          rows: [
            ['By Signal Type', 'Analog · Digital · Hybrid', 'Analog: car speedometer, mercury thermometer (continuous waves). Digital: laptop (discrete 0s & 1s). Hybrid: hospital ECG / fuel dispenser (combines both).'],
            ['By Size / Power', 'Supercomputer · Mainframe · Minicomputer · Microcomputer', 'Supercomputer: weather & nuclear simulation (fastest). Mainframe: banks & WAEC exam servers (thousands of concurrent users). Microcomputer: PC, laptop, tablet, phone (single CPU chip).'],
            ['By Purpose', 'General Purpose vs. Special Purpose', 'General: laptop running Word, Chrome, Python. Special: ATM, microwave controller, traffic light timer.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Hospital ECG & Petrol Pump Are HYBRID!',
          body: 'WAEC loves asking for a Hybrid computer example: hospital ICU monitors (measure continuous analog heartbeat/temperature, then convert to digital numbers on screen) and automated fuel pumps (continuous liquid flow converted to digital Naira readout).',
        },
      },
      {
        title: '2. Five Generations of Computers (1st to 5th)',
        paragraphs: [
          'Every generation switched to smaller, cooler, faster, cheaper switching hardware while programming languages moved closer to English:',
        ],
        table: {
          headers: ['Generation', 'Core Switching Component', 'Language & Representative Machines'],
          rows: [
            ['1st Gen (1940s–1956)', 'Vacuum Tubes (valves — huge, hot, fragile)', 'Machine Language (0s & 1s) · ENIAC, EDVAC, UNIVAC I'],
            ['2nd Gen (1956–1963)', 'Transistors (smaller, cooler, faster)', 'Assembly Language (mnemonics) · IBM 1401, COBOL/FORTRAN early use'],
            ['3rd Gen (1964–1971)', 'Integrated Circuits (ICs — silicon chip)', 'High-Level Languages (BASIC, Pascal) · Keyboard + Monitor + OS'],
            ['4th Gen (1971–Present)', 'Microprocessors (VLSI — millions of gates)', 'C, Java, Python, GUI · IBM PC, Apple Macintosh, Laptops'],
            ['5th Gen (Present–Future)', 'ULSI & Parallel AI Chips / Quantum', 'Artificial Intelligence, Voice/NLP, Machine Learning, Robotics'],
          ],
        },
        callout: {
          kind: 'mnemonic',
          title: 'VT-I-M-A Memory Code',
          body: 'Vacuum tubes (1st) → Transistors (2nd) → Integrated circuits (3rd) → Microprocessors (4th) → Artificial intelligence (5th). Also remember Early Mechanical Pioneers: Abacus (first manual counter), Pascaline (Blaise Pascal), Analytical Engine (Charles Babbage — "Father of Computer") & Ada Lovelace (First Programmer!).',
        },
      },
      {
        title: '3. Data Representation: Bits, Bytes & ASCII',
        paragraphs: [
          'Inside a digital computer, every text letter, photo pixel, and song is stored strictly in Binary (base 2: 0 = OFF voltage, 1 = ON voltage) using standards like ASCII (7/8-bit English text) and Unicode (all world languages including Igbo ọ, ụ, ị and emojis).',
        ],
        bullets: [
          {
            label: 'Exact Storage Units (Memorize Powers of 2!)',
            detail: '1 Bit = single 0 or 1 · 1 Nibble = 4 bits · 1 Byte = 8 bits (holds 1 ASCII character like "A") · 1 Kilobyte (KB) = 1,024 Bytes · 1 MB = 1,024 KB · 1 GB = 1,024 MB · 1 TB = 1,024 GB.',
          },
          {
            label: 'Von Neumann Architecture (Stored-Program Concept)',
            detail: 'Proposed by John von Neumann (1945): both program instructions AND data reside together in the same main memory (RAM), fetched sequentially by the CPU.',
          },
        ],
      },
    ],
    examTraps: [
      '1 Byte = 8 bits (NOT 4 bits — 4 bits is a Nibble!). And 1 KB in binary computing is 1,024 Bytes (2¹⁰), not 1,000.',
      'Charles Babbage designed the Difference Engine & Analytical Engine ("Father of the Computer"), while Lady Ada Lovelace wrote the first algorithm for it ("First Computer Programmer").',
      'Transistors belong to 2nd Generation; Integrated Circuits (ICs) belong to 3rd; Microprocessors (VLSI) belong to 4th.',
    ],
    recap: [
      'Computers transform raw Data into useful Information via Input → Processing → Storage → Output (IPO).',
      'Signal types: Analog (continuous), Digital (binary 0/1), Hybrid (both).',
      'Five Generations: Vacuum Tubes → Transistors → ICs → Microprocessors → AI/ULSI.',
    ],
    quiz: [
      {
        id: '11-1-0-q1',
        question: 'Which switching technology defined the Third Generation of computers?',
        options: ['Vacuum tubes', 'Transistors', 'Integrated Circuits (ICs)', 'Optical quantum gates'],
        correctIndex: 2,
        explanation: '1st = Vacuum tubes, 2nd = Transistors, 3rd = Integrated Circuits (ICs), 4th = Microprocessors, 5th = AI/ULSI.',
      },
      {
        id: '11-1-0-q2',
        question: 'How many bits make ONE Nibble, and how many make ONE Byte?',
        options: ['2 bits; 4 bits', '4 bits; 8 bits', '8 bits; 16 bits', '4 bits; 1024 bits'],
        correctIndex: 1,
        explanation: 'A Nibble is half a byte (4 bits), while a standard Byte contains 8 bits.',
      },
      {
        id: '11-1-0-q3',
        question: 'A petrol dispensing pump that measures continuous fuel flow and displays the cost digitally is an example of:',
        options: ['Pure analog computer', 'Supercomputer', 'Hybrid computer', 'Mainframe terminal'],
        correctIndex: 2,
        explanation: 'Hybrid computers combine continuous analog measurement (fuel flow or heartbeat) with digital computation and readout.',
      },
      {
        id: '11-1-0-q4',
        question: 'Who is universally honoured as the first computer programmer for writing algorithms for the Analytical Engine?',
        options: ['Blaise Pascal', 'Ada Lovelace', 'Alan Turing', 'Herman Hollerith'],
        correctIndex: 1,
        explanation: 'Charles Babbage designed the Analytical Engine, and Lady Ada Lovelace authored the first published algorithm for it.',
      },
      {
        id: '11-1-0-q5',
        question: 'The acronym GIGO emphasizes that:',
        options: ['Computers automatically fix logical human errors', 'Faulty or invalid input always produces faulty output', 'Graphical interfaces run faster than text shells', 'Every byte holds eight bits'],
        correctIndex: 1,
        explanation: 'Garbage In, Garbage Out (GIGO): computers strictly follow code and input without independent judgment.',
      },
      {
        id: '11-1-0-q6',
        question: 'Which statement accurately distinguishes Data from Information?',
        options: ['Data is meaningful output; information is unorganized input', 'Data consists of raw unorganized facts; information is processed, meaningful data', 'Data exists only in RAM; information exists only on paper', 'They are exact synonyms in computing'],
        correctIndex: 1,
        explanation: 'Raw facts (e.g., isolated test scores) become information once organized, averaged, or contextualized for decisions.',
      },
      {
        id: '11-1-0-q7',
        question: 'In binary storage capacity, one Megabyte (1 MB) equals:',
        options: ['1,000 Bits', '1,024 Kilobytes', '1,024 Bytes', '1,024 Gigabytes'],
        correctIndex: 1,
        explanation: '1 KB = 1,024 Bytes; 1 MB = 1,024 KB; 1 GB = 1,024 MB; 1 TB = 1,024 GB.',
      },
      {
        id: '11-1-0-q8',
        question: 'Which type of computer is specifically designed to serve thousands of simultaneous bank transactions or national examination portals?',
        options: ['Microcomputer', 'Mainframe computer', 'Palmtop calculator', 'Embedded analog gauge'],
        correctIndex: 1,
        explanation: 'Mainframes excel at massive, continuous multi-user transaction processing (banks, airlines, national exam boards).',
      },
    ],
  },
  {
    topicId: '11-1-1',
    readMinutes: 10,
    diagramId: 'computer-architecture-sim',
    definitions: [
      {
        term: 'Computer Hardware',
        definition:
          'All physical, tangible electronic and mechanical components of a computer system that you can touch — classified into Input, Processing (CPU), Primary & Secondary Storage, and Output devices.',
      },
      {
        term: 'Computer Software',
        definition:
          'Intangible sets of coded instructions (programs) that tell hardware what tasks to perform and how — divided into System Software and Application Software.',
      },
      {
        term: 'Central Processing Unit (CPU)',
        definition:
          'The brain of the computer containing three core internal units: the Arithmetic Logic Unit (ALU), the Control Unit (CU), and ultra-fast Registers (plus Cache).',
      },
    ],
    bigIdea:
      'Hardware without software is an expensive paperweight; software without hardware is an invisible ghost! In the CPU Architecture Simulator above, watch how the Fetch–Decode–Execute cycle bridges both: the Control Unit fetches a binary instruction from RAM, decodes what operation it means, and commands the ALU to calculate it before sending output back.',
    sections: [
      {
        title: '1. Inside the CPU & Primary vs. Secondary Memory',
        paragraphs: [
          'Students frequently mix up RAM, ROM, Registers, and Hard Drives. Memorize the exact role and volatility of every memory layer:',
        ],
        table: {
          headers: ['Component / Memory', 'Volatile?', 'Primary Role in System'],
          rows: [
            ['ALU (Arithmetic Logic Unit)', '—', 'Performs math (+, −, ×, ÷) and logic comparisons (<, >, =, AND/OR).'],
            ['CU (Control Unit)', '—', 'Directs traffic across CPU, RAM, and I/O via Fetch-Decode-Execute clock cycles.'],
            ['Registers & Cache', 'Yes', 'Ultra-fast tiny memory built directly inside the CPU chip to hold active instructions.'],
            ['RAM (Random Access Memory)', 'YES (Volatile!)', 'Main working workspace holding running OS and apps; erased instantly when power turns off.'],
            ['ROM (Read-Only Memory)', 'NO (Non-volatile)', 'Permanent chip storing BIOS/UEFI firmware needed to boot the machine at power-on.'],
            ['SSD / HDD / Flash Drive', 'NO (Non-volatile)', 'Secondary storage for long-term files; SSD uses fast flash chips with no moving parts unlike spinning HDD platters.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Volatile RAM vs Non-Volatile ROM!',
          body: 'If electricity trips off while you are typing without saving, your document vanishes because it was sitting in Volatile RAM — NOT ROM, and NOT yet written to the non-volatile SSD/HDD!',
        },
      },
      {
        title: '2. Input, Output & Dual (I/O) Devices',
        paragraphs: [
          'Be ready to classify tricky peripherals correctly in WAEC objective questions:',
        ],
        bullets: [
          {
            label: 'Input Devices (Human/World → Binary)',
            detail: 'Keyboard, Mouse, Scanner, Microphone, Webcam, Joystick, Barcode Reader, OMR (Optical Mark Reader — grades WAEC/JAMB shading sheets!), MICR (reads bank cheque ink), OCR (converts scanned text image into editable letters).',
          },
          {
            label: 'Output Devices (Binary → Human)',
            detail: 'Soft-copy: Monitor (LCD/LED/OLED), Projector, Speakers. Hard-copy: Laser Printer (toner powder, fast/sharp), Inkjet Printer (liquid droplets), Dot-Matrix/Thermal Printer (receipts), Plotter (architectural blueprints).',
          },
          {
            label: 'Dual Input/Output Devices',
            detail: 'Touchscreen (displays screen AND captures finger taps) and Headset with mic / Modem / Network Card.',
          },
        ],
      },
      {
        title: '3. System Software vs. Application Software',
        paragraphs: [
          'Software splits cleanly into three families based on who it serves — the machine itself or the human end-user:',
        ],
        bullets: [
          {
            label: 'System Software (Runs & Maintains the Computer)',
            detail: '1) Operating System (Windows, Linux, Android, macOS); 2) Language Translators (Compilers, Interpreters, Assemblers); 3) Device Drivers (let OS talk to printers/GPUs); 4) Utility Programs (Antivirus, Disk Defragmenter, Backup, File Compression like ZIP).',
          },
          {
            label: 'Application Software (Helps Users Do Real Tasks)',
            detail: 'General-purpose suites (MS Word, Excel, PowerPoint, Chrome, WhatsApp) and Bespoke/Custom software written for one organization (a bank core app or school portal).',
          },
        ],
      },
    ],
    examTraps: [
      'OMR reads pencil-shaded bubbles (JAMB/WAEC objective scripts); MICR reads magnetic iron-oxide ink at the bottom of bank cheques; OCR reads printed characters into editable text.',
      'Registers sit INSIDE the CPU and are faster than Cache and RAM.',
      'Utility programs (Antivirus, Disk Cleanup, Backup) belong to System Software, NOT Application Software!',
    ],
    recap: [
      'CPU = ALU (math/logic) + Control Unit (Fetch-Decode-Execute coordinator) + Registers.',
      'RAM is fast and volatile; ROM and SSD/HDD are non-volatile.',
      'System software (OS, utilities, drivers, translators) enables Application software to run.',
    ],
    quiz: [
      {
        id: '11-1-1-q1',
        question: 'Which unit inside the CPU executes arithmetic operations and logical comparisons such as greater-than?',
        options: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Read-Only Memory (ROM)', 'System Bus'],
        correctIndex: 1,
        explanation: 'The ALU handles all arithmetic (+, −, ×, ÷) and logical comparisons (<, >, =, AND, OR, NOT).',
      },
      {
        id: '11-1-1-q2',
        question: 'Which statement is TRUE about Random Access Memory (RAM)?',
        options: ['It permanently stores startup BIOS code', 'It is non-volatile long-term magnetic storage', 'It is volatile working memory whose contents disappear when power is cut', 'It can only be read and never written to by users'],
        correctIndex: 2,
        explanation: 'RAM holds active programs and unsaved data while powered ON, and loses everything when power turns OFF (volatile).',
      },
      {
        id: '11-1-1-q3',
        question: 'Which automated input device specifically reads shaded pencil boxes on multiple-choice WAEC and JAMB answer sheets?',
        options: ['MICR (Magnetic Ink Character Reader)', 'OMR (Optical Mark Reader)', 'Plotter', 'Dot-matrix printer'],
        correctIndex: 1,
        explanation: 'OMR detects pencil marks in predefined bubbles; MICR reads magnetic ink on bank cheques.',
      },
      {
        id: '11-1-1-q4',
        question: 'An architect needs crisp, large-format A0 engineering blueprints printed accurately. Which output device is most suitable?',
        options: ['Plotter', 'Thermal receipt printer', 'Webcam', 'Barcode scanner'],
        correctIndex: 0,
        explanation: 'Plotters draw precise large-scale vector lines for engineering CAD and architectural blueprints.',
      },
      {
        id: '11-1-1-q5',
        question: 'Antivirus scanners, file compressors (ZIP), and disk cleanup tools belong to which software category?',
        options: ['Utility programs (System software)', 'Bespoke application packages', 'Spreadsheet software', 'Firmware hardware'],
        correctIndex: 0,
        explanation: 'Utilities maintain, protect, and optimize the computer system and are part of System Software.',
      },
      {
        id: '11-1-1-q6',
        question: 'Which memory holds the permanent firmware instructions required when a computer first powers on?',
        options: ['RAM', 'CPU Cache', 'ROM', 'ALU Register'],
        correctIndex: 2,
        explanation: 'ROM (Read-Only Memory) permanently retains BIOS/UEFI startup firmware even with zero battery/power.',
      },
      {
        id: '11-1-1-q7',
        question: 'Why does a Solid State Drive (SSD) typically boot an OS much faster than a traditional Hard Disk Drive (HDD)?',
        options: ['SSD spins magnetic platters at double speed', 'SSD uses non-volatile flash memory chips with no moving mechanical parts', 'SSD acts as volatile RAM', 'SSD skips the CPU completely'],
        correctIndex: 1,
        explanation: 'HDDs rely on spinning disks and moving read/write arms, whereas SSDs access electronic flash cells near-instantaneously.',
      },
      {
        id: '11-1-1-q8',
        question: 'Which of the following acts simultaneously as BOTH an input and an output device?',
        options: ['Laser printer', 'Optical mouse', 'Touchscreen display', 'Microphone'],
        correctIndex: 2,
        explanation: 'A touchscreen displays visual output while also sensing touch coordinates as input.',
      },
    ],
  },
  {
    topicId: '11-1-2',
    readMinutes: 9,
    diagramId: 'computer-architecture-sim',
    definitions: [
      {
        term: 'Operating System (OS)',
        definition:
          'The master system software that acts as intermediary between user/applications and computer hardware — managing CPU scheduling, memory allocation, files, peripheral devices, and security.',
      },
      {
        term: 'Booting (Cold vs. Warm Boot)',
        definition:
          'The startup sequence where ROM executes POST (Power-On Self-Test) and loads the OS kernel from disk into RAM. Cold Boot starts from completely powered-OFF state; Warm Boot restarts a running OS (Ctrl+Alt+Del / Restart) without full power loss.',
      },
      {
        term: 'GUI vs. CLI (User Interfaces)',
        definition:
          'Graphical User Interface (GUI) uses WIMP — Windows, Icons, Menus, and Pointers (easy for beginners); Command-Line Interface (CLI) accepts typed text commands (fast, lightweight, scriptable for power users).',
      },
    ],
    bigIdea:
      'Think of your Operating System as an airport air-traffic controller. Twenty apps want RAM, Chrome wants the Wi-Fi card, Word wants the SSD, and Spotify wants the speakers at the exact same millisecond. Without the OS scheduling time slices and protecting memory walls, apps would crash right into one another!',
    sections: [
      {
        title: '1. Five Core Functions of an Operating System',
        paragraphs: [
          'Whether running Windows 11, Ubuntu Linux, macOS, Android, or iOS, every true OS handles five pillars:',
        ],
        bullets: [
          {
            label: '1. Process / CPU Management',
            detail: 'Schedules which running program gets CPU time slices (Multitasking gives the illusion of dozens of apps running at once).',
          },
          {
            label: '2. Memory Management',
            detail: 'Allocates RAM blocks to active apps so two programs do not overwrite each other’s data, and swaps idle pages to disk (Virtual Memory).',
          },
          {
            label: '3. File & Directory Management',
            detail: 'Organizes bytes into named files and hierarchical folders/paths (e.g. C:\\Users\\Ada\\notes.pdf) and tracks free disk space.',
          },
          {
            label: '4. Device & I/O Management',
            detail: 'Communicates with keyboards, printers, and USB drives using Device Drivers and print spooling.',
          },
          {
            label: '5. Security & User Interface',
            detail: 'Enforces login passwords, file permissions, and provides a GUI or CLI for human interaction.',
          },
        ],
      },
      {
        title: '2. Types of Operating Systems & User Interfaces',
        paragraphs: [
          'WAEC tests both OS processing categories and GUI vs. CLI comparisons:',
        ],
        table: {
          headers: ['OS Category', 'How It Works', 'Examples'],
          rows: [
            ['Single-User, Single-Tasking', 'One user runs only one job at a time.', 'MS-DOS, early feature phones'],
            ['Single-User, Multitasking', 'One user runs browser, music, and word processor together.', 'Windows 10/11, macOS, Android, iOS'],
            ['Multi-User / Time-Sharing', 'Dozens or thousands share one host via rapid time slices.', 'Linux / Unix servers, Mainframe z/OS'],
            ['Real-Time OS (RTOS)', 'Guarantees strict microsecond deadlines where delay = failure.', 'Aircraft autopilot, ABS brakes, ICU pacemakers'],
            ['Batch Processing OS', 'Collects jobs into groups and runs automatically overnight without user interaction.', 'Bank monthly statement & payroll runs'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Open-Source vs. Proprietary OS',
          body: 'Linux (Ubuntu, Fedora) and Android base source code are Open-Source (free to inspect and modify), whereas Microsoft Windows and Apple macOS/iOS are Proprietary (closed source code owned by a corporation).',
        },
      },
      {
        title: '3. The Boot Sequence (Power Button to Desktop)',
        paragraphs: [
          'Every time you press the power button, four invisible steps happen before your wallpaper appears:',
        ],
        bullets: [
          {
            label: 'Step 1 → Power & ROM BIOS/UEFI Wake-up',
            detail: 'Power reaches the motherboard; CPU jumps directly to non-volatile ROM BIOS/UEFI firmware.',
          },
          {
            label: 'Step 2 → POST (Power-On Self-Test)',
            detail: 'BIOS tests RAM, CPU, and keyboard. Beep errors occur if RAM sticks are loose or missing.',
          },
          {
            label: 'Step 3 → Bootloader Finds OS on Disk',
            detail: 'Firmware locates the primary SSD/HDD boot sector and launches the Bootloader.',
          },
          {
            label: 'Step 4 → Kernel Loads into RAM',
            detail: 'The OS kernel takes control of hardware, launches drivers, and displays the user login screen.',
          },
        ],
      },
    ],
    examTraps: [
      'POST stands for Power-On Self-Test, NOT "Program Operating System Test".',
      'GUI relies on WIMP: Windows, Icons, Menus, Pointer — much friendlier for novices than CLI, though CLI uses less RAM and automates tasks via scripts.',
      'A Real-Time OS (RTOS) is judged by strict deterministic timing (medical/aviation control), NOT just "feeling fast" on a laptop.',
    ],
    recap: [
      'The OS manages CPU scheduling, RAM, files, I/O devices, security, and the user interface.',
      'Cold Boot starts from power-off; Warm Boot restarts from an already powered system.',
      'Major OS families: Windows & macOS (proprietary GUI), Linux (open-source), Android/iOS (mobile).',
    ],
    quiz: [
      {
        id: '11-1-2-q1',
        question: 'What does POST stand for during the computer booting process?',
        options: ['Program Output System Transfer', 'Power-On Self-Test', 'Peripheral Operating Software Tool', 'Primary Output Storage Test'],
        correctIndex: 1,
        explanation: 'BIOS/UEFI runs Power-On Self-Test (POST) immediately after power-on to verify RAM, keyboard, and hardware health.',
      },
      {
        id: '11-1-2-q2',
        question: 'The four classic elements abbreviated by WIMP in a Graphical User Interface are:',
        options: ['Web, Internet, Mouse, Printer', 'Windows, Icons, Menus, Pointers', 'Wireless, Input, Memory, Ports', 'Words, Images, Maps, Pages'],
        correctIndex: 1,
        explanation: 'GUI interfaces allow users to click Windows, Icons, Menus, and Pointers instead of memorizing typed commands.',
      },
      {
        id: '11-1-2-q3',
        question: 'Restarting a frozen computer using the software "Restart" command without switching off the power supply is called:',
        options: ['Cold booting', 'Warm booting', 'Batch spooling', 'Formatting'],
        correctIndex: 1,
        explanation: 'Warm booting reloads the operating system while electrical power remains on; Cold booting starts from total power-off.',
      },
      {
        id: '11-1-2-q4',
        question: 'Which operating system type is essential for an aircraft autopilot or hospital life-support controller where a half-second delay could be fatal?',
        options: ['Batch OS', 'Single-user DOS', 'Real-Time Operating System (RTOS)', 'Desktop entertainment OS'],
        correctIndex: 2,
        explanation: 'Real-Time Operating Systems guarantee deterministic, millisecond-level responses to sensor events.',
      },
      {
        id: '11-1-2-q5',
        question: 'When a system runs low on physical RAM and temporarily borrows hard-disk/SSD space to keep programs open, this technique is called:',
        options: ['Virtual Memory', 'Optical Scanning', 'Thermal Throttling', 'ROM Burning'],
        correctIndex: 0,
        explanation: 'Virtual memory (paging/swap space) temporarily offloads inactive RAM pages onto secondary storage.',
      },
      {
        id: '11-1-2-q6',
        question: 'Which of the following is an Open-Source operating system?',
        options: ['Microsoft Windows 11', 'Apple macOS', 'Ubuntu Linux', 'iOS'],
        correctIndex: 2,
        explanation: 'Linux distributions such as Ubuntu are open-source, meaning anyone can inspect, modify, and redistribute the kernel.',
      },
      {
        id: '11-1-2-q7',
        question: 'Why do server administrators still prefer a Command-Line Interface (CLI) over a GUI on remote cloud servers?',
        options: ['CLI prevents all malware automatically', 'CLI consumes far less RAM/bandwidth and automates repetitive tasks via scripts', 'CLI cannot delete files', 'GUI does not work with networks'],
        correctIndex: 1,
        explanation: 'CLI requires minimal graphics overhead, runs rapidly over remote text connections, and supports shell scripting.',
      },
      {
        id: '11-1-2-q8',
        question: 'Which small software component translates Operating System commands into hardware-specific signals for a new printer?',
        options: ['Spreadsheet', 'Device Driver', 'Web Browser', 'Assembler'],
        correctIndex: 1,
        explanation: 'Device drivers act as hardware-specific translators enabling the OS to control printers, sound cards, and GPUs.',
      },
    ],
  },
  {
    topicId: '11-1-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Word Processor',
        definition:
          'Application software designed to create, edit, format, save, and print text-based documents (letters, essays, reports) — examples include Microsoft Word, Google Docs, and LibreOffice Writer.',
      },
      {
        term: 'Word Wrap',
        definition:
          'An automatic feature where the word processor moves a word that cannot fit at the right margin down onto the next line without the user pressing the Enter key.',
      },
      {
        term: 'Mail Merge',
        definition:
          'A powerful automation tool combining a single Main Document (e.g., an invitation or exam slip) with a Data Source (a table of names/scores) to generate hundreds of personalized letters automatically.',
      },
    ],
    bigIdea:
      'Think of why Word Processing replaced typewriters forever: on a typewriter, one typo meant ripping the page out and starting over; in a Word Processor, text floats dynamically in RAM! You can cut/copy/paste, let Word Wrap adjust margins, apply consistent Headings and Styles, run Spell Check, and even mail-merge 500 parent report cards in seconds.',
    sections: [
      {
        title: '1. Essential Editing, Formatting & Page Layout Controls',
        paragraphs: [
          'Distinguish clearly between Character formatting (font size, Bold, Italics, Superscript x², Subscript H₂O) and Paragraph/Page formatting (alignment, line spacing, margins, headers/footers):',
        ],
        table: {
          headers: ['Feature', 'Exact Behavior / Purpose', 'Key WAEC Distinction'],
          rows: [
            ['Copy (Ctrl+C) vs Cut (Ctrl+X)', 'Copy leaves original in place; Cut moves original onto the Clipboard.', 'Paste with Ctrl+V; Undo mistake with Ctrl+Z!'],
            ['Alignment (4 Types)', 'Left, Center, Right, Justified (straight edges on BOTH left and right!).', 'Newspapers & textbooks use Justified alignment.'],
            ['Header & Footer', 'Repeating top/bottom margin areas (e.g., chapter title, page numbers).', 'Typed once, appears automatically on every page!'],
            ['Orientation', 'Portrait (taller than wide) vs. Landscape (wider than tall).', 'Landscape fits wide tables/certificates cleanly.'],
            ['Find & Replace (Ctrl+H)', 'Searches every occurrence of a phrase and swaps it automatically.', 'Saves hours when renaming terms across long reports.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Save vs. Save As & Red vs. Green/Blue Squiggles!',
          body: '"Save" (Ctrl+S) updates the existing file silently; "Save As" lets you pick a NEW filename, folder, or format (like PDF). And remember classic spell-check colours: RED wavy underline = Spelling error (unknown word); BLUE/GREEN wavy underline = Grammar or contextual phrasing error!',
        },
      },
      {
        title: '2. High-Frequency Keyboard Shortcuts for WAEC',
        paragraphs: [
          'Keyboard shortcuts appear virtually every year in Paper 1 objective tests:',
        ],
        bullets: [
          {
            label: 'Clipboard & Undo',
            detail: 'Ctrl+A (Select All) · Ctrl+C (Copy) · Ctrl+X (Cut) · Ctrl+V (Paste) · Ctrl+Z (Undo) · Ctrl+Y (Redo).',
          },
          {
            label: 'Formatting & File Actions',
            detail: 'Ctrl+B (Bold) · Ctrl+I (Italic) · Ctrl+U (Underline) · Ctrl+S (Save) · Ctrl+P (Print) · Ctrl+F (Find) · Ctrl+N (New Document).',
          },
          {
            label: 'Drop Cap & Superscript/Subscript',
            detail: 'Drop Cap enlarges the very first letter of a paragraph (like storybooks); Superscript raises numbers (e.g., 10²) while Subscript lowers them (e.g., H₂O).',
          },
        ],
      },
      {
        title: '3. Mail Merge Workflow (3 Required Steps)',
        paragraphs: [
          'Suppose a Principal needs to print 400 personalized admission letters with each student’s Name, Score, and Class:',
        ],
        bullets: [
          {
            label: 'Step 1 — Prepare Main Document + Data Source',
            detail: 'Main Document holds the shared letter template; Data Source (Excel sheet or table) stores individual rows (Name, Class, Score).',
          },
          {
            label: 'Step 2 — Insert Merge Fields',
            detail: 'Drop placeholders like <<FullName>> and <<Class>> into the template letter.',
          },
          {
            label: 'Step 3 — Finish & Merge',
            detail: 'Software generates 400 distinct customized letters ready for printing or emailing in one click.',
          },
        ],
      },
    ],
    examTraps: [
      'Word Wrap moves overflowing text to the next line automatically — pressing Enter at every line breaks formatting if margins change!',
      'Ctrl + X cuts (moves) text to the Clipboard; Ctrl + C copies it.',
      'Red wavy underline signals a spelling error; Green/Blue signals a grammar error.',
    ],
    recap: [
      'Word processors separate text editing (insertion, cut/copy/paste) from visual formatting (fonts, alignment, margins).',
      'Four alignments: Left, Center, Right, and Justified (flush on both left and right edges).',
      'Mail Merge joins a Main Document + Data Source via Merge Fields to automate personalized letters.',
    ],
    quiz: [
      {
        id: '11-1-3-q1',
        question: 'Which word processing feature automatically shifts a word onto the next line when it reaches the right margin without pressing Enter?',
        options: ['Drop Cap', 'Word Wrap', 'Mail Merge', 'Header'],
        correctIndex: 1,
        explanation: 'Word Wrap automatically flows text cleanly across lines inside margin boundaries.',
      },
      {
        id: '11-1-3-q2',
        question: 'Which alignment makes text flush neatly against BOTH the left and right margins, as seen in textbooks and newspapers?',
        options: ['Left-aligned', 'Center-aligned', 'Right-aligned', 'Justified'],
        correctIndex: 3,
        explanation: 'Justified alignment adjusts word spacing so both left and right edges form straight vertical lines.',
      },
      {
        id: '11-1-3-q3',
        question: 'In a word processor, what does a RED wavy underline beneath a typed word usually indicate?',
        options: ['Grammatical tense disagreement', 'Potential spelling error', 'A hyperlink to a website', 'Protected confidential text'],
        correctIndex: 1,
        explanation: 'Red wavy underlines flag spelling mistakes; blue or green wavy lines highlight grammar/style issues.',
      },
      {
        id: '11-1-3-q4',
        question: 'Which keyboard shortcut immediately reverses your most recent accidental deletion (Undo)?',
        options: ['Ctrl + Y', 'Ctrl + Z', 'Ctrl + X', 'Ctrl + U'],
        correctIndex: 1,
        explanation: 'Ctrl+Z performs Undo; Ctrl+Y Redo; Ctrl+X Cut; Ctrl+U Underline.',
      },
      {
        id: '11-1-3-q5',
        question: 'When should a student choose "Save As" instead of "Save"?',
        options: ['To delete the document permanently', 'To save a copy with a different filename, folder location, or file type like PDF', 'To turn off spell checker', 'To insert page numbers'],
        correctIndex: 1,
        explanation: 'Save overwrites the open file; Save As creates a separate copy under a new name, path, or format.',
      },
      {
        id: '11-1-3-q6',
        question: 'To print the chemistry formula CO₂ properly with a lowered "2", which character formatting tool should you apply?',
        options: ['Superscript', 'Drop Cap', 'Subscript', 'Strikethrough'],
        correctIndex: 2,
        explanation: 'Subscript lowers characters below the baseline (H₂O, CO₂), whereas Superscript raises them (x², 10³).',
      },
      {
        id: '11-1-3-q7',
        question: 'Which two files are combined together during a Mail Merge operation?',
        options: ['Clipboard and Recycle Bin', 'Main Document (template) and Data Source (records table)', 'Header and Footer', 'ROM and Cache'],
        correctIndex: 1,
        explanation: 'Mail Merge inserts rows from a Data Source (names, addresses) into placeholders in a single Main Document.',
      },
      {
        id: '11-1-3-q8',
        question: 'What is the temporary invisible memory area where text stays waiting after you press Ctrl+C or Ctrl+X?',
        options: ['Clipboard', 'ROM BIOS', 'Print Spooler', 'Slide Master'],
        correctIndex: 0,
        explanation: 'The Clipboard holds copied or cut text/objects until they are pasted with Ctrl+V.',
      },
    ],
  },
  {
    topicId: '11-1-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Spreadsheet',
        definition:
          'An electronic grid of Columns (lettered A, B, C...) and Rows (numbered 1, 2, 3...) designed for organizing tabular data, performing automated calculations via formulas/functions, and plotting charts (e.g. Microsoft Excel, Google Sheets).',
      },
      {
        term: 'Cell & Cell Range',
        definition:
          'A Cell is the intersection of one column and one row (e.g., B4 — Column ALWAYS before Row!). A Range is a rectangular block of cells written with a colon, e.g., B2:B10.',
      },
      {
        term: 'Relative vs. Absolute Cell Reference',
        definition:
          'A Relative reference (e.g., A1) automatically adjusts when copied/dragged down rows. An Absolute reference locks column/row using dollar signs (e.g., $A$1) so it never shifts during auto-fill.',
      },
    ],
    bigIdea:
      'Every formula or function in Excel/Google Sheets obeys one sacred golden rule: it MUST start with an equals sign (=)! Forget the equals sign, and the cell treats "=SUM(A1:A5)"? No — it displays plain boring text "SUM(A1:A5)". Put "=" first, and the spreadsheet turns into a live calculator that updates totals, averages, grades, and charts the instant any number changes!',
    sections: [
      {
        title: '1. Cell Addresses, Data Types & Formulas vs. Functions',
        paragraphs: [
          'Spreadsheet cells store three main data types: Labels (text, left-aligned by default), Values (numbers/dates, right-aligned by default), and Formulas/Functions (must begin with =).',
        ],
        table: {
          headers: ['Essential Function', 'Exact Syntax Example', 'What It Calculates'],
          rows: [
            ['SUM', '=SUM(B2:B6)', 'Adds every numeric value from B2 down to B6 inclusive.'],
            ['AVERAGE', '=AVERAGE(B2:B6)', 'Finds arithmetic mean of numbers in B2..B6 (ignores text).'],
            ['MAX / MIN', '=MAX(C2:C20) / =MIN(C2:C20)', 'Returns the highest (MAX) or lowest (MIN) score in the range.'],
            ['COUNT', '=COUNT(B2:B20)', 'Counts how many cells in the range contain NUMBERS (COUNTA counts non-empty text too).'],
            ['IF (Logical)', '=IF(D2>=50, "Pass", "Fail")', 'Tests condition D2>=50; prints "Pass" if True, "Fail" if False!'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Excel Arithmetic Operators & Precedence (BODMAS!)',
          body: 'Multiplication in spreadsheets is asterisk (*) — NEVER "x"! Division is forward slash (/), and Exponentiation is caret (^), e.g., =B2^2. If a cell displays "#####", it simply means the column is too narrow to show the number — widen the column! If it says "#DIV/0!", you tried dividing by zero.',
        },
      },
      {
        title: '2. Relative vs. Absolute Referencing ($ Sign Rule)',
        paragraphs: [
          'Understanding why we add $ in Excel formulas is a classic SS1–SS3 practical exam question:',
        ],
        bullets: [
          {
            label: 'Relative Reference (=B2*C2)',
            detail: 'When dragged down to row 3, Excel smartly updates it to =B3*C3. Ideal when multiplying Price × Quantity for each item row.',
          },
          {
            label: 'Absolute Reference (=B2*$F$1)',
            detail: 'Suppose cell F1 holds a fixed VAT tax rate (7.5%). Locking both column and row with $ ($F$1) ensures row 3 computes =B3*$F$1 instead of slipping down to empty F2!',
          },
          {
            label: 'Shortcut Key to Lock ($)',
            detail: 'Pressing F4 while typing a cell reference toggles $ automatically.',
          },
        ],
      },
      {
        title: '3. Charts & Visual Data Analysis',
        paragraphs: [
          'Spreadsheets turn dry tables into instant visual insight — pick the exact chart that matches your question:',
        ],
        bullets: [
          {
            label: 'Bar / Column Chart',
            detail: 'Compares discrete categories side by side (e.g., exam scores across Biology, Chemistry, and Physics).',
          },
          {
            label: 'Line Graph',
            detail: 'Shows continuous trends over time (e.g., monthly sales or daily rainfall from January to December).',
          },
          {
            label: 'Pie Chart',
            detail: 'Displays percentage parts making up 100% of one whole budget or population.',
          },
        ],
      },
    ],
    examTraps: [
      'Every formula/function MUST begin with "=". Typing A1+B1 without "=" displays literal text.',
      'Cell names ALWAYS place Column Letter first, then Row Number (e.g., C12 is correct; 12C is invalid!).',
      '"#####" error means column width is too narrow for the number, NOT a math mistake!',
    ],
    recap: [
      'Worksheets are grids of Columns (letters) and Rows (numbers) forming Cells (e.g. D5) and Ranges (D5:D15).',
      'Core functions: =SUM(), =AVERAGE(), =MAX(), =MIN(), =COUNT(), and =IF(condition, trueVal, falseVal).',
      'Use $ ($F$1) for Absolute References when dragging formulas that reference one fixed constant cell.',
    ],
    quiz: [
      {
        id: '11-1-4-q1',
        question: 'Every valid formula or function in Microsoft Excel or Google Sheets MUST begin with which symbol?',
        options: ['Plus (+)', 'Dollar ($)', 'Equals (=)', 'Hash (#)'],
        correctIndex: 2,
        explanation: 'Without the leading equals sign (=), a spreadsheet treats the entry as plain text or data rather than executing a formula.',
      },
      {
        id: '11-1-4-q2',
        question: 'Which cell address correctly refers to Column E, Row 14?',
        options: ['14E', 'E:14', 'E14', '$14$E'],
        correctIndex: 2,
        explanation: 'Spreadsheet cell addresses always write the Column letter first followed immediately by the Row number (E14).',
      },
      {
        id: '11-1-4-q3',
        question: 'If a cell suddenly fills with hash symbols (#######) after a calculation, what is the usual cause?',
        options: ['Division by zero', 'The column is too narrow to display the entire formatted number', 'A syntax typo in the function name', 'The spreadsheet file is infected'],
        correctIndex: 1,
        explanation: '##### indicates a narrow column width; widening the column reveals the number immediately (#DIV/0! indicates dividing by zero).',
      },
      {
        id: '11-1-4-q4',
        question: 'Which formula correctly assigns "Pass" when cell C2 is 50 or more, and "Fail" otherwise?',
        options: ['=SUM(C2>=50, "Pass", "Fail")', '=IF(C2>=50, "Pass", "Fail")', '=COUNT(C2, 50, "Pass")', '=AVERAGE(C2, "Pass", "Fail")'],
        correctIndex: 1,
        explanation: 'The logical function =IF(test, value_if_true, value_if_false) evaluates conditions cleanly.',
      },
      {
        id: '11-1-4-q5',
        question: 'Why would you type $B$1 instead of B1 inside a formula before dragging it down 50 rows?',
        options: ['To convert the cell to US Dollars currency', 'To keep the reference locked absolutely to cell B1 across all copied rows', 'To double the value inside B1', 'To hide cell B1 from printing'],
        correctIndex: 1,
        explanation: '$ signs create an absolute reference ($B$1) so copying/dragging the formula never shifts that cell address.',
      },
      {
        id: '11-1-4-q6',
        question: 'Which symbol represents multiplication in spreadsheet formulas?',
        options: ['x', '*', '^', '&'],
        correctIndex: 1,
        explanation: 'Spreadsheets use * for multiplication, / for division, and ^ for exponentiation.',
      },
      {
        id: '11-1-4-q7',
        question: 'Which chart type is BEST suited for illustrating each expense item’s percentage share of one total monthly budget?',
        options: ['Pie chart', 'Line graph', 'Scatter XY chart', 'Histogram'],
        correctIndex: 0,
        explanation: 'Pie charts clearly represent proportional parts adding up to 100% of one whole quantity.',
      },
      {
        id: '11-1-4-q8',
        question: 'If cells A1=10, A2=20, A3="Absent", and A4=30, what will =COUNT(A1:A4) return?',
        options: ['4', '3', '60', '20'],
        correctIndex: 1,
        explanation: 'COUNT counts only cells containing numeric values (10, 20, 30 → 3); COUNTA would count all 4 non-empty cells.',
      },
    ],
  },
];
