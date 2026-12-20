import {
  FileText, ShieldCheck, Map, Cpu, Target, Briefcase, GraduationCap,
  Sparkles, Zap, BarChart3, TrendingUp, DollarSign, Layers, Upload,
  Search, CheckCircle2, UserCheck, Lock, Globe2, Compass, Bot, Check, ArrowRight
} from "lucide-react";

export interface TemplateItem {
  id: string;
  name: string;
  category: "minimal" | "modern" | "student" | "tech" | "executive";
  categoryLabel: string;
  atsBadge: string;
  pageCount: number;
  previewUrl: string;
  description: string;
  accentColor: string;
}

export interface CareerModuleItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: any;
  href: string;
  badge: string;
}

export interface PersonaItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  keyBenefit: string;
  ctaText: string;
  href: string;
  avatarSeed: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  atsScoreJump: string;
  quote: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

/* ── 1. HERO DEMO STATES ── */
export const HERO_DEMO_STATES = [
  {
    id: "ats",
    label: "ATS Scan",
    score: 94,
    scoreLabel: "Taleo & Workday Compliant",
    suggestionTitle: "Section Formatting Risk Detected",
    suggestionText: "2-column table in Experience section may confuse Taleo parser. Replace with standard flex bullets.",
    status: "Pass (94%)"
  },
  {
    id: "projects",
    label: "Project Depth",
    score: 88,
    scoreLabel: "STAR Impact Verified",
    suggestionTitle: "Quantified Impact Missing",
    suggestionText: "Retail Sales Insight Dashboard bullet lacks latency reduction % and user throughput metrics.",
    status: "Strong (88%)"
  },
  {
    id: "skills",
    label: "Skill DNA",
    score: 96,
    scoreLabel: "Keyword Coverage High",
    suggestionTitle: "Target Stack Match",
    suggestionText: "Matched 14/15 priority keywords for Data Analyst roles including Python, SQL, and Power BI.",
    status: "Optimal (96%)"
  }
];

/* ── 2. INTERACTIVE ANALYSIS DEMO TABS ── */
export const ANALYSIS_TABS = [
  { id: "overview", label: "Overview" },
  { id: "ats", label: "ATS Health" },
  { id: "projects", label: "Project Intelligence" },
  { id: "skills", label: "Skill DNA" },
  { id: "keywords", label: "Keywords" },
  { id: "recruiter", label: "Recruiter View" }
];

/* ── 3. RESUME TEMPLATES (6 AUTHENTIC TEMPLATES) ── */
export const RESUME_TEMPLATES: TemplateItem[] = [
  {
    id: "minimal-ats",
    name: "ATS Minimal Classic",
    category: "minimal",
    categoryLabel: "ATS Minimal",
    atsBadge: "100% Parser Compliant",
    pageCount: 1,
    previewUrl: "/images/templates/minimal-ats.webp",
    description: "Single-column linear hierarchy designed specifically for enterprise Taleo, Workday, and Greenhouse scanners.",
    accentColor: "#000000"
  },
  {
    name: "Modern Executive Slate",
    id: "modern-exec",
    category: "executive",
    categoryLabel: "Executive",
    atsBadge: "28-Point ATS Verified",
    pageCount: 2,
    previewUrl: "/images/templates/modern-exec.webp",
    description: "Sophisticated dark header with structured achievement metrics built for Senior Directors and Tech Leads.",
    accentColor: "#961D3B"
  },
  {
    name: "Tech Stack Architect",
    id: "tech-architect",
    category: "tech",
    categoryLabel: "Technology",
    atsBadge: "STAR Bullet Optimized",
    pageCount: 1,
    previewUrl: "/images/templates/tech-architect.webp",
    description: "Highlights technical stack tags, GitHub repositories, and quantified system architecture impact.",
    accentColor: "#B42D50"
  },
  {
    name: "Graduate Career Launch",
    id: "student-launch",
    category: "student",
    categoryLabel: "Student & Grad",
    atsBadge: "Academic & Project Focus",
    pageCount: 1,
    previewUrl: "/images/templates/student-launch.webp",
    description: "Puts coursework, capstone projects, hackathons, and foundational skills upfront for entry-level candidates.",
    accentColor: "#000000"
  },
  {
    name: "Clean Professional Serif",
    id: "clean-serif",
    category: "modern",
    categoryLabel: "Modern Professional",
    atsBadge: "Recruiter Approved",
    pageCount: 1,
    previewUrl: "/images/templates/clean-serif.webp",
    description: "Balanced typography with subtle burgundy section dividers, perfect for corporate and consulting roles.",
    accentColor: "#961D3B"
  },
  {
    name: "Data & Analytics Focus",
    id: "data-focus",
    category: "tech",
    categoryLabel: "Technology",
    atsBadge: "100% Parser Compliant",
    pageCount: 1,
    previewUrl: "/images/templates/data-focus.webp",
    description: "Designed for Data Scientists and Analysts to showcase tools, SQL queries, and data visualization dashboards.",
    accentColor: "#B42D50"
  }
];

/* ── 4. WORKSPACE MODULES (7 CONNECTED WORKSPACES) ── */
export const CAREER_OS_MODULES: CareerModuleItem[] = [
  {
    id: "resume-forge",
    title: "Resume Forge",
    tagline: "Universal ATS Builder",
    description: "Build a polished, well-structured resume with guided content suggestions and instant section formatting for any career path.",
    icon: FileText,
    href: "/resume-ai",
    badge: "Core Workspace"
  },
  {
    id: "resume-intelligence",
    title: "Resume Intelligence",
    tagline: "Evidence-Based AI Audit",
    description: "Deep multi-category analysis identifying ATS risks, missing STAR metrics, and recruiter evaluation scores across all domains.",
    icon: ShieldCheck,
    href: "/resume-ai",
    badge: "Full Audit"
  },
  {
    id: "interview-arena",
    title: "Interview Arena",
    tagline: "Interactive Practice",
    description: "Practise domain-specific technical, case study, and STAR behavioral questions with real-time answer structure feedback.",
    icon: Cpu,
    href: "/features/interview-arena",
    badge: "Multi-Track Arena"
  },
  {
    id: "growth-path",
    title: "Growth Path",
    tagline: "Targeted Upskilling",
    description: "Turn skill gaps into a structured learning roadmap powered by curated domain courses and credential pathways.",
    icon: GraduationCap,
    href: "/career-path",
    badge: "Skill Sequence"
  },
  {
    id: "career-radar",
    title: "Career Radar",
    tagline: "Multi-Direction Trajectory",
    description: "Explore Primary, Alternative, Adjacent, and Career Switch paths with promotion timelines and benchmark compensation.",
    icon: Compass,
    href: "/career-path",
    badge: "Multi-Direction"
  },
  {
    id: "job-matches",
    title: "Job Matches",
    tagline: "Semantic Opportunity Radar",
    description: "Compare live job listings across all industries against your verified skills, experience, and role preferences.",
    icon: Briefcase,
    href: "/global-jobs",
    badge: "Live Listings"
  },
  {
    id: "helix-ai",
    title: "Helix AI Assistant",
    tagline: "Contextual Career Co-Pilot",
    description: "Ask questions, refine bullet points, and receive contextual guidance throughout your application journey.",
    icon: Bot,
    href: "/resume-ai",
    badge: "Neural Engine v3"
  }
];

/* ── 5. USER PERSONAS ── */
export const USER_PERSONAS: PersonaItem[] = [
  {
    id: "student",
    title: "Students & Diplomas",
    tag: "Internships & Campus Hiring",
    description: "Turn college coursework, academic projects, certifications, and campus activities into a structured, high-impact resume.",
    keyBenefit: "Highlights academic projects, domain coursework & foundational skill stack",
    ctaText: "Build Student Resume",
    href: "/resume-ai",
    avatarSeed: "student-alex"
  },
  {
    id: "graduate",
    title: "Fresh Graduates",
    tag: "All Degrees & Majors",
    description: "Translate degrees in Commerce, Arts, Science, Engineering, Law, or Design into concrete evidence that corporate ATS parsers and recruiters evaluate quickly.",
    keyBenefit: "Clears entry-level ATS filters & formats STAR bullet points",
    ctaText: "Start Graduate Resume",
    href: "/resume-ai",
    avatarSeed: "grad-priya"
  },
  {
    id: "professional",
    title: "Experienced Professionals",
    tag: "Mid-Career Growth",
    description: "Clarify achievements, quantify business metric impact, and tailor experience to senior individual contributor or management tracks.",
    keyBenefit: "Quantifies business impact, efficiency gains & revenue/scale metrics",
    ctaText: "Optimize Experienced Resume",
    href: "/resume-ai",
    avatarSeed: "prof-marcus"
  },
  {
    id: "switcher",
    title: "Career Switchers",
    tag: "Role & Domain Pivot",
    description: "Reframe transferable skills, highlight relevant projects, and bridge experience gaps to connect your past work to a brand new career path.",
    keyBenefit: "Highlights skill DNA alignment & transferable competencies",
    ctaText: "Tailor Career Switch",
    href: "/resume-ai",
    avatarSeed: "switch-rose"
  }
];

/* ── 6. REALISTIC OUTCOMES / TESTIMONIALS DATA ── */
export const OUTCOMES_DATA: TestimonialItem[] = [
  {
    id: "1",
    name: "Aarav Menon",
    role: "Financial Analyst (B.Com)",
    company: "Landed @ Deloitte Advisory",
    atsScoreJump: "58% → 94%",
    quote: "Hirevix. recognized my financial modeling, Excel VBA, and auditing competencies instead of treating my resume like an engineering applicant. Shortlisted in 2 weeks.",
    verified: true
  },
  {
    id: "2",
    name: "Sophia Chen",
    role: "Product & UX Designer",
    company: "Landed @ Fintech Scaleup",
    atsScoreJump: "68% → 98%",
    quote: "The STAR bullet rewriter and portfolio proofing helped me translate case studies into quantified user retention and conversion metrics.",
    verified: true
  },
  {
    id: "3",
    name: "Vikram Malhotra",
    role: "Full-Stack Engineer",
    company: "Landed @ Enterprise SaaS",
    atsScoreJump: "64% → 95%",
    quote: "The 28-point parser audit fixed formatting traps that Taleo and Workday were silently dropping. Received multiple callback rounds.",
    verified: true
  }
];

/* ── 7. FAQ DATA (10 CONCISE, FACTUAL QUESTIONS) ── */
export const FAQ_DATA: FAQItem[] = [
  {
    question: "Is Hirevix. only a resume builder?",
    answer: "No. Hirevix. is a full AI Career Operating System. In addition to building ATS-friendly resumes, it analyzes section quality with Hirevix. AI, simulates Taleo/Workday parsers, runs mock interview practice, maps 5-year career roadmaps, and ranks live job matches."
  },
  {
    question: "Can I upload my existing resume?",
    answer: "Yes. You can upload any PDF or DOCX resume. Hirevix.'s multi-stage parser extracts your contact details, work experience, projects, education, and technical skills automatically."
  },
  {
    question: "Does Hirevix. guarantee ATS approval or job interviews?",
    answer: "No. Hirevix. cannot guarantee interviews or ATS approval. It helps identify formatting risks, missing keywords, unquantified bullets, and structure issues to improve application clarity and relevance."
  },
  {
    question: "Will Hirevix. invent fake experience or skills on my resume?",
    answer: "No. Hirevix. enforces a strict evidence-backed AI policy. It only optimizes and reframes information present in your uploaded content or explicitly provided by you."
  },
  {
    question: "Can I tailor my resume to a specific job description?",
    answer: "Yes. You can paste any target job description. Hirevix. compares required skills, preferred qualifications, and keyword density against your resume to generate a tailored match report."
  },
  {
    question: "Is Hirevix. suitable for students and fresh graduates?",
    answer: "Yes. Hirevix. includes student-focused templates and guidance tailored for capstone projects, academic coursework, hackathons, and entry-level internship applications."
  },
  {
    question: "Which file formats are supported for download?",
    answer: "You can download your completed resume as an ATS-tested PDF or copy clean text directly into application forms."
  },
  {
    question: "How is my uploaded resume data handled and protected?",
    answer: "Your resumes are stored securely using encrypted storage and account privacy controls. You can delete your uploaded files and generated reports at any time."
  },
  {
    question: "Is Hirevix. free to use?",
    answer: "Yes. Hirevix. offers a free tier that includes 10-category ATS resume audits, section scoring, template previews, and basic recommendations."
  },
  {
    question: "What is included in the Pro plan?",
    answer: "The Pro plan (₹99 / month) unlocks unlimited AI STAR bullet rewrites, interactive mock interview arenas, 5-year career trajectory forecasts, and live job semantic matching."
  }
];
