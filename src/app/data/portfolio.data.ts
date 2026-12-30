export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface EnterpriseCaseStudy {
  id: string;
  category: string;
  title: string;
  metricBadge: string;
  summary: string;
  highlights: string[];
  stack: string[];
  span?: 'wide' | 'normal';
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'dotnet' | 'angular' | 'fullstack';
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  location?: string;
  type: 'work' | 'education' | 'certification';
  summary: string;
  badge?: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  badge: string;
  description: string;
  verifyUrl?: string;
  featured?: boolean;
}

export const PORTFOLIO_PROFILE = {
  monogram: 'SK',
  name: 'Seif Khaled Abdelsalam',
  shortName: 'Seif Khaled',
  role: '.NET Full Stack Web Developer',
  tagline:
    'Engineering high-concurrency financial platforms, SQL Server performance engines, and modern Angular 19 interfaces — augmented by applied AI workflows.',
  location: 'Cairo, Egypt',
  availability: 'Open to Senior / Full-Stack .NET & Angular opportunities',
  email: 'seifkhaledabdelsalam@gmail.com',
  phone: '+20 1551115996',
  githubUrl: 'https://github.com/seifln',
  githubHandle: 'seifln',
  // Update this single line once you customize your LinkedIn slug
  linkedinUrl: 'https://www.linkedin.com/in/seif-khaled-7729aa274/',
  cvUrl: 'Seif_Khaled_Abdelsalam_CV.pdf',
  currentCompany: {
    name: 'The Egyptian Company for Services & Collection, Ltd',
    url: 'https://www.masreyaltd.com/En/index.html',
    role: '.NET Full Stack Web Developer',
    period: 'Aug 2025 — Present',
    location: 'Cairo, Egypt',
  },
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '50%+',
    label: 'Faster MIS Reporting',
    detail: 'SQL Server execution plans, indexing & SP tuning',
  },
  {
    value: '20+',
    label: 'Banking Portfolios',
    detail: 'ACID-compliant financial & collection workflows',
  },
  {
    value: '7-Signal',
    label: 'Anti-Spoofing GPS',
    detail: 'Real-time client & server fraud detection engine',
  },
  {
    value: '45m → 2m',
    label: 'Daily MIS Dispatch',
    detail: 'Automated WhatsApp delivery to 24+ groups at $0 API cost',
  },
];

export const ENTERPRISE_CASE_STUDIES: EnterpriseCaseStudy[] = [
  {
    id: 'core-financial',
    category: 'Core Enterprise Platform',
    title: 'Financial Collection, Finance, Audit & Bank Coordination',
    metricBadge: '20+ Banking Portfolios · 100% Audit Trail',
    summary:
      'Engineered mission-critical financial and collection workflows spanning multi-tier debt aging, installment scheduling, Promise-to-Pay (PTP) tracking, settlement rules, collector commissions, financial authorities, and bank dispatch.',
    highlights: [
      'Enforced strict decimal precision and ACID rollback boundaries across balance and transaction pipelines.',
      'Delivered 100% immutable audit trails to eliminate ledger discrepancies and satisfy banking audit compliance.',
    ],
    stack: ['C#', '.NET', 'ASP.NET', 'ADO.NET', 'MS SQL Server', 'ACID Transactions'],
    span: 'wide',
  },
  {
    id: 'mis-whatsapp',
    category: 'Performance & Automation',
    title: 'MIS SQL Optimization & Self-Hosted WhatsApp Dispatcher',
    metricBadge: '50%+ Faster · 45m → <2m Daily',
    summary:
      'Tuned heavy MIS reporting suites (Daily Payment, Target, DCR, Unposted Scores, Comparative Reports) by refactoring MS SQL Server stored procedures, execution plans, and indexing while reducing table locking.',
    highlights: [
      'Added single-click bulk multi-bank PDF & ZIP report generation.',
      'Built a self-hosted Node.js + Express + Baileys WhatsApp service dispatching 4 daily MIS report types to 24+ bank and client groups at zero API cost.',
    ],
    stack: ['MS SQL Server', 'Execution Plans', 'C#', 'Node.js', 'Express', 'Baileys'],
    span: 'wide',
  },
  {
    id: 'anti-spoofing',
    category: 'Field Integrity & Security',
    title: '7-Signal Anti-Spoofing & Mock GPS Detector',
    metricBadge: '7 Signals · 3 Field Portals',
    summary:
      'Eliminated fraudulent field-visit check-ins across DCR, Case Card, and Visit Plans with a multi-layer client and server geolocation verification engine.',
    highlights: [
      'Inspects OS mock flags, synthetic accuracy/altitude floats, zero-jitter GPS streams, cell-tower divergence, impossible travel speeds, DOM tampering, and EXIF metadata.',
      'Automatically rejects spoofed visits and logs violations in real time.',
    ],
    stack: ['C#', 'JavaScript', 'Geolocation API', 'EXIF Analysis', 'SQL Server'],
  },
  {
    id: 'device-gateway',
    category: 'Zero-Trust Access Control',
    title: 'Device-Verified Login Security Gateway',
    metricBadge: '2 Enterprise Systems · 10+ LAN Subnets',
    summary:
      'Architected a zero-trust login verification and admin device-approval gateway across the Collection and Legal enterprise platforms.',
    highlights: [
      'Combines CAPTCHA, SQL-injection filtering, LAN vs. external IP classification, hardware/browser fingerprinting, and persistent client-vault tokens.',
      'Admin Pending / Approved / Blocked controls block unauthorized remote devices while keeping office login seamless.',
    ],
    stack: ['ASP.NET', 'C#', 'Fingerprinting', 'LAN Subnet Rules', 'Security'],
  },
  {
    id: 'kpi-dashboard',
    category: 'Executive UX & Analytics',
    title: 'Role-Based KPI Dashboard & System-Wide Dark Mode',
    metricBadge: 'Dynamic Role Scope · Live Charts',
    summary:
      'Redesigned the enterprise Home experience with dynamic, role-scoped KPIs and interactive visualizations that automatically adapt to each employee’s hierarchy and assigned portfolio scope.',
    highlights: [
      'Rolled out a persistent, system-wide Dark Mode theme across the entire platform.',
    ],
    stack: ['JavaScript', 'Interactive Charts', 'Role-Based UI', 'CSS Architecture'],
  },
  {
    id: 'hr-legal',
    category: 'Internal Operations',
    title: 'Internal HR (ZKAccess Biometrics) & Legal Workflows',
    metricBadge: '100% Change-History Audit',
    summary:
      'Enhanced internal HR and legal platforms integrating ZKAccess biometric attendance logs, leave/mission/permission approvals, branch administration, and litigation case tracking.',
    highlights: [
      'Cut manual HR and legal paperwork while enforcing full change-history auditing.',
    ],
    stack: ['C#', 'ASP.NET', 'ZKAccess Biometrics', 'SQL Server', 'Workflow Automation'],
  },
];

export const AI_ARCHITECTURE_HIGHLIGHT = {
  badge: 'Applied AI Engineering',
  title: 'Enterprise AI Transformation Roadmap & Agent Workflows',
  description:
    'Authored an enterprise AI transformation architecture covering Hybrid ML/LLM pipelines, PII Masking for banking compliance, Propensity-to-Pay scoring, MIS Copilot, and automated OCR — while actively leveraging AI coding agents and custom agentic workflows to accelerate delivery under strict enterprise standards.',
  pillars: [
    'Hybrid ML / LLM Architecture',
    'Banking-Grade PII Masking',
    'Propensity-to-Pay Modeling',
    'MIS Copilot & OCR Pipelines',
    'AI Coding Agents & Workflows',
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'gym-management',
    title: 'Gym Management System',
    subtitle: 'ASP.NET MVC & Web API · Enterprise Patterns',
    category: 'dotnet',
    description:
      'Unit-tested RESTful management platform automating member onboarding, membership plans, class scheduling, and payment tracking to eliminate manual gym administration.',
    highlights: [
      'Clean Repository & Unit-of-Work architecture with EF Core & SQL Server',
      'JWT role-based authorization & full Swagger/OpenAPI documentation',
    ],
    stack: ['C#', 'ASP.NET MVC', 'Web API', 'EF Core', 'SQL Server', 'JWT', 'Swagger'],
    githubUrl: 'https://github.com/seifln/C44-G03-MVCFULL',
  },
  {
    id: 'ecommerce-api',
    title: 'E-Commerce Web API',
    subtitle: 'ASP.NET Core · Dockerized Backend',
    category: 'dotnet',
    description:
      'Scalable ASP.NET Core Web API covering product catalog, cart & checkout, complete order lifecycle, JWT security, EF Core persistence, automated tests, and Docker-ready CI/CD workflows.',
    highlights: [
      'Production-ready REST architecture with OpenAPI / Swagger specs',
      'Containerized with Docker for consistent local and CI/CD deployment',
    ],
    stack: ['ASP.NET Core', 'C#', 'EF Core', 'SQL Server', 'Docker', 'JWT', 'CI/CD'],
    githubUrl: 'https://github.com/seifln/C44-G03-API',
  },
  {
    id: 'fresh-cart',
    title: 'Fresh Cart E-Commerce App',
    subtitle: 'Angular 19 · Responsive Storefront',
    category: 'angular',
    description:
      'Modern Angular 19 e-commerce storefront featuring real-time product filtering, reactive cart state management, secure authentication, and seamless RESTful API checkout flows.',
    highlights: [
      'Built with Angular 19 & TypeScript for fast client-side navigation',
      'Deployed live on Vercel with responsive desktop & mobile layouts',
    ],
    stack: ['Angular 19', 'TypeScript', 'RESTful API', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/seifln/Ecommerce-Route',
    liveUrl: 'https://ecommerce-route-eight.vercel.app',
  },
  {
    id: 'place-the-studio',
    title: 'Place The Studio — Booking System',
    subtitle: 'Full-Stack React + Node.js + MongoDB',
    category: 'fullstack',
    description:
      'End-to-end studio reservation platform with multi-role JWT auth (customers, instructors, staff, admins), class scheduling, payment packages, promo codes, automated email confirmations, and booking analytics.',
    highlights: [
      '4-role permission system eliminating manual reservation coordination',
      'Automated email confirmations, promo validation & live analytics dashboard',
    ],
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
    location: 'Cairo, Egypt',
    type: 'work',
    badge: 'Current Role',
    summary:
      'Architecting and optimizing enterprise Financial Collection, MIS, Audit, Security Gateway, Anti-Spoofing GPS, HR, and Legal platforms across 20+ banking portfolios.',
  },
  {
    period: 'Nov 2025',
    role: 'Full Stack Web Development Diploma',
    organization: 'Route Academy',
    location: 'Frontend: Angular · Backend: .NET',
    type: 'certification',
    summary:
      'Intensive full-stack engineering track covering Clean Architecture, ASP.NET Core Web API, MVC, Entity Framework Core, SQL Server, and modern Angular.',
  },
  {
    period: 'Sep 2021 — May 2025',
    role: 'B.Sc. in Business Information Systems (BIS)',
    organization: 'Helwan University',
    location: 'Cairo, Egypt',
    type: 'education',
    badge: 'GPA 3.5 / 4.0 · Excellent',
    summary:
      'Bridging software engineering, relational database architecture, financial systems, and enterprise business operations.',
  },
  {
    period: 'May 2024',
    role: 'Introduction to Computer Science Diploma',
    organization: 'Route Academy',
    type: 'certification',
    summary:
      'Core computer science foundations in algorithms, data structures, OOP, and problem solving.',
  },
  {
    period: 'Apr 2023',
    role: 'Microsoft Certified: Azure Database Administrator Associate',
    organization: 'Microsoft',
    type: 'certification',
    badge: 'Verified Credential',
    summary:
      'Validated expertise in Azure SQL, SQL Server performance tuning, high availability, security, and database administration.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Architecture',
    subtitle: 'Enterprise .NET & APIs',
    items: [
      'C#',
      '.NET 8+',
      'ASP.NET Core',
      'ASP.NET MVC',
      'ASP.NET WebForms',
      'RESTful Web API',
      'Entity Framework Core',
      'ADO.NET',
      'LINQ',
      'Node.js',
      'Express',
      'Clean Architecture',
      'OOP',
    ],
  },
  {
    title: 'Database & Performance',
    subtitle: 'Azure Certified DBA',
    items: [
      'MS SQL Server',
      'Azure SQL',
      'Stored Procedures',
      'Indexing & Query Tuning',
      'Execution Plans',
      'Relational Schema Design',
      'ACID Transactions',
      'MongoDB',
    ],
  },
  {
    title: 'Frontend & Experience',
    subtitle: 'Modern Web UI',
    items: [
      'Angular 19',
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Bootstrap',
      'HTML5 & CSS3',
      'AJAX & DOM',
    ],
  },
  {
    title: 'AI, Security & DevOps',
    subtitle: 'Modern Delivery Stack',
    items: [
      'AI Coding Agents',
      'Prompt Engineering',
      'Docker',
      'CI/CD',
      'JWT & Zero-Trust Auth',
      'Git & GitHub',
      'Swagger / OpenAPI',
      'Postman',
      'Baileys (WhatsApp)',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microsoft Certified: Azure Database Administrator Associate',
    issuer: 'Microsoft',
    date: 'April 2023',
    badge: 'Microsoft Certified',
    description:
      'Official Microsoft certification validating production skills in SQL Server & Azure SQL administration, indexing, query performance optimization, security, and high availability.',
    verifyUrl:
      'https://learn.microsoft.com/en-gb/users/seifeldenkhaledabdelsalamabdelfatt-4098/credentials/1ce6f7436df263e2',
    featured: true,
  },
  {
    title: 'Full Stack Web Development Diploma (Angular & .NET)',
    issuer: 'Route Academy',
    date: 'November 2025',
    badge: 'Full-Stack Diploma',
    description:
      'End-to-end engineering specialization building scalable .NET APIs, MVC applications, and Angular frontends.',
  },
  {
    title: 'Introduction to Computer Science Diploma',
    issuer: 'Route Academy',
    date: 'May 2024',
    badge: 'CS Foundations',
    description:
      'Strong foundation in C++, object-oriented programming, data structures, and algorithmic problem solving.',
  },
];
