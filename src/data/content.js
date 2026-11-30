/** Every fact on the site comes from this file, which mirrors the current CV. */

export const profile = {
  name: 'Omar Amjad Al Ajarmeh',
  title: 'AI Full-Stack Software Engineer',
  sub: 'Building end-to-end web applications, clean frontend architectures, and practical AI/RAG workflows with React, TypeScript, Next.js, Node.js, and Python.',
  location: 'Amman, Jordan',
  degree: 'B.Sc. Computer Science',
  graduated: 'Graduated Sep 2026',
  status: 'Available immediately',
  email: 'omar1152003@gmail.com',
  phone: '+962 79 523 2859',
  links: [
    { label: 'Phone', value: '+962 79 523 2859', href: 'tel:+962795232859' },
    { label: 'GitHub', value: 'github.com/o2ja', href: 'https://github.com/o2ja' },
    { label: 'LinkedIn', value: 'linkedin.com/in/omar-ajarmeh', href: 'https://linkedin.com/in/omar-ajarmeh' },
    { label: 'Portfolio', value: 'omar.runs-on.dev', href: 'https://omar.runs-on.dev/' },
  ],
};

export const summary = {
  lead: 'Computer Science graduate (September 2026, Al-Balqa Applied University) and Full-Stack Software Engineer with hands-on experience building production web applications using React, TypeScript, Next.js, Node.js, and Python.',
  body: [
    'Experienced in integrating LLM workflows, Retrieval-Augmented Generation (RAG) pipelines, and AI-assisted development workflows (Claude Code) to deliver reliable, end-to-end features from product requirements to deployment.',
    'Focused on clean frontend architecture, maintainable backend APIs, and practical AI-native user experiences.',
  ],
  facts: [
    ['Education', 'B.Sc. in Computer Science, Al-Balqa Applied University, Amman, Jordan'],
    ['Graduated', 'September 2026'],
    ['Focus', 'Software Engineering & System Security'],
    ['Languages', 'Arabic (Native), English (Fluent)'],
    ['Status', 'Available immediately'],
  ],
};

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'HTML5', 'CSS3'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Component Design', 'State Management', 'Responsive UI', 'PWA'] },
  {
    group: 'Backend & Databases',
    items: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'Django', 'REST APIs', 'Prisma', 'PostgreSQL', 'MySQL'],
  },
  {
    group: 'AI & Developer Workflows',
    items: ['LLM Integration', 'RAG Pipelines', 'AI Agents', 'Vector Search (FAISS)', 'AI-Assisted Coding (Claude Code, Codex)'],
  },
  {
    group: 'DevOps & Practices',
    items: ['Docker', 'Git', 'CI/CD', 'Vercel', 'AWS', 'System Design', 'Unit & E2E Testing', 'Agile'],
  },
];

export const experience = [
  {
    role: 'Full-Stack Software Engineer',
    company: 'Revton',
    location: 'Amman, Jordan',
    period: 'Sep 2025 – Sep 2026',
    bullets: [
      'Joined as a 3-month engineering intern and continued as a developer while completing final-year CS studies.',
      'Developed and integrated AI-powered features, including Retrieval-Augmented Generation (RAG) pipelines and LLM API workflows, using Python, FastAPI, and React.',
      'Built and maintained full-stack features across Next.js, Django, and REST APIs, contributing to testing, CI/CD pipelines, and cloud deployments in a cross-functional team.',
    ],
  },
  {
    role: 'Freelance Full-Stack Web Developer',
    company: 'Self-Employed',
    location: 'Amman, Jordan',
    period: '2025 – Present',
    bullets: [
      'Delivered end-to-end web applications and business websites for local clients, covering requirements analysis, responsive frontend UI, backend APIs, and production deployment.',
      'Collaborated directly with clients on iterative feature delivery, third-party integrations, and post-launch support.',
    ],
  },
];

/**
 * Selected work. `system` drives the SVG schematic beside each project:
 * nodes sit on a 640x340 canvas (h = 40), edges join node ids.
 */
export const projects = [
  {
    id: 'veyra',
    name: 'Veyra Recover',
    tagline: 'B2B Vendor Rebate & Procurement Platform',
    role: 'Full-Stack Engineer',
    liveUrl: 'https://veyrarecover.com',
    summary: 'Rebate tracking, auditing and claim recovery for finance and procurement teams. Every calculation leaves an audit trail.',
    stack: ['React', 'TypeScript', 'Python', 'Recharts', 'Resend', 'Vercel'],
    highlights: [
      'Architected an end-to-end B2B FinTech platform automating vendor rebate tracking, auditing, and claim recovery for finance and procurement teams.',
      'Engineered a multi-tier rebate calculation and CSV/file-ingestion engine to parse supplier agreements and purchase ledgers with strict financial accuracy and audit trails.',
      'Built a unified dashboard featuring interactive analytics, two-factor authentication (2FA), automated email notifications, and unit/E2E test coverage.',
    ],
    system: {
      flow: [
        { nodes: ['ledger'], log: 'Parsing ledger.csv' },
        { nodes: ['ingest'], log: 'Ingested' },
        { nodes: ['engine'], log: 'Matching 3-tier rebate' },
        { nodes: ['audit'], log: 'Audit logged' },
        { nodes: ['claim'], log: 'Claim ready' },
      ],
      caption: 'Agreements and ledgers flow through ingestion into the rebate engine; every result is audited before a claim goes out.',
      nodes: [
        { id: 'agree', label: 'Supplier agreements', x: 20, y: 40, w: 180 },
        { id: 'ledger', label: 'Purchase ledgers', x: 20, y: 140, w: 180 },
        { id: 'ingest', label: 'File ingestion', x: 245, y: 90, w: 160 },
        { id: 'engine', label: 'Rebate engine', x: 450, y: 90, w: 170, primary: true },
        { id: 'audit', label: 'Audit trail', x: 450, y: 190, w: 170 },
        { id: 'claim', label: 'Claim recovery', x: 450, y: 280, w: 170 },
        { id: 'dash', label: 'Dashboard · 2FA', x: 245, y: 235, w: 160 },
      ],
      edges: [
        ['agree', 'ingest'],
        ['ledger', 'ingest'],
        ['ingest', 'engine'],
        ['engine', 'audit'],
        ['audit', 'claim'],
        ['audit', 'dash'],
      ],
    },
  },
  {
    id: 'dopa',
    name: 'Dopa Cafe',
    tagline: 'Full-Stack POS, Ordering & Thermal Printing System',
    summary: 'Cloud ordering and an on-premise POS that prints to every station, with Arabic and English receipts.',
    role: 'Full-Stack Engineer',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'Node.js (ESC/POS, Canvas)', 'PWA'],
    highlights: [
      'Architected a split-deployment platform combining a cloud-hosted storefront, table QR ordering, and admin dashboard with an installable desktop PWA for on-premise POS terminals.',
      'Engineered a custom Node.js print-bridge service for multi-station ESC/POS thermal printing (TCP/9100), featuring RTL Arabic/English Canvas receipt rendering and automated cash drawer triggers.',
      'Implemented provider-agnostic payment gateway webhooks, an Excel-to-database menu importer (138+ items), shift Z-report reconciliation, and a virtual printer simulator for E2E QA testing.',
    ],
    system: {
      flow: [
        { nodes: ['qr'], log: 'QR Order #42' },
        { nodes: ['api'], log: 'Saved' },
        { nodes: ['pos'], log: 'POS terminal' },
        { nodes: ['bridge'], log: 'Print Bridge TCP/9100' },
        { nodes: ['kitchen', 'cashier'], log: 'Kitchen & Cashier printed' },
      ],
      caption: 'Cloud ordering feeds the on-premise POS, which hands receipts to a print bridge that drives each station over TCP/9100.',
      nodes: [
        { id: 'qr', label: 'Table QR ordering', x: 20, y: 40, w: 170 },
        { id: 'store', label: 'Storefront', x: 20, y: 130, w: 170 },
        { id: 'api', label: 'Next.js API · Prisma', x: 225, y: 85, w: 190 },
        { id: 'db', label: 'PostgreSQL', x: 225, y: 200, w: 190 },
        { id: 'pos', label: 'POS terminal (PWA)', x: 450, y: 40, w: 170 },
        { id: 'bridge', label: 'Print bridge', x: 450, y: 125, w: 170, primary: true },
        { id: 'kitchen', label: 'Kitchen', x: 450, y: 210, w: 80 },
        { id: 'cashier', label: 'Cashier', x: 540, y: 210, w: 80 },
        { id: 'drawer', label: 'Cash drawer', x: 450, y: 285, w: 170 },
      ],
      edges: [
        ['qr', 'api'],
        ['store', 'api'],
        ['api', 'db'],
        ['api', 'pos'],
        ['pos', 'bridge'],
        ['bridge', 'kitchen'],
        ['bridge', 'cashier'],
        ['cashier', 'drawer'],
      ],
    },
  },
  {
    id: 'caffaine',
    name: 'CaffAIne',
    tagline: 'AI-Powered Coffee Shop & RAG Ordering Platform',
    summary: 'A coffee-shop ordering platform whose AI menu assistant answers from the real menu, then leads straight to checkout.',
    role: 'Full-Stack Engineer',
    stack: ['Next.js', 'TypeScript', 'Python', 'RAG', 'LLM APIs'],
    highlights: [
      'Built a full-stack digital ordering platform featuring an AI menu assistant powered by RAG and LLM APIs for natural-language recommendations and order inquiries.',
      'Designed relational data models, categorized menu workflows, and table QR checkout supporting Cash, Card, and CliQ payments.',
    ],
    system: {
      flow: [
        { nodes: ['guest'], log: 'Query' },
        { nodes: ['retr'], log: 'FAISS Retrieval' },
        { nodes: ['llm'], log: 'Grounded LLM Menu Match' },
        { nodes: ['answer'], log: 'Recommendation' },
      ],
      caption: 'A guest question retrieves grounded menu context before the LLM answers, and the recommendation leads straight to checkout.',
      nodes: [
        { id: 'guest', label: 'Guest question', x: 20, y: 60, w: 170 },
        { id: 'menu', label: 'Menu database', x: 20, y: 220, w: 170 },
        { id: 'retr', label: 'Retriever', x: 235, y: 60, w: 170 },
        { id: 'embed', label: 'Embeddings index', x: 235, y: 220, w: 170 },
        { id: 'llm', label: 'LLM', x: 450, y: 60, w: 170, primary: true },
        { id: 'answer', label: 'Recommendation', x: 450, y: 150, w: 170 },
        { id: 'order', label: 'QR checkout', x: 450, y: 240, w: 170 },
      ],
      edges: [
        ['guest', 'retr'],
        ['menu', 'embed'],
        ['embed', 'retr'],
        ['retr', 'llm'],
        ['llm', 'answer'],
        ['answer', 'order'],
      ],
    },
  },
];
