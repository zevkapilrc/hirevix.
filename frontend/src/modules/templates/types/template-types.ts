/**
 * Unified Resume Data Model & Template Engine Types - HYREVIX V4.0
 * Fully normalized, data-driven, ATS-compliant structure.
 */

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  profileImage?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description?: string;
  achievements: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
  honors?: string[];
}

export interface SkillCategoryMap {
  technical: string[];
  soft: string[];
  tools: string[];
  languages: string[];
  frameworks: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  github?: string;
  achievements: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url?: string;
}

export interface TrainingItem {
  id: string;
  name: string;
  institution: string;
  date?: string;
  description?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface VolunteerItem {
  id: string;
  role: string;
  organization: string;
  date?: string;
  description?: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  company: string;
  contact?: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  content: string;
  items?: string[];
}

/** Canonical Unified Resume Data */
export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  objective?: string;
  experience: WorkExperience[];
  education: Education[];
  skills: SkillCategoryMap;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  publications?: PublicationItem[];
  languages?: string[];
  training?: TrainingItem[];
  awards?: AwardItem[];
  volunteer?: VolunteerItem[];
  references?: ReferenceItem[];
  customSections?: CustomSectionItem[];
  preferences?: Record<string, any>;
}

/** Theme Palette */
export interface TemplateTheme {
  id: string;
  name: string;
  primary: string;
  dark: string;
  light: string;
  text: string;
  textSecondary: string;
  surface: string;
  border: string;
}

export type TemplateFont =
  | "Inter"
  | "Rubik"
  | "Lato"
  | "Roboto"
  | "Open Sans"
  | "Plus Jakarta Sans"
  | "Bitter"
  | "PT Serif"
  | "Merriweather"
  | "Georgia"
  | "Times New Roman"
  | "Source Serif"
  | "Geist"
  | "Outfit"
  | "DM Sans"
  | "Space Grotesk"
  | "Sora";

export const TEMPLATE_FONTS: { id: TemplateFont; name: string; category: "Sans-Serif" | "Serif" | "Monospace" }[] = [
  { id: "Inter", name: "Inter (Modern Sans)", category: "Sans-Serif" },
  { id: "Rubik", name: "Rubik (Geometric Sans)", category: "Sans-Serif" },
  { id: "Lato", name: "Lato (Warm Sans)", category: "Sans-Serif" },
  { id: "Roboto", name: "Roboto (Clean Sans)", category: "Sans-Serif" },
  { id: "Open Sans", name: "Open Sans (Neutral)", category: "Sans-Serif" },
  { id: "Plus Jakarta Sans", name: "Plus Jakarta Sans", category: "Sans-Serif" },
  { id: "DM Sans", name: "DM Sans (Clean Interface)", category: "Sans-Serif" },
  { id: "Sora", name: "Sora (Display Sans)", category: "Sans-Serif" },
  { id: "Outfit", name: "Outfit (Brand Sans)", category: "Sans-Serif" },
  { id: "Geist", name: "Geist (Technical)", category: "Sans-Serif" },
  { id: "Bitter", name: "Bitter (Slab Serif)", category: "Serif" },
  { id: "PT Serif", name: "PT Serif (Editorial)", category: "Serif" },
  { id: "Merriweather", name: "Merriweather (Editorial Serif)", category: "Serif" },
  { id: "Georgia", name: "Georgia (Classic Serif)", category: "Serif" },
  { id: "Source Serif", name: "Source Serif", category: "Serif" },
  { id: "Times New Roman", name: "Times New Roman (Academic)", category: "Serif" },
  { id: "Space Grotesk", name: "Space Grotesk (Technical)", category: "Monospace" },
];

export type TemplateSpacing = "compact" | "normal" | "relaxed";
export type PageMargins = "narrow" | "balanced" | "wide";
export type FontSizeScale = "small" | "medium" | "standard" | "large";
export type LineHeightScale = "condensed" | "normal" | "spacious";
export type ColumnLayoutVariant = "single" | "two-col-left" | "two-col-balanced" | "two-col-right";
export type HeadingCaseVariant = "uppercase" | "titlecase";
export type DividerStyleVariant = "left-bar" | "accent" | "subtle" | "solid" | "none";
export type SkillsStyleVariant = "underline" | "pills" | "compact";
export type LanguageStyleVariant = "bars" | "dots" | "text";
export type HeaderAlignVariant = "left" | "center";
export type ColumnRatioVariant = "60-40" | "65-35" | "70-30";
export type BackgroundPatternId =
  | "plain"
  | "subtle-dots"
  | "grid"
  | "diagonal"
  | "geometric"
  | "header-tint"
  | "sidebar-tint"
  | "soft-gradient"
  | "clean-border"
  | "architectural"
  | "tech-matrix"
  | "executive-band"
  | "linen"
  | "blueprint"
  | "corporate-waves"
  | "minimal-accent"
  | "blue-circuit"
  | "blue-brackets"
  | "blue-chevrons"
  | "rainbow-stripes"
  | "cream-tint"
  | "aurora-ribbon"
  | "terrazzo"
  | "silk-mesh"
  | "bauhaus-geo"
  | "prism-arcs"
  | "botanical-line"
  | "glass-facets";

export interface DesignSystemSettings {
  margins: PageMargins;
  sectionSpacing: TemplateSpacing;
  fontSize: FontSizeScale;
  lineHeight: LineHeightScale;
  columnLayout: ColumnLayoutVariant;
  customColor?: string;
  backgroundPattern: BackgroundPatternId;
  showWatermark: boolean;
  signatureUrl?: string;
  signatureType: "none" | "drawn" | "typed" | "uploaded";
}

export type SectionId =
  | "personalInfo"
  | "summary"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "certifications"
  | "achievements"
  | "languages"
  | "volunteer"
  | "publications"
  | "customSections";

export interface TemplateConfig {
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  showPhoto: boolean;
  sectionOrder: SectionId[];
}

export type TemplateCategory = "all" | "ats" | "modern" | "executive" | "tech" | "creative";
export type ExperienceLevelFilter = "all" | "student" | "entry" | "mid" | "senior" | "executive";

export interface TemplateMetadata {
  id: string;
  name: string;
  category: "ats" | "modern" | "executive" | "tech" | "creative" | string;
  categoryLabel: string;
  categories?: string[];
  tags?: string[];
  atsScore: number;
  rating: number;
  uses: number;
  isPremium: boolean;
  pageCount: "One Page" | "Two Page" | string;
  layoutType: string;
  recommendedFor: string;
  industry: string;
  aiMatchReason: string;
  supportedThemes: string[];
  defaultTheme: string;
  supportsPhoto: boolean;
  supportsSidebar: boolean;
  tagline: string;
  previewImage?: string;
}

/** Default Realistic Canonical Data Fixture */
export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Alex Morgan",
    professionalTitle: "Senior Product Engineer",
    email: "alex.morgan@hyrevix.ai",
    phone: "+1 (555) 234-8901",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/alex-morgan",
    github: "github.com/alexmorgan-dev",
    portfolio: "alexmorgan.tech",
    profileImage: "/images/avatars/default-candidate.png",
  },
  summary:
    "Product-focused Senior Software Engineer with 6+ years of experience architecting high-throughput distributed microservices, low-latency APIs, and AI-enabled product workflows. Proven track record improving query latency by 45%, delivering +35% revenue growth on core checkout flows, and mentoring 8-engineer cross-functional squads.",
  objective:
    "Seeking a Staff / Principal Product Engineering role to build scalable, AI-integrated platforms delivering measurable business impact.",
  experience: [
    {
      id: "exp-1",
      company: "ScaleFlow Systems",
      position: "Senior Product Engineer - Platform & AI",
      location: "Bengaluru, India",
      startDate: "2022",
      endDate: "Present",
      current: true,
      description: "Led backend architecture and AI retrieval pipeline for real-time document search serving 600K+ monthly active users.",
      achievements: [
        "Architected async FastAPI microservices handling 12,000+ RPS with sub-40ms p99 latency.",
        "Engineered hybrid RAG vector search with Milvus & Redis caching, increasing retrieval relevance by 38%.",
        "Mentored 6 junior/mid engineers and established standardized CI/CD quality gates across 4 platform squads."
      ],
      technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "AWS", "Redis"]
    },
    {
      id: "exp-2",
      company: "DataVantage Labs",
      position: "Full Stack Engineer",
      location: "San Jose, CA (Remote)",
      startDate: "2020",
      endDate: "2022",
      current: false,
      description: "Built scalable analytics dashboards and customer data pipelines using Next.js and Go microservices.",
      achievements: [
        "Redesigned customer analytics queries reducing database CPU load by 52% through PostgreSQL composite indexing.",
        "Integrated Stripe & Cashfree billing infrastructure processing $4.2M in annual recurring subscription revenue.",
        "Built responsive UI component library adopting design token architecture across 14 product surfaces."
      ],
      technologies: ["Go", "Next.js", "Node.js", "PostgreSQL", "Kafka", "TailwindCSS"]
    },
    {
      id: "exp-3",
      company: "Apex Global Technologies",
      position: "Software Engineer",
      location: "Bengaluru, India",
      startDate: "2018",
      endDate: "2020",
      current: false,
      description: "Engineered high-concurrency event ingestion services and client-facing SDKs.",
      achievements: [
        "Developed event streaming pipeline ingesting 80M daily events with 99.98% service uptime.",
        "Spearheaded automated testing initiative raising unit & integration test coverage from 44% to 89%."
      ],
      technologies: ["Java", "Spring Boot", "Kafka", "Redis", "MySQL"]
    },
    {
      id: "exp-4",
      company: "InnovateX Solutions",
      position: "Associate Software Engineer",
      location: "Pune, India",
      startDate: "2017",
      endDate: "2018",
      current: false,
      description: "Collaborated on core payment processing modules and RESTful customer API integration.",
      achievements: [
        "Reduced checkout cart drop-offs by 18% via streamlined checkout microservice.",
        "Automated reconciliation jobs cutting manual reporting time by 15 hours per week."
      ],
      technologies: ["Python", "Django", "PostgreSQL", "JavaScript"]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "National Institute of Technology (NIT)",
      degree: "B.Tech in Computer Science and Engineering",
      field: "Computer Science",
      location: "Surathkal, India",
      startDate: "2013",
      endDate: "2017",
      grade: "8.9 / 10 CGPA",
      honors: ["Dean's Merit Scholar", "1st Prize, National Inter-College Hackathon"]
    },
    {
      id: "edu-2",
      institution: "Stanford Center for Professional Development",
      degree: "Graduate Certificate in Artificial Intelligence",
      field: "Machine Learning & AI",
      location: "Online / Stanford, CA",
      startDate: "2021",
      endDate: "2022",
      grade: "Distinction"
    }
  ],
  skills: {
    technical: ["System Design", "Distributed Systems", "REST / GraphQL APIs", "Microservices", "Vector Search (RAG)"],
    frameworks: ["React", "Next.js", "FastAPI", "Node.js", "PyTorch", "Tailwind CSS"],
    tools: ["Docker", "Kubernetes", "AWS (ECS/S3/RDS)", "Git", "GitHub Actions", "PostgreSQL", "Redis"],
    languages: ["TypeScript", "Python", "Go", "SQL", "JavaScript", "Java"],
    soft: ["Technical Leadership", "Agile / Scrum", "Architecture Review", "Cross-functional Mentorship"]
  },
  projects: [
    {
      id: "proj-1",
      name: "Hyrevix Resume Intelligence Engine",
      description: "High-throughput resume parser and semantic ATS scoring pipeline built with Python and Next.js.",
      technologies: ["FastAPI", "Next.js", "TypeScript", "TailwindCSS", "PDF-Parse"],
      url: "https://hyrevix.ai",
      github: "https://github.com/hirevix/intelligence-engine",
      achievements: [
        "Parsed 20,000+ resumes with 99.2% extraction accuracy across PDF/DOCX layouts.",
        "Implemented real-time STAR metric auditor calculating quantifiable impact indicators."
      ]
    },
    {
      id: "proj-2",
      name: "VectorFlow LLM Gateway",
      description: "Lightweight LLM proxy layer with intelligent rate limiting, model routing, and token cost analytics.",
      technologies: ["Python", "Redis", "OpenAI API", "Docker", "Prometheus"],
      url: "https://vectorflow.dev",
      github: "https://github.com/alexmorgan-dev/vectorflow",
      achievements: [
        "Reduced multi-tenant LLM inference costs by 31% via semantic prompt caching."
      ]
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect - Associate",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialUrl: "https://aws.amazon.com/verification"
    },
    {
      id: "cert-2",
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2022",
      credentialUrl: "https://coursera.org/verify"
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "35% Revenue Lift via Core Checkout Optimization",
      description: "Re-architected user purchasing flow reducing checkout friction and increasing conversion.",
      date: "2023"
    },
    {
      id: "ach-2",
      title: "Reduced p99 Processing Latency by 40%",
      description: "Overhauled document vector retrieval pipelines using hybrid caching and indexing.",
      date: "2023"
    },
    {
      id: "ach-3",
      title: "1st Place - National Engineering Hackathon",
      description: "Built multi-agent autonomous task orchestrator within 36 hours evaluated by industry executives.",
      date: "2022"
    }
  ],
  training: [
    {
      id: "train-1",
      name: "Advanced Distributed Systems & High Concurrency",
      institution: "MIT Professional Education",
      date: "2023"
    },
    {
      id: "train-2",
      name: "Production LLM Engineering & Agentic Workflows",
      institution: "DeepLearning.AI",
      date: "2023"
    }
  ],
  languages: ["English (Fluent / Bilingual)", "Tamil (Native)", "Hindi (Professional Working)"]
};

/** Predefined Curated Theme Palettes (14 Professional ATS Colors) */
export const TEMPLATE_THEMES: Record<string, TemplateTheme> = {
  // 01. Deep Plum (HYREVIX Signature)
  cobalt: {
    id: "cobalt",
    name: "Deep Plum",
    primary: "#102844",
    dark: "#0B1D33",
    light: "#EEE9E0",
    text: "#1B1535",
    textSecondary: "#6B6585",
    surface: "#FFFCF7",
    border: "#E7E3F5",
  },
  // 02. Midnight Navy (Executive Classic)
  navy: {
    id: "navy",
    name: "Midnight Navy",
    primary: "#0F172A",
    dark: "#0B1220",
    light: "#E7E3F5",
    text: "#0F172A",
    textSecondary: "#475569",
    surface: "#FFFFFF",
    border: "#E7E3F5",
  },
  // 03. Burgundy
  burgundy: {
    id: "burgundy",
    name: "Burgundy",
    primary: "#7A1C38",
    dark: "#0B1D33",
    light: "#EEE9E0",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#E7E3F5",
  },
  // 03. Royal Blue
  "royal-blue": {
    id: "royal-blue",
    name: "Royal Blue",
    primary: "#1D4ED8",
    dark: "#1E40AF",
    light: "#EFF6FF",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#DBEAFE",
  },
  // 04. Teal
  teal: {
    id: "teal",
    name: "Teal",
    primary: "#0F766E",
    dark: "#115E59",
    light: "#F0FDFA",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#CCFBF1",
  },
  // 05. Emerald
  emerald: {
    id: "emerald",
    name: "Emerald",
    primary: "#10B981",
    dark: "#065F46",
    light: "#ECFDF5",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#D1FAE5",
  },
  // 06. Forest Green
  "forest-green": {
    id: "forest-green",
    name: "Forest Green",
    primary: "#166534",
    dark: "#14532D",
    light: "#F0FDF4",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#DCFCE7",
  },
  // 07. Indigo
  indigo: {
    id: "indigo",
    name: "Indigo",
    primary: "#4338CA",
    dark: "#3730A3",
    light: "#EEF2FF",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#E0E7FF",
  },
  // 08. Purple
  purple: {
    id: "purple",
    name: "Purple",
    primary: "#7E22CE",
    dark: "#6B21A8",
    light: "#FAF5FF",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#F3E8FF",
  },
  // 09. Crimson
  crimson: {
    id: "crimson",
    name: "Crimson",
    primary: "#DC2626",
    dark: "#9F1239",
    light: "#FFF1F2",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#FFE4E6",
  },
  // 10. Orange
  orange: {
    id: "orange",
    name: "Orange",
    primary: "#C2410C",
    dark: "#9A3412",
    light: "#FFF7ED",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#FFEDD5",
  },
  // 11. Brown
  brown: {
    id: "brown",
    name: "Brown",
    primary: "#78350F",
    dark: "#451A03",
    light: "#FDF8F6",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#EFEBE9",
  },
  // 12. Slate
  slate: {
    id: "slate",
    name: "Slate",
    primary: "#475569",
    dark: "#334155",
    light: "#F8FAFC",
    text: "#171717",
    textSecondary: "#51607A",
    surface: "#FFFFFF",
    border: "#E7E3F5",
  },
  // 13. Charcoal
  charcoal: {
    id: "charcoal",
    name: "Charcoal",
    primary: "#262626",
    dark: "#171717",
    light: "#F5F5F5",
    text: "#171717",
    textSecondary: "#525252",
    surface: "#FFFFFF",
    border: "#E5E5E5",
  },
  // 14. Black
  black: {
    id: "black",
    name: "Black",
    primary: "#0A0A0A",
    dark: "#000000",
    light: "#F4F4F5",
    text: "#171717",
    textSecondary: "#5F5F5F",
    surface: "#FFFFFF",
    border: "#E4E4E7",
  },
};

// Aliases for backward compatibility
TEMPLATE_THEMES.blue = TEMPLATE_THEMES["royal-blue"];
TEMPLATE_THEMES.forest = TEMPLATE_THEMES["forest-green"];
TEMPLATE_THEMES.violet = TEMPLATE_THEMES.purple;
TEMPLATE_THEMES.midnight = TEMPLATE_THEMES.black;
TEMPLATE_THEMES.ocean = TEMPLATE_THEMES.navy;
TEMPLATE_THEMES.corporate = TEMPLATE_THEMES.navy;
TEMPLATE_THEMES.electric = TEMPLATE_THEMES.cobalt;

/**
 * The 15 canonical colors user can choose in the resume builder:
 * Electric Cobalt · Midnight Navy · Burgundy · Royal Blue · Teal · Emerald · Forest Green · Indigo · Purple · Crimson · Orange · Brown · Slate · Charcoal · Black
 */
export const RESUME_BUILDER_THEMES: TemplateTheme[] = [
  TEMPLATE_THEMES.cobalt,
  TEMPLATE_THEMES.navy,
  TEMPLATE_THEMES.burgundy,
  TEMPLATE_THEMES["royal-blue"],
  TEMPLATE_THEMES.teal,
  TEMPLATE_THEMES.emerald,
  TEMPLATE_THEMES["forest-green"],
  TEMPLATE_THEMES.indigo,
  TEMPLATE_THEMES.purple,
  TEMPLATE_THEMES.crimson,
  TEMPLATE_THEMES.orange,
  TEMPLATE_THEMES.brown,
  TEMPLATE_THEMES.slate,
  TEMPLATE_THEMES.charcoal,
  TEMPLATE_THEMES.black,
];
