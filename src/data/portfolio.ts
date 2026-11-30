export type SkillCategory =
  | 'All'
  | 'Core CS'
  | 'Frontend'
  | 'Backend'
  | 'Applied AI/ML'
  | 'Database & Tools';

export interface FlipItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  evidence: string;
}

export interface ProjectInfo {
  id: 'resq' | 'vyom' | 'railblock';
  index: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  limitationLabel: string;
  limitation: string;
  repoUrl: string;
  repoLabel: string;
  stack: string[];
  screenshots: {
    src: string;
    alt: string;
    caption: string;
    isPrimary?: boolean;
  }[];
}

export interface ArchZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface ArchNode {
  x: number;
  y: number;
  title: string;
  sub: string;
  detail: string;
  isAsync?: boolean;
}

export interface ArchEdge {
  d: string;
  isAsync: boolean;
}

export interface ArchStep {
  node: number;
  edge: number | null;
  label: string;
  log: string;
}

export interface ArchProject {
  id: 'resq' | 'vyom' | 'railblock';
  tabLabel: string;
  zones: ArchZone[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  branches: Record<string, ArchStep[]>;
}

export const PROFILE = {
  shortName: 'M. YASHASVI',
  fullName: 'Mandaloju Yashasvi Surya Prakash',
  displayFirst: 'YASHAS',
  displayAccent: 'VI',
  roleLine: 'BACKEND ENGINEER · APPLIED AI/ML ENGINEER',
  summary:
    'Designing explicit state machines, ACID double-entry ledgers, and constrained optimization pipelines.',
  location: 'Hyderabad, IN',
  handle: '@yashasvi290906',
  email: 'yashasvisp29@gmail.com',
  githubUrl: 'https://github.com/yashasvi290906',
  linkedinUrl: 'https://www.linkedin.com/in/mandaloju-yashasvi-surya-prakash-30b3aa327',
  linkedinHandle: 'mandaloju-yashasvi-surya-prakash',
  portraitSrc: '/images/user-portrait.jpeg',
  portraitAlt: 'Portrait of Mandaloju Yashasvi Surya Prakash',
} as const;

export const PILLARS: FlipItem[] = [
  {
    id: 'pillar-backend',
    tag: '01 · BACKEND',
    title: 'Resilient APIs',
    subtitle: 'FastAPI, Spring Boot, Express',
    evidence: 'Verified in ResQ WebSockets/JobQueue and VYOM Express -> Spring Boot gateway.',
  },
  {
    id: 'pillar-data',
    tag: '02 · DATA',
    title: 'ACID Invariants',
    subtitle: 'PostgreSQL, Flyway, SQLAlchemy',
    evidence: 'Verified in VYOM trigger-enforced ledger_entries & deterministic UUID row locks.',
  },
  {
    id: 'pillar-aiml',
    tag: '03 · AI/ML',
    title: 'Applied Intelligence',
    subtitle: 'CP-SAT, XGBoost, CV/ML',
    evidence: 'Verified in RAILBLOCK P1-P4 optimization & PyTorch/TensorFlow/OpenCV repos.',
  },
  {
    id: 'pillar-oss',
    tag: '04 · OSS',
    title: 'Open Source',
    subtitle: 'Kubeflow, Meshery, SecuScan',
    evidence: 'Verified PRs across Go, Python, React & docs in upstream repositories.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Core CS',
  'Frontend',
  'Backend',
  'Applied AI/ML',
  'Database & Tools',
];

export const SKILLS: (FlipItem & { category: Exclude<SkillCategory, 'All'> })[] = [
  {
    id: 'skill-dsa',
    category: 'Core CS',
    tag: 'Core CS',
    title: 'Data Structures & Algorithms',
    subtitle: 'Problem Solving & Complexity',
    evidence: 'Core algorithmic foundation supporting CP-SAT modeling & concurrency design.',
  },
  {
    id: 'skill-react-next',
    category: 'Frontend',
    tag: 'Frontend',
    title: 'React & Next.js',
    subtitle: 'App Router & SSR',
    evidence: 'Verified in ResQ (Next.js 16.2) and RAILBLOCK (Next.js 16.3).',
  },
  {
    id: 'skill-ts',
    category: 'Frontend',
    tag: 'Frontend',
    title: 'TypeScript',
    subtitle: 'Strict Static Typing',
    evidence: 'Verified across ResQ and RAILBLOCK frontend codebases.',
  },
  {
    id: 'skill-tailwind',
    category: 'Frontend',
    tag: 'Frontend',
    title: 'Tailwind CSS',
    subtitle: 'Utility Design Systems',
    evidence: 'Verified in ResQ and RAILBLOCK UI layers.',
  },
  {
    id: 'skill-python',
    category: 'Backend',
    tag: 'Backend',
    title: 'Python',
    subtitle: 'FastAPI & ML Pipelines',
    evidence: 'Verified in ResQ backend, RAILBLOCK optimizer & Kubeflow PRs.',
  },
  {
    id: 'skill-fastapi',
    category: 'Backend',
    tag: 'Backend',
    title: 'FastAPI',
    subtitle: 'Async APIs & WebSockets',
    evidence: 'Verified in ResQ (state_machine.py, JobWorker, ConnectionManager).',
  },
  {
    id: 'skill-node',
    category: 'Backend',
    tag: 'Backend',
    title: 'Node.js',
    subtitle: 'Express API Gateways',
    evidence: 'Verified in VYOM Express 4.21 API gateway (:3000).',
  },
  {
    id: 'skill-java',
    category: 'Backend',
    tag: 'Backend',
    title: 'Java',
    subtitle: 'Java 21 & Spring Boot 3.4',
    evidence: 'Verified in VYOM core financial engine (:8080).',
  },
  {
    id: 'skill-pytorch',
    category: 'Applied AI/ML',
    tag: 'Applied AI/ML',
    title: 'PyTorch',
    subtitle: 'Deep Learning & GNNs',
    evidence: 'Listed on GitHub profile & verified in DrainSight-AI.',
  },
  {
    id: 'skill-tf',
    category: 'Applied AI/ML',
    tag: 'Applied AI/ML',
    title: 'TensorFlow',
    subtitle: 'MobileNetV2 & Keras',
    evidence: 'Listed on GitHub profile & verified in SCT_ML_4.',
  },
  {
    id: 'skill-sklearn',
    category: 'Applied AI/ML',
    tag: 'Applied AI/ML',
    title: 'scikit-learn',
    subtitle: 'Classical ML',
    evidence: 'Listed on GitHub profile & verified in SCT_ML / DrainSight-AI.',
  },
  {
    id: 'skill-opencv',
    category: 'Applied AI/ML',
    tag: 'Applied AI/ML',
    title: 'OpenCV',
    subtitle: 'Computer Vision',
    evidence: 'Listed on GitHub profile & verified in SCT_ML_4.',
  },
  {
    id: 'skill-postgres',
    category: 'Database & Tools',
    tag: 'Database & Tools',
    title: 'PostgreSQL',
    subtitle: 'Triggers, Locks & Flyway',
    evidence: 'Verified in VYOM (V1-V13) & ResQ SQLAlchemy.',
  },
  {
    id: 'skill-supabase',
    category: 'Database & Tools',
    tag: 'Database & Tools',
    title: 'Supabase',
    subtitle: 'Hosted Postgres & Auth',
    evidence: 'Listed on GitHub profile & verified in DrainSight-AI.',
  },
  {
    id: 'skill-git',
    category: 'Database & Tools',
    tag: 'Database & Tools',
    title: 'Git',
    subtitle: 'Version Control & PRs',
    evidence: 'Verified across 18 public repos and upstream PRs.',
  },
  {
    id: 'skill-cloud',
    category: 'Database & Tools',
    tag: 'Database & Tools',
    title: 'Google Cloud & AWS',
    subtitle: 'Cloud Platforms',
    evidence: 'Listed on GitHub profile README (skillicons.dev).',
  },
  {
    id: 'skill-vscode',
    category: 'Database & Tools',
    tag: 'Database & Tools',
    title: 'VS Code',
    subtitle: 'Development Environment',
    evidence: 'Listed on GitHub profile README (skillicons.dev).',
  },
];

export const PROJECTS: ProjectInfo[] = [
  {
    id: 'resq',
    index: '01 / PRIMARY CASE STUDY',
    eyebrow: 'EMERGENCY RESPONSE PLATFORM',
    title: 'ResQ — Full-Stack Emergency Response & SOS Platform',
    tagline: 'Explicit state-machine emergency dispatch with WebSocket fan-out and durable DB job retries.',
    description:
      'Next.js 16.2 + FastAPI + PostgreSQL/SQLite platform enforcing explicit emergency lifecycle transitions (state_machine.py), durable JobQueueService / JobWorker retries, and live WebSocket responder broadcasts.',
    limitationLabel: 'Honest Limitation',
    limitation:
      'AIEmergencyDetector uses deterministic rule-based scoring (CONFIDENCE_THRESHOLD = 0.75, 5-minute cooldown), not trained ML inference.',
    repoUrl: 'https://github.com/yashasvi290906/ResQ',
    repoLabel: 'github.com/yashasvi290906/ResQ',
    stack: ['Next.js 16.2', 'FastAPI', 'PostgreSQL', 'WebSockets', 'SQLAlchemy'],
    screenshots: [
      {
        src: '/images/resq/Screenshot 2026-05-10 195856.png',
        alt: 'ResQ emergency response desktop dashboard',
        caption: 'Primary Responder & SOS Control View',
        isPrimary: true,
      },
      {
        src: '/images/resq/Screenshot 2026-05-10 200214.png',
        alt: 'ResQ emergency alert workflow',
        caption: 'Alert Dispatch & Status Transition',
      },
      {
        src: '/images/resq/Screenshot 2026-05-10 200442.png',
        alt: 'ResQ mobile SOS view',
        caption: 'Mobile SOS Trigger Interface',
      },
    ],
  },
  {
    id: 'vyom',
    index: '02 / PAYMENT PLATFORM SIMULATION',
    eyebrow: 'FINANCIAL LEDGER & OUTBOX',
    title: 'VYOM — Double-Entry Ledger & Outbox Simulation',
    tagline: 'Single-transaction ACID ledger + outbox commits with deterministic UUID row locking.',
    description:
      'Express 4.21 Gateway (:3000) + Java 21 / Spring Boot 3.4 (:8080) + PostgreSQL 18 (Flyway V1-V13) enforcing trigger-guarded append-only ledger_entries, deterministic UUID FOR UPDATE locking, user-scoped SHA-256 idempotency, and post-commit SKIP LOCKED SSRF-shielded webhooks.',
    limitationLabel: 'Simulation Boundary',
    limitation:
      'Strictly an engineering simulation — no real UPI, NEFT, or live banking rails are connected.',
    repoUrl: 'https://github.com/yashasvi290906/VYOM',
    repoLabel: 'github.com/yashasvi290906/VYOM',
    stack: ['Java 21', 'Spring Boot 3.4', 'Express 4.21', 'PostgreSQL 18', 'Flyway'],
    screenshots: [
      {
        src: '/images/vyom/01_landing_page.png',
        alt: 'VYOM simulation landing page',
        caption: 'VYOM Simulation Entry & Portal',
        isPrimary: true,
      },
      {
        src: '/images/vyom/09_official_receipt.png',
        alt: 'VYOM official transfer receipt',
        caption: 'Verified Ledger Transfer Receipt',
      },
      {
        src: '/images/vyom/16_admin_portal_view.png',
        alt: 'VYOM admin ledger and outbox view',
        caption: 'Admin Ledger & Outbox Telemetry',
      },
    ],
  },
  {
    id: 'railblock',
    index: '03 / APPLIED AI/ML & OPTIMIZATION PROTOTYPE',
    eyebrow: 'SIH PS 26027 · DECISION SUPPORT',
    title: 'RAILBLOCK (trainblock) — Railway Maintenance Corridor Planner',
    tagline: 'Statutory P1-P4 safety tiers combined with XGBoost ranking and OR-Tools CP-SAT.',
    description:
      'Next.js 16.3 + Python decision-support prototype combining deterministic P1-P4 safety classification, within-tier XGBoost urgency scoring, <= 6.0 km spatial clustering, and OR-Tools CP-SAT timetable scheduling with 15-minute headways.',
    limitationLabel: 'Prototype Scope',
    limitation:
      'Decision-support prototype built on synthetic/corridor test data; not deployed to live Indian Railways signaling systems.',
    repoUrl: 'https://github.com/yashasvi290906/trainblock',
    repoLabel: 'github.com/yashasvi290906/trainblock',
    stack: ['Next.js 16.3', 'Python', 'OR-Tools CP-SAT', 'XGBoost', 'TypeScript'],
    screenshots: [
      {
        src: '/images/railblock/Screenshot 2026-09-24 194543.png',
        alt: 'RAILBLOCK Role Selection interface',
        caption: 'Role Selection — Station, Dept & Divisional Desks',
        isPrimary: true,
      },
      {
        src: '/images/railblock/Screenshot 2026-09-22 230204.png',
        alt: 'RAILBLOCK Control Room view',
        caption: 'Corridor Control Room & Block Schedule',
      },
    ],
  },
];

export const ARCH_DATA: Record<'resq' | 'vyom' | 'railblock', ArchProject> = {
  resq: {
    id: 'resq',
    tabLabel: '01 · ResQ',
    zones: [
      { x: 12, y: 12, w: 130, h: 246, label: 'CLIENT' },
      { x: 158, y: 12, w: 390, h: 246, label: 'FASTAPI + DB TX' },
      { x: 564, y: 12, w: 164, h: 246, label: 'ASYNC FAN-OUT' },
    ],
    nodes: [
      { x: 24, y: 105, title: 'Next.js PWA', sub: 'SOS / Scream', detail: 'Dispatches SOS coordinates or audio alert with JWT.' },
      { x: 174, y: 105, title: 'FastAPI', sub: 'JWT + RateLimit', detail: 'Validates JWT & RateLimitMiddleware.' },
      { x: 312, y: 105, title: 'State Machine', sub: 'state_machine.py', detail: 'Guards idle->pending->active<->syncing->resolved.' },
      { x: 438, y: 105, title: 'PG (Event+Job)', sub: 'Sync DB Commit', detail: 'Commits EmergencyEvent & JobQueue row together.' },
      { x: 582, y: 48, title: 'WebSocket Hub', sub: 'Live Broadcast', isAsync: true, detail: 'Pushes live updates to responder dashboards.' },
      { x: 582, y: 162, title: 'JobWorker', sub: 'Twilio / SMTP', isAsync: true, detail: 'Claims DB job asynchronously with retry.' },
    ],
    edges: [
      { d: 'M130 131 L174 131', isAsync: false },
      { d: 'M280 131 L312 131', isAsync: false },
      { d: 'M418 131 L438 131', isAsync: false },
      { d: 'M544 124 C562 124,562 74,582 74', isAsync: true },
      { d: 'M544 138 C562 138,562 188,582 188', isAsync: true },
    ],
    branches: {
      'SOS Dispatch': [
        { node: 0, edge: null, label: '', log: 'Next.js PWA initiates POST /sos with coordinates & JWT.' },
        { node: 1, edge: 0, label: 'POST /sos', log: 'FastAPI RateLimitMiddleware & JWT authentication pass.' },
        { node: 2, edge: 1, label: 'validate', log: 'StateMachine transitions pending -> active.' },
        { node: 3, edge: 2, label: 'DB commit', log: 'Sync DB commit writes EmergencyEvent + JobType.PROCESS_EMERGENCY.' },
        { node: 4, edge: 3, label: 'ws push', log: 'Async WebSocket ConnectionManager broadcasts to responders.' },
      ],
      'Rule-Based Scream Alert': [
        { node: 0, edge: null, label: '', log: 'Audio/Chat trigger received from client.' },
        { node: 1, edge: 0, label: 'score>=0.75', log: 'AIEmergencyDetector rule score >= 0.75 (not trained ML).' },
        { node: 2, edge: 1, label: '5m cooldown', log: 'Checked 5-minute cooldown in EmergencyEvent.' },
        { node: 3, edge: 2, label: 'enqueue', log: 'Sync DB commit enqueues SEND_SCREAM_EMAIL_NOTIFICATION.' },
        { node: 5, edge: 4, label: 'smtp retry', log: 'Async JobWorker dispatches SMTP alert with retry.' },
      ],
    },
  },
  vyom: {
    id: 'vyom',
    tabLabel: '02 · VYOM',
    zones: [
      { x: 12, y: 12, w: 266, h: 246, label: 'EDGE & GATEWAY' },
      { x: 294, y: 12, w: 254, h: 246, label: 'CORE & SINGLE DB TX' },
      { x: 564, y: 12, w: 164, h: 246, label: 'POST-COMMIT ASYNC' },
    ],
    nodes: [
      { x: 24, y: 105, title: 'Browser SPA', sub: 'In-Memory JWT', detail: 'Vanilla client; zero client-side financial math.' },
      { x: 158, y: 105, title: 'Express GW', sub: ':3000 Proxy', detail: 'Assigns X-Request-Id, rate limits, 5000ms timeout.' },
      { x: 308, y: 105, title: 'Spring Boot', sub: 'Idempotency', detail: 'Checks (user_id, idempotency_key) SHA-256 hash.' },
      { x: 432, y: 105, title: 'PG Ledger+Outbox', sub: 'Same DB Tx', detail: 'UUID FOR UPDATE + Ledger + outbox_events in one ACID commit.' },
      { x: 582, y: 65, title: 'Outbox Poll', sub: 'SKIP LOCKED', isAsync: true, detail: 'Post-commit OutboxDispatcherService polls deliveries.' },
      { x: 582, y: 162, title: 'SSRF Webhook', sub: 'HMAC + DNS Pin', isAsync: true, detail: 'AES-256-GCM + HMAC-SHA256 + DNS-pinned POST.' },
    ],
    edges: [
      { d: 'M130 131 L158 131', isAsync: false },
      { d: 'M264 131 L308 131', isAsync: false },
      { d: 'M414 131 L432 131', isAsync: false },
      { d: 'M538 118 C560 118,560 91,582 91', isAsync: true },
      { d: 'M635 117 L635 162', isAsync: true },
    ],
    branches: {
      'Atomic Transfer & Outbox': [
        { node: 0, edge: null, label: '', log: 'Browser sends POST /api/v1/transfers with Idempotency-Key.' },
        { node: 1, edge: 0, label: 'X-Request-Id', log: 'Express Gateway attaches correlation ID & enforces rate limit.' },
        { node: 2, edge: 1, label: 'SHA-256 key', log: 'Spring Boot reserves user-scoped idempotency record.' },
        { node: 3, edge: 2, label: 'ACID commit', log: 'Single DB Tx: UUID FOR UPDATE + Ledger + outbox_events.' },
        { node: 4, edge: 3, label: 'SKIP LOCKED', log: 'Async post-commit OutboxDispatcher polls outbox event.' },
        { node: 5, edge: 4, label: 'HMAC POST', log: 'SSRF-shielded webhook delivered (simulation).' },
      ],
      'Idempotency Conflict (409)': [
        { node: 0, edge: null, label: '', log: 'Replayed Idempotency-Key with altered amount.' },
        { node: 1, edge: 0, label: 'forward', log: 'Gateway forwards request with X-Correlation-Id.' },
        { node: 2, edge: 1, label: '409 CONFLICT', log: 'Hash mismatch -> 409 IDEMPOTENCY_CONFLICT (no DB write).' },
      ],
    },
  },
  railblock: {
    id: 'railblock',
    tabLabel: '03 · RAILBLOCK',
    zones: [
      { x: 12, y: 12, w: 266, h: 246, label: 'INTAKE & SAFETY' },
      { x: 294, y: 12, w: 254, h: 246, label: 'ML & CLUSTERING' },
      { x: 564, y: 12, w: 164, h: 246, label: 'CP-SAT SOLVER' },
    ],
    nodes: [
      { x: 24, y: 105, title: 'Dept Intake', sub: 'TMS/SMMS/TDMS', detail: 'Ingests Civil, Signal & Traction requests.' },
      { x: 158, y: 105, title: 'Safety Tiers', sub: 'P1-P4 Rules', detail: 'Deterministic statutory safety classification.' },
      { x: 308, y: 105, title: 'XGBoost', sub: 'Within-Tier', detail: 'Ranks urgency strictly inside P1-P4 tiers.' },
      { x: 432, y: 105, title: 'Clustering', sub: '<= 6.0 km', detail: 'Aggregates compatible multi-dept work orders.' },
      { x: 582, y: 48, title: 'CP-SAT Solver', sub: '15m Headway', detail: 'Solves conflict-free windows against timetable.' },
      { x: 582, y: 162, title: 'Proposed Plan', sub: 'Decision Support', isAsync: true, detail: 'Outputs proposed schedule (prototype).' },
    ],
    edges: [
      { d: 'M130 131 L158 131', isAsync: false },
      { d: 'M264 131 L308 131', isAsync: false },
      { d: 'M414 131 L432 131', isAsync: false },
      { d: 'M538 124 C560 124,560 74,582 74', isAsync: false },
      { d: 'M635 100 L635 162', isAsync: true },
    ],
    branches: {
      'Integrated Corridor Plan': [
        { node: 0, edge: null, label: '', log: 'Ingest TMS/SMMS/TDMS requests (KM 40.0 -> 120.0).' },
        { node: 1, edge: 0, label: 'P1-P4', log: 'Statutory P1-P4 safety tiers assigned.' },
        { node: 2, edge: 1, label: 'XGBoost', log: 'XGBoost scores urgency within each tier.' },
        { node: 3, edge: 2, label: '<= 6.0 km', log: 'Spatial clustering groups compatible tasks.' },
        { node: 4, edge: 3, label: 'CP-SAT', log: 'OR-Tools CP-SAT checks 15-min timetable headways.' },
        { node: 5, edge: 4, label: 'schedule', log: 'Conflict-free decision-support schedule emitted.' },
      ],
    },
  },
};

export interface PullRequestGroup {
  repo: string;
  prs: { label: string; url: string }[];
  status: 'OPEN' | 'CLOSED';
}

export const GITHUB_PRS: PullRequestGroup[] = [
  {
    repo: 'kubeflow/pipelines',
    prs: [
      {
        label: 'PR #13176 · JSON-safe runtime status errors',
        url: 'https://github.com/kubeflow/pipelines/pull/13176',
      },
      { label: '#13193', url: 'https://github.com/kubeflow/pipelines/pull/13193' },
      { label: '#13205', url: 'https://github.com/kubeflow/pipelines/pull/13205' },
    ],
    status: 'CLOSED',
  },
  {
    repo: 'meshery/meshery',
    prs: [
      {
        label: 'PR #18381 · skip config init for completion',
        url: 'https://github.com/meshery/meshery/pull/18381',
      },
      { label: 'Docs #18349', url: 'https://github.com/meshery/meshery/pull/18349' },
    ],
    status: 'OPEN',
  },
  {
    repo: 'utksh1/SecuScan',
    prs: [
      {
        label: 'PR #2332 · add direct useDebouncedValue test coverage',
        url: 'https://github.com/utksh1/SecuScan/pull/2332',
      },
    ],
    status: 'CLOSED',
  },
];

export const AI_KB: Array<{
  keywords: string[];
  answer: string;
  sourceUrl?: string;
  sourceLabel?: string;
}> = [
  // ── IDENTITY ────────────────────────────────────────────────────────────────
  {
    keywords: ['who', 'yashasvi', 'about', 'tell me', 'introduce', 'yourself', 'identity'],
    answer:
      "Yashasvi is a Computer Science and Engineering student specialising in AI & ML at GRIET, Hyderabad. He works on backend engineering, machine learning, data analysis and full-stack projects, with a reported CGPA of 9.09/10. He's also done internships at Viswam AI and SkillCraft, contributed to Kubeflow open-source, and held student leadership roles.",
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },
  {
    keywords: ['chatbot', 'assistant', 'are you', 'human', 'bot', 'ai assistant', 'real person'],
    answer:
      "I'm Yashasvi's AI portfolio assistant — not Yashasvi himself. I answer questions about his education, projects, skills, internships and career using his documented professional background. For anything I can't confirm, I'll point you to his GitHub or LinkedIn.",
  },
  {
    keywords: ['different', 'unique', 'stand out', 'special', 'strengths'],
    answer:
      "Yashasvi's project work goes beyond surface-level apps. VYOM digs into transaction consistency, idempotency, concurrency control and webhook reliability; HydroRisk-R prioritises data provenance, validation and reproducibility. He's genuinely interested in how systems work internally, not just making them 'work'.",
  },
  {
    keywords: ['professional identity', 'aspiring', 'career identity'],
    answer:
      'An aspiring software engineer with interests spanning Java backend development, full-stack engineering, AI/ML and cloud technologies.',
  },

  // ── EDUCATION ────────────────────────────────────────────────────────────────
  {
    keywords: ['education', 'study', 'college', 'griet', 'degree', 'university', 'institute'],
    answer:
      'Yashasvi is pursuing a B.Tech in Computer Science and Engineering (AI & ML) at GRIET (Gokaraju Rangaraju Institute of Engineering and Technology), Hyderabad, from August 2024 to July 2028.',
    sourceUrl: 'https://www.griet.ac.in',
    sourceLabel: 'GRIET, Hyderabad',
  },
  {
    keywords: ['cgpa', 'gpa', 'grade', 'marks', 'score', 'academic performance'],
    answer: 'His reported CGPA is 9.09/10.',
  },
  {
    keywords: ['graduate', 'graduation', 'btech', 'b.tech', 'finish', 'complete', 'when'],
    answer: 'His expected graduation is July 2028.',
  },
  {
    keywords: ['intermediate', 'school', 'chaitanya', 'percentage', '12th', 'mpc', 'junior college'],
    answer:
      'He scored 98.4% in Mathematics, Physics and Chemistry (MPC) at Sri Chaitanya Junior College (July 2022 – March 2024).',
  },
  {
    keywords: ['gate', 'exam', 'entrance', 'competitive exam', 'cs gate'],
    answer:
      'GATE Computer Science and Information Technology is among his preparation interests alongside gaining industry experience.',
  },

  // ── TECHNICAL SKILLS ─────────────────────────────────────────────────────────
  {
    keywords: ['programming languages', 'languages', 'coding languages', 'which language'],
    answer:
      'Yashasvi knows Java, Python, R, JavaScript, TypeScript, SQL, HTML and CSS. Java is most central to his backend work; Python drives his AI/ML projects.',
  },
  {
    keywords: ['java', 'spring boot', 'spring', 'springboot', 'hibernate', 'jpa', 'maven'],
    answer:
      'Java and Spring Boot are core to his backend work, most prominently in VYOM. He has used Spring Security, Hibernate/JPA and Maven in that project.',
    sourceUrl: 'https://github.com/yashasvi290906/VYOM',
    sourceLabel: 'VYOM on GitHub',
  },
  {
    keywords: ['python'],
    answer:
      'Python is his primary AI/ML and data language. He has used it for NLP (Viswam AI internship), computer vision (MediaPipe/OpenCV), deep learning (TensorFlow, Keras, PyTorch) and backend APIs (FastAPI, Flask).',
  },
  {
    keywords: ['react', 'next.js', 'nextjs', 'frontend', 'typescript', 'tailwind'],
    answer:
      'On the frontend he works with React, Next.js and TypeScript — this portfolio itself is a Next.js project. He has also built UIs for his hand gesture recognition project.',
  },
  {
    keywords: ['database', 'sql', 'postgresql', 'mysql', 'mongodb', 'flyway', 'migrations'],
    answer:
      'His database experience covers PostgreSQL, MySQL and MongoDB. VYOM specifically uses PostgreSQL with Hibernate/JPA and Flyway for migrations.',
  },
  {
    keywords: ['cloud', 'aws', 'gcp', 'google cloud', 'amazon', 'cloud computing'],
    answer:
      'He has learning and project exposure to Google Cloud Platform (including Cloud Skills Boost Legend/Trooper recognition) and AWS Academy (Cloud Foundations, Generative AI Foundations, Data Engineering).',
  },
  {
    keywords: ['docker', 'git', 'github', 'github actions', 'devtools', 'vercel', 'render', 'streamlit'],
    answer:
      'His developer-tools exposure includes Docker, Git/GitHub, GitHub Actions, Maven, Streamlit, Render and Vercel.',
  },
  {
    keywords: ['machine learning', 'ai', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit', 'ml'],
    answer:
      'AI/ML experience: classification, clustering, NLP, computer vision and deep learning using TensorFlow, Keras, PyTorch, Scikit-learn, Pandas, NumPy, OpenCV, MediaPipe, YOLOv8 and EfficientNet. He has also used Grad-CAM for model explainability.',
  },
  {
    keywords: ['full stack', 'fullstack', 'full-stack'],
    answer:
      'Yes — Yashasvi has worked on both frontend (React, Next.js, TypeScript) and backend (Spring Boot, FastAPI, Node.js/Express) technology, plus databases and deployment tools.',
  },
  {
    keywords: ['system design', 'distributed', 'concurrency', 'scalability', 'architecture'],
    answer:
      'VYOM demonstrates hands-on exposure to system design concepts: concurrency control, transactional outbox, idempotency, reliable workers, dead-letter handling and failure recovery.',
  },

  // ── VYOM PROJECT ─────────────────────────────────────────────────────────────
  {
    keywords: ['vyom', 'virtual yatra', 'payment', 'fintech', 'financial'],
    answer:
      'VYOM (Virtual Yatra of Money) is a financial technology simulation exploring reliable payment processing and backend architecture. Stack: Java, Spring Boot, PostgreSQL, Hibernate/JPA, Flyway, Node.js, Express.js and JWT auth. It is an engineering study — not a real banking service.',
    sourceUrl: 'https://github.com/yashasvi290906/VYOM',
    sourceLabel: 'VYOM on GitHub',
  },
  {
    keywords: ['why vyom', 'why build vyom', 'motivation vyom'],
    answer:
      'VYOM was built to explore the hard engineering problems in financial systems: keeping ledgers consistent, preventing duplicate transactions, handling concurrent wallets safely and delivering webhooks reliably even when things go wrong.',
  },
  {
    keywords: ['double entry', 'ledger', 'accounting', 'debit', 'credit'],
    answer:
      'VYOM uses a double-entry ledger where every financial transaction creates matching debit and credit entries. This keeps the ledger balanced and helps detect inconsistencies. The ledger is append-only to protect audit history.',
  },
  {
    keywords: ['idempotency', 'idempotent', 'duplicate request', 'retry safe'],
    answer:
      'VYOM implements persistent, user-scoped idempotency — the same request (identified by an idempotency key) will never be executed twice, even if the client retries. This protects against duplicate charges from network failures or client bugs.',
  },
  {
    keywords: ['concurrency', 'lock', 'deadlock', 'wallet lock', 'locking'],
    answer:
      'VYOM uses wallet-level database locking with deterministic lock ordering to safely handle concurrent transactions. Deterministic ordering means multiple operations always acquire locks in the same sequence, eliminating deadlock cycles.',
  },
  {
    keywords: ['transactional outbox', 'outbox', 'event publishing', 'outbox pattern'],
    answer:
      'The transactional outbox pattern records business events in the same database transaction as the operation itself. A separate worker then processes and publishes those events. This ensures events are never lost even if the application crashes right after a transaction commits.',
  },
  {
    keywords: ['webhook', 'webhook reliability', 'webhook delivery'],
    answer:
      'VYOM uses the transactional outbox, worker coordination with SKIP LOCKED, lease fencing, exponential backoff with jitter and dead-letter handling to deliver webhooks reliably. Signatures use HMAC-SHA256; secrets are encrypted with AES-256-GCM.',
  },
  {
    keywords: ['skip locked', 'worker coordination', 'job queue'],
    answer:
      'SKIP LOCKED is a PostgreSQL feature that lets multiple workers process a job queue concurrently without stepping on each other. Each worker skips rows already locked by another, so they naturally distribute work without conflicts.',
  },
  {
    keywords: ['lease fencing', 'lease', 'fencing'],
    answer:
      'Lease fencing prevents a slow or stale worker from continuing to process a job after its lease has expired or been reassigned. It is a correctness mechanism for distributed worker systems.',
  },
  {
    keywords: ['exponential backoff', 'backoff', 'jitter', 'retry'],
    answer:
      'Exponential backoff increases the wait time between retries geometrically. Adding jitter (randomness) prevents all retrying workers from hitting the service simultaneously after a failure.',
  },
  {
    keywords: ['dead letter', 'dead-letter', 'dlq', 'failed jobs'],
    answer:
      'Dead-letter handling isolates messages or jobs that have failed too many times, preventing them from blocking the queue while preserving them for investigation.',
  },
  {
    keywords: ['hmac', 'hmac-sha256', 'signature', 'webhook security'],
    answer:
      'HMAC-SHA256 is a keyed cryptographic hash used to sign webhook payloads. The receiver verifies the signature to confirm the message is authentic and was not tampered with in transit.',
  },
  {
    keywords: ['aes', 'aes-256-gcm', 'encryption', 'secret encryption'],
    answer:
      'AES-256-GCM is an authenticated encryption algorithm that provides both confidentiality (the data cannot be read without the key) and integrity (any tampering is detected).',
  },
  {
    keywords: ['ssrf', 'server side request forgery', 'dns rebinding'],
    answer:
      "SSRF (Server-Side Request Forgery) is a vulnerability where an attacker tricks a server into making requests to unintended destinations. VYOM's documented design includes SSRF and DNS rebinding protections and bounded response handling.",
  },
  {
    keywords: ['benchmark', 'performance', 'requests per second', 'tps', 'latency', 'throughput'],
    answer:
      "VYOM's reported benchmark (15 virtual users): ~429.73 req/s and ~257.63 tx/s. An earlier baseline: ~237.51 req/s, ~142.33 tx/s, p95 latency ~115.84 ms. These are experimental results under specific test conditions — not production capacity guarantees.",
    sourceUrl: 'https://github.com/yashasvi290906/VYOM',
    sourceLabel: 'VYOM on GitHub',
  },
  {
    keywords: ['is vyom real', 'real money', 'live upi', 'banking', 'production payment'],
    answer:
      'No. VYOM is an engineering simulation. It is not a licensed banking service, a live UPI application, or a platform handling real customer money.',
  },

  // ── HYDRORISK-R PROJECT ───────────────────────────────────────────────────────
  {
    keywords: ['hydrorisk', 'hydro', 'hydrological', 'telemetry', 'rainfall', 'river', 'flood'],
    answer:
      'HydroRisk-R is a Telangana-focused hydrological telemetry and risk-analysis workbench built in R (Shiny, bslib). It processes 1,013,699 validated records from 11 source files (~162 MB) with 99/99 tests passing and uses no synthetic data.',
    sourceUrl: 'https://github.com/yashasvi290906/HydroRisk',
    sourceLabel: 'HydroRisk on GitHub',
  },
  {
    keywords: ['hydrorisk data', 'data sources', 'imd', 'cwc', 'wris', 'nrsc'],
    answer:
      'HydroRisk-R references official data from IMD (India Meteorological Department), CWC (Central Water Commission), India-WRIS, NRSC and TGRAC. No synthetic data is used in the raw-data workflow.',
  },
  {
    keywords: ['hydrorisk different', 'hydro dashboard', 'hydrorisk interesting', 'provenance'],
    answer:
      'Unlike typical dashboards that just visualise data, HydroRisk-R emphasises data provenance (tracking exactly where each record came from), validation, reproducibility and evidence-based analysis. All 99 tests pass on real, official hydrological records.',
  },

  // ── RESQ PROJECT ──────────────────────────────────────────────────────────────
  {
    keywords: ['resq', 'rescue', 'sos', 'emergency', 'resq project'],
    answer:
      'ResQ is Yashasvi\'s primary featured portfolio project. It is an emergency response application. For verified technical details about its architecture, features and stack, check its GitHub repository directly.',
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },

  // ── HAND GESTURE RECOGNITION ──────────────────────────────────────────────────
  {
    keywords: ['hand gesture', 'gesture recognition', 'mediapipe', 'webcam', 'gesture'],
    answer:
      'The Hand Gesture Recognition project is a real-time computer vision app that tracks hands via webcam and classifies gestures using TensorFlow/Keras and MediaPipe Hands. The frontend is Next.js + React + TypeScript + Zustand; the backend is Python FastAPI with OpenCV.',
  },

  // ── DOG/CAT CLASSIFICATION ────────────────────────────────────────────────────
  {
    keywords: ['dog cat', 'breed', 'classification', 'efficientnet', 'pet', 'oxford pet', 'animal'],
    answer:
      'The Dog and Cat Breed Classification project classifies 37 pet breeds using the Oxford-IIIT Pet Dataset (7,393 images). It uses EfficientNet-B0, Grad-CAM explainability, data augmentation and EMA. Reported: ~95.19% validation accuracy, ~93.38% test accuracy.',
  },

  // ── GRAHAK ────────────────────────────────────────────────────────────────────
  {
    keywords: ['grahak', 'customer', 'segmentation', 'kmeans', 'k-means', 'clustering'],
    answer:
      'Grahak is a customer segmentation app using K-Means clustering (5 segments), built with Python, Streamlit, Scikit-learn, Pandas, NumPy and Plotly. It visualises clusters and predicts the segment for a new customer.',
  },

  // ── HOMESENSE AI ──────────────────────────────────────────────────────────────
  {
    keywords: ['homesense', 'house price', 'prediction', 'ames', 'property', 'real estate'],
    answer:
      'HomeSense AI predicts house prices using the Ames dataset (1,460 houses), Python, Streamlit, Scikit-learn and Linear Regression. Reported R² score: ~92.07%. It also generates PDF reports. This is an experimental project result, not a real-estate valuation guarantee.',
  },

  // ── INTERNSHIPS ───────────────────────────────────────────────────────────────
  {
    keywords: ['intern', 'internship', 'experience', 'viswam', 'skillcraft', 'work experience'],
    answer:
      'Yashasvi has interned at Viswam AI (Aug–Sep 2025, Telugu NLP) and SkillCraft (Jul 2025, Machine Learning). He has also contributed to open source through Kubeflow/Meshery and GirlScript Summer of Code 2026.',
  },
  {
    keywords: ['viswam', 'nlp', 'telugu', 'nlp internship'],
    answer:
      'At Viswam AI he worked on Telugu-language NLP tasks: processing 500,000+ samples, text preprocessing, data preparation. Reported results: ~85% accuracy on the relevant task and ~40% improvement in preprocessing throughput.',
  },
  {
    keywords: ['skillcraft', 'skillcraft internship'],
    answer:
      'He participated in practical machine learning internship work at SkillCraft in July 2025. Specific deliverables from that internship are not independently documented here.',
  },
  {
    keywords: ['open source', 'kubeflow', 'meshery', 'pr', 'pull request', 'contribution', 'girlscript'],
    answer:
      'Open-source: Kubeflow PR #13176 (base URL cleanup, 1 commit, ~12 lines of code) and participation in GirlScript Summer of Code 2026 as an AI Agents contributor. His GitHub also shows Meshery-related activity.',
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },

  // ── LEADERSHIP ────────────────────────────────────────────────────────────────
  {
    keywords: ['google ambassador', 'ambassador', 'google student', 'gdsc'],
    answer:
      'Yashasvi participated in the Google Student Ambassador programme at GRIET, organising Career Glow-Up Night, Gemini/Nano Banana creative activities and Product Trail sessions. Historical reported standing: rank 248 among 12,000+ ambassadors in India and top 5 in Telangana.',
  },
  {
    keywords: ['csi', 'computer society', 'code clash', 'student society', 'treasury'],
    answer:
      'He held student leadership and event-management roles in the Computer Society of India (CSI) at GRIET, including treasury responsibilities. Code Clash had 140 participants and 47 teams. He helped organise around five events overall.',
  },
  {
    keywords: ['hackathon', 'pragnya', 'aarohan', 'volunteer'],
    answer: 'He volunteered at PRAGNYA Aarohan 2K25, a 24-hour hackathon.',
  },

  // ── ACHIEVEMENTS ──────────────────────────────────────────────────────────────
  {
    keywords: ['scholarship', 'reliance', 'foundation', 'reliance foundation'],
    answer: 'Yashasvi is a Reliance Foundation Scholar.',
  },
  {
    keywords: ['cloud skills', 'legend', 'trooper', 'aws academy', 'google cloud achievement'],
    answer:
      'Cloud achievements include Google Cloud Skills Boost Legend and Trooper recognition, and AWS Academy programmes in Cloud Foundations, Generative AI Foundations and Data Engineering.',
  },
  {
    keywords: ['achievement', 'recognition', 'award', 'certification', 'accomplishment'],
    answer:
      'Key highlights: Reliance Foundation Scholarship, Google Cloud Skills Boost Legend/Trooper, AWS Academy, GirlScript Summer of Code 2026 contributor, Kubeflow open-source contribution and strong academic performance (CGPA 9.09).',
  },

  // ── CAREER & RECRUITER ────────────────────────────────────────────────────────
  {
    keywords: ['career', 'job', 'hire', 'recruit', 'role', 'opportunity', 'looking for'],
    answer:
      "Yashasvi is interested in software engineering opportunities — particularly Java backend, full-stack development and AI/ML roles. Internships and entry-level positions aligned with backend architecture or applied ML are a strong fit for where he is right now.",
  },
  {
    keywords: ['why hire', 'why consider', 'why yashasvi', 'value', 'bring to team'],
    answer:
      'Strong reported academic performance (CGPA 9.09), practical backend and AI/ML projects (VYOM, HydroRisk-R), internship experience, open-source contributions, student leadership and a genuine interest in engineering correctness rather than just making things work.',
  },
  {
    keywords: ['goals', 'future', 'long term', 'ambition'],
    answer:
      'His priority is securing a strong software engineering role and gaining practical industry experience. Higher education remains a future possibility. He also aims to strengthen CS fundamentals and explore system design more deeply.',
  },
  {
    keywords: ['higher studies', 'masters', 'mtech', 'phd', 'further studies'],
    answer:
      "Higher education is a future possibility he hasn't ruled out, but his current priority is gaining industry experience.",
  },
  {
    keywords: ['salary', 'compensation', 'ctc', 'pay', 'package'],
    answer:
      "No salary expectation is documented here. Please reach out to Yashasvi directly via LinkedIn for current compensation details.",
    sourceUrl: 'https://www.linkedin.com/in/mandalojo-yashasvi-surya-prakash-30b3aa327/',
    sourceLabel: 'LinkedIn — Mandaloju Yashasvi',
  },
  {
    keywords: ['available', 'availability', 'notice period', 'relocation', 'location'],
    answer:
      "Availability, notice period and relocation preferences aren't documented here. Please contact Yashasvi directly for current status.",
    sourceUrl: 'https://www.linkedin.com/in/mandalojo-yashasvi-surya-prakash-30b3aa327/',
    sourceLabel: 'LinkedIn — Mandaloju Yashasvi',
  },

  // ── PROFILES ──────────────────────────────────────────────────────────────────
  {
    keywords: ['github', 'profile', 'link', 'code', 'repositories', 'repo'],
    answer: 'GitHub: https://github.com/yashasvi290906',
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },
  {
    keywords: ['linkedin', 'professional profile', 'connect'],
    answer:
      'LinkedIn: https://www.linkedin.com/in/mandalojo-yashasvi-surya-prakash-30b3aa327/',
    sourceUrl: 'https://www.linkedin.com/in/mandalojo-yashasvi-surya-prakash-30b3aa327/',
    sourceLabel: 'LinkedIn — Mandaloju Yashasvi',
  },
  {
    keywords: ['leetcode', 'codechef', 'competitive', 'competitive programming', 'smart interviews', 'dsa'],
    answer:
      'Coding profiles — LeetCode: https://leetcode.com/u/Yashasvi_2909/ | CodeChef: https://www.codechef.com/users/yashasvi_2909/ | Smart Interviews: https://hive.smartinterviews.in/profile/yashasvi_66c1',
    sourceUrl: 'https://leetcode.com/u/Yashasvi_2909/',
    sourceLabel: 'LeetCode — Yashasvi_2909',
  },
  {
    keywords: ['contact', 'reach', 'email', 'get in touch', 'how to reach'],
    answer:
      'The best way to reach Yashasvi is via LinkedIn. You can also use the Contact section at the bottom of this portfolio.',
    sourceUrl: 'https://www.linkedin.com/in/mandalojo-yashasvi-surya-prakash-30b3aa327/',
    sourceLabel: 'LinkedIn — Mandaloju Yashasvi',
  },

  // ── PHILOSOPHY ───────────────────────────────────────────────────────────────
  {
    keywords: ['engineering philosophy', 'approach', 'how does he think', 'methodology', 'mindset'],
    answer:
      "Yashasvi prioritises correctness before complexity, understanding failure scenarios, data integrity and secure-by-design development. His projects reflect meaningful automated testing, reproducible experiments and measurable performance — practical engineering rather than collecting technology names.",
  },

  // ── CHALLENGING / EDGE CASES ──────────────────────────────────────────────────
  {
    keywords: ['production ready', 'production', 'enterprise', 'real world deployment'],
    answer:
      "His projects are portfolio and engineering explorations. Production readiness depends on the project — they should not automatically be presented as enterprise-grade systems without further assessment.",
  },
  {
    keywords: ['expert', 'expert in everything', 'proficiency', 'skill level'],
    answer:
      "The technologies listed represent a mix of practical project experience, familiarity and ongoing learning. Java/Spring Boot and Python/ML are most evidenced by real project work; others may be at a learning or exploratory stage.",
  },
  {
    keywords: ['biggest project', 'largest project', 'major project', 'most impressive'],
    answer:
      'VYOM is the most technically detailed backend project (transaction correctness, security, concurrency, webhooks). ResQ is the primary featured portfolio project. HydroRisk-R is the largest dataset project at ~1 million validated records.',
  },
  {
    keywords: ['weakness', 'limitation', 'negative', 'downside'],
    answer:
      "There's no verified self-assessment of weaknesses here. What's clear is that Yashasvi is continuously developing his engineering skills and takes an honest approach to project limitations in his own documentation.",
  },
  {
    keywords: ['phone', 'phone number', 'personal', 'private', 'address'],
    answer:
      "I only share public professional information. Private contact details are not available through this assistant.",
  },

  // ── CONVERSATION STARTERS ────────────────────────────────────────────────────
  {
    keywords: ['explore first', 'where start', 'start with', 'recommend', 'suggest'],
    answer:
      "Start with ResQ (his primary featured project) or VYOM if backend engineering interests you. For AI/ML, check the hand gesture recognition and pet breed classification projects. For data engineering, look at HydroRisk-R.",
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },
  {
    keywords: ['recruiter', 'hiring manager', 'recruiter start'],
    answer:
      "As a recruiter: Yashasvi's GitHub shows real engineering depth. Start with VYOM for backend correctness, HydroRisk-R for data engineering discipline, and his LinkedIn for professional context. His academic record (9.09 CGPA) and internship experience add further signal.",
    sourceUrl: 'https://github.com/yashasvi290906',
    sourceLabel: 'GitHub — yashasvi290906',
  },
];
