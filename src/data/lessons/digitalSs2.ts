import { TopicLesson } from './types';

export const DIGITAL_SS2: TopicLesson[] = [
  {
    topicId: '11-2-0',
    readMinutes: 9,
    diagramId: 'network-topology-lab',
    definitions: [
      {
        term: 'The Internet vs. World Wide Web (WWW)',
        definition:
          'The Internet is the global physical network of interconnected computers, routers, and submarine cables. The World Wide Web (WWW) is ONE service running on top of the Internet — interlinked hypertext web pages accessed via HTTP/HTTPS and web browsers.',
      },
      {
        term: 'URL & DNS (Domain Name System)',
        definition:
          'A URL (Uniform Resource Locator) is the complete web address (e.g., https://waec.org.ng/results). DNS is the Internet’s phonebook that translates human-friendly domain names into numeric IP addresses (like 192.0.2.44).',
      },
      {
        term: 'Email Protocols & Addressing (To, CC, BCC)',
        definition:
          'SMTP (Simple Mail Transfer Protocol) sends/pushes outgoing mail; POP3 and IMAP retrieve incoming mail. In an email header, CC (Carbon Copy) shares openly with every recipient, while BCC (Blind Carbon Copy) hides extra recipients’ addresses from others.',
      },
    ],
    bigIdea:
      'Think of the Internet as all the paved highways, bridges, and undersea fiber cables connecting cities on Earth, whereas the World Wide Web (websites) and Email are just two different delivery trucks driving on those highways! And never send a mass message using CC when privacy matters — BCC keeps every classmate’s email address hidden!',
    sections: [
      {
        title: '1. Web Protocols, Browsers, URLs & Search Engines',
        paragraphs: [
          'Distinguish Web Browsers (applications displaying pages, e.g., Chrome, Firefox, Edge, Safari) from Search Engines (indexing services finding pages, e.g., Google, Bing, DuckDuckGo):',
        ],
        table: {
          headers: ['Protocol / Term', 'Full Meaning', 'Core Purpose'],
          rows: [
            ['HTTP / HTTPS', 'HyperText Transfer Protocol (Secure)', 'Loads web pages; HTTPS encrypts traffic with SSL/TLS padlock!'],
            ['FTP', 'File Transfer Protocol', 'Uploads/downloads large files between client and server.'],
            ['DNS', 'Domain Name System', 'Converts domain name (google.com) into computer IP address.'],
            ['HTML', 'HyperText Markup Language', 'Standard code defining headings, links, and layout of web pages.'],
            ['ISP', 'Internet Service Provider', 'Company supplying paid Internet access (MTN, Airtel, Starlink, etc.).'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Anatomy of a URL',
          body: 'In "https://portal.waec.org.ng/exam.html": https:// = secure protocol · portal.waec.org.ng = domain name (.org.ng = non-profit Nigeria top-level domain) · /exam.html = specific file path.',
        },
      },
      {
        title: '2. Email Protocols & Smart Etiquette (SMTP vs IMAP vs POP3)',
        paragraphs: [
          'Electronic mail remains heavily tested in WAEC Paper 1 & 2:',
        ],
        bullets: [
          {
            label: 'SMTP (Sending)',
            detail: 'Simple Mail Transfer Protocol pushes your composed email FROM your device/mail server outward toward the recipient’s server.',
          },
          {
            label: 'IMAP vs. POP3 (Receiving)',
            detail: 'IMAP (Internet Message Access Protocol) syncs mail on the server so your phone and laptop stay identical; POP3 downloads mail onto one device and often deletes it from the server.',
          },
          {
            label: 'CC vs. BCC Privacy Rule',
            detail: 'CC (Carbon Copy): everyone sees everyone else’s email address. BCC (Blind Carbon Copy): recipients cannot see who else was BCC’d — protects privacy and prevents "Reply All" floods!',
          },
        ],
      },
      {
        title: '3. Smart Searching & Netiquette',
        paragraphs: [
          'Use exact quotation marks ("cell division WAEC") for exact phrases, minus (-) to exclude irrelevant words, and never type ALL CAPS (seen as SHOUTING online) or forward unverified chain links.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Browser vs Search Engine!',
          body: 'Google Chrome is a WEB BROWSER (software); Google.com is a SEARCH ENGINE (website service). Do not confuse them in WAEC objective questions!',
        },
      },
    ],
    examTraps: [
      'The Internet (hardware network infrastructure) is NOT the same thing as the World Wide Web (hypertext pages accessed via HTTP/HTTPS).',
      'SMTP sends outgoing email; IMAP / POP3 receive incoming email.',
      'Use BCC (Blind Carbon Copy) — never CC — when emailing a large group who should not see each other’s private addresses.',
    ],
    recap: [
      'DNS translates human domain names into machine IP addresses; HTTPS encrypts web traffic.',
      'Browser = Chrome/Firefox (app); Search Engine = Google/Bing (finder).',
      'SMTP sends mail; IMAP syncs inbox across devices; BCC hides recipients privately.',
    ],
    quiz: [
      {
        id: '11-2-0-q1',
        question: 'Which statement accurately separates the Internet from the World Wide Web (WWW)?',
        options: ['They are identical names for Google Chrome', 'The Internet is the global physical network of networks, while the WWW is an information service of linked web pages running over it', 'The WWW existed decades before the Internet', 'Email cannot run on the Internet without WWW'],
        correctIndex: 1,
        explanation: 'The Internet is the underlying global packet-switched infrastructure; the Web (HTTP/HTML) is one service operating on top of it.',
      },
      {
        id: '11-2-0-q2',
        question: 'Which system translates human-readable website names like waec.org.ng into numeric IP addresses?',
        options: ['SMTP', 'DNS (Domain Name System)', 'FTP', 'CC'],
        correctIndex: 1,
        explanation: 'DNS acts like the Internet’s phonebook, resolving domain names to IP addresses automatically.',
      },
      {
        id: '11-2-0-q3',
        question: 'Which email protocol is responsible for SENDING outgoing messages from your email client/server?',
        options: ['POP3', 'IMAP', 'SMTP', 'HTTP'],
        correctIndex: 2,
        explanation: 'SMTP (Simple Mail Transfer Protocol) handles outgoing delivery, whereas POP3 and IMAP retrieve incoming mail.',
      },
      {
        id: '11-2-0-q4',
        question: 'A school principal wants to email 200 parents an announcement WITHOUT letting parents see one another’s email addresses. Which field should she use?',
        options: ['To', 'CC (Carbon Copy)', 'BCC (Blind Carbon Copy)', 'Subject'],
        correctIndex: 2,
        explanation: 'BCC (Blind Carbon Copy) conceals recipients’ addresses from everyone else on the message.',
      },
      {
        id: '11-2-0-q5',
        question: 'Why does HTTPS show a security padlock compared to plain HTTP?',
        options: ['It compresses images automatically', 'It encrypts data between browser and server using SSL/TLS so eavesdroppers cannot read passwords', 'It deletes browser history daily', 'It works without an ISP'],
        correctIndex: 1,
        explanation: 'HTTPS wraps HTTP inside TLS/SSL encryption, protecting logins, banking details, and forms.',
      },
      {
        id: '11-2-0-q6',
        question: 'Which pair correctly lists ONE Web Browser and ONE Search Engine?',
        options: ['Bing and Google', 'Mozilla Firefox (Browser) and DuckDuckGo (Search Engine)', 'HTTP and HTML', 'Chrome and Edge'],
        correctIndex: 1,
        explanation: 'Firefox/Chrome/Edge/Safari are browser software applications; Google/Bing/DuckDuckGo are search engines.',
      },
      {
        id: '11-2-0-q7',
        question: 'Why do users checking email on BOTH a smartphone and a laptop prefer IMAP over classic POP3?',
        options: ['IMAP deletes emails from the server immediately', 'IMAP synchronizes folders and read/unread status directly on the mail server across all devices', 'IMAP blocks attachments over 1 KB', 'IMAP does not require an Internet connection'],
        correctIndex: 1,
        explanation: 'IMAP keeps mail stored and synced on the server across phones, tablets, and PCs.',
      },
      {
        id: '11-2-0-q8',
        question: 'What does the ".org.ng" ending in a Nigerian website URL indicate?',
        options: ['Commercial US tech firm', 'Non-profit / examination organization registered under Nigeria’s country domain', 'Military defense base', 'Personal temporary IP address'],
        correctIndex: 1,
        explanation: '.org indicates an organization/non-profit, and .ng is Nigeria’s ISO country-code top-level domain.',
      },
    ],
  },
  {
    topicId: '11-2-1',
    readMinutes: 10,
    diagramId: 'network-topology-lab',
    definitions: [
      {
        term: 'Computer Network',
        definition:
          'Two or more computing devices linked via guided media (twisted-pair Ethernet cables, fiber optics) or unguided media (Wi-Fi radio, Bluetooth, satellites) to share data, printers, and Internet access.',
      },
      {
        term: 'Network Scope (PAN, LAN, MAN, WAN)',
        definition:
          'Networks classified by geographical span: PAN (Personal, ~10m Bluetooth), LAN (Local, one lab/building), MAN (Metropolitan, one city), and WAN (Wide, across countries/continents — the Internet is the largest WAN).',
      },
      {
        term: 'Network Topology',
        definition:
          'The physical or logical layout pattern in which nodes and cables are arranged — chiefly Bus, Star, Ring, and Mesh topologies.',
      },
    ],
    bigIdea:
      'Use the Network Topology & Routing Lab above to compare Star, Bus, and Ring side by side! Why does every modern school computer lab use a Star topology around a central Switch instead of a cheap single-cable Bus? Because if one student’s cable gets kicked loose in a Star network, ONLY that one computer disconnects — whereas in a Bus backbone, one snapped cable crashes the whole lab!',
    sections: [
      {
        title: '1. Topologies Compared (Bus vs. Star vs. Ring vs. Mesh)',
        paragraphs: [
          'Know the exact advantages, cable costs, and single points of failure for every WAEC topology:',
        ],
        table: {
          headers: ['Topology', 'Structure', 'Strength vs. Vulnerability'],
          rows: [
            ['Bus', 'All PCs tap onto one shared main backbone cable with terminators at both ends.', 'Cheap & simple, BUT if the main backbone breaks, the entire network fails!'],
            ['Star', 'Every PC connects by its own cable to one central Switch or Hub.', 'One broken cable hurts only ONE PC (easy troubleshooting); Switch failure stops all.'],
            ['Ring', 'Each node links to two neighbours in a closed loop passing a data "Token".', 'Predictable under heavy load (no collisions), BUT one dead node breaks the loop unless dual-ring.'],
            ['Mesh', 'Nodes connect to multiple peers directly (full mesh has n(n−1)/2 links).', 'Maximum fault tolerance & redundancy (Internet backbone), though very high cable cost.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Hub vs. Switch vs. Router!',
          body: 'A HUB blindly broadcasts every incoming packet to ALL ports (wasting bandwidth & insecure). A SWITCH is smart: it reads MAC addresses and sends frames ONLY to the intended destination PC! A ROUTER connects DIFFERENT networks together (e.g., your school LAN to the ISP WAN) using IP addresses.',
        },
      },
      {
        title: '2. Essential Networking Hardware & Transmission Media',
        paragraphs: [
          'Distinguish hardware roles and compare copper vs. fiber vs. wireless links:',
        ],
        bullets: [
          {
            label: 'NIC (Network Interface Card)',
            detail: 'Hardware adapter inside every PC/phone holding a globally unique burned-in 48-bit MAC address.',
          },
          {
            label: 'Modem (Modulator–Demodulator)',
            detail: 'Converts digital computer bits into analog signals (phone/cable lines) and back again.',
          },
          {
            label: 'Transmission Media: Copper vs. Fiber Optic vs. Wireless',
            detail: 'UTP Copper (Cat6 Ethernet — cheap, electrical, up to 100m); Fiber Optic (glass pulses of light — blazing speed, kilometers long, immune to electromagnetic interference!); Wi-Fi/Radio (convenient mobility, shorter range, needs WPA2/WPA3 encryption).',
          },
        ],
      },
      {
        title: '3. IP Addresses (IPv4 vs IPv6) & OSI 7 Layers',
        paragraphs: [
          'Just as letters use street addresses, networks rely on layered protocols (TCP/IP and the 7-layer OSI reference model):',
        ],
        bullets: [
          {
            label: 'IPv4 vs. IPv6',
            detail: 'IPv4 uses 32 bits written as four octets 0–255 (e.g., 192.168.1.10 — ~4.3 billion addresses, now exhausted!). IPv6 uses 128-bit hexadecimal blocks (e.g., 2001:0db8::1) giving virtually unlimited addresses.',
          },
          {
            label: 'OSI 7 Layers Mnemonic ("All People Seem To Need Data Processing")',
            detail: '7 Application · 6 Presentation · 5 Session · 4 Transport (TCP/UDP) · 3 Network (IP/Routers) · 2 Data Link (MAC/Switches) · 1 Physical (Cables/Signals).',
          },
        ],
      },
    ],
    examTraps: [
      'A Switch operates at Layer 2 using MAC addresses; a Router operates at Layer 3 using IP addresses to link separate networks.',
      'Fiber optic cables transmit light pulses, NOT electricity — making them fastest and immune to electrical interference.',
      'IPv4 is 32-bit (max 255 per octet); IPv6 is 128-bit hexadecimal.',
    ],
    recap: [
      'Network spans: PAN (Bluetooth) < LAN (building) < MAN (city) < WAN (countries/Internet).',
      'Star topology isolates single cable faults via a central Switch; Mesh offers highest redundancy.',
      'Modem modulates/demodulates signals; NIC holds MAC address; Router routes IP packets across networks.',
    ],
    quiz: [
      {
        id: '11-2-1-q1',
        question: 'Which network topology connects every computer directly to a central Switch so a broken cable affects only one computer?',
        options: ['Bus topology', 'Star topology', 'Simple Ring topology', 'Daisy-chain'],
        correctIndex: 1,
        explanation: 'In a Star topology, individual drop cables run from each PC to a central Switch, isolating individual cable faults.',
      },
      {
        id: '11-2-1-q2',
        question: 'What key advantage makes a Network Switch superior to a basic Network Hub inside a busy office LAN?',
        options: ['A Hub converts light to sound', 'A Switch forwards frames strictly to the target MAC port instead of broadcasting to every computer', 'A Switch replaces all passwords', 'A Hub connects continents directly'],
        correctIndex: 1,
        explanation: 'Hubs blindly repeat signals out of every port causing collisions; Switches read destination MAC addresses and forward intelligently.',
      },
      {
        id: '11-2-1-q3',
        question: 'Which hardware device connects a school Local Area Network (LAN) to an external Wide Area Network (the Internet) using IP addresses?',
        options: ['Repeater', 'Router', 'Scanner', 'Terminator'],
        correctIndex: 1,
        explanation: 'Routers route IP packets between separate networks (e.g., LAN ↔ ISP WAN).',
      },
      {
        id: '11-2-1-q4',
        question: 'Why are optical fiber cables preferred over copper UTP cables for undersea and city-backbone data links?',
        options: ['Copper carries light faster than glass', 'Fiber carries light pulses immune to electromagnetic interference at ultra-high speed over long distances', 'Fiber can never bend', 'Fiber requires zero electricity anywhere on Earth'],
        correctIndex: 1,
        explanation: 'Fiber optics use laser/LED light pulses through glass/plastic strands, giving massive bandwidth and immunity to electrical noise.',
      },
      {
        id: '11-2-1-q5',
        question: 'Arrange the following networks in order from SMALLEST geographical area to LARGEST:',
        options: ['WAN → MAN → LAN → PAN', 'PAN → LAN → MAN → WAN', 'LAN → PAN → WAN → MAN', 'MAN → LAN → PAN → WAN'],
        correctIndex: 1,
        explanation: 'Personal (PAN, ~10m) < Local (LAN, building) < Metropolitan (MAN, city) < Wide Area Network (WAN, global).',
      },
      {
        id: '11-2-1-q6',
        question: 'Why was IPv6 (128-bit) introduced to gradually succeed IPv4 (32-bit)?',
        options: ['IPv4 did not support Wi-Fi', 'IPv4’s ~4.3 billion addresses ran out due to billions of phones, PCs, and IoT devices', 'IPv6 eliminates the need for cables', 'IPv4 worked only in Europe'],
        correctIndex: 1,
        explanation: '32-bit IPv4 caps at 2³² (~4.3 billion) addresses, whereas 128-bit IPv6 provides 2¹²⁸ virtually inexhaustible addresses.',
      },
      {
        id: '11-2-1-q7',
        question: 'Which topology suffers complete network shutdown if a single shared main backbone cable snaps or loses a terminator?',
        options: ['Full Mesh', 'Bus topology', 'Star topology', 'Cellular Wi-Fi'],
        correctIndex: 1,
        explanation: 'All nodes in a Bus topology share one linear backbone cable; a break anywhere disables communication.',
      },
      {
        id: '11-2-1-q8',
        question: 'What is the full meaning of MODEM?',
        options: ['Modern Electronic Monitor', 'Modulator–Demodulator', 'Mobile Data Energy Module', 'Master Output Device Emulator'],
        correctIndex: 1,
        explanation: 'A Modem modulates digital bits into analog carrier signals for transmission and demodulates incoming signals back to binary.',
      },
    ],
  },
  {
    topicId: '11-2-2',
    readMinutes: 10,
    definitions: [
      {
        term: 'Database & DBMS',
        definition:
          'A Database is an organized collection of related data stored electronically for fast retrieval. A DBMS (Database Management System — e.g., MySQL, PostgreSQL, MS Access, Oracle) is the software used to create, query, update, and secure databases.',
      },
      {
        term: 'Field, Record, Table & File Hierarchy',
        definition:
          'Bit → Byte → Field (one column/attribute like Surname) → Record (one complete row describing one entity like a student) → Table (related records) → Database.',
      },
      {
        term: 'Primary Key vs. Foreign Key',
        definition:
          'A Primary Key is a column (e.g. StudentID) whose value uniquely identifies every record in a table — NEVER duplicated and NEVER null. A Foreign Key is a column in a child table referencing the Primary Key of another table to link them relationally.',
      },
    ],
    bigIdea:
      'Why do banks, hospitals, and WAEC NEVER store millions of candidate records inside loose MS Word files or giant messy spreadsheets? Because spreadsheets duplicate names, mix typos ("Chinedu" vs "Chinedu "), and crash under concurrent writes! A Relational Database splits Students, Subjects, and Scores into clean linked Tables tied by unique ID keys — eliminating redundancy and letting SQL pull any candidate’s result in milliseconds.',
    sections: [
      {
        title: '1. Database Hierarchy & Relational Keys',
        paragraphs: [
          'Picture a Students Table alongside a Results Table:',
        ],
        table: {
          headers: ['Concept', 'Visual Equivalent in a Table', 'Concrete Example'],
          rows: [
            ['Field (Attribute)', 'One Vertical Column', 'AdmissionNo, FullName, Class, DOB'],
            ['Record (Tuple)', 'One Horizontal Row', '1042 | Ngozi Okafor | SS2A | 2009-05-12'],
            ['Primary Key (PK)', 'Unique ID Column (never empty, never repeated!)', 'AdmissionNo ("1042" cannot belong to two students; names CAN repeat!)'],
            ['Foreign Key (FK)', 'Linking Column pointing to another table’s PK', 'AdmissionNo inside a FeesPaid or ExamScores table'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Why Name Is a BAD Primary Key!',
          body: 'Two students in SS2 can easily share the exact same name ("Ibrahim Musa" or "Chukwudi Obi")! A Primary Key MUST guarantee 100% uniqueness (AdmissionNo, NIN, RegNumber) and CANNOT be left blank (NULL).',
        },
      },
      {
        title: '2. Database Models & Eliminating Redundancy',
        paragraphs: [
          'Modern software overwhelmingly uses Relational DBMS (RDBMS) because storing repeated addresses across 20 files wastes disk space and causes inconsistent updates:',
        ],
        bullets: [
          {
            label: 'Flat-File vs. Relational Database',
            detail: 'Flat-file stores everything in one giant table (CSV/single sheet — lots of repeated text). Relational databases link normalized tables via Primary & Foreign Keys (One-to-One, One-to-Many, Many-to-Many relationships).',
          },
          {
            label: 'Four Core DBMS Objects (Access/RDBMS)',
            detail: 'Tables (store raw data), Queries (filter/ask questions like "score >= 75"), Forms (friendly data-entry screens), and Reports (formatted printable summaries).',
          },
        ],
      },
      {
        title: '3. Essential SQL Queries (Structured Query Language)',
        paragraphs: [
          'SQL is the universal language spoken by relational databases:',
        ],
        bullets: [
          {
            label: 'SELECT (Read & Filter)',
            detail: 'SELECT FullName, Score FROM Results WHERE Score >= 70 ORDER BY Score DESC; (retrieves top scorers highest-first).',
          },
          {
            label: 'INSERT, UPDATE, DELETE (Modify Data)',
            detail: 'INSERT INTO adds a new row · UPDATE ... SET ... WHERE edits existing rows · DELETE FROM ... WHERE removes matching rows (always include WHERE so you do not wipe the entire table!).',
          },
        ],
      },
    ],
    examTraps: [
      'A Field is a column (attribute); a Record is a full row (entity). Students often swap them!',
      'A Primary Key must NEVER contain duplicates AND must NEVER be NULL (empty).',
      'Query filters records; Form simplifies user data entry; Report formats data for printing.',
    ],
    recap: [
      'Data hierarchy: Bit → Byte → Field → Record → Table → Database.',
      'Relational databases link tables via Primary Keys (unique per row) and Foreign Keys (cross-table links).',
      'SQL retrieves and updates data cleanly via SELECT, INSERT, UPDATE, and DELETE.',
    ],
    quiz: [
      {
        id: '11-2-2-q1',
        question: 'In a relational database table, one complete horizontal row storing all details about a single student is called a:',
        options: ['Field', 'Record', 'Primary Key', 'Data Type'],
        correctIndex: 1,
        explanation: 'Vertical columns are Fields (attributes); horizontal rows representing one single entity are Records (tuples).',
      },
      {
        id: '11-2-2-q2',
        question: 'Which two rules MUST every Primary Key strictly satisfy?',
        options: ['Must be alphabetic and over 10 letters', 'Must contain unique values (no duplicates) and must NOT be NULL', 'Must change every Monday', 'Must contain spaces and symbols'],
        correctIndex: 1,
        explanation: 'Primary keys uniquely identify each row, so duplicates and empty NULL values are strictly prohibited.',
      },
      {
        id: '11-2-2-q3',
        question: 'Why is "FullName" a poor choice as Primary Key for a Nigerian school database?',
        options: ['Names cannot be typed into computers', 'Multiple students can share identical first and last names, violating uniqueness', 'Names must always be numbers', 'SQL forbids storing text'],
        correctIndex: 1,
        explanation: 'Because names frequently collide across different people, Registration Numbers or StudentIDs are used instead.',
      },
      {
        id: '11-2-2-q4',
        question: 'When the "StudentID" column appears inside an "ExamScores" table to link each score back to the "Students" table, StudentID inside ExamScores acts as a:',
        options: ['Super Key', 'Foreign Key', 'Data Redundancy', 'Query Report'],
        correctIndex: 1,
        explanation: 'A Foreign Key references the Primary Key of another table to establish a relational link.',
      },
      {
        id: '11-2-2-q5',
        question: 'Which SQL command retrieves only students whose Physics score is 75 or above?',
        options: ['GET Students IF Physics >= 75', 'SELECT * FROM Students WHERE Physics >= 75;', 'UPDATE Students SET Physics = 75;', 'DELETE FROM Students WHERE Physics < 75;'],
        correctIndex: 1,
        explanation: 'SQL uses SELECT ... FROM ... WHERE ... to query and filter records non-destructively.',
      },
      {
        id: '11-2-2-q6',
        question: 'Which database object provides an easy screen interface for clerks to enter new patient records without editing raw table grids?',
        options: ['Form', 'Primary Key', 'Index', 'Foreign Key'],
        correctIndex: 0,
        explanation: 'Forms present clean input fields with validation for data entry, while Reports format data for printing.',
      },
      {
        id: '11-2-2-q7',
        question: 'Arrange these database building blocks from SMALLEST to LARGEST:',
        options: ['Record → Field → File → Byte', 'Byte → Field → Record → Table → Database', 'Field → Byte → Database → Record', 'Table → Record → Field → Bit'],
        correctIndex: 1,
        explanation: 'Bits form Bytes → Fields (columns) → Records (rows) → Tables → complete Database.',
      },
      {
        id: '11-2-2-q8',
        question: 'Which key danger happens if you run "DELETE FROM Customers;" in SQL and forget the WHERE clause?',
        options: ['Only the first row is deleted', 'Every single customer record in the table is wiped out!', 'The database shuts down safely', 'It asks for a Primary Key instead'],
        correctIndex: 1,
        explanation: 'Without a WHERE filter, SQL DELETE removes ALL rows in the target table.',
      },
    ],
  },
  {
    topicId: '11-2-3',
    readMinutes: 8,
    diagramId: 'network-topology-lab',
    definitions: [
      {
        term: 'Digital Citizenship & Digital Footprint',
        definition:
          'Responsible, ethical, and safe conduct online. Your Digital Footprint is the permanent trail of posts, photos, comments, likes, and searches you leave behind — both Active (intentionally posted) and Passive (cookies/IP logs).',
      },
      {
        term: 'Phishing & Social Engineering',
        definition:
          'Deceptive emails, fake bank/exam SMS links, or phone calls masquerading as trusted authorities to trick victims into typing passwords, BVN, OTP codes, or card PINs.',
      },
      {
        term: 'Two-Factor Authentication (2FA)',
        definition:
          'Requiring TWO independent proofs of identity before login: Something you KNOW (password) + Something you HAVE (SMS/Authenticator OTP code or hardware key) or ARE (fingerprint/Face ID).',
      },
    ],
    bigIdea:
      'Think of your password as your house key and Two-Factor Authentication (2FA) as the deadbolt that sends a secret code directly to your phone! Even if a fraudster tricks or steals your password through a fake "free JAMB data" phishing page, 2FA still locks them out at the door. And remember: screenshots live forever — think twice before posting anything that could hurt your university admission or future job!',
    sections: [
      {
        title: '1. Online Threats: Phishing, Cyberbullying & Identity Theft',
        paragraphs: [
          'Spotting scams early protects your money, reputation, and mental health:',
        ],
        table: {
          headers: ['Digital Threat', 'How Attackers Operate', 'Best Protection Habit'],
          rows: [
            ['Phishing / Smishing', 'Urgent fake bank/scholarship message saying "Click here within 1 hr or account closes!"', 'Inspect real URL domain carefully; NEVER enter passwords or OTPs via random SMS links.'],
            ['Cyberbullying', 'Repeated online harassment, humiliating edits, or threats on social media.', 'Do NOT retaliate; screenshot evidence, block abuser, and report to parents/platform/school.'],
            ['Identity Theft', 'Stealing NIN, BVN, photos, or logins to open fraudulent loans or impersonate you.', 'Never share NIN/BVN publicly; use strong unique passwords + 2FA everywhere.'],
            ['Weak Password Reuse', 'Using "123456" or one password across email, bank, and TikTok.', 'Use long passphrases (12+ chars mixing upper/lower/digits/symbols) unique per site.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Active vs. Passive Digital Footprint!',
          body: 'Posting an Instagram selfie or tweet creates an ACTIVE footprint (you chose to share). Websites silently tracking your location, browser type, or ad clicks via cookies create a PASSIVE footprint!',
        },
      },
      {
        title: '2. Copyright, Plagiarism, Fair Use & Creative Commons',
        paragraphs: [
          'Respecting creators’ intellectual property is a mandatory WAEC Digital Safety area:',
        ],
        bullets: [
          {
            label: 'Copyright vs. Plagiarism',
            detail: 'Copyright is legal protection preventing unauthorized copying/selling of music, books, or software. Plagiarism is academic dishonesty — copying someone’s essay or code without citation and claiming it as yours.',
          },
          {
            label: 'Software Piracy & Licensing',
            detail: 'Installing cracked paid apps violates copyright AND often sneaks trojan malware onto your PC. Freeware costs ₦0 (closed code); Open-Source lets users read/edit code; Shareware offers a time-limited trial.',
          },
          {
            label: 'Fair Use & Creative Commons (CC)',
            detail: 'Fair Use permits brief excerpts for criticism, news, or classroom teaching. Creative Commons licenses let creators grant free legal sharing/remixing (often requiring Attribution = CC-BY).',
          },
        ],
      },
      {
        title: '3. Ergonomics & Screen Wellness',
        paragraphs: [
          'Healthy digital habits protect your body as well as your data: adjust monitor top at eye level to avoid neck strain, sit upright to avoid back pain, blink and apply the 20-20-20 eye rule (every 20 minutes, look 20 feet away for 20 seconds), and take breaks from wrists to prevent Repetitive Strain Injury (RSI).',
        ],
      },
    ],
    examTraps: [
      'Two-Factor Authentication (2FA) requires two DIFFERENT factor types (e.g. Password + Phone OTP), NOT typing the same password twice!',
      'Shareware is try-before-you-buy trial software; Freeware is completely free of charge but still closed-source.',
      'Plagiarism = failing to credit someone else’s ideas/words as your own.',
    ],
    recap: [
      'Enable 2FA, inspect domain URLs before clicking, and guard OTPs/BVN/NIN against phishing.',
      'Digital footprints (active posts + passive tracking logs) persist indefinitely online.',
      'Always cite sources to avoid plagiarism and respect Copyright, Freeware, Shareware, and Creative Commons licenses.',
    ],
    quiz: [
      {
        id: '11-2-3-q1',
        question: 'You receive an urgent SMS claiming your bank ATM card will be blocked unless you click "bit.ly/bank-verify-ng" and enter your PIN and OTP. This attack is:',
        options: ['Disk fragmentation', 'Phishing / Smishing', 'Mail Merge', 'Ergonomic strain'],
        correctIndex: 1,
        explanation: 'Fake urgent messages impersonating trusted institutions to steal PINs, passwords, or OTPs are phishing (smishing over SMS).',
      },
      {
        id: '11-2-3-q2',
        question: 'Which pair genuinely demonstrates Two-Factor Authentication (2FA)?',
        options: ['Typing your password twice in a row', 'Entering your password AND confirming a one-time code sent to your authenticator app/phone', 'Sharing one password with two classmates', 'Using lowercase and uppercase letters together'],
        correctIndex: 1,
        explanation: '2FA combines two distinct authentication factors: something you know (password) plus something you have (phone OTP) or are (biometric).',
      },
      {
        id: '11-2-3-q3',
        question: 'Which statement contrasts Freeware and Shareware accurately?',
        options: ['Freeware requires payment after 30 days; Shareware is always free', 'Freeware is distributed free of charge indefinitely, whereas Shareware is a trial version expecting payment after a trial period', 'Freeware is always open-source; Shareware is hardware', 'They have no licensing rules'],
        correctIndex: 1,
        explanation: 'Shareware works as "try before you buy" for a trial window; Freeware costs nothing to use permanently (though source code may stay closed).',
      },
      {
        id: '11-2-3-q4',
        question: 'Copying paragraphs straight from an online blog into your school project without quotation marks or citation commits:',
        options: ['Encryption', 'Plagiarism', 'Ergonomics', 'Cloud computing'],
        correctIndex: 1,
        explanation: 'Presenting someone else’s words, research, or code as your own without proper credit is plagiarism.',
      },
      {
        id: '11-2-3-q5',
        question: 'What is the FIRST recommended action if a classmate faces repeated cyberbullying messages online?',
        options: ['Send harsher insults back immediately', 'Save screenshots as evidence, block the account, report it, and inform a trusted adult', 'Delete your entire computer OS', 'Share your password so they stop'],
        correctIndex: 1,
        explanation: 'Preserving evidence, blocking/reporting the perpetrator, and escalating to trusted adults stops harm without escalating abuse.',
      },
      {
        id: '11-2-3-q6',
        question: 'Your Active Digital Footprint consists of:',
        options: ['Hidden IP logs collected without your clicking', 'Photos, comments, statuses, and videos you deliberately choose to upload online', 'Router cable lengths', 'CPU heat dissipation'],
        correctIndex: 1,
        explanation: 'Active footprints come from deliberate sharing (posts, comments), whereas passive footprints come from background tracking.',
      },
      {
        id: '11-2-3-q7',
        question: 'Following the 20-20-20 ergonomic rule helps computer users prevent:',
        options: ['Malware infections', 'Digital eye strain', 'Hard drive crashes', 'Phishing links'],
        correctIndex: 1,
        explanation: 'Looking 20 feet away for 20 seconds every 20 minutes relaxes eye focusing muscles and prevents computer vision fatigue.',
      },
      {
        id: '11-2-3-q8',
        question: 'What does a Creative Commons Attribution (CC-BY) license allow students to do legally?',
        options: ['Claim full authorship without mentioning the creator', 'Use, share, and adapt the material legally for free provided proper credit is given to the author', 'Sell pirated software cracks', 'Bypass 2FA logins'],
        correctIndex: 1,
        explanation: 'Creative Commons CC-BY grants free reuse and adaptation on condition that the original creator is credited.',
      },
    ],
  },
  {
    topicId: '11-2-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Presentation Software',
        definition:
          'Application software used to create, sequence, and display visual slide shows combining concise text, charts, photos, audio, and video to support a live speaker (e.g., Microsoft PowerPoint, Google Slides, Apple Keynote).',
      },
      {
        term: 'Slide Transition vs. Object Animation',
        definition:
          'A Transition is the visual effect moving from one WHOLE SLIDE to the next (e.g., Fade, Push). An Animation applies movement/entrance effects to INDIVIDUAL objects ON a single slide (e.g., a bullet point flying in).',
      },
      {
        term: 'Slide Master',
        definition:
          'The top-level template slide controlling global fonts, background colours, school logos, and footers across EVERY slide in the presentation simultaneously.',
      },
    ],
    bigIdea:
      'Think of Presentation Slides as highway billboards — NOT miniature printed textbook pages! A speaker’s slides exist to reinforce key points visually while the speaker talks, never to force the audience to read 12-line essays in tiny 10-point font. Master the 6×6 rule, use Slide Master to stamp your logo once across 30 slides, and keep animations clean instead of dizzying!',
    sections: [
      {
        title: '1. PowerPoint Views & Key Productivity Tools',
        paragraphs: [
          'Knowing which view fits each editing or presenting task is a standard WAEC question:',
        ],
        table: {
          headers: ['Presentation View / Tool', 'Exact Function'],
          rows: [
            ['Normal View', 'Default workspace showing Slide Thumbnails on left, main Slide Canvas center, and Speaker Notes below.'],
            ['Slide Sorter View', 'Displays miniature thumbnails of ALL slides together so you can reorder, delete, or check flow rapidly.'],
            ['Slide Show View (F5)', 'Full-screen audience mode from Slide 1 (Shift+F5 starts from current slide; Esc exits!).'],
            ['Speaker Notes / Presenter View', 'Shows speaker’s secret prompts and timer on laptop screen while audience sees ONLY the clean slide!'],
            ['Slide Master', 'Updates logo, header, or font styling across all slides in one edit.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Transition vs Animation!',
          body: 'Slide Transition = between Slide 1 and Slide 2. Animation = individual text box, chart, or picture moving inside ONE slide!',
        },
      },
      {
        title: '2. Golden Rules of Effective Slide Design (6×6 Rule)',
        paragraphs: [
          'Good slide design balances clarity, high contrast, and visual hierarchy:',
        ],
        bullets: [
          {
            label: 'The 6 × 6 Rule',
            detail: 'Aim for NO MORE than 6 bullets per slide and roughly 6 words per bullet — put full explanations into Speaker Notes or your spoken delivery.',
          },
          {
            label: 'High Contrast & Legible Fonts',
            detail: 'Use dark text on light backgrounds (or crisp white text on deep navy) and minimum 24pt font size so back-row listeners read effortlessly.',
          },
          {
            label: 'Restraint with Effects',
            detail: 'One consistent subtle Transition across slides beats ten bouncing spiral animations that distract the audience from your message.',
          },
        ],
      },
      {
        title: '3. Multimedia & Export Options',
        paragraphs: [
          'Presentations can embed Action Buttons (hyperlinks jumping to specific slides or websites), Excel charts, audio narration, and be exported as read-only PDF handouts (.pdf) or video (.mp4) when presenters do not know what software version the hall computer uses.',
        ],
      },
    ],
    examTraps: [
      'Pressing F5 launches Slide Show from Slide 1; Shift+F5 launches from the CURRENT slide.',
      'Slide Master applies global design changes across every slide automatically — never paste your logo manually 40 times!',
      'Transitions control movement BETWEEN whole slides; Animations control elements ON a slide.',
    ],
    recap: [
      'Presentation apps (PowerPoint, Google Slides) organize talks visually via Normal, Slide Sorter, and Slide Show (F5) views.',
      'Follow the 6×6 rule, high colour contrast, and 24pt+ font size so slides support rather than replace the speaker.',
      'Use Slide Master for unified branding and Speaker Notes for private talking prompts.',
    ],
    quiz: [
      {
        id: '11-2-4-q1',
        question: 'Which feature moves an entire Slide 3 off the screen and brings Slide 4 onto the screen?',
        options: ['Object Animation', 'Slide Transition', 'Slide Master', 'Speaker Notes'],
        correctIndex: 1,
        explanation: 'Slide Transitions govern how one full slide changes to the next; Animations act on individual objects inside a slide.',
      },
      {
        id: '11-2-4-q2',
        question: 'A student needs to place the school crest at the top-right corner of ALL 35 slides in one single step. Which tool should they edit?',
        options: ['Slide Sorter', 'Slide Master', 'Normal View notes', 'Print Preview'],
        correctIndex: 1,
        explanation: 'Anything added to the Slide Master automatically propagates across all linked slide layouts.',
      },
      {
        id: '11-2-4-q3',
        question: 'Which PowerPoint view lays out miniature tiles of every slide at once, making it easiest to drag-and-drop slides into a new sequence?',
        options: ['Slide Show View', 'Slide Sorter View', 'Outline View', 'Reading View'],
        correctIndex: 1,
        explanation: 'Slide Sorter shows thumbnail tiles of all slides simultaneously for fast reordering and section checks.',
      },
      {
        id: '11-2-4-q4',
        question: 'What does the "6 × 6 Rule" advise when designing classroom presentation slides?',
        options: ['Use 6 different colours and 6 fonts per slide', 'Limit slides to at most 6 bullet points with roughly 6 words per bullet', 'Animate every word 6 times', 'Keep slides smaller than 6 centimeters'],
        correctIndex: 1,
        explanation: 'Keeping bullets concise (<=6 bullets, <=6 words each) prevents cluttered wall-of-text slides.',
      },
      {
        id: '11-2-4-q5',
        question: 'Which keyboard shortcut immediately launches a full-screen Slide Show starting from Slide 1?',
        options: ['Ctrl + S', 'F5', 'Ctrl + Z', 'Alt + F4'],
        correctIndex: 1,
        explanation: 'F5 launches full-screen Slide Show from the start (Shift+F5 starts from the current slide; Esc exits).',
      },
      {
        id: '11-2-4-q6',
        question: 'Where should a presenter type detailed statistics and reminders they want visible ONLY on their laptop screen while projecting clean slides?',
        options: ['Slide Title', 'Speaker Notes pane', 'Slide Header', 'WordArt box'],
        correctIndex: 1,
        explanation: 'Speaker Notes appear privately in Presenter View on the speaker’s monitor without cluttering the projected screen.',
      },
      {
        id: '11-2-4-q7',
        question: 'Which colour combination provides poor contrast and should be AVOIDED on a classroom projector?',
        options: ['Dark navy text on a crisp white slide', 'Bright yellow text on a light cream/white background', 'White text on a deep charcoal slide', 'Black text on pale grey'],
        correctIndex: 1,
        explanation: 'Low luminance contrast (yellow on white) becomes unreadable under bright classroom lighting.',
      },
      {
        id: '11-2-4-q8',
        question: 'Why do experienced speakers export a backup PDF copy of their slide deck before visiting an unfamiliar hall?',
        options: ['PDF adds automatic 3D animations', 'PDF locks fonts and layout identically on any device even if PowerPoint fonts are missing', 'PDF lets the audience edit the slides live', 'PDF converts slides into spreadsheets'],
        correctIndex: 1,
        explanation: 'Exporting to PDF preserves exact typography and page layout regardless of installed fonts or office software versions.',
      },
    ],
  },
];
