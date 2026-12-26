import type { ResumeData } from "../types/template-types";

/**
 * Original Hyrevix sample fixtures for testing short, medium, and long
 * (multi-page + Tamil Unicode + long URLs + empty optional sections).
 * No third-party names or text reused.
 */
export const SAMPLE_RESUME_SHORT: ResumeData = {
  personalInfo: {
    fullName: "Arjun Balasubramanian",
    professionalTitle: "Junior Backend Engineer",
    email: "arjun.b@hyrevix-demo.dev",
    phone: "+91 98401 22334",
    location: "Chennai, India",
    linkedin: "linkedin.com/in/arjun-b-dev",
    github: "github.com/arjun-b-dev",
  },
  summary:
    "Computer science graduate focused on reliable REST APIs, PostgreSQL indexing, and clean TypeScript tooling.",
  experience: [
    {
      id: "s-exp-1",
      company: "Kaveri Systems",
      position: "Software Engineer Intern",
      location: "Chennai, India",
      startDate: "Jan 2024",
      endDate: "Jun 2024",
      current: false,
      achievements: [
        "Built paginated order-history endpoints in FastAPI reducing median payload size by 38%.",
        "Added automated pytest integration checks covering authentication and invoice webhooks.",
      ],
    },
  ],
  education: [
    {
      id: "s-edu-1",
      institution: "Anna University",
      degree: "B.E. in Computer Science",
      field: "Computer Science & Engineering",
      location: "Chennai, India",
      startDate: "2020",
      endDate: "2024",
      grade: "8.7 / 10 CGPA",
    },
  ],
  skills: {
    technical: ["Python", "TypeScript", "PostgreSQL", "Docker"],
    languages: ["Python", "SQL", "TypeScript"],
    frameworks: ["FastAPI", "Next.js"],
    tools: ["Git", "Linux"],
    soft: ["Technical Writing"],
  },
  projects: [],
  certifications: [],
  achievements: [],
  languages: [],
};

export const SAMPLE_RESUME_MEDIUM: ResumeData = {
  personalInfo: {
    fullName: "Meenakshi Sundaram",
    professionalTitle: "Senior Product Engineer",
    email: "meenakshi.s@hyrevix-demo.dev",
    phone: "+91 94440 88776",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/meenakshi-sundaram",
    github: "github.com/meenakshi-eng",
    portfolio: "https://meenakshi.hyrevix-demo.dev",
  },
  summary:
    "Product-minded full-stack engineer with 6+ years shipping document-heavy SaaS workflows, deterministic scoring pipelines, and accessible React design systems.",
  experience: [
    {
      id: "m-exp-1",
      company: "Nilgiri Cloud Labs",
      position: "Senior Software Engineer",
      location: "Bengaluru, India",
      startDate: "Mar 2022",
      endDate: "Present",
      current: true,
      achievements: [
        "Led migration of legacy billing dashboard to Next.js App Router, improving LCP from 3.4s to 1.2s.",
        "Designed PostgreSQL ledger schema processing 180k monthly invoices with zero reconciliation drift.",
        "Mentored 4 engineers across accessibility audits, Playwright coverage, and API contract testing.",
      ],
    },
    {
      id: "m-exp-2",
      company: "Vaigai Commerce",
      position: "Software Engineer",
      location: "Coimbatore, India",
      startDate: "Jul 2019",
      endDate: "Feb 2022",
      current: false,
      achievements: [
        "Implemented multilingual catalog search supporting English and Tamil (தமிழ்) product titles.",
        "Cut checkout retry errors by 44% using idempotent webhook handlers and Redis locks.",
      ],
    },
  ],
  education: [
    {
      id: "m-edu-1",
      institution: "National Institute of Technology Tiruchirappalli",
      degree: "B.Tech",
      field: "Information Technology",
      location: "Tiruchirappalli, India",
      startDate: "2015",
      endDate: "2019",
      grade: "8.9 / 10",
    },
  ],
  projects: [
    {
      id: "m-proj-1",
      name: "OpenDoc Flow",
      description: "Lightweight CLI for validating semantic HTML print layouts across A4 and Letter margins.",
      technologies: ["TypeScript", "Playwright", "Node.js"],
      url: "https://github.com/meenakshi-eng/opendoc-flow",
      achievements: ["Adopted by 3 internal documentation teams for CI regression checks."],
    },
  ],
  skills: {
    technical: ["System Design", "Accessibility (WCAG AA)", "Performance Profiling"],
    languages: ["TypeScript", "Python", "SQL", "HTML/CSS"],
    frameworks: ["React", "Next.js", "FastAPI", "Tailwind CSS"],
    tools: ["PostgreSQL", "Redis", "Docker", "Playwright", "GitHub Actions"],
    soft: ["Mentorship", "Cross-functional Delivery"],
  },
  certifications: [
    {
      id: "m-cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2023",
    },
  ],
  achievements: [
    {
      id: "m-ach-1",
      title: "Engineering Quality Award",
      description: "Recognized for reducing production rollback incidents by 60% in FY24.",
      date: "2024",
    },
  ],
  languages: ["English (Fluent)", "Tamil (தமிழ் — Native)"],
};

export const SAMPLE_RESUME_LONG: ResumeData = {
  personalInfo: {
    fullName: "Dr. Karthikeyan Venkataraman-Subramanian",
    professionalTitle: "Principal Systems Architect & Applied Research Lead",
    email: "karthikeyan.vs.research@very-long-department-domain.hyrevix-demo.org",
    phone: "+91 98840 55667",
    location: "Madurai & Bengaluru, India",
    linkedin: "linkedin.com/in/karthikeyan-venkataraman-principal-architect",
    github: "github.com/karthikeyan-vs-systems-research",
    portfolio: "https://research.hyrevix-demo.org/faculty/karthikeyan-venkataraman-subramanian/publications-archive-2026",
  },
  summary:
    "Principal architect and researcher with 12+ years designing fault-tolerant distributed databases, multilingual NLP extraction pipelines (English & தமிழ்), and reproducible academic publishing workflows across industry and university laboratories.",
  experience: Array.from({ length: 8 }, (_, idx) => ({
    id: `l-exp-${idx + 1}`,
    company: `Deccan Computing Group ${idx + 1}`,
    position: idx < 2 ? "Principal Systems Architect" : idx < 5 ? "Staff Software Engineer" : "Software Engineer",
    location: idx % 2 === 0 ? "Bengaluru, India" : "Chennai, India",
    startDate: `${2025 - idx * 2}`,
    endDate: idx === 0 ? "Present" : `${2027 - idx * 2}`,
    current: idx === 0,
    achievements: [
      `Architected multi-region replication layer sustaining ${120 + idx * 15}k writes/sec with deterministic failover.`,
      "Authored RFC specifications, operational runbooks, and automated benchmark suites verifying p99 latency under 18ms.",
      "Collaborated with academic partners on bilingual document OCR evaluation (Tamil / தமிழ் + English mixed layouts).",
    ],
  })),
  education: [
    {
      id: "l-edu-1",
      institution: "Indian Institute of Science (IISc)",
      degree: "Ph.D. in Computer Science & Automation",
      field: "Distributed Systems & Document Intelligence",
      location: "Bengaluru, India",
      startDate: "2014",
      endDate: "2018",
      grade: "Thesis: Deterministic Consensus at Scale",
    },
    {
      id: "l-edu-2",
      institution: "Indian Institute of Technology Madras",
      degree: "M.Tech in Computer Science",
      field: "Systems Engineering",
      location: "Chennai, India",
      startDate: "2011",
      endDate: "2013",
      grade: "9.1 / 10 CGPA",
    },
  ],
  projects: [
    {
      id: "l-proj-1",
      name: "IndicLayout Bench",
      description: "Open evaluation harness for measuring reading-order preservation across bilingual PDF documents.",
      technologies: ["Python", "PyMuPDF", "FastAPI", "Playwright"],
      url: "https://github.com/karthikeyan-vs-systems-research/indic-layout-bench",
      achievements: ["Evaluated 240 layout templates covering single-column, sidebar, and multi-page academic CVs."],
    },
    {
      id: "l-proj-2",
      name: "Deterministic Ledger Engine",
      description: "Append-only storage engine guaranteeing byte-identical audit snapshots across upgrades.",
      technologies: ["Rust", "PostgreSQL", "gRPC"],
      achievements: ["Maintained zero data-loss incidents across 18 months of synthetic chaos tests."],
    },
  ],
  skills: {
    technical: ["Distributed Consensus", "Document Parsing", "Multilingual NLP", "Zero-Downtime Migrations"],
    languages: ["Python", "TypeScript", "Rust", "C++", "SQL"],
    frameworks: ["Next.js", "FastAPI", "PyTorch", "React"],
    tools: ["PostgreSQL", "Kubernetes", "Terraform", "Docker", "Playwright", "Linux"],
    soft: ["Technical Strategy", "Research Supervision", "Executive Communication"],
  },
  certifications: [
    {
      id: "l-cert-1",
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2022",
    },
    {
      id: "l-cert-2",
      name: "Google Cloud Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2023",
    },
  ],
  achievements: [
    {
      id: "l-ach-1",
      title: "Best Paper Honorable Mention — Systems Track",
      description: "Recognized for reproducible layout-preserving PDF extraction benchmarks.",
      date: "2024",
    },
    {
      id: "l-ach-2",
      title: "Open Source Maintainer Grant",
      description: "Awarded funding to expand Tamil Unicode rendering regression tests.",
      date: "2023",
    },
  ],
  languages: ["English (Fluent)", "Tamil (தமிழ் — Native)", "Hindi (Working)"],
};

export const V2_TEST_FIXTURES = {
  short: SAMPLE_RESUME_SHORT,
  medium: SAMPLE_RESUME_MEDIUM,
  long: SAMPLE_RESUME_LONG,
} as const;
