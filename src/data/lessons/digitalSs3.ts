import { TopicLesson } from './types';

export const DIGITAL_SS3: TopicLesson[] = [
  {
    topicId: '11-3-0',
    readMinutes: 10,
    diagramId: 'logic-algorithm-sandbox',
    definitions: [
      {
        term: 'Computer Program & Programming Languages',
        definition:
          'A Program is an exact sequence of instructions directing a computer to solve a task. Programming languages sit in three generations: Machine Language (binary 0s/1s), Assembly Language (mnemonics like ADD, MOV), and High-Level Languages (English-like: Python, Java, C, JavaScript).',
      },
      {
        term: 'Compiler vs. Interpreter',
        definition:
          'Both translate High-Level source code into Machine Code. A Compiler translates the ENTIRE program beforehand into a fast standalone executable (e.g., C/C++); an Interpreter translates and runs code LINE-BY-LINE during execution (e.g., Python, JavaScript).',
      },
      {
        term: 'Variables, Data Types & Control Structures',
        definition:
          'A Variable is a named memory container storing a typed value (Integer, Float, String, Boolean). Programs flow through three control structures: Sequence (line-by-line), Selection (if/else branching), and Iteration/Loops (for / while repetition).',
      },
    ],
    bigIdea:
      'Think of translating a French cookbook into English: a Compiler is like paying a translator to translate the ENTIRE book beforehand so you can cook non-stop at top speed; an Interpreter is like a live tutor standing beside you translating ONE sentence at a time as you cook! Both let high-level English-like Python or C become binary voltages inside the CPU.',
    sections: [
      {
        title: '1. Language Levels & Language Translators',
        paragraphs: [
          'Compare low-level hardware languages with modern programmer-friendly languages:',
        ],
        table: {
          headers: ['Translator / Level', 'How It Works', 'Key Trade-Off'],
          rows: [
            ['Machine Code (1GL)', 'Pure binary opcodes (10110000 01100001).', 'Zero translation needed; fast, but brutal for humans to read or port across CPUs.'],
            ['Assembly (2GL)', 'Short mnemonics (LDA, ADD, JMP); translated by an Assembler.', 'Gives tight hardware control (drivers/RTOS) but tied to one CPU family.'],
            ['Compiler (e.g. C, C++)', 'Translates entire file at once into machine binary before running.', 'Very fast execution & protects source code; lists all syntax errors after compiling.'],
            ['Interpreter (e.g. Python)', 'Translates and executes one statement at a time.', 'Easy step-by-step debugging & portable; slightly slower runtime because translation repeats.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Syntax Error vs. Logic Error vs. Runtime Error!',
          body: 'Syntax Error = breaking grammar rules (missing colon/bracket — translator catches it before running). Runtime Error = crashes mid-execution (e.g., dividing by zero). Logic Error = program runs without crashing, BUT prints the wrong answer (e.g., typing area = length + width instead of length * width)! Logic errors are hardest to spot.',
        },
      },
      {
        title: '2. Core Building Blocks: Data Types, Conditionals & Loops',
        paragraphs: [
          'Every high-level programming language uses these exact four scalar types and three control structures:',
        ],
        bullets: [
          {
            label: 'Four Fundamental Data Types',
            detail: 'Integer (whole numbers: 42, -7) · Float/Real (decimals: 3.14, 98.6) · String (text in quotes: "Lagos") · Boolean (True or False).',
          },
          {
            label: 'Selection (if / elif / else)',
            detail: 'Runs different blocks depending on conditions: if score >= 50: print("Pass") else: print("Retake").',
          },
          {
            label: 'Iteration / Loops (for vs. while)',
            detail: 'A FOR loop repeats a known exact count (e.g., for i in range(1, 11)); a WHILE loop repeats as long as a condition remains True (beware infinite loops if the condition never turns False!).',
          },
        ],
      },
      {
        title: '3. Arrays, Functions & Debugging',
        paragraphs: [
          'An Array (or List) holds an ordered collection of items indexed starting from 0 in Python/C/JS (scores[0] is the FIRST item!). Functions/Subroutines package reusable steps with input parameters and a return value so programmers avoid duplicating code (DRY — Don’t Repeat Yourself).',
        ],
      },
    ],
    examTraps: [
      'Assemblers translate Assembly language; Compilers translate an entire High-Level program at once; Interpreters translate line-by-line.',
      'In zero-indexed languages (Python, C, Java, JS), scores[0] accesses the FIRST element, not scores[1]!',
      'A Logic Error produces NO red crash message — the program runs cleanly yet outputs incorrect math/results.',
    ],
    recap: [
      'Programming levels: Machine (binary) → Assembly (Assembler) → High-Level (Compiler/Interpreter).',
      'Four core data types: Integer, Float, String, Boolean; Three control flows: Sequence, Selection, Iteration.',
      'Syntax errors fail grammar checks; Runtime errors crash live; Logic errors give wrong answers silently.',
    ],
    quiz: [
      {
        id: '11-3-0-q1',
        question: 'Which translator converts an ENTIRE high-level source file into machine code beforehand, producing a standalone fast executable?',
        options: ['Assembler', 'Compiler', 'Interpreter', 'Debugger'],
        correctIndex: 1,
        explanation: 'Compilers translate the whole program ahead of execution, whereas Interpreters translate line-by-line during execution.',
      },
      {
        id: '11-3-0-q2',
        question: 'A student writes "perimeter = length * width" instead of "2 * (length + width)". The program runs smoothly with zero crashes, yet displays the wrong perimeter. This is a:',
        options: ['Syntax error', 'Logic error', 'Compiler failure', 'Hardware fault'],
        correctIndex: 1,
        explanation: 'Logic errors obey language grammar so they run without crashing, yet produce mathematically wrong output.',
      },
      {
        id: '11-3-0-q3',
        question: 'Which data type should store whether a candidate has paid exam fees (True or False)?',
        options: ['Integer', 'Float', 'Boolean', 'String'],
        correctIndex: 2,
        explanation: 'Boolean variables strictly hold binary truth states: True or False.',
      },
      {
        id: '11-3-0-q4',
        question: 'Which programming translator converts low-level mnemonic instructions like "MOV AX, 5" into binary machine code?',
        options: ['Interpreter', 'Assembler', 'Web Browser', 'Spreadsheet engine'],
        correctIndex: 1,
        explanation: 'Assemblers convert Assembly language mnemonics directly into CPU machine opcodes.',
      },
      {
        id: '11-3-0-q5',
        question: 'In a zero-indexed array marks = [65, 80, 92, 74], what value does marks[2] return?',
        options: ['80', '92', '65', '74'],
        correctIndex: 1,
        explanation: 'Index 0 = 65, index 1 = 80, index 2 = 92, index 3 = 74.',
      },
      {
        id: '11-3-0-q6',
        question: 'What danger occurs inside a WHILE loop if the programmer forgets to update the counter or condition inside the loop body?',
        options: ['Syntax error before startup', 'An infinite loop that repeats endlessly and hangs the program', 'Automatic deletion of variables', 'Conversion into Assembly'],
        correctIndex: 1,
        explanation: 'If the loop condition stays permanently True, a while loop never terminates (infinite loop).',
      },
      {
        id: '11-3-0-q7',
        question: 'Which three fundamental control structures build ALL computer algorithms?',
        options: ['Input, Output, Printer', 'Sequence, Selection, Iteration', 'HTML, CSS, SQL', 'Compiler, Linker, BIOS'],
        correctIndex: 1,
        explanation: 'Every algorithm combines Sequence (ordered steps), Selection (if/else choices), and Iteration (loops).',
      },
      {
        id: '11-3-0-q8',
        question: 'Why does Python (interpreted) often run a bit slower on heavy math loops than compiled C++?',
        options: ['Python uses wrong multiplication symbols', 'An interpreter translates instructions line-by-line during runtime instead of running pre-compiled native binary', 'Python cannot handle integers', 'C++ skips the CPU ALU'],
        correctIndex: 1,
        explanation: 'Interpreting statements dynamically at runtime adds overhead compared to executing ahead-of-time compiled machine code.',
      },
    ],
  },
  {
    topicId: '11-3-1',
    readMinutes: 10,
    diagramId: 'logic-algorithm-sandbox',
    definitions: [
      {
        term: 'Algorithm',
        definition:
          'A finite, unambiguous, step-by-step sequence of well-defined instructions guaranteed to solve a specific problem and terminate in finite time.',
      },
      {
        term: 'Pseudocode vs. Flowchart',
        definition:
          'Pseudocode expresses an algorithm in structured, plain English-like lines (BEGIN, INPUT, IF...THEN...ELSE, END). A Flowchart draws the exact same logic visually using standardized geometric symbols connected by directional arrows.',
      },
      {
        term: 'Logic Gates (AND, OR, NOT, NAND, XOR)',
        definition:
          'Electronic building blocks inside every CPU that evaluate binary inputs (0 or 1) using Boolean algebra to produce a single binary output.',
      },
    ],
    bigIdea:
      'Never open a code editor until your Algorithm is solid on paper — bad logic typed quickly in Python only builds bugs faster! Test the Logic Gates & Search Sandbox above: see why Binary Search finds one name out of 1,000 sorted names in just 10 checks instead of 1,000, and why a Diamond in a Flowchart ALWAYS asks a Yes/No decision with two exit arrows!',
    sections: [
      {
        title: '1. Standard Flowchart Symbols (Memorize Every Shape!)',
        paragraphs: [
          'WAEC practically always tests exact Flowchart shapes:',
        ],
        table: {
          headers: ['Standard Shape', 'Name', 'Exact Meaning & Rules'],
          rows: [
            ['Oval / Pill', 'Terminator (Start / Stop)', 'Marks BEGIN and END; has only 1 outgoing (Start) or 1 incoming (Stop) arrow.'],
            ['Parallelogram (slanted)', 'Input / Output', 'Reads user values (INPUT A, B) or displays answers (PRINT Total).'],
            ['Rectangle', 'Process', 'Calculations, variable assignments, or internal steps (Sum = A + B).'],
            ['Diamond', 'Decision', 'Asks a Yes/No or True/False question (Is Age >= 18?); ALWAYS has 2 exit branches!'],
            ['Arrows', 'Flowlines', 'Show strict directional execution path from top/left toward bottom/right.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Parallelogram vs. Rectangle!',
          body: 'Calculating "Average = Total / 3" goes inside a RECTANGLE (Process). Typing in Total or printing Average onto the screen goes inside a slanted PARALLELOGRAM (Input/Output)!',
        },
      },
      {
        title: '2. Classic Algorithms: Linear Search vs. Binary Search',
        paragraphs: [
          'Compare how two classic searching strategies scale on N = 1,000,000 items:',
        ],
        bullets: [
          {
            label: 'Linear Search — O(n)',
            detail: 'Checks items one by one from index 0 onward. Works on UNSORTED lists, but in the worst case inspects all 1,000,000 entries!',
          },
          {
            label: 'Binary Search — O(log₂ n)',
            detail: 'Requires the list to be ALREADY SORTED! Looks directly at the middle item and discards half the list every step — finds any target among 1,000,000 sorted items in AT MOST 20 comparisons!',
          },
          {
            label: 'Tracing a Dry-Run Table',
            detail: 'When debugging pseudocode in exams, draw a column per variable and update values row by row before writing final output.',
          },
        ],
      },
      {
        title: '3. Boolean Logic Gates & Truth Tables',
        paragraphs: [
          'Every processor instruction reduces to millions of microscopic logic gates:',
        ],
        table: {
          headers: ['Gate', 'Rule for Output = 1', 'Truth Outputs (for 00, 01, 10, 11)'],
          rows: [
            ['AND (A · B)', 'Output is 1 ONLY when ALL inputs are 1.', '0, 0, 0, 1'],
            ['OR (A + B)', 'Output is 1 when AT LEAST ONE input is 1.', '0, 1, 1, 1'],
            ['NOT (Ā)', 'Inverts single input (0 → 1, 1 → 0).', '0 → 1 · 1 → 0'],
            ['NAND / NOR', 'Inverted AND / Inverted OR ("Universal Gates"!).', 'NAND: 1,1,1,0 · NOR: 1,0,0,0'],
            ['XOR (Exclusive OR)', 'Output is 1 ONLY when the two inputs are DIFFERENT.', '0, 1, 1, 0'],
          ],
        },
      },
    ],
    examTraps: [
      'Binary Search ONLY works properly if the list is ALREADY SORTED! On unsorted data, Binary Search can miss the target.',
      'Decision boxes (Diamonds) must have TWO labelled output branches (Yes/No or True/False).',
      'NAND and NOR are called "Universal Gates" because any Boolean logic gate can be built from them alone.',
    ],
    recap: [
      'Algorithms can be written as structured Pseudocode or drawn visually with standardized Flowchart shapes (Oval, Parallelogram, Rectangle, Diamond).',
      'Linear Search checks unsorted lists in O(n); Binary Search halves sorted lists in O(log n).',
      'AND needs all 1s; OR needs any 1; NOT inverts; XOR outputs 1 only when inputs differ.',
    ],
    quiz: [
      {
        id: '11-3-1-q1',
        question: 'Which standard flowchart symbol represents a Yes/No branching condition such as "Is Score >= 50?"',
        options: ['Oval', 'Rectangle', 'Diamond', 'Parallelogram'],
        correctIndex: 2,
        explanation: 'Decision steps use a Diamond shape with two labelled exit branches (Yes/No or True/False).',
      },
      {
        id: '11-3-1-q2',
        question: 'Which flowchart symbol is used specifically to read keyboard input or print final output on screen?',
        options: ['Parallelogram', 'Diamond', 'Circle', 'Hexagon'],
        correctIndex: 0,
        explanation: 'Input and Output steps use a slanted Parallelogram; calculations use a Rectangle.',
      },
      {
        id: '11-3-1-q3',
        question: 'What strict precondition MUST be true before Binary Search can work reliably on an array of numbers?',
        options: ['All numbers must be negative', 'The array must already be sorted in ascending or descending order', 'The array must hold fewer than 10 elements', 'Every number must be even'],
        correctIndex: 1,
        explanation: 'Binary Search repeatedly compares against the middle item and discards half the list, which fails unless items are sorted.',
      },
      {
        id: '11-3-1-q4',
        question: 'Approximately how many comparisons does Binary Search need in the worst case to search 1,000 sorted items?',
        options: ['500 comparisons', '1,000 comparisons', 'About 10 comparisons (since 2¹⁰ = 1,024)', '100 comparisons'],
        correctIndex: 2,
        explanation: 'Each check halves the search space: 1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1 (10 steps).',
      },
      {
        id: '11-3-1-q5',
        question: 'For inputs A = 1 and B = 1, what is the output of an XOR (Exclusive OR) gate?',
        options: ['1', '0', '2', 'Undefined'],
        correctIndex: 1,
        explanation: 'XOR outputs 1 only when inputs differ (0,1 or 1,0). When both are equal (1,1 or 0,0), XOR outputs 0.',
      },
      {
        id: '11-3-1-q6',
        question: 'Which pair of logic gates are famously called "Universal Gates" because either alone can construct AND, OR, and NOT?',
        options: ['AND and OR', 'NAND and NOR', 'XOR and NOT', 'OR and XOR'],
        correctIndex: 1,
        explanation: 'Both NAND and NOR are functionally complete universal gates used heavily in silicon chip fabrication.',
      },
      {
        id: '11-3-1-q7',
        question: 'An algorithm is defined by which crucial property regarding termination?',
        options: ['It may run endlessly without finishing', 'It must consist of a finite number of unambiguous steps that eventually terminate', 'It must be drawn in colour', 'It works only in Python'],
        correctIndex: 1,
        explanation: 'Every valid algorithm is finite, unambiguous, and guaranteed to finish within bounded steps.',
      },
      {
        id: '11-3-1-q8',
        question: 'If inputs to an AND gate are A = 1 and B = 0, followed by a NOT gate on the output, what is the final result?',
        options: ['0', '1', 'Both 0 and 1', 'Error'],
        correctIndex: 1,
        explanation: 'A AND B = 1 · 0 = 0; inverting 0 with NOT gives 1 (the NAND result!).',
      },
    ],
  },
  {
    topicId: '11-3-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'HTML (HyperText Markup Language)',
        definition:
          'The standard markup language that defines the MEANING and STRUCTURE of web page content using paired angle-bracket tags (e.g., <h1>, <p>, <a>, <img>) — NOT a programming language!',
      },
      {
        term: 'CSS (Cascading Style Sheets)',
        definition:
          'The styling language controlling visual presentation of HTML elements — colours, typography, spacing (Box Model), Flexbox/Grid layouts, and responsive mobile media queries.',
      },
      {
        term: 'Client-Side JavaScript vs. Server-Side Code',
        definition:
          'JavaScript runs inside the visitor’s web browser to add interactivity (quiz scoring, dropdown menus, form checks), whereas server-side code processes logins and database queries securely on a remote server.',
      },
    ],
    bigIdea:
      'Picture building a house: HTML is the concrete pillars, walls, and doors (structure); CSS is the paint, tiles, lighting, and interior beauty (style); and JavaScript is the wiring that turns switches on when clicked (behaviour)! Mixing structure and presentation used to create messy sites — separating HTML + CSS makes one stylesheet style a thousand web pages cleanly.',
    sections: [
      {
        title: '1. Essential HTML5 Semantic Structure & Core Tags',
        paragraphs: [
          'Notice how semantic tags tell BOTH browsers and screen readers what each piece of content IS:',
        ],
        table: {
          headers: ['HTML Tag / Attribute', 'Exact Purpose', 'Key Syntax Detail'],
          rows: [
            ['<!DOCTYPE html>', 'Declares modern HTML5 document.', 'Must be line 1 of an HTML file.'],
            ['<head> vs <body>', '<head> holds metadata & title; <body> holds visible content.', '<title> sets browser tab text!'],
            ['<h1> ... <h6>', 'Six levels of headings (largest/most important to smallest).', 'Use one <h1> per page for SEO/accessibility.'],
            ['<a href="url">', 'Creates a clickable Hyperlink.', 'href = Hypertext Reference destination.'],
            ['<img src="x.jpg" alt="...">', 'Self-closing tag embedding an image.', 'ALWAYS write descriptive alt text for blind screen-reader users & broken links!'],
            ['<ul> / <ol> with <li>', 'Unordered bulleted list vs. Ordered numbered list.', 'Every list item sits inside <li>...</li>.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'HTML Is Markup, NOT Programming!',
          body: 'HTML cannot compute "if score >= 50" or run loops by itself — it marks up document structure! Only JavaScript adds real programming logic in the browser.',
        },
      },
      {
        title: '2. CSS Box Model, Selectors & Responsive Design',
        paragraphs: [
          'CSS treats every HTML box as four nested concentric rings from inside out: Content → Padding (inner cushion) → Border → Margin (outer breathing room between neighbours).',
        ],
        bullets: [
          {
            label: 'Three Ways to Apply CSS (Priority Order)',
            detail: 'External .css stylesheet via <link> (BEST practice for whole websites!) · Internal <style> inside <head> · Inline style="..." attribute (highest specificity, hardest to maintain).',
          },
          {
            label: 'Selectors: Element vs. .Class vs. #ID',
            detail: 'p { ... } targets all paragraphs; .btn { ... } styles any element with class="btn"; #hero { ... } targets one unique id="hero".',
          },
          {
            label: 'Responsive Web Design (Mobile-First)',
            detail: 'Uses <meta name="viewport" content="width=device-width, initial-scale=1.0">, flexible CSS Grid/Flexbox, and @media queries so pages fit cleanly on both phones and 24-inch monitors.',
          },
        ],
      },
      {
        title: '3. Client–Server Web Lifecycle & UI Accessibility',
        paragraphs: [
          'When you visit a site, your Browser (Client) sends an HTTP GET request to a remote Web Server, which returns HTML, CSS, JS, and images for the browser to render. Accessibility (alt attributes, semantic <header>/<nav>/<main>/<footer>, keyboard focus, strong colour contrast) ensures everyone—including visually impaired citizens—can use the web independently.',
        ],
      },
    ],
    examTraps: [
      'The <a> tag uses "href" for its URL; the <img> tag uses "src" (plus "alt") and has no closing </img> tag.',
      'External CSS (<link rel="stylesheet" href="style.css">) is always preferred over inline CSS when styling multi-page websites.',
      'Inside the CSS Box Model, Padding sits INSIDE the border around content; Margin sits OUTSIDE the border!',
    ],
    recap: [
      'Web trinity: HTML (structure) + CSS (style & layout) + JavaScript (interactive logic).',
      'Core tags: <h1>–<h6>, <p>, <a href="">, <img src="" alt="">, <ul>/<ol>/<li>, semantic <header>/<main>/<footer>.',
      'Responsive design + semantic HTML + alt text make websites fast, accessible, and mobile-friendly.',
    ],
    quiz: [
      {
        id: '11-3-2-q1',
        question: 'Which three core front-end technologies together define structure, visual styling, and interactive behaviour on the web?',
        options: ['SQL, BIOS, FTP', 'HTML, CSS, and JavaScript', 'HTTP, SMTP, POP3', 'ROM, RAM, ALU'],
        correctIndex: 1,
        explanation: 'HTML structures content, CSS styles appearance/layout, and JavaScript drives client-side interactivity.',
      },
      {
        id: '11-3-2-q2',
        question: 'Which HTML attribute inside an <img> tag provides essential fallback text for screen readers and when an image fails to load?',
        options: ['href', 'alt', 'title', 'padding'],
        correctIndex: 1,
        explanation: 'The alt attribute supplies accessible text descriptions read aloud by assistive screen readers and shown if the image URL breaks.',
      },
      {
        id: '11-3-2-q3',
        question: 'Which HTML tag and attribute properly create a clickable hyperlink to https://waec.org.ng?',
        options: ['<link src="https://waec.org.ng">WAEC</link>', '<a href="https://waec.org.ng">WAEC</a>', '<img href="https://waec.org.ng">WAEC', '<p link="https://waec.org.ng">WAEC</p>'],
        correctIndex: 1,
        explanation: 'Anchor tags <a> use the href attribute to specify the hyperlink destination.',
      },
      {
        id: '11-3-2-q4',
        question: 'In the CSS Box Model, which layer sits INSIDE the border immediately surrounding the text content?',
        options: ['Margin', 'Padding', 'Outline', 'Viewport'],
        correctIndex: 1,
        explanation: 'From inside out: Content → Padding → Border → Margin.',
      },
      {
        id: '11-3-2-q5',
        question: 'Why do professional web developers link an external CSS file instead of repeating inline style="" attributes on every paragraph?',
        options: ['External CSS turns off JavaScript', 'One external CSS edit updates styling consistently across hundreds of HTML pages at once', 'Inline CSS works only in Chrome', 'External CSS deletes the <body> tag'],
        correctIndex: 1,
        explanation: 'Separating presentation into an external stylesheet keeps design consistent and fast to maintain globally.',
      },
      {
        id: '11-3-2-q6',
        question: 'Which HTML tag creates a numbered list (1, 2, 3...) rather than bullet points?',
        options: ['<ul>', '<ol>', '<table>', '<dl>'],
        correctIndex: 1,
        explanation: '<ol> creates an Ordered (numbered) list; <ul> creates an Unordered (bulleted) list.',
      },
      {
        id: '11-3-2-q7',
        question: 'What does "Responsive Web Design" ensure?',
        options: ['Pages print in landscape only', 'Web layouts automatically adapt cleanly across mobile phones, tablets, and wide desktop screens', 'Pages respond only to voice', 'Every CSS file loads offline without HTML'],
        correctIndex: 1,
        explanation: 'Responsive design pairs viewport meta tags, fluid grids/flexbox, and CSS media queries to fit any screen size.',
      },
      {
        id: '11-3-2-q8',
        question: 'Why is HTML classified as a Markup Language rather than a Programming Language?',
        options: ['HTML runs faster than C++', 'HTML tags structure and label content but cannot perform arithmetic loops or conditional branching on their own', 'HTML works without browsers', 'HTML compiles straight to machine BIOS'],
        correctIndex: 1,
        explanation: 'HTML describes document structure; JavaScript supplies variables, conditionals, and loops.',
      },
    ],
  },
  {
    topicId: '11-3-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Artificial Intelligence (AI)',
        definition:
          'A branch of computer science building software systems capable of tasks traditionally requiring human intelligence — perception, speech recognition, reasoning, language translation, and decision-making.',
      },
      {
        term: 'Machine Learning (ML)',
        definition:
          'A subset of AI where algorithms learn patterns automatically from large volumes of training data rather than following hand-coded fixed IF-ELSE rules.',
      },
      {
        term: 'Large Language Model (LLM) & Hallucination',
        definition:
          'A generative deep-learning neural network trained on massive text corpora to predict and generate fluent language. A Hallucination occurs when an AI model confidently invents a false fact, fake law case, or made-up citation.',
      },
    ],
    bigIdea:
      'Old software worked like a strict recipe book: a programmer wrote 10,000 rules by hand. Machine Learning flips that upside down! Instead of hand-writing rules for "how to spot a diseased cassava leaf", we feed an ML model 20,000 labelled leaf photos — and the model figures out the visual patterns itself. Yet AI has NO conscience and NO truth-detector: it can mirror human bias and confidently "hallucinate" fake facts unless humans verify outputs!',
    sections: [
      {
        title: '1. Three Machine Learning Paradigms & Narrow vs. General AI',
        paragraphs: [
          'Every real-world AI system today is Narrow AI (built for one domain like spam filtering or chess), NOT hypothetical Artificial General Intelligence (AGI — human-level flexibility across everything).',
        ],
        table: {
          headers: ['ML Paradigm', 'Training Data Needed', 'Real-World Examples'],
          rows: [
            ['Supervised Learning', 'Labelled examples (Input + Known Right Answer).', 'Spam vs. Inbox filter, predicting house prices, diagnosing crops from labelled leaf photos.'],
            ['Unsupervised Learning', 'Unlabelled raw data — algorithm finds hidden clusters.', 'Grouping shoppers by buying habits, spotting unusual bank fraud anomalies.'],
            ['Reinforcement Learning', 'Trial-and-error Rewards & Penalties in an environment.', 'Robots learning to walk, game agents mastering Chess/Go, self-driving simulations.'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Deep Learning & Neural Networks',
          body: 'Inspired loosely by neurons in the human brain, Artificial Neural Networks stack hidden mathematical layers ("Deep Learning") that automatically learn edges → shapes → whole faces or audio phonemes without manual feature design!',
        },
      },
      {
        title: '2. Generative AI, Prompting & Critical Verification',
        paragraphs: [
          'Modern Generative AI (text chatbots, image/audio generators) predicts probable tokens/pixels from patterns seen during training:',
        ],
        bullets: [
          {
            label: 'Prompt Engineering',
            detail: 'Clear, specific prompts specifying Role, Context, Constraints, and Output Format yield far sharper answers than vague two-word prompts.',
          },
          {
            label: 'Why Hallucinations Happen',
            detail: 'Text models optimize statistical plausibility ("what word sounds right next"), NOT verified truth — so students must ALWAYS cross-check AI-generated historical dates, citations, and math against textbooks!',
          },
        ],
      },
      {
        title: '3. AI Ethics: Algorithmic Bias, Privacy & Academic Integrity',
        paragraphs: [
          'Responsible digital citizens recognize four ethical guardrails around AI:',
        ],
        bullets: [
          {
            label: 'Data Bias ("Bias In, Bias Out")',
            detail: 'If a medical or hiring AI is trained mostly on one demographic or gender, it systematically underperforms or discriminates against under-represented groups!',
          },
          {
            label: 'Deepfakes, Privacy & Copyright',
            detail: 'Never paste confidential personal/medical records into public AI tools, treat realistic fake AI voice/video clones ("deepfakes") with verification skepticism, and cite AI tools honestly instead of cheating.',
          },
        ],
      },
    ],
    examTraps: [
      'Supervised Learning requires LABELLED training data; Unsupervised Learning discovers patterns in UNLABELLED data.',
      'Generative AI is statistical pattern prediction — it can confidently "hallucinate" plausible-sounding false facts!',
      'Every deployed AI system today (voice assistants, recommendation feeds, face unlock) is Narrow AI, not AGI.',
    ],
    recap: [
      'AI mimics intelligent tasks; Machine Learning learns from data (Supervised, Unsupervised, Reinforcement); Deep Learning uses multi-layer Neural Networks.',
      'Always verify generative AI outputs for hallucinations and check training data for bias.',
      'Ethical AI demands transparency, privacy protection, fairness, and human accountability.',
    ],
    quiz: [
      {
        id: '11-3-3-q1',
        question: 'Which Machine Learning approach trains a model using thousands of images already tagged "Healthy Leaf" or "Mosaic Virus"?',
        options: ['Unsupervised clustering', 'Supervised Learning', 'Reinforcement penalty', 'Manual BIOS coding'],
        correctIndex: 1,
        explanation: 'Supervised learning trains on paired inputs and human-provided correct labels ("Healthy" vs "Mosaic Virus").',
      },
      {
        id: '11-3-3-q2',
        question: 'In Artificial Intelligence, what does the term "Hallucination" describe?',
        options: ['A monitor displaying blurry pixels', 'A generative AI confidently fabricating false facts, fake dates, or non-existent citations', 'Overheating of a server fan', 'A computer refusing to boot'],
        correctIndex: 1,
        explanation: 'Because LLMs predict statistically plausible text rather than verifying truth, they can invent fluent falsehoods ("hallucinations").',
      },
      {
        id: '11-3-3-q3',
        question: 'Why are chess engines, Spotify recommendations, and smartphone Face ID all classified as "Narrow AI"?',
        options: ['They run only on tiny screens', 'Each excels at ONE specific task and lacks general human reasoning across unrelated domains', 'They require zero training data', 'They use vacuum tubes'],
        correctIndex: 1,
        explanation: 'Narrow (Weak) AI masters specialized domains cleanly, unlike hypothetical Artificial General Intelligence (AGI).',
      },
      {
        id: '11-3-3-q4',
        question: 'If a loan-approval ML model is trained on biased historical data that rejected applicants from one region, what happens next?',
        options: ['The model automatically corrects human prejudice', 'The model learns and automates that historical bias at scale ("Bias In, Bias Out")', 'The model deletes its database', 'The model turns into Reinforcement Learning'],
        correctIndex: 1,
        explanation: 'Machine learning amplifies patterns present in its training dataset, making data auditing vital for fairness.',
      },
      {
        id: '11-3-3-q5',
        question: 'Which ML paradigm teaches an agent or robot through trial-and-error Rewards and Penalties?',
        options: ['Supervised classification', 'Reinforcement Learning', 'Mail Merge', 'Relational querying'],
        correctIndex: 1,
        explanation: 'Reinforcement Learning optimizes actions to maximize cumulative rewards over sequential steps.',
      },
      {
        id: '11-3-3-q6',
        question: 'What defines "Deep Learning" within Machine Learning?',
        options: ['Studying underwater ocean cables', 'Artificial Neural Networks built with many stacked hidden layers that extract hierarchical features automatically', 'Typing SQL queries manually', 'Writing long if-else statements'],
        correctIndex: 1,
        explanation: 'Deep Learning uses multi-layered neural networks inspired loosely by biological synapses.',
      },
      {
        id: '11-3-3-q7',
        question: 'Unsupervised Learning is MOST useful when an analyst wants to:',
        options: ['Grade multiple-choice sheets with an answer key', 'Discover natural hidden groupings/clusters inside unlabelled customer behaviour data', 'Compile C++ source files', 'Send encrypted emails'],
        correctIndex: 1,
        explanation: 'Unsupervised algorithms cluster and organize unlabelled datasets without predefined target answers.',
      },
      {
        id: '11-3-3-q8',
        question: 'What is a "Deepfake" risk students and citizens must watch out for online?',
        options: ['An extra long password', 'AI-synthesized realistic video or audio clones impersonating real people saying things they never said', 'A slow Wi-Fi router', 'An expired spreadsheet license'],
        correctIndex: 1,
        explanation: 'Generative vision/audio models can synthesize convincing fake clips used in misinformation or fraud.',
      },
    ],
  },
  {
    topicId: '11-3-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Cloud Computing (IaaS, PaaS, SaaS)',
        definition:
          'On-demand delivery of computing servers, storage, databases, and applications over the Internet ("the cloud") instead of owning local hardware. Delivered in three tiers: IaaS (raw virtual servers), PaaS (app-hosting platforms), and SaaS (ready end-user apps like Google Docs).',
      },
      {
        term: 'Internet of Things (IoT)',
        definition:
          'A network of everyday physical objects embedded with sensors, microcontrollers, and internet connectivity so they sense and exchange live data automatically (smart soil irrigation, smart meters, fitness watches).',
      },
      {
        term: 'Blockchain & Distributed Ledger',
        definition:
          'A tamper-evident, append-only ledger of transactions chained together cryptographically across multiple computers ("blocks" linked by hashes) without needing one single central controller.',
      },
    ],
    bigIdea:
      'Think of Cloud Computing like electricity from the grid instead of buying and maintaining a noisy private diesel generator in your backyard! You rent exactly the servers or software you need (SaaS, PaaS, IaaS) and scale up during JAMB registration week without buying 500 physical servers that sit idle all summer.',
    sections: [
      {
        title: '1. Cloud Computing Service Models (Pizza Analogy!)',
        paragraphs: [
          'Compare what YOU manage versus what the Cloud Provider (AWS, Azure, Google Cloud) manages:',
        ],
        table: {
          headers: ['Model', 'Full Name', 'What You Get & Classic Examples'],
          rows: [
            ['IaaS', 'Infrastructure as a Service', 'Rent raw virtual servers, disks & networks (AWS EC2, Google Compute Engine). You install the OS!'],
            ['PaaS', 'Platform as a Service', 'Rent runtime & database tools to deploy your code easily (Heroku, Cloud Run, Firebase).'],
            ['SaaS', 'Software as a Service', 'Ready-to-use complete app in your browser (Google Docs, Gmail, Canva, Zoom).'],
          ],
        },
        callout: {
          kind: 'mnemonic',
          title: 'Cloud Security & Trade-Offs',
          body: 'Cloud computing gives Anywhere Access, Automatic Backups, and Pay-as-you-go Scalability — BUT relies completely on Internet uptime and demands strict data privacy & encryption controls.',
        },
      },
      {
        title: '2. IoT, Big Data, VR/AR & Robotics',
        paragraphs: [
          'Connect these frontier technologies directly to African agriculture, healthcare, and education:',
        ],
        bullets: [
          {
            label: 'Internet of Things (IoT) & Edge Computing',
            detail: 'Solar soil-moisture probes in Katsina automatically trigger drip valves when moisture drops below 20%. Always remember the danger: poorly secured IoT cameras/sensors with default passwords ("admin") become massive botnet entry points!',
          },
          {
            label: 'Virtual Reality (VR) vs. Augmented Reality (AR)',
            detail: 'VR immerses you 100% inside a synthetic 3D headset world (flight/surgery simulators). AR overlays digital graphics ON TOP of the real physical world (car heads-up navigation or inspecting an engine with tablet labels).',
          },
          {
            label: 'Big Data (The 3–5 Vs)',
            detail: 'Datasets too colossal for traditional Excel/single servers, defined by Volume (massive size), Velocity (streaming speed), and Variety (video, sensor logs, text), plus Veracity and Value.',
          },
        ],
      },
      {
        title: '3. Blockchain, Robotics & Quantum Glimpse',
        paragraphs: [
          'Beyond cryptocurrency hype, Blockchain tracks supply-chain drugs against counterfeits and verifies tamper-proof academic certificates. Autonomous Drones map farm crop health via multispectral cameras, while experimental Quantum Computers use qubits (superposition) to tackle specialized molecular and cryptographic problems impossible for classical bits.',
        ],
      },
    ],
    examTraps: [
      'Google Docs / Zoom / Gmail = SaaS (Software as a Service), NOT IaaS!',
      'VR replaces your entire real surroundings inside a digital world; AR keeps the real world visible and layers digital graphics over it.',
      'IoT sensors are vulnerable unless default factory passwords are changed and firmware is updated.',
    ],
    recap: [
      'Cloud tiers: IaaS (raw virtual machines) → PaaS (developer platforms) → SaaS (ready browser apps).',
      'IoT links physical sensors/actuators to the Internet; Big Data handles massive Volume, Velocity, and Variety.',
      'VR creates full digital immersion; AR overlays digital info onto physical reality; Blockchain ensures tamper-resistant ledgers.',
    ],
    quiz: [
      {
        id: '11-3-4-q1',
        question: 'Using Google Docs or Canva straight in a web browser without installing local office suites or managing servers is an example of:',
        options: ['IaaS (Infrastructure as a Service)', 'PaaS (Platform as a Service)', 'SaaS (Software as a Service)', 'BIOS firmware'],
        correctIndex: 2,
        explanation: 'SaaS delivers finished end-user software directly over the Internet on a subscription or free basis.',
      },
      {
        id: '11-3-4-q2',
        question: 'How does Augmented Reality (AR) differ essentially from Virtual Reality (VR)?',
        options: ['VR uses keyboards; AR uses cables only', 'VR immerses the user completely inside a simulated world, while AR overlays digital objects onto the live real-world view', 'AR requires zero screens', 'VR works only on audio'],
        correctIndex: 1,
        explanation: 'AR enhances physical reality with digital overlays, whereas VR blocks out the real world with a full 3D environment.',
      },
      {
        id: '11-3-4-q3',
        question: 'Automated soil-moisture sensors on a cocoa farm sending live telemetry over mobile networks to trigger irrigation pumps exemplify:',
        options: ['Mail Merge', 'Internet of Things (IoT)', 'Batch Processing', 'Word Wrapping'],
        correctIndex: 1,
        explanation: 'IoT connects physical embedded sensors and actuators to exchange telemetry and automate real-world actions.',
      },
      {
        id: '11-3-4-q4',
        question: 'Which three classic "Vs" define Big Data challenges?',
        options: ['Voltage, Vector, Virus', 'Volume, Velocity, and Variety', 'Virtual, Visual, Volatile', 'Voice, Video, Value'],
        correctIndex: 1,
        explanation: 'Big Data refers to datasets characterized by colossal Volume, high streaming Velocity, and diverse Variety.',
      },
      {
        id: '11-3-4-q5',
        question: 'A software developer wants to deploy a web app without configuring operating system patches or physical hardware servers, yet still write custom app code. Which cloud tier fits BEST?',
        options: ['PaaS (Platform as a Service)', 'SaaS', 'Offline LAN only', 'Hard Disk partitioning'],
        correctIndex: 0,
        explanation: 'PaaS manages hardware, OS, and runtimes so developers focus solely on writing and deploying application code.',
      },
      {
        id: '11-3-4-q6',
        question: 'What core architectural property makes a Blockchain ledger resistant to silent tampering of past records?',
        options: ['Data is hidden inside ROM chips', 'Each block includes the cryptographic hash of the previous block across distributed copies, so altering one breaks the chain', 'Only one administrator owns the password', 'All blocks are printed on paper'],
        correctIndex: 1,
        explanation: 'Cryptographic chaining plus distributed consensus means retroactive edits immediately mismatch downstream hashes.',
      },
      {
        id: '11-3-4-q7',
        question: 'What is a primary operational drawback of moving critical school software 100% into the Cloud?',
        options: ['Files are permanently locked to one laptop', 'Dependence on reliable Internet connectivity and ongoing provider security/privacy trust', 'Cloud software cannot print documents', 'Cloud apps lack keyboards'],
        correctIndex: 1,
        explanation: 'Pure cloud SaaS/PaaS apps rely on active Internet links (unless offline-first PWA caching is built in) and trusted data governance.',
      },
      {
        id: '11-3-4-q8',
        question: 'In Quantum Computing, what basic unit can exist in a superposition of 0 and 1 simultaneously unlike a classical binary bit?',
        options: ['Nibble', 'Qubit', 'Byte', 'Register'],
        correctIndex: 1,
        explanation: 'Quantum bits (qubits) harness quantum superposition and entanglement for specialized computational speedups.',
      },
    ],
  },
  {
    topicId: '11-3-5',
    readMinutes: 10,
    diagramId: 'network-topology-lab',
    definitions: [
      {
        term: 'Cybersecurity & The CIA Triad',
        definition:
          'The practice of protecting systems, networks, and data from digital attacks around three foundational pillars: Confidentiality (only authorized eyes), Integrity (accurate and untampered), and Availability (accessible when needed).',
      },
      {
        term: 'Malware (Virus, Worm, Trojan, Ransomware, Spyware)',
        definition:
          'Malicious software built to damage, spy on, or hijack systems: Virus (attaches to a host file), Worm (self-replicates across networks alone!), Trojan Horse (disguises as useful software), Ransomware (encrypts files and demands payment), Spyware/Keylogger (secretly records keystrokes/passwords).',
      },
      {
        term: 'Encryption (Symmetric vs. Asymmetric)',
        definition:
          'Scrambling readable Plaintext into unreadable Ciphertext using keys. Symmetric encryption uses ONE shared secret key (fast, e.g. AES); Asymmetric encryption uses a mathematically linked PUBLIC key (to encrypt) and PRIVATE key (to decrypt, e.g. RSA/HTTPS).',
      },
    ],
    bigIdea:
      'Think of the CIA Triad as a hospital’s medical records system: Confidentiality stops random strangers reading your diagnosis; Integrity stops an attacker changing your blood group from O+ to AB−; and Availability ensures the emergency doctor can open your file during a crisis (not locked by Ransomware!). Every firewall, backup, and HTTPS padlock exists to defend Confidentiality, Integrity, and Availability.',
    sections: [
      {
        title: '1. The CIA Triad & Types of Malware',
        paragraphs: [
          'Distinguish every type of malware cleanly—WAEC questions love contrasting Virus vs. Worm vs. Trojan:',
        ],
        table: {
          headers: ['Malware Type', 'How It Spreads & Strikes', 'Primary CIA Pillar Broken'],
          rows: [
            ['Computer Virus', 'Attaches inside an existing host file/USB app; needs human execution to spread.', 'Integrity & Availability'],
            ['Computer Worm', 'Standalone program that self-replicates rapidly across network holes WITHOUT user clicks!', 'Availability (clogs bandwidth/servers)'],
            ['Trojan Horse', 'Pretends to be a harmless free game/crack, while secretly opening a backdoor.', 'Confidentiality & Integrity'],
            ['Ransomware', 'Encrypts all user documents/servers and demands money (often crypto) for the key.', 'Availability (stopped best by OFFLINE backups!)'],
            ['Spyware / Keylogger', 'Silently logs every key typed (passwords, PINs) and sends them to attackers.', 'Confidentiality'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Virus vs. Worm & Defeating Ransomware!',
          body: 'A VIRUS needs a host file and human action (opening an infected file); a WORM crawls across networks by itself without needing a host program! And the #1 defense against Ransomware is maintaining regular OFFLINE / immutable backups so you never pay criminals!',
        },
      },
      {
        title: '2. Network Defenses: Firewalls, VPNs & Hashing vs. Encryption',
        paragraphs: [
          'Defense-in-Depth layers multiple barriers so one breach does not hand over the castle:',
        ],
        bullets: [
          {
            label: 'Firewall (Hardware or Software)',
            detail: 'Inspects incoming and outgoing network traffic against security rules, blocking unauthorized ports and suspicious IP connections.',
          },
          {
            label: 'VPN (Virtual Private Network)',
            detail: 'Creates an encrypted tunnel across untrusted public Wi-Fi (airports, cafes) so eavesdroppers cannot sniff your traffic.',
          },
          {
            label: 'Encryption vs. Hashing (Passwords!)',
            detail: 'Encryption is TWO-WAY (reversible with a decryption key). Hashing (e.g. SHA-256 / bcrypt) is ONE-WAY — turning a password into a fixed irreversible fingerprint so even a leaked database does not expose raw passwords!',
          },
        ],
      },
      {
        title: '3. Attack Types & Practical Cyber Hygiene',
        paragraphs: [
          'Know common attacks: DDoS (Distributed Denial of Service — flooding a website with millions of botnet requests until legitimate users cannot connect, breaking Availability), SQL Injection (typing tricky SQL fragments into an unvalidated login box to bypass checks), and Brute-Force guessing. Defend with software updates (patching vulnerabilities), least-privilege user accounts, 2FA, firewalls, and 3-2-1 backups.',
        ],
      },
    ],
    examTraps: [
      'A DDoS attack breaks AVAILABILITY; Spyware/sniffing breaks CONFIDENTIALITY; tampering with bank balances breaks INTEGRITY.',
      'Hashing is ONE-WAY (cannot be decrypted back to plaintext); Encryption is TWO-WAY (decrypted using a key).',
      'Asymmetric cryptography uses TWO keys: Public key (shared openly to encrypt/verify) and Private key (kept strictly secret).',
    ],
    recap: [
      'The CIA Triad = Confidentiality, Integrity, and Availability.',
      'Know malware mechanics: Virus (host file), Worm (self-spreading on networks), Trojan (fake innocent app), Ransomware (locks files for money), Spyware (records secrets).',
      'Layer defenses: Firewalls, VPNs, HTTPS/AES/RSA encryption, one-way password hashing, 2FA, patching, and offline backups.',
    ],
    quiz: [
      {
        id: '11-3-5-q1',
        question: 'In cybersecurity, what do the letters "CIA" in the CIA Triad stand for?',
        options: ['Central Intelligence Agency', 'Confidentiality, Integrity, and Availability', 'Computer Internet Access', 'Control, Input, Algorithm'],
        correctIndex: 1,
        explanation: 'Every cybersecurity defense protects Confidentiality (secrecy), Integrity (accuracy/no tampering), and Availability (reliable uptime).',
      },
      {
        id: '11-3-5-q2',
        question: 'Which malware spreads automatically across computer networks on its own WITHOUT attaching to a host program or needing a user to click a file?',
        options: ['Computer Worm', 'Trojan Horse', 'Classic File Virus', 'Keylogger sticker'],
        correctIndex: 0,
        explanation: 'Worms are standalone self-replicating malware traveling directly over network vulnerabilities.',
      },
      {
        id: '11-3-5-q3',
        question: 'What is the MOST reliable safeguard preventing a hospital or school from paying criminals after a Ransomware infection?',
        options: ['Using a brighter monitor', 'Maintaining verified regular OFFLINE / isolated backups to restore files cleanly', 'Disabling keyboards', 'Using only Wi-Fi instead of Ethernet'],
        correctIndex: 1,
        explanation: 'Offline/air-gapped backups cannot be encrypted by ransomware on the active network, allowing clean restoration.',
      },
      {
        id: '11-3-5-q4',
        question: 'Flooding an examination portal with millions of fake simultaneous traffic requests from infected zombie bots so real students cannot load pages is called a:',
        options: ['Phishing email', 'DDoS (Distributed Denial of Service) attack', 'SQL Mail Merge', 'Trojan compression'],
        correctIndex: 1,
        explanation: 'DDoS attacks overwhelm servers with distributed botnet traffic to destroy Availability.',
      },
      {
        id: '11-3-5-q5',
        question: 'How does Asymmetric Encryption (e.g. RSA) fundamentally differ from Symmetric Encryption (e.g. AES)?',
        options: ['Asymmetric encryption uses a linked Public Key and Private Key pair instead of one shared secret key', 'Asymmetric uses no mathematics', 'Symmetric encryption cannot scramble text', 'Asymmetric never works online'],
        correctIndex: 0,
        explanation: 'Symmetric uses one shared key for both locking and unlocking; Asymmetric uses a public key to encrypt and a private key to decrypt.',
      },
      {
        id: '11-3-5-q6',
        question: 'Why do secure websites store user passwords as one-way Hashes rather than reversible encrypted text?',
        options: ['Hashes shorten passwords to 2 letters', 'A one-way hash cannot be reversed back into the original password even if attackers steal the database', 'Hashing works offline without a CPU', 'Hashes convert passwords into images'],
        correctIndex: 1,
        explanation: 'Hashing is mathematically one-way; login compares the hash of the typed input against the stored hash.',
      },
      {
        id: '11-3-5-q7',
        question: 'Which security tool monitors incoming and outgoing network packets and blocks unauthorized port connections?',
        options: ['Printer spooler', 'Firewall', 'Disk defragmenter', 'Slide Master'],
        correctIndex: 1,
        explanation: 'Firewalls filter network traffic according to strict security rules to block unauthorized access.',
      },
      {
        id: '11-3-5-q8',
        question: 'An application advertised as a "Free Exam Past-Questions Cracker" secretly installs a hidden keylogger when opened. This malware is a:',
        options: ['Trojan Horse', 'Firewall', 'VPN tunnel', 'Device driver'],
        correctIndex: 0,
        explanation: 'A Trojan Horse masquerades as desirable, harmless software while concealing malicious code inside.',
      },
    ],
  },
];
