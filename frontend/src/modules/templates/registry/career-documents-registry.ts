export type CareerDocumentKind =
  | "bio-sheet"
  | "summary-sheet"
  | "project-portfolio"
  | "experience-portfolio"
  | "skills-portfolio"
  | "internship-dossier"
  | "reference-sheet"
  | "achievement-sheet"
  | "statement-sheet"
  | "career-profile";

export interface PortfolioEntryItem {
  title: string;
  roleOrOrg: string;
  timeframe: string;
  summary: string;
  technologies: string[];
  outcome: string;
}

export interface ReferenceEntryItem {
  name: string;
  role: string;
  organization: string;
  relationship: string;
  contact: string;
}

export interface SkillGroupItem {
  category: string;
  items: string[];
}

export interface CareerDocumentTemplate {
  id: string;
  name: string;
  documentKind: CareerDocumentKind;
  categoryLabel: string;
  designStyle: "minimal" | "modern" | "executive" | "technical" | "academic";
  tagline: string;
  description: string;
  isPremium: boolean;
  defaultTheme: string;
  layoutVariant: "single" | "two-col" | "cards" | "matrix" | "directory";
  recommendedFor: string;
  highlights: string[];
  sampleStructuredData: {
    title: string;
    subtitle: string;
    authorOrOrg: string;
    metaLine1: string;
    metaLine2: string;
    summary: string;
    bodyParagraphs: string[];
    bullets: string[];
    tags: string[];
    closingNote: string;
    portfolioItems?: PortfolioEntryItem[];
    referenceItems?: ReferenceEntryItem[];
    skillGroups?: SkillGroupItem[];
  };
}

export const CAREER_DOCUMENTS_REGISTRY: CareerDocumentTemplate[] = [
  {
    id: "doc-professional-bio",
    name: "Professional Bio",
    documentKind: "bio-sheet",
    categoryLabel: "Professional Bio",
    designStyle: "minimal",
    tagline: "Structured executive & speaker biography sheet calibrated for press kits, leadership pages, and portfolios.",
    description: "Pairs a crisp headline masthead with career narrative paragraphs, credential highlights, and verified contact metadata.",
    isPremium: false,
    defaultTheme: "forest",
    layoutVariant: "single",
    recommendedFor: "Consultants, Speakers, Engineering Leads & Founders",
    highlights: ["Two-length narrative format", "Clean serif/sans hierarchy", "Zero resume bloat"],
    sampleStructuredData: {
      title: "Ananya Nair — Professional Biography",
      subtitle: "Principal Product Architect & Systems Leader",
      authorOrOrg: "Bengaluru, India · Open to Advisory & Speaking",
      metaLine1: "ananya.nair@hirevix.io · linkedin.com/in/ananya-nair",
      metaLine2: "Domain Focus: Distributed Cloud Platforms & Developer Tooling",
      summary:
        "Ananya Nair is a software architect with 8+ years of experience designing multi-region API platforms and high-reliability developer tooling.",
      bodyParagraphs: [
        "Over the past decade, Ananya has partnered with product and infrastructure teams to ship payment systems, schema registries, and observability workflows used across millions of daily transactions.",
        "She holds a B.Tech in Computer Science from NIT Surathkal and regularly mentors early-career engineers on system reliability and technical writing.",
      ],
      bullets: [
        "Led reliability transformation across 14 core backend services",
        "Keynote speaker on fault-tolerant API architecture and schema evolution",
        "Author of open engineering playbooks for progressive web applications",
      ],
      tags: ["Distributed Systems", "Platform Architecture", "Engineering Leadership", "Technical Writing"],
      closingNote: "Media and speaking inquiries may be directed via LinkedIn or email.",
    },
  },
  {
    id: "doc-career-summary",
    name: "Career Summary",
    documentKind: "summary-sheet",
    categoryLabel: "Career Summary",
    designStyle: "executive",
    tagline: "Focused one-page executive career positioning sheet summarizing progression, mandates, and competencies.",
    description: "Provides hiring committees a fast-scan brief connecting career trajectory with target leadership responsibilities.",
    isPremium: false,
    defaultTheme: "charcoal",
    layoutVariant: "two-col",
    recommendedFor: "Mid-to-Senior Professionals & Cross-Functional Leads",
    highlights: ["Executive positioning block", "Mandate timeline", "Competency matrix"],
    sampleStructuredData: {
      title: "Executive Career Summary",
      subtitle: "Senior Operations & Program Management Specialist",
      authorOrOrg: "Rohan Deshmukh · 7+ Years Experience",
      metaLine1: "rohan.deshmukh@hirevix.io · Mumbai, India",
      metaLine2: "Target Mandates: Director of Operations / Chief of Staff",
      summary:
        "Operations strategist experienced in scaling multi-market onboarding pipelines, SLA governance, and cross-functional program delivery.",
      bodyParagraphs: [
        "Built and standardized operating cadences connecting Product, Finance, and Customer Success organizations across three regional hubs.",
      ],
      bullets: [
        "Standardized quarterly OKR tracking across 60+ product & operations team members",
        "Reduced vendor procurement turnaround time by consolidating SLA review rubrics",
        "Partnered with finance leadership to govern annual SaaS & cloud spend audits",
      ],
      tags: ["Program Governance", "Cross-Functional Execution", "SLA Operations", "OKR Cadence"],
      closingNote: "Prepared for executive search committee and hiring partner review.",
    },
  },
  {
    id: "doc-project-portfolio",
    name: "Project Portfolio",
    documentKind: "project-portfolio",
    categoryLabel: "Project Portfolio",
    designStyle: "technical",
    tagline: "Case-study driven portfolio sheet detailing architecture, technical stack, and verifiable deliverables.",
    description: "Structured case study blocks designed for software engineers, data scientists, and product builders.",
    isPremium: false,
    defaultTheme: "slate",
    layoutVariant: "cards",
    recommendedFor: "Software Developers, Product Builders & Graduates",
    highlights: ["Structured case studies", "Stack badges per project", "Verified delivery outcomes"],
    sampleStructuredData: {
      title: "Selected Engineering Project Portfolio",
      subtitle: "Full-Stack & Distributed Systems Case Studies",
      authorOrOrg: "Karthik Subramanian",
      metaLine1: "github.com/karthik-eng · karthik@hirevix.io",
      metaLine2: "Focus: Low-Latency APIs, TypeScript & Data Pipelines",
      summary:
        "A curated technical dossier documenting architecture choices, constraints, and production outcomes across flagship builds.",
      bodyParagraphs: [],
      bullets: [
        "All listed systems feature automated integration test suites and reproducible builds.",
      ],
      tags: ["TypeScript", "Next.js", "Python", "FastAPI", "PostgreSQL", "Docker"],
      closingNote: "Source repositories and live technical walkthroughs available upon request.",
      portfolioItems: [
        {
          title: "QueryLens SQL Telemetry Analyzer",
          roleOrOrg: "Lead Architect · Open Source",
          timeframe: "2024",
          summary: "Built a query-plan analyzer parsing EXPLAIN ANALYZE output to highlight sequential scans and missing composite indexes.",
          technologies: ["Python", "FastAPI", "PostgreSQL", "React"],
          outcome: "Adopted across internal staging workflows to flag slow migrations pre-deploy.",
        },
        {
          title: "EdgeCache Rate Limiter Mesh",
          roleOrOrg: "Backend Systems Build",
          timeframe: "2023",
          summary: "Implemented sliding-window token bucket rate limiting backed by Redis Lua scripts with deterministic fallback.",
          technologies: ["Go", "Redis", "Docker"],
          outcome: "Sustained predictable latency under synthetic spike load benchmarks.",
        },
      ],
    },
  },
  {
    id: "doc-experience-portfolio",
    name: "Experience Portfolio",
    documentKind: "experience-portfolio",
    categoryLabel: "Experience Portfolio",
    designStyle: "modern",
    tagline: "Role-by-role dossier highlighting project ownership, team scope, and delivery methodology beyond bullet lists.",
    description: "Extends a standard work history into structured mandate briefs tailored for panel interviews.",
    isPremium: true,
    defaultTheme: "forest",
    layoutVariant: "cards",
    recommendedFor: "Senior Candidates Preparing for Panel & Case Reviews",
    highlights: ["Role mandate dossiers", "Scope & stakeholders", "Clear impact evidence"],
    sampleStructuredData: {
      title: "Professional Experience Dossier",
      subtitle: "Verified Role Mandates & Engineering Ownership",
      authorOrOrg: "Meera Krishnan · Staff Frontend Architect",
      metaLine1: "meera.k@hirevix.io · linkedin.com/in/meerakrishnan",
      metaLine2: "8 Years Production Engineering · Web & Design Systems",
      summary:
        "Detailed scope summary complementing a one-page resume during technical deep-dive interviews.",
      bodyParagraphs: [
        "Focused on accessible multi-product component systems, strict Core Web Vitals optimization, and cross-team architecture governance.",
      ],
      bullets: [
        "Authored shared accessibility & keyboard-navigation test harnesses",
        "Guided incremental migrations without interrupting feature delivery",
      ],
      tags: ["React Architecture", "Design Systems", "Web Performance", "Technical Mentorship"],
      closingNote: "Metrics reflect audited production monitoring tools and release retrospectives.",
      portfolioItems: [
        {
          title: "Enterprise Checkout Platform Modernization",
          roleOrOrg: "Staff Engineer · FinPay Systems",
          timeframe: "2022 - Present",
          summary: "Consolidated four legacy billing forms into one modular schema-driven workflow supporting multi-currency validation.",
          technologies: ["TypeScript", "Next.js", "Playwright", "REST APIs"],
          outcome: "Improved checkout build maintainability and standardized automated E2E release checks.",
        },
      ],
    },
  },
  {
    id: "doc-skills-portfolio",
    name: "Skills Portfolio",
    documentKind: "skills-portfolio",
    categoryLabel: "Skills Portfolio",
    designStyle: "technical",
    tagline: "Categorized capability matrix linking verified skills to concrete production tools and application domains.",
    description: "Replaces undifferentiated keyword clouds with structured competency domains calibrated for technical screening.",
    isPremium: false,
    defaultTheme: "teal",
    layoutVariant: "matrix",
    recommendedFor: "Technical Specialists, Analysts & Polyglot Engineers",
    highlights: ["Grouped domain matrix", "Practical proof mapping", "Clean scanner hierarchy"],
    sampleStructuredData: {
      title: "Technical & Domain Skills Portfolio",
      subtitle: "Verified Capabilities, Frameworks & Tooling Matrix",
      authorOrOrg: "Siddharth Rao",
      metaLine1: "siddharth.rao@hirevix.io · github.com/sidrao-dev",
      metaLine2: "Primary Stack: Cloud Infrastructure, Python & TypeScript",
      summary:
        "Structured inventory of engineering competencies grouped by operational layer and production usage.",
      bodyParagraphs: [
        "Skills listed represent hands-on production delivery, automated testing, and code review ownership.",
      ],
      bullets: [
        "Strong proficiency in schema modeling, API security verification, and CI automation",
        "Experienced writing technical design specs and onboarding guides",
      ],
      tags: ["Python", "TypeScript", "PostgreSQL", "Docker", "Kubernetes", "Playwright"],
      closingNote: "Project walkthroughs and code samples mapped directly to each domain.",
      skillGroups: [
        { category: "Languages & Runtimes", items: ["Python 3.12+", "TypeScript / ES2023", "SQL", "Go"] },
        { category: "Frontend & UI Systems", items: ["React 18", "Next.js App Router", "Tailwind CSS", "Accessibility (WCAG AA)"] },
        { category: "Backend & Data", items: ["FastAPI", "PostgreSQL", "Redis", "SQLAlchemy"] },
        { category: "Quality & Infrastructure", items: ["Pytest", "Playwright", "Docker", "GitHub Actions"] },
      ],
    },
  },
  {
    id: "doc-internship-dossier",
    name: "Internship Application Document",
    documentKind: "internship-dossier",
    categoryLabel: "Internship Document",
    designStyle: "academic",
    tagline: "Tailored student & early-career application sheet uniting degree status, coursework, projects, and availability.",
    description: "Built specifically for university co-ops, summer internships, and research assistant applications.",
    isPremium: false,
    defaultTheme: "forest",
    layoutVariant: "two-col",
    recommendedFor: "Undergraduate & Graduate Internship Applicants",
    highlights: ["Availability & term block", "Relevant coursework", "Academic project spotlight"],
    sampleStructuredData: {
      title: "Internship Application Dossier",
      subtitle: "Software Engineering & Applied Systems Intern Candidate",
      authorOrOrg: "Divya Sharma · B.Tech Computer Science (Expected May 2026)",
      metaLine1: "divya.sharma@hirevix.io · Bengaluru / Open to Relocation",
      metaLine2: "Availability: May 2025 - August 2025 (12-16 Weeks Full-Time)",
      summary:
        "Third-year Computer Science undergraduate with hands-on coursework in Data Structures, Databases, and Operating Systems plus full-stack project delivery.",
      bodyParagraphs: [
        "Focused on writing clean, testable backend services and responsive interfaces while learning fast within structured engineering reviews.",
      ],
      bullets: [
        "Coursework: Algorithms, Database Management Systems, Computer Networks, Distributed Computing",
        "Campus Coding Lead: Organized peer code review workshops for 90+ first-year students",
        "Verified GPA maintained consistently across core computer science labs",
      ],
      tags: ["Java", "Python", "React", "SQL", "Git", "Unit Testing"],
      closingNote: "Official university transcript and faculty reference available immediately.",
    },
  },
  {
    id: "doc-reference-sheet",
    name: "Reference Sheet",
    documentKind: "reference-sheet",
    categoryLabel: "Reference Sheet",
    designStyle: "minimal",
    tagline: "Clean, matching professional reference directory formatted for final-stage background and hiring checks.",
    description: "Presents verified managers, academic advisors, and cross-functional peers in an aligned scannable layout.",
    isPremium: false,
    defaultTheme: "navy",
    layoutVariant: "directory",
    recommendedFor: "Final-Round Candidates Submitting Formal References",
    highlights: ["Consistent document letterhead", "Structured referee cards", "Privacy-safe formatting"],
    sampleStructuredData: {
      title: "Professional References",
      subtitle: "Verified Supervisory & Cross-Functional Referees",
      authorOrOrg: "Arjun Verma · Candidate",
      metaLine1: "arjun.verma@hirevix.io · +91 98765 00000",
      metaLine2: "Prepared in matching stationery for hiring team verification",
      summary:
        "All listed referees have confirmed availability to speak directly regarding technical execution, collaboration, and professional conduct.",
      bodyParagraphs: [],
      bullets: [
        "Please contact via professional email prior to scheduling live reference calls.",
      ],
      tags: ["Direct Managers", "Engineering Leads", "Academic Mentors"],
      closingNote: "Additional project-specific references available upon request.",
      referenceItems: [
        {
          name: "Priya Natarajan",
          role: "Director of Platform Engineering",
          organization: "CloudScale Technologies",
          relationship: "Direct Reporting Manager (2022 - 2024)",
          contact: "priya.n@example.com · Prior notice appreciated",
        },
        {
          name: "Dr. Suresh Menon",
          role: "Associate Professor, Computer Science",
          organization: "National Institute of Technology",
          relationship: "Capstone Research Advisor",
          contact: "s.menon@example.edu · Academic reference",
        },
        {
          name: "Vikram Kulkarni",
          role: "Principal Product Manager",
          organization: "DataVantage Systems",
          relationship: "Cross-Functional Product Partner",
          contact: "vikram.k@example.com · Collaborated on Q3-Q4 releases",
        },
      ],
    },
  },
  {
    id: "doc-achievement-sheet",
    name: "Achievement Sheet",
    documentKind: "achievement-sheet",
    categoryLabel: "Achievement Sheet",
    designStyle: "executive",
    tagline: "Dedicated career milestones, awards, certifications, and peer-recognized impact digest.",
    description: "Organizes awards, scholarships, patents, and verifiable accomplishments separately from job descriptions.",
    isPremium: true,
    defaultTheme: "forest",
    layoutVariant: "two-col",
    recommendedFor: "Promotion Packets, Fellowships & Senior Interviews",
    highlights: ["Milestone chronology", "Awards & credentials", "Zero fluff formatting"],
    sampleStructuredData: {
      title: "Key Achievements & Recognition Digest",
      subtitle: "Audited Career Milestones, Honors & Certifications",
      authorOrOrg: "Neha Gupta · Senior Product Lead",
      metaLine1: "neha.gupta@hirevix.io · linkedin.com/in/nehagupta",
      metaLine2: "Compiled for Performance Review & Executive Recruitment",
      summary:
        "Consolidated summary of externally recognized honors, technical certifications, and high-visibility cross-functional initiatives.",
      bodyParagraphs: [
        "Every item reflects formal awards, issued credentials, or documented team milestones.",
      ],
      bullets: [
        "1st Place — National Applied AI Engineering Hackathon (evaluated by industry panel)",
        "Recipient — Excellence in Reliability Engineering Annual Award",
        "Published speaker notes on schema validation pipelines at regional tech meetup",
      ],
      tags: ["Engineering Excellence", "Cross-Org Leadership", "Hackathon Winner", "Certified Practitioner"],
      closingNote: "Credential verification links included in digital PDF export.",
    },
  },
  {
    id: "doc-professional-statement",
    name: "Professional Statement",
    documentKind: "statement-sheet",
    categoryLabel: "Professional Statement",
    designStyle: "academic",
    tagline: "Structured personal mission, engineering/leadership philosophy, and long-horizon domain focus document.",
    description: "Ideal for fellowships, teaching/research portfolios, leadership applications, and graduate admissions.",
    isPremium: true,
    defaultTheme: "charcoal",
    layoutVariant: "single",
    recommendedFor: "Research Fellows, Graduate Applicants & Executive Leaders",
    highlights: ["Cohesive multi-paragraph essay", "Editorial print margins", "Clear thematic anchors"],
    sampleStructuredData: {
      title: "Statement of Purpose & Professional Philosophy",
      subtitle: "Reliability, Human-Centered Systems & Responsible AI",
      authorOrOrg: "Aarav Patel",
      metaLine1: "aarav.patel@hirevix.io · San Francisco / Bengaluru",
      metaLine2: "Formal Statement Document · Single-Column Print Spec",
      summary:
        "Articulates foundational engineering principles shaped by academic study and production experience.",
      bodyParagraphs: [
        "My work centers on a clear principle: software earns user trust only when performance, accessibility, and truthful data handling are engineered into the architecture from day one.",
        "Across both research prototypes and production services, I prioritize explicit contracts, deterministic validation, and transparent human-in-the-loop workflows over brittle shortcuts.",
        "Looking ahead, I aim to contribute to teams building enduring developer infrastructure and verifiable AI decision systems.",
      ],
      bullets: [
        "Commitment to deterministic validation and reproducible benchmarks",
        "Focus on clear technical documentation and mentorship",
      ],
      tags: ["Systems Philosophy", "Responsible AI", "Research & Engineering", "Mentorship"],
      closingNote: "Respectfully submitted alongside full academic and professional dossier.",
    },
  },
  {
    id: "doc-career-profile",
    name: "Career Profile Document",
    documentKind: "career-profile",
    categoryLabel: "Career Profile",
    designStyle: "modern",
    tagline: "Compact one-page executive snapshot combining professional identity, expertise domains, highlights, and links.",
    description: "Serves as a standalone recruiter forwarder or networking attachable without sending a full multi-page CV.",
    isPremium: true,
    defaultTheme: "forest",
    layoutVariant: "two-col",
    recommendedFor: "Warm Introductions, Executive Networking & Consulting Briefs",
    highlights: ["1-page snapshot", "Domain expertise panel", "Direct contact & links"],
    sampleStructuredData: {
      title: "Executive Career Profile Snapshot",
      subtitle: "Principal Solutions Architect · Cloud & Enterprise AI",
      authorOrOrg: "Kiran Kulkarni",
      metaLine1: "kiran.kulkarni@hirevix.io · linkedin.com/in/kirankulkarni",
      metaLine2: "10+ Years Architecture & Enterprise Advisory",
      summary:
        "Advisor and architect guiding engineering teams through cloud modernization, API platform consolidation, and grounded AI integration.",
      bodyParagraphs: [
        "Combines hands-on prototyping fluency with board-ready architecture communication across fintech and SaaS organizations.",
      ],
      bullets: [
        "Designed centralized API gateway governance adopted across 6 engineering squads",
        "Led technical due diligence and security posture reviews for regulated launches",
      ],
      tags: ["Enterprise Architecture", "API Governance", "Cloud Security", "Executive Advisory"],
      closingNote: "Available for advisory conversations, consulting engagements, and senior leadership mandates.",
    },
  },
];
