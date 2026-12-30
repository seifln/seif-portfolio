export interface ImpactMetric {
  targetNumber: number;
  prefix?: string;
  suffix: string;
  displayFallback: string;
  label: string;
  sublabel: string;
  accent: 'indigo' | 'emerald' | 'cyan' | 'violet';
}

export interface EnterpriseCaseStudy {
  id: string;
  category: string;
  title: string;
  shortHook: string;
  metricBadge: string;
  visualType: 'sql-whatsapp' | 'gps-radar' | 'zero-trust' | 'ledger' | 'kpi-chart' | 'ai-hr';
  accent: 'indigo' | 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose';
  span: 'wide' | 'normal';
  tags: string[];
  // Deep-dive shown cleanly inside the interactive modal when clicked
  problem: string;
  architecture: string[];
  impact: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'dotnet' | 'angular' | 'fullstack';
  hook: string;
  previewType: 'mvc-gym' | 'api-ecommerce' | 'angular-store' | 'booking-studio';
  gradient: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  type: 'work' | 'education' | 'certification';
  badge?: string;
  hook: string;
}

export interface SkillItem {
  name: string;
  category: 'backend' | 'database' | 'frontend' | 'ai-devops';
  highlight?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  badge: string;
  verifyUrl?: string;
  featured?: boolean;
}

export const PORTFOLIO_PROFILE = {
  monogram: 'SK',
  name: 'Seif Khaled Abdelsalam',
  shortName: 'Seif Khaled',
  role: '.NET Full Stack Engineer',
  headlineTop: 'Engineering Systems That',
  headlineGradient: 'Scale, Protect & Perform.',
  tagline:
    'Building high-concurrency .NET & SQL Server financial platforms, Angular 22 interfaces, and applied AI workflows.',
  location: 'Cairo, Egypt',
  email: 'seifkhaledabdelsalam@gmail.com',
  phone: '+20 1551115996',
  githubUrl: 'https://github.com/seifln',
  githubHandle: 'seifln',
  linkedinUrl: 'https://www.linkedin.com/in/seif-khaled-dev/',
  cvUrl: 'Seif_Khaled_Abdelsalam_CV.pdf',
  currentCompany: {
    name: 'The Egyptian Company for Services & Collection, Ltd',
    shortName: 'Masreya Ltd',
    url: 'https://www.masreyaltd.com/En/index.html',
    role: '.NET Full Stack Web Developer',
    period: 'Aug 2025 — Present',
  },
};

export const MARQUEE_STACK: string[] = [
  'C# / .NET 8+',
  'ASP.NET Core',
  'MS SQL Server Tuning',
  'Angular 22 (Zoneless)',
  'Azure Certified DBA',
  'Entity Framework Core',
  'TypeScript 6',
  'Node.js & Baileys',
  'Docker & CI/CD',
  'Zero-Trust Security',
  'AI Coding Agents',
  'Tailwind CSS & GSAP',
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    targetNumber: 50,
    suffix: '%+',
    displayFallback: '50%+',
    label: 'MIS Latency Cut',
    sublabel: 'SQL execution plans & indexing',
    accent: 'emerald',
  },
  {
    targetNumber: 20,
    suffix: '+',
    displayFallback: '20+',
    label: 'Banking Portfolios',
    sublabel: 'ACID financial workflows',
    accent: 'indigo',
  },
  {
    targetNumber: 7,
    suffix: '-Signal',
    displayFallback: '7-Signal',
    label: 'Anti-Spoofing GPS',
    sublabel: 'Real-time fraud detection',
    accent: 'cyan',
  },
  {
    targetNumber: 24,
    suffix: '+ Groups',
    displayFallback: '24+ Groups',
    label: '45m → <2m Daily',
    sublabel: 'Automated WhatsApp MIS bot',
    accent: 'violet',
  },
];

export const ENTERPRISE_CASE_STUDIES: EnterpriseCaseStudy[] = [
  {
    id: 'mis-whatsapp',
    category: 'Performance & Automation',
    title: 'MIS SQL Engine & Automated WhatsApp Dispatcher',
    shortHook: 'Cut heavy SQL report latency by 50%+ and automated daily bank delivery from 45m to under 2m at $0 API cost.',
    metricBadge: '50%+ Faster · $0 API Cost',
    visualType: 'sql-whatsapp',
    accent: 'emerald',
    span: 'wide',
    tags: ['MS SQL Server', 'C#', 'Node.js', 'Express', 'Baileys'],
    problem:
      'High-volume MIS suites (Daily Payment, Target, DCR, Unposted Scores, Comparative Reports) suffered from slow execution, table locking, and 45+ minutes of daily manual distribution to bank groups.',
    architecture: [
      'Refactored MS SQL Server stored procedures, execution plans, and indexing strategies to eliminate table scans and locking.',
      'Built 1-click bulk multi-bank PDF & ZIP export generators in C# / .NET.',
      'Engineered a self-hosted Node.js + Express + Baileys WhatsApp dispatcher serving 4 daily report types to 24+ bank & client groups.',
    ],
    impact: [
      '50%+ reduction in heavy MIS report load times.',
      'Daily distribution dropped from 45+ minutes to under 2 minutes.',
      '$0 ongoing WhatsApp Business API cost.',
    ],
  },
  {
    id: 'anti-spoofing',
    category: 'Field Integrity',
    title: '7-Signal Anti-Spoofing Mock GPS Detector',
    shortHook: 'Real-time client + server fraud defense catching spoofed field visits across 3 enterprise portals.',
    metricBadge: '7 Verification Signals',
    visualType: 'gps-radar',
    accent: 'cyan',
    span: 'normal',
    tags: ['C#', 'JavaScript', 'Geolocation', 'EXIF', 'SQL Server'],
    problem:
      'Fraudulent field-visit check-ins via fake GPS apps compromised field collection accuracy across DCR, Case Card, and Visit Plans.',
    architecture: [
      'Multi-layer engine analyzing OS mock flags, synthetic accuracy/altitude floats, and zero-jitter GPS streams.',
      'Cross-validates cell-tower divergence, impossible travel speeds, DOM tampering, and image EXIF metadata.',
    ],
    impact: [
      'Automatically rejects spoofed check-ins before database persistence.',
      'Logs real-time security violations across all 3 field portals.',
    ],
  },
  {
    id: 'zero-trust',
    category: 'Zero-Trust Security',
    title: 'Device-Verified Login Security Gateway',
    shortHook: 'Hardware-fingerprinted access control across 2 enterprise platforms and 10+ corporate LAN subnets.',
    metricBadge: '10+ LAN Subnets Protected',
    visualType: 'zero-trust',
    accent: 'indigo',
    span: 'normal',
    tags: ['ASP.NET', 'C#', 'Fingerprinting', 'Zero-Trust'],
    problem:
      'Needed strict prevention of unauthorized remote logins across Collection and Legal systems without slowing down trusted office workstations.',
    architecture: [
      'Combines CAPTCHA, SQL-injection filtering, LAN vs. external IP classification, and hardware/browser fingerprinting.',
      'Persistent client-vault tokens paired with Pending, Approved, and Blocked admin approval workflows.',
    ],
    impact: [
      'Blocked unauthorized external device access across 2 mission-critical platforms.',
      'Preserved frictionless login experience for verified office workstations.',
    ],
  },
  {
    id: 'core-financial',
    category: 'Core Financial Engine',
    title: 'Banking Collection, Audit & Settlement Core',
    shortHook: 'ACID-compliant debt aging, PTP scheduling, commissions & bank dispatch across 20+ banking portfolios.',
    metricBadge: '20+ Portfolios · 100% Audit',
    visualType: 'ledger',
    accent: 'violet',
    span: 'wide',
    tags: ['C#', '.NET', 'ADO.NET', 'SQL Server', 'ACID'],
    problem:
      'Multi-bank collection operations required ironclad balance accuracy, complex settlement rules, and audit-ready financial traceability.',
    architecture: [
      'Engineered multi-tier debt aging, installment scheduling, Promise-to-Pay (PTP) tracking, and collector commission rules.',
      'Enforced strict decimal precision, ACID rollback boundaries, and 100% immutable audit trails on every transaction.',
    ],
    impact: [
      'Eliminated ledger discrepancies across 20+ active banking portfolios.',
      'Achieved full compliance with banking audit requirements.',
    ],
  },
  {
    id: 'kpi-dashboard',
    category: 'Executive Analytics',
    title: 'Role-Scoped KPI Dashboard & Dark Mode',
    shortHook: 'Dynamic hierarchy-aware charts and persistent platform-wide Dark Mode tailored to every employee role.',
    metricBadge: 'Real-Time Role Analytics',
    visualType: 'kpi-chart',
    accent: 'amber',
    span: 'normal',
    tags: ['Interactive Charts', 'Role-Based UI', 'Dark Mode'],
    problem:
      'Static legacy home pages lacked executive visibility and role-tailored performance tracking.',
    architecture: [
      'Redesigned the enterprise Home dashboard with live charts adapting dynamically to user role, hierarchy, and assigned scope.',
      'Rolled out a persistent, system-wide Dark Mode theme across the entire web platform.',
    ],
    impact: [
      'Instant tailored KPI visibility for executives, managers, and collectors.',
      'Modernized daily ergonomics across the organization.',
    ],
  },
  {
    id: 'ai-hr',
    category: 'Applied AI & Internal Ops',
    title: 'Enterprise AI Roadmap, Biometric HR & Legal',
    shortHook: 'Hybrid ML/LLM + PII Masking architecture alongside ZKAccess biometric HR and litigation workflows.',
    metricBadge: 'Hybrid ML/LLM · Biometrics',
    visualType: 'ai-hr',
    accent: 'rose',
    span: 'normal',
    tags: ['AI Agents', 'PII Masking', 'ZKAccess', 'OCR'],
    problem:
      'Enterprise teams needed a compliant AI adoption blueprint plus automated internal HR and legal case management.',
    architecture: [
      'Authored an enterprise AI Transformation Roadmap: Hybrid ML/LLM, PII Masking, Propensity-to-Pay, MIS Copilot, and OCR.',
      'Integrated ZKAccess biometric attendance logs, leave/mission approvals, and litigation status tracking with 100% change auditing.',
    ],
    impact: [
      'Accelerated delivery using AI coding agents under strict enterprise standards.',
      'Eliminated manual HR and legal paperwork with full audit compliance.',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'gym-management',
    title: 'Gym Management System',
    subtitle: 'ASP.NET MVC & Web API',
    category: 'dotnet',
    hook: 'Unit-tested Repository & Unit-of-Work platform with JWT RBAC, Swagger/OpenAPI, memberships, classes & payments.',
    previewType: 'mvc-gym',
    gradient: 'from-indigo-500/20 via-violet-500/10 to-transparent',
    stack: ['C#', 'ASP.NET MVC', 'EF Core', 'SQL Server', 'JWT', 'Swagger'],
    githubUrl: 'https://github.com/seifln/C44-G03-MVCFULL',
  },
  {
    id: 'ecommerce-api',
    title: 'E-Commerce Web API',
    subtitle: 'ASP.NET Core · Dockerized',
    category: 'dotnet',
    hook: 'Scalable REST API with catalog, cart, order lifecycle, JWT security, automated tests & Docker CI/CD.',
    previewType: 'api-ecommerce',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Docker', 'CI/CD', 'JWT'],
    githubUrl: 'https://github.com/seifln/C44-G03-API',
  },
  {
    id: 'fresh-cart',
    title: 'Fresh Cart E-Commerce',
    subtitle: 'Angular · Live Storefront',
    category: 'angular',
    hook: 'Responsive storefront with real-time filtering, reactive cart state, secure auth & REST API checkout.',
    previewType: 'angular-store',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    stack: ['Angular 19', 'TypeScript', 'REST API', 'Tailwind', 'Vercel'],
    githubUrl: 'https://github.com/seifln/Ecommerce-Route',
    liveUrl: 'https://ecommerce-route-eight.vercel.app',
  },
  {
    id: 'place-the-studio',
    title: 'Place The Studio',
    subtitle: 'Full-Stack Booking Platform',
    category: 'fullstack',
    hook: '4-role JWT booking engine with scheduling, payment packages, promo codes, email automation & analytics.',
    previewType: 'booking-studio',
    gradient: 'from-fuchsia-500/20 via-rose-500/10 to-transparent',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/seifln/PlaceTheStudio-BookingSystem',
    liveUrl: 'https://place-the-studio-booking-system-cdu.vercel.app/',
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    period: 'Aug 2025 — Present',
    role: '.NET Full Stack Web Developer',
    organization: 'The Egyptian Company for Services & Collection, Ltd',
    organizationUrl: 'https://www.masreyaltd.com/En/index.html',
    type: 'work',
    badge: 'Current',
    hook: 'Leading enterprise Financial Collection, SQL MIS tuning, Anti-Spoofing GPS, Zero-Trust Security & AI workflows.',
  },
  {
    period: 'Nov 2025',
    role: 'Full Stack Diploma (Angular & .NET)',
    organization: 'Route Academy',
    type: 'certification',
    hook: 'Clean Architecture, ASP.NET Core Web API, MVC, EF Core, SQL Server & modern Angular.',
  },
  {
    period: 'Sep 2021 — May 2025',
    role: 'B.Sc. Business Information Systems (BIS)',
    organization: 'Helwan University',
    type: 'education',
    badge: 'GPA 3.5 / 4.0',
    hook: 'Graduated with Excellent honors bridging software architecture, databases, and financial operations.',
  },
  {
    period: 'Apr 2023',
    role: 'Azure Database Administrator Associate',
    organization: 'Microsoft Certified',
    type: 'certification',
    badge: 'Verified',
    hook: 'Production SQL Server & Azure SQL tuning, indexing, high availability, and security.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  { name: 'C#', category: 'backend', highlight: true },
  { name: '.NET 8+', category: 'backend', highlight: true },
  { name: 'ASP.NET Core', category: 'backend', highlight: true },
  { name: 'ASP.NET MVC & WebForms', category: 'backend' },
  { name: 'RESTful Web API', category: 'backend', highlight: true },
  { name: 'EF Core & ADO.NET', category: 'backend' },
  { name: 'Clean Architecture', category: 'backend' },
  { name: 'Node.js & Express', category: 'backend' },

  { name: 'MS SQL Server', category: 'database', highlight: true },
  { name: 'Azure SQL', category: 'database', highlight: true },
  { name: 'Execution Plans & Indexing', category: 'database', highlight: true },
  { name: 'Stored Procedures', category: 'database' },
  { name: 'ACID Transactions', category: 'database' },
  { name: 'MongoDB', category: 'database' },

  { name: 'Angular 22 (Zoneless)', category: 'frontend', highlight: true },
  { name: 'TypeScript', category: 'frontend', highlight: true },
  { name: 'React & Vite', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend', highlight: true },
  { name: 'GSAP Animations', category: 'frontend' },
  { name: 'JavaScript (ES6+)', category: 'frontend' },

  { name: 'AI Coding Agents', category: 'ai-devops', highlight: true },
  { name: 'Prompt Engineering', category: 'ai-devops' },
  { name: 'Docker & CI/CD', category: 'ai-devops', highlight: true },
  { name: 'JWT & Zero-Trust Auth', category: 'ai-devops' },
  { name: 'Swagger / OpenAPI', category: 'ai-devops' },
  { name: 'Baileys (WhatsApp)', category: 'ai-devops' },
  { name: 'Git & GitHub', category: 'ai-devops' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Azure Database Administrator Associate',
    issuer: 'Microsoft Certified',
    date: 'Apr 2023',
    badge: 'Verified Credential',
    verifyUrl:
      'https://learn.microsoft.com/en-gb/users/seifeldenkhaledabdelsalamabdelfatt-4098/credentials/1ce6f7436df263e2',
    featured: true,
  },
  {
    title: 'Full Stack Web Development Diploma',
    issuer: 'Route Academy · Angular & .NET',
    date: 'Nov 2025',
    badge: 'Full-Stack',
  },
  {
    title: 'Introduction to Computer Science Diploma',
    issuer: 'Route Academy',
    date: 'May 2024',
    badge: 'CS Core',
  },
];
