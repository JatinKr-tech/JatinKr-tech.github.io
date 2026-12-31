export interface LearningRepo {
  id: string;
  name: string;
  source: string;
  language: string;
  commits: number;
  status: string;
  url: string;
  orbHue: string;
  summary: string;
  highlights: string[];
  topics: string[];
}

export interface ArchitecturePackage {
  id: 'core' | 'ui' | 'native-win32';
  label: string;
  subtitle: string;
  language: string;
  description: string;
  responsibilities: string[];
}

export interface OtherRepo {
  name: string;
  url: string;
  description: string;
  tags: string[];
  meta: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  tag: string;
  highlight?: boolean;
}

/**
 * To display your real headshot inside the hero portrait frame,
 * place your image at `public/portrait.jpg` and set this to `'./portrait.jpg'`.
 */
export const PORTRAIT_SRC: string | null = null;

/**
 * Phone number is omitted from the public UI by default for privacy.
 * Set `showPhonePublicly: true` if you ever want to display it.
 */
export const PROFILE = {
  name: 'Jatin Kumar',
  monogram: 'JK',
  roleLine: '1st Year B.Tech CSE Student, KIIT University',
  tagline: 'Systems Learning from Primary Documentation',
  location: 'Bhubaneswar / Patna, India',
  email: 'jatinkrtech@gmail.com',
  githubHandle: 'JatinKr-tech',
  githubUrl: 'https://github.com/JatinKr-tech',
  linkedinUrl: 'https://www.linkedin.com/in/jatinkr-tech',
  showPhonePublicly: false,
  phone: '+91 6200551409',
  totalCommitsLabel: '174 commits since May 2026',
  totalCommitsBase: 174,
  summary:
    'First-year Computer Science & Engineering student at KIIT University focused on learning how software systems work directly from primary technical documentation — working through C, JavaScript internals, and the official Node.js docs with structured public notes on GitHub.',
  summarySecond:
    'Outside fundamentals study, I explore higher-level software ideas by directing Antigravity (an AI coding agent) to build experimental tools like Autopilot-Bot (v2), staying transparent about what I write myself versus what I architect and direct.',
};

export const LEARNING_REPOS: LearningRepo[] = [
  {
    id: 'js-deep-dive',
    name: 'javascript-deep-dive',
    source: 'javascript.info — Part 1',
    language: 'JavaScript',
    commits: 118,
    status: 'All 13 sections completed',
    url: 'https://github.com/JatinKr-tech/javascript-deep-dive',
    orbHue: 'sakura',
    summary:
      'Completed structured notes and hands-on exercises across all 13 sections of The JavaScript Language, building deep intuition for runtime semantics and prototypes.',
    highlights: [
      '118 commits documenting concepts in plain, structured Markdown & runnable drills',
      'Full coverage of modern ES6+ semantics from fundamentals through generators & modules',
      'Built as a lasting primary-source reference rather than surface-level tutorials',
    ],
    topics: [
      '1. Fundamentals',
      '2. Code Quality',
      '3. Objects: the basics',
      '4. Data types',
      '5. Advanced functions',
      '6. Property configuration',
      '7. Prototypes & inheritance',
      '8. Classes',
      '9. Error handling',
      '10. Promises & async/await',
      '11. Generators & iteration',
      '12. Modules',
      '13. Miscellaneous',
    ],
  },
  {
    id: 'learning-nodejs',
    name: 'Learning-Nodejs',
    source: 'Official Node.js Documentation',
    language: 'JavaScript',
    commits: 41,
    status: 'Primary-source notes',
    url: 'https://github.com/JatinKr-tech/Learning-Nodejs',
    orbHue: 'sky',
    summary:
      'Primary-source notes and small focused experiments covering Node.js runtime fundamentals directly from the official docs.',
    highlights: [
      'Focused on runtime mental models over framework shortcuts',
      'Includes small isolated scripts verifying async I/O and module behavior',
      'Covers early TypeScript integration alongside plain JavaScript',
    ],
    topics: [
      'Asynchronous work & event loop',
      'HTTP servers & request lifecycle',
      'File-system manipulation (fs)',
      'Command-line tooling & args',
      'TypeScript integration',
      'Core runtime experiments',
    ],
  },
  {
    id: 'learn-c',
    name: 'Learn-C',
    source: "Beej's Guide to C Programming",
    language: 'C',
    commits: 15,
    status: 'Currently learning',
    url: 'https://github.com/JatinKr-tech/Learn-C',
    orbHue: 'gold',
    summary:
      'Currently learning C through structured notes and hands-on drills to build low-level intuition for memory, layout, and data representation.',
    highlights: [
      'Active daily/weekly progression through Beej’s Guide chapters',
      'Hands-on pointer arithmetic drills to make memory addresses concrete',
      'Covers both text and binary file I/O fundamentals',
    ],
    topics: [
      'Variables & types',
      'Functions & stack behavior',
      'Pointers & pointer arithmetic',
      'Arrays & strings',
      'Structs & typedef',
      'Text & binary file I/O',
    ],
  },
];

export const AUTOPILOT_PROJECT = {
  title: 'Autopilot-Bot (v2)',
  subtitle: 'Windows desktop automation tool',
  year: '2026',
  url: 'https://github.com/JatinKr-tech/Autopilot-Bot',
  tech: ['TypeScript', 'Node.js', 'React', 'SQLite', 'Playwright (CDP)', 'C++20 Node-API'],
  authorshipTitle: 'Honest Role & Authorship',
  authorshipNote:
    'I proposed the idea, high-level architecture, and safety boundaries; Antigravity (AI coding agent) wrote the actual TypeScript, React, and C++20 code.',
  whatItDoes:
    'Turns a plain-English prompt into coordinated multi-tab browser agent runs, local file organization, WhatsApp/desktop actions, and Google Drive-synced project files — monitored from a local dashboard.',
  packages: [
    {
      id: 'core',
      label: 'core',
      subtitle: 'Orchestration & Guardrails',
      language: 'TypeScript · Node.js',
      description:
        'Coordinates task planning, browser runs via Playwright (CDP), local SQLite state persistence, undo logging, and SHA-256 delta synchronization to Google Drive.',
      responsibilities: [
        'Multi-agent orchestration & execution loops',
        'SQLite checkpointing for resumable task state',
        'Path allowlists paired with reversible undo logs',
        'SHA-256 delta sync with Google Drive API v3 OAuth2',
      ],
    },
    {
      id: 'ui',
      label: 'ui',
      subtitle: 'Local Operator Dashboard',
      language: 'React · WebSockets',
      description:
        'Local-first control dashboard giving the user real-time visibility into active browser tabs, step logs, and human-in-the-loop approval prompts.',
      responsibilities: [
        'Live step & status stream via WebSockets',
        'Human-in-the-loop approval tiers before risky actions',
        'Clear audit trail of file and desktop operations',
        'One-click rollback triggers backed by undo logs',
      ],
    },
    {
      id: 'native-win32',
      label: 'native-win32',
      subtitle: 'Windows Native Bridge',
      language: 'C++20 · Node-API',
      description:
        'Low-level Windows integration addon exposing accessibility automation and an instant hardware-level emergency stop.',
      responsibilities: [
        'Windows IUIAutomation bindings for desktop control',
        'Global F12 kill switch to halt execution immediately',
        'Node-API bridge keeping core runtime decoupled',
        'Windows-specific window & input orchestration',
      ],
    },
  ] as ArchitecturePackage[],
  guardrails: [
    { label: 'SQLite Checkpointing', detail: 'Persistent resumable run state' },
    { label: 'Approval Tiers', detail: 'Human-in-the-loop sign-off' },
    { label: 'Path Allowlists + Undo', detail: 'Scoped file ops with rollback' },
    { label: 'SHA-256 Delta Sync', detail: 'Verified Google Drive sync' },
    { label: 'Global F12 Kill Switch', detail: 'Instant emergency halt' },
  ],
};

export const OTHER_REPOS: OtherRepo[] = [
  {
    name: 'College.github.io',
    url: 'https://github.com/JatinKr-tech/College.github.io',
    description: 'Vanilla HTML semester syllabus portal hosted cleanly on GitHub Pages.',
    tags: ['HTML5', 'GitHub Pages'],
    meta: 'Live static site',
  },
  {
    name: 'Realtime-Chat',
    url: 'https://github.com/JatinKr-tech/Realtime-Chat',
    description: 'Early prototype exploring real-time bidirectional messaging with TypeScript and Socket.IO.',
    tags: ['TypeScript', 'Socket.IO'],
    meta: '7 commits · Prototype',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    subtitle: 'Studying directly from primary documentation',
    badge: 'Hands-on',
    skills: [
      'C (pointers, arithmetic, arrays, strings)',
      'Structs, typedef & text/binary file I/O',
      'JavaScript (ES6+, prototypes, inheritance)',
      'Async/await, promises, generators & modules',
      'Node.js (async I/O, HTTP, fs, CLI)',
      'TypeScript basics',
      'HTML5 & CSS3',
      'Git & GitHub',
    ],
  },
  {
    id: 'concepts',
    title: 'Concepts Explored',
    subtitle: 'Encountered while directing AI-built prototypes',
    badge: 'Exploratory',
    skills: [
      'Multi-agent orchestration loops',
      'SQLite checkpointing & undo logs',
      'Playwright / Chrome DevTools Protocol',
      'WebSockets',
      'Google Drive API v3 OAuth2',
      'Zod validation',
      'Windows Node-API (C++20 / IUIAutomation)',
    ],
  },
  {
    id: 'exposure',
    title: 'Other Exposure',
    subtitle: 'Coursework & day-to-day tooling',
    badge: 'Coursework',
    skills: ['C++', 'SQL / PostgreSQL', 'Linux environments'],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'kiit',
    period: '2026 – 2030 (Expected)',
    title: 'B.Tech in Computer Science & Engineering',
    institution: 'Kalinga Institute of Industrial Technology (KIIT University)',
    location: 'Bhubaneswar, India',
    description:
      'Currently in 1st Year, balancing university coursework alongside self-directed deep dives into primary systems documentation and experimental architecture.',
    tag: 'Current Chapter',
    highlight: true,
  },
  {
    id: 'docs-streak',
    period: 'May 2026 – Present',
    title: 'Documentation-Driven Systems Streak',
    institution: 'GitHub · @JatinKr-tech',
    location: 'Public Notes & Experiments',
    description:
      '174 commits across structured repositories — completing all 13 sections of javascript.info Part 1, official Node.js runtime docs, and actively working through Beej’s Guide to C.',
    tag: '174 Commits',
    highlight: true,
  },
  {
    id: 'autopilot',
    period: '2026',
    title: 'Architected Autopilot-Bot (v2)',
    institution: 'AI-Assisted Experimental Tool',
    location: 'TypeScript · React · C++20',
    description:
      'Designed the three-package split, approval tiers, path allowlists, undo logs, and global F12 kill switch; directed Antigravity to implement the codebase.',
    tag: 'Systems Prototype',
  },
  {
    id: 'class-12',
    period: 'Class XII · CBSE',
    title: 'Senior Secondary Education',
    institution: 'New Era Public School',
    location: 'Patna, India',
    description: 'Completed Class XII under the CBSE curriculum before heading to Bhubaneswar for engineering.',
    tag: 'Foundation',
  },
  {
    id: 'class-10',
    period: 'Class X · CBSE',
    title: 'Secondary Education',
    institution: 'DAV Public School',
    location: 'Patna, India',
    description: 'Early academic foundation in Patna.',
    tag: 'Origin',
  },
];
