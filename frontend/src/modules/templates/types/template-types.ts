/**
 * Unified Resume Data Model & Template Engine Types - Hirevix. V4.0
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

export type FontWeightNumber = 300 | 400 | 500 | 600 | 700 | 800;

export type TemplateFont =
  // Category A â€” Modern Professional
  | "Inter"
  | "Manrope"
  | "Roboto"
  | "Open Sans"
  | "Lato"
  | "Montserrat"
  | "Source Sans 3"
  | "DM Sans"
  | "Plus Jakarta Sans"
  | "Work Sans"
  | "Nunito Sans"
  | "IBM Plex Sans"
  | "Public Sans"
  | "Noto Sans"
  | "Figtree"
  // Category B â€” Executive & Corporate
  | "Arial"
  | "Helvetica"
  | "Aptos"
  | "Calibri"
  | "Libre Franklin"
  | "Karla"
  | "Assistant"
  | "PT Sans"
  // Category C â€” Elegant & Editorial
  | "Playfair Display"
  | "Lora"
  | "Merriweather"
  | "Cormorant Garamond"
  | "Libre Baskerville"
  | "EB Garamond"
  | "Spectral"
  | "Crimson Pro"
  | "DM Serif Display"
  | "Source Serif 4"
  | "Source Serif" // legacy alias
  // Category D â€” Classic Serif
  | "Georgia"
  | "Garamond"
  | "Times New Roman"
  | "Noto Serif"
  | "PT Serif"
  | "Bitter"
  | "Vollkorn"
  | "Literata"
  | "Charter"
  // Category E â€” Technical & Modern
  | "Space Grotesk"
  | "Space Mono"
  | "IBM Plex Mono"
  | "JetBrains Mono"
  | "Roboto Mono"
  | "Fira Sans"
  | "Fira Mono"
  | "Geist"
  | "Geist Mono"
  | "Ubuntu"
  | "Exo 2"
  // Category F â€” Minimal & Clean
  | "Urbanist"
  | "Outfit"
  | "Onest"
  | "Sora"
  | "Rubik"
  | "Mulish"
  | "Cabin"
  | "Albert Sans";

export const TEMPLATE_FONTS: { id: TemplateFont; name: string; category: "Sans-Serif" | "Serif" | "Monospace" }[] = [
  { id: "Inter", name: "Inter (Modern Sans)", category: "Sans-Serif" },
  { id: "Manrope", name: "Manrope (Geometric Sans)", category: "Sans-Serif" },
  { id: "Roboto", name: "Roboto (Clean Sans)", category: "Sans-Serif" },
  { id: "Open Sans", name: "Open Sans (Neutral)", category: "Sans-Serif" },
  { id: "Lato", name: "Lato (Warm Sans)", category: "Sans-Serif" },
  { id: "Montserrat", name: "Montserrat (Display Sans)", category: "Sans-Serif" },
  { id: "Source Sans 3", name: "Source Sans 3 (Corporate)", category: "Sans-Serif" },
  { id: "DM Sans", name: "DM Sans (Clean Interface)", category: "Sans-Serif" },
  { id: "Plus Jakarta Sans", name: "Plus Jakarta Sans", category: "Sans-Serif" },
  { id: "IBM Plex Sans", name: "IBM Plex Sans", category: "Sans-Serif" },
  { id: "Work Sans", name: "Work Sans", category: "Sans-Serif" },
  { id: "Figtree", name: "Figtree", category: "Sans-Serif" },
  { id: "Arial", name: "Arial (ATS Standard)", category: "Sans-Serif" },
  { id: "Geist", name: "Geist (Technical)", category: "Sans-Serif" },
  { id: "Space Grotesk", name: "Space Grotesk (Technical)", category: "Sans-Serif" },
  { id: "Sora", name: "Sora (Brand Sans)", category: "Sans-Serif" },
  { id: "Outfit", name: "Outfit (Minimal Sans)", category: "Sans-Serif" },
  { id: "Urbanist", name: "Urbanist (Minimal)", category: "Sans-Serif" },
  { id: "Rubik", name: "Rubik (Geometric Sans)", category: "Sans-Serif" },
  { id: "Playfair Display", name: "Playfair Display (Editorial)", category: "Serif" },
  { id: "Lora", name: "Lora (Calligraphic Serif)", category: "Serif" },
  { id: "Merriweather", name: "Merriweather (Editorial Serif)", category: "Serif" },
  { id: "Cormorant Garamond", name: "Cormorant Garamond (Luxury)", category: "Serif" },
  { id: "Libre Baskerville", name: "Libre Baskerville", category: "Serif" },
  { id: "EB Garamond", name: "EB Garamond", category: "Serif" },
  { id: "Source Serif 4", name: "Source Serif 4", category: "Serif" },
  { id: "Bitter", name: "Bitter (Slab Serif)", category: "Serif" },
  { id: "PT Serif", name: "PT Serif (Editorial)", category: "Serif" },
  { id: "Georgia", name: "Georgia (Classic Serif)", category: "Serif" },
  { id: "Times New Roman", name: "Times New Roman (Academic)", category: "Serif" },
  { id: "JetBrains Mono", name: "JetBrains Mono", category: "Monospace" },
  { id: "Geist Mono", name: "Geist Mono", category: "Monospace" },
];

export type TypographyMode = "global" | "advanced";

export type TypographyElementKey =
  | "nameHeader"
  | "headline"
  | "sectionHeading"
  | "body"
  | "jobTitle"
  | "companyName"
  | "skills"
  | "contact"
  | "dates";

export interface ElementTypographyConfig {
  fontFamily?: TemplateFont;
  fontWeight?: FontWeightNumber;
  /** Offset in px relative to template default (-2 to +4) */
  sizeOffsetPx?: number;
  lineHeight?: number;
  letterSpacing?: "tight" | "normal" | "wide";
  textTransform?: "none" | "uppercase" | "capitalize";
  color?: string;
}

export type AdvancedTypographyMap = Partial<Record<TypographyElementKey, ElementTypographyConfig>>;

export interface TypographyPreset {
  id: string;
  name: string;
  headingFont: TemplateFont;
  sectionHeadingFont: TemplateFont;
  bodyFont: TemplateFont;
  metaFont: TemplateFont;
  headingWeight: FontWeightNumber;
  bodyWeight: FontWeightNumber;
  fontSize: FontSizeScale;
  lineHeightLevel: number;
  letterSpacing: "tight" | "normal" | "wide";
  headingCase: HeadingCaseVariant;
  description: string;
}

export type ATSClassification = "ats_first" | "ats_conscious_visual" | "creative_visual";
export type ATSValidationStatus =
  | "ats_validated"
  | "ats_compatible_with_limitations"
  | "visual_unvalidated";

export interface TemplateATSValidationSummary {
  parsingCompatibilityScore: number;
  contactExtracted: boolean;
  headingsExtracted: boolean;
  readingOrderValid: boolean;
  zeroOverlapClip: boolean;
  multiPageSafe: boolean;
  extractedWordCount?: number;
  verifiedAt?: string;
  notes?: string;
}

export interface CanvasFreeElement {
  id: string;
  kind: "badge" | "callout" | "divider";
  text: string;
  accentColor?: string;
  bgColor?: string;
  sectionAnchor?: string;
  fontSizePx?: number;
}

export interface SectionFieldToggles {
  showTitle?: boolean;
  showDescription?: boolean;
  showBullets?: boolean;
  showDate?: boolean;
  showLocation?: boolean;
  showIcons?: boolean;
  showCompany?: boolean;
  showCompanyLink?: boolean;
  showDegree?: boolean;
  showGpa?: boolean;
  showCoursework?: boolean;
  showTechStack?: boolean;
  showLiveLink?: boolean;
  showRepoLink?: boolean;
  showCategoryNames?: boolean;
  showProficiency?: boolean;
  skillsLayout?: "chips" | "comma" | "list" | "bars";
  showIssuer?: boolean;
  showCredentialLink?: boolean;
  showAuthors?: boolean;
  showPublisher?: boolean;
  showLink?: boolean;
  showLevel?: boolean;
  languageStyle?: "text" | "dots" | "bars";
  interestsLayout?: "chips" | "list";
  showOrganization?: boolean;
  showEmail?: boolean;
  showPhone?: boolean;
  showLinks?: boolean;
  showPhoto?: boolean;
  photoShape?: "circle" | "rounded" | "square";
  showAvailableOnRequest?: boolean;
  showSubtitle?: boolean;
  // Legacy keys kept for backward compatibility
  title?: boolean;
  description?: boolean;
  icons?: boolean;
  date?: boolean;
  location?: boolean;
  proficiency?: boolean;
  slider?: boolean;
}

export interface CanvasSelection {
  kind: "section" | "element" | "photo" | "customBlock";
  id: string;
  label: string;
  sectionKey?: string;
  elementKey?: TypographyElementKey;
  entryIndex?: number;
  targetKind?: "section" | "entry" | "heading" | "language" | "description" | "photo" | "customBlock";
}

export interface CustomBackgroundConfig {
  pageBg?: string;
  sidebarBg?: string;
  headerBg?: string;
  sectionAccentBg?: string;
  borderColor?: string;
  dividerColor?: string;
  intensity?: number; // 20..100
  photoSizePx?: number; // 48..120
  sectionBackgrounds?: Record<string, string>;
}

export interface DesignPreset {
  id: string;
  name: string;
  headingFont: TemplateFont;
  bodyFont: TemplateFont;
  headingWeight: FontWeightNumber;
  accentColor: string;
  themeId: string;
  backgroundPattern: BackgroundPatternId;
  dividerStyle: DividerStyleVariant;
  headingCase: HeadingCaseVariant;
  atsSafeCompatible: boolean;
  description: string;
}

export type TemplateSpacing = "compact" | "normal" | "relaxed";
export type PageMargins = "narrow" | "balanced" | "wide";
export type FontSizeScale = "small" | "medium" | "standard" | "large";
export type DesignFontSizeStep = "XS" | "S" | "M" | "L" | "XL";
export type SignaturePosition = "left" | "center" | "right";
export type LineHeightScale = "condensed" | "normal" | "spacious";
export type ColumnLayoutVariant = "single" | "two-col-left" | "two-col-balanced" | "two-col-right";
export type HeadingCaseVariant = "uppercase" | "titlecase";
export type DividerStyleVariant = "left-bar" | "accent" | "subtle" | "solid" | "none";
export type SkillsStyleVariant = "underline" | "pills" | "compact";
export type LanguageStyleVariant = "bars" | "dots" | "pills" | "stars" | "text";
export type HeaderAlignVariant = "left" | "center" | "right";
export type ColumnRatioVariant = "60-40" | "65-35" | "70-30";
export type BackgroundPatternId =
  // Neutral & Paper Tints (Free + Editorial)
  | "plain"
  | "soft-ivory"
  | "off-white"
  | "light-grey"
  | "cool-grey"
  | "warm-beige"
  | "sandstone"
  | "minimal-header"
  | "academic-classic"
  | "executive-navy"
  | "slate-blue"
  // Curated Pro Backgrounds (17)
  | "charcoal-accent"
  | "deep-emerald"
  | "forest-green"
  | "midnight-blue"
  | "burgundy-accent"
  | "muted-teal"
  | "minimal-grid"
  | "subtle-geometric"
  | "elegant-editorial"
  | "professional-sidebar"
  | "executive-contrast"
  | "modern-corporate"
  | "technical-minimal"
  | "premium-monochrome"
  | "emerald-sidebar"
  | "ivory-ledger"
  | "slate-corner-frame";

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

export interface DesignSettings {
  marginLevel: number; // 1..9 -> 8..24mm
  marginMm: number; // 8..24mm
  sectionSpacing: number; // 1..7
  accentColor: string;
  fontFamily: TemplateFont;
  fontSizeStep: DesignFontSizeStep; // XS..XL
  bodyFontSizePt: number; // 9..12pt
  lineHeight: number; // 1.1..1.7
  columnLayout: ColumnLayoutVariant;
  backgroundPattern: BackgroundPatternId;
  atsSafeMode: boolean;
  signatureType: "none" | "drawn" | "typed" | "uploaded";
  signatureUrl?: string;
  signatureWidthPx: number;
  signaturePosition: SignaturePosition;
  showBranding: boolean;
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

export interface TemplateRenderPreset {
  baseRenderer:
    | "double-column"
    | "ivy-league"
    | "elegant"
    | "crest"
    | "single-column"
    | "polished"
    | "imprint"
    | "timeline"
    | "creative"
    | "stylish"
    | "modern"
    | "contemporary"
    | "timeline-logos"
    | "classic"
    | "high-performer";
  defaultFont: TemplateFont;
  columnLayout: ColumnLayoutVariant;
  columnRatio: ColumnRatioVariant;
  headingCase: HeadingCaseVariant;
  dividerStyle: DividerStyleVariant;
  skillsStyle: SkillsStyleVariant;
  languageStyle: LanguageStyleVariant;
  headerAlignment: HeaderAlignVariant;
  spacing: TemplateSpacing;
  backgroundPattern: BackgroundPatternId;
}

export interface TemplateMetadata {
  id: string;
  slug?: string;
  name: string;
  category: "ats" | "modern" | "executive" | "tech" | "creative" | string;
  categoryLabel: string;
  categories?: string[];
  tags?: string[];
  experienceLevel?: ExperienceLevelFilter | string;
  designStyle?: string;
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
  renderPreset?: TemplateRenderPreset;
  atsClassification?: ATSClassification;
  atsValidationStatus?: ATSValidationStatus;
  atsValidationSummary?: TemplateATSValidationSummary;
  supportedColumnLayouts?: ColumnLayoutVariant[];
  preferredLeftSections?: string[];
  preferredRightSections?: string[];
}

/** Default Realistic Canonical Data Fixture */
export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Elsa",
    professionalTitle: "Senior Product Engineer",
    email: "elsa@hirevix.ai",
    phone: "+1 (555) 234-8901",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/elsa",
    github: "github.com/elsa-dev",
    portfolio: "elsa.tech",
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
      name: "Hirevix Resume Intelligence Engine",
      description: "High-throughput resume parser and semantic ATS scoring pipeline built with Python and Next.js.",
      technologies: ["FastAPI", "Next.js", "TypeScript", "TailwindCSS", "PDF-Parse"],
      url: "https://hirevix.ai",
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
      github: "https://github.com/elsa-dev/vectorflow",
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
  // 01. Deep Plum (Hirevix. Signature)
  cobalt: {
    id: "cobalt",
    name: "Deep Plum",
    primary: "#000000",
    dark: "#242124",
    light: "#F1EFEC",
    text: "#242124",
    textSecondary: "#777777",
    surface: "#FFFCF7",
    border: "#E7E3F5",
  },
  // 02. Midnight Navy (Executive Classic)
  navy: {
    id: "navy",
    name: "Midnight Navy",
    primary: "#000000",
    dark: "#000000",
    light: "#E7E3F5",
    text: "#000000",
    textSecondary: "#242124",
    surface: "#FFFFFF",
    border: "#E7E3F5",
  },
  // 03. Burgundy
  burgundy: {
    id: "burgundy",
    name: "Burgundy",
    primary: "#7A1C38",
    dark: "#242124",
    light: "#F1EFEC",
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
    primary: "#242124",
    dark: "#242124",
    light: "#F8F7F5",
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
 * Electric Cobalt Â· Midnight Navy Â· Burgundy Â· Royal Blue Â· Teal Â· Emerald Â· Forest Green Â· Indigo Â· Purple Â· Crimson Â· Orange Â· Brown Â· Slate Â· Charcoal Â· Black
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
