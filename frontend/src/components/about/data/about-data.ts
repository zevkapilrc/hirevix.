import {
  FileText,
  Target,
  Globe,
  GraduationCap,
  Cpu,
  Brain,
  ShieldCheck,
  Zap,
  Sparkles,
  Lock,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Eye,
  TrendingUp,
  Compass,
  Briefcase,
  Workflow,
  Search,
  BookOpen,
  Award,
  Users,
  Building,
  GraduationCap as UniversityIcon,
  Shield,
  Activity,
  Terminal,
} from "lucide-react";

export interface SystemModule {
  id: string;
  name: string;
  badge: string;
  icon: any;
  href: string;
  tagline: string;
  description: string;
  input: string[];
  output: string[];
  ecosystemImpact: string;
  color: string;
}

export const SYSTEM_MODULES: SystemModule[] = [
  {
    id: "resume",
    name: "Resume Intelligence",
    badge: "Structural Auditing",
    icon: FileText,
    href: "/resume-ai",
    tagline: "Transforms static resume documents into verified, structured career data.",
    description: "Evaluates format integrity, bullet quantifiability, and ATS compliance across 10 deterministic categories.",
    input: ["Raw PDF / DOCX file", "Target Job Description (optional)", "Career history stream"],
    output: ["Extracted Skill DNA", "ATS Safety Score (0-100)", "STAR Impact Bullet Rewrites", "Section Evidence Scores"],
    ecosystemImpact: "Feeds verified experience and skill signals into Career Radar and Job Matching engines.",
    color: "#DC2626",
  },
  {
    id: "career-radar",
    name: "Career Radar",
    badge: "5-Year Trajectory",
    icon: Target,
    href: "/career-path",
    tagline: "Evaluates career readiness, market demand, and realistic promotion pathways.",
    description: "Projects seniority progression, salary benchmarks across countries, and viable lateral career branches.",
    input: ["Current verified skills", "Years of experience", "Domain & discipline signals"],
    output: ["Role Match Probability (%)", "5-Year Milestone Roadmap", "Salary Projection (LPA / USD)", "Skill Gap Hierarchy"],
    ecosystemImpact: "Defines the exact gap requirements passed to the Growth Path and Learning Hub.",
    color: "#F43F5E",
  },
  {
    id: "job-intelligence",
    name: "Job Intelligence",
    badge: "3-Source Matching",
    icon: Globe,
    href: "/global-jobs",
    tagline: "Matches candidates to real market openings with deep semantic fit analysis.",
    description: "Aggregates active jobs and calculates a multi-dimensional match score based on verified experience.",
    input: ["Target career goals", "Verified Skill DNA", "Geographic & remote preferences"],
    output: ["Weighted Match Score (%)", "Why You Match Signals", "Missing Qualification Flags", "Tailoring Suggestions"],
    ecosystemImpact: "Triggers targeted mock interview questions in Interview Arena for matched roles.",
    color: "#DC2626",
  },
  {
    id: "growth-path",
    name: "Growth Path",
    badge: "Curated Roadmaps",
    icon: GraduationCap,
    href: "/learning-roadmap",
    tagline: "Turns identified skill gaps into prioritized, milestone-driven action plans.",
    description: "Provides structured learning roadmaps, keystone project recommendations, and industry certification paths.",
    input: ["Identified missing skills", "Target role profile", "Available preparation timeline"],
    output: ["Phase-by-Phase Roadmap", "Keystone Project Blueprints", "Curated Learning Resources", "Certification Intelligence"],
    ecosystemImpact: "Updates candidate skill mastery levels as milestones are completed.",
    color: "#DC2626",
  },
  {
    id: "interview-arena",
    name: "Interview Arena",
    badge: "AI Mock Arena",
    icon: Cpu,
    href: "/features/interview-arena",
    tagline: "Role-specific technical, behavioral, and system design mock interview simulation.",
    description: "Generates context-aware questions based on your resume claims and provides instant rubric evaluations.",
    input: ["Resume project claims", "Target job description", "Selected difficulty & interview track"],
    output: ["STAR Structure Scoring", "Technical Accuracy Analysis", "Model Answer Comparisons", "Improvement Checklist"],
    ecosystemImpact: "Validates spoken confidence and technical articulation before actual hiring screens.",
    color: "#F43F5E",
  },
  {
    id: "helix",
    name: "Helix AI",
    badge: "Context Intelligence",
    icon: Brain,
    href: "/ai-coach",
    tagline: "The central intelligence layer connecting all your career data points.",
    description: "Maintains continuous context across your resume, applications, interview practice, and career goals.",
    input: ["Unified candidate profile", "Active applications & interview feedback", "User queries & career questions"],
    output: ["Context-grounded career advice", "Strategic decision simulation", "Proactive next-best-actions", "Real-time query answers"],
    ecosystemImpact: "Coordinates real-time intelligence flow between all platform modules.",
    color: "#DC2626",
  },
];

export interface IntelligenceLoopStep {
  number: string;
  stage: string;
  title: string;
  description: string;
  artifact: string;
  metrics: string;
  icon: any;
}

export const INTELLIGENCE_LOOP_STEPS: IntelligenceLoopStep[] = [
  {
    number: "01",
    stage: "Understand",
    title: "Ingest & Extract Career Signals",
    description: "Dual-engine parsing extracts text, font hierarchies, verified projects, and career timeline without distortion.",
    artifact: "Structured Candidate DNA",
    metrics: "100% Deterministic Extraction",
    icon: FileText,
  },
  {
    number: "02",
    stage: "Assess",
    title: "Audit ATS & Evidence Baseline",
    description: "Evaluates formatting safety, keyword density, quantified achievements, and recruiter readability standards.",
    artifact: "10-Category ATS Scorecard",
    metrics: "Simulates Greenhouse & Workday",
    icon: ShieldCheck,
  },
  {
    number: "03",
    stage: "Discover",
    title: "Explore Trajectories & Market Fit",
    description: "Maps current competencies against 20+ career branches to determine top role matches and compensation outlook.",
    artifact: "Role Match Matrix",
    metrics: "5-Year Salary Forecast",
    icon: Compass,
  },
  {
    number: "04",
    stage: "Improve",
    title: "Optimize Resume & Address Gaps",
    description: "Rewrites weak bullet points using the STAR format and provides categorized missing skill benchmarks.",
    artifact: "Optimized Resume Payload",
    metrics: "Evidence-Backed Enhancements",
    icon: Sparkles,
  },
  {
    number: "05",
    stage: "Practice",
    title: "Simulate Role-Specific Interviews",
    description: "Tests candidate answers on technical fundamentals, system design, and behavioral scenarios with instant feedback.",
    artifact: "Interview Readiness Report",
    metrics: "Rubric-Based STAR Evaluation",
    icon: Terminal,
  },
  {
    number: "06",
    stage: "Apply",
    title: "Target High-Probability Opportunities",
    description: "Filters live global job listings by semantic skill alignment, highlighting why you match and what to tailor.",
    artifact: "Curated Job Matches",
    metrics: "Multi-Source Job Aggregation",
    icon: Briefcase,
  },
  {
    number: "07",
    stage: "Grow",
    title: "Track Continuous Career Milestones",
    description: "As new skills and projects are completed, your career graph updates dynamically to unlock senior tier roles.",
    artifact: "Dynamic Career Graph",
    metrics: "Perpetual Trajectory Engine",
    icon: TrendingUp,
  },
];

export interface AccountabilityLayer {
  step: string;
  name: string;
  role: string;
  description: string;
  verification: string;
}

export const ACCOUNTABILITY_LAYERS: AccountabilityLayer[] = [
  {
    step: "STAGE 01",
    name: "User Data Ingestion",
    role: "Isolated Context",
    description: "User resumes and target preferences are securely parsed into memory with strict scope boundaries.",
    verification: "No cross-session leakage",
  },
  {
    step: "STAGE 02",
    name: "Deterministic Extraction",
    role: "Rule-Based Engine",
    description: "Extracts contact information, work dates, titles, and technologies using strict deterministic logic.",
    verification: "Zero hallucination risk",
  },
  {
    step: "STAGE 03",
    name: "Evidence Cross-Validation",
    role: "Validation Gate",
    description: "Every skill claim is verified against bullet points, project descriptions, and educational background.",
    verification: "Character offset verification",
  },
  {
    step: "STAGE 04",
    name: "Bounded AI Reasoning",
    role: "Semantic Intelligence",
    description: "AI generates personalized advice strictly grounded in the candidate's verified background.",
    verification: "Temperature constrained (0.2)",
  },
  {
    step: "STAGE 05",
    name: "Actionable Output",
    role: "Structured Intelligence",
    description: "Delivers transparent scores, reproducible recommendations, and verified career guidance.",
    verification: "Explainable rationale for every score",
  },
];

export interface AudiencePillar {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  headline: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

export const AUDIENCE_PILLARS: AudiencePillar[] = [
  {
    id: "individuals",
    title: "For individuals",
    subtitle: "Students & Professionals",
    icon: Users,
    headline: "Take control of your career with evidence-based intelligence.",
    description: "Stop guessing what recruiters want. Understand your exact ATS standing, bridge critical skill gaps with custom roadmaps, and practice with AI interview simulators tailored to your dream roles.",
    features: [
      "Instant 10-category ATS resume audit & STAR rewrites",
      "5-Year career trajectory & salary milestone projections",
      "Live job matching with semantic fit percentage",
      "Interactive technical & behavioral mock interview simulations",
    ],
    ctaText: "Start Free Analysis",
    ctaHref: "/resume-ai",
  },
  {
    id: "institutions",
    title: "For institutions",
    subtitle: "Universities & Bootcamps",
    icon: UniversityIcon,
    headline: "Empower student cohorts with measurable placement readiness.",
    description: "Equip career centers and departments with real-time analytics on cohort skill distribution, industry alignment, and placement preparedness before hiring seasons begin.",
    features: [
      "Cohort-wide skill gap analytics & curriculum feedback",
      "Automated ATS resume quality standardization",
      "Scalable AI mock interview screening for all students",
      "Placement readiness tracking across departments",
    ],
    ctaText: "Explore Institution OS",
    ctaHref: "/institution",
  },
  {
    id: "enterprises",
    title: "For enterprises",
    subtitle: "Talent Teams & Organizations",
    icon: Building,
    headline: "Understand workforce skills and match internal talent to opportunities.",
    description: "Map organizational skill inventory, identify talent mobility pathways, and structure upskilling programs to prepare your workforce for evolving technological demands.",
    features: [
      "Structured internal skill taxonomy mapping",
      "Internal mobility & role transition simulations",
      "Candidate benchmark evaluations for hiring teams",
      "Enterprise-grade security and confidential processing",
    ],
    ctaText: "Enterprise Solutions",
    ctaHref: "/contact",
  },
];

export interface Principle {
  number: string;
  title: string;
  statement: string;
  description: string;
}

export const CORE_PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "Evidence over Invention",
    statement: "AI should highlight your real achievements - never fabricate experience.",
    description: "We believe in honest, evidence-grounded career intelligence. Hyrevix extracts and sharpens the value of what you have actually built, rather than hallucinating false qualifications.",
  },
  {
    number: "02",
    title: "Clarity over Complexity",
    statement: "Career decisions should be guided by actionable metrics, not confusing jargon.",
    description: "Every score, gap analysis, and recommendation comes with a clear explanation of why it matters and what concrete step you should take next.",
  },
  {
    number: "03",
    title: "Action over Overload",
    statement: "Knowing what you lack is useless without a structured plan to fix it.",
    description: "Instead of generic feedback, Hyrevix provides step-by-step milestones, curated resources, and keystone projects to bridge every identified gap.",
  },
  {
    number: "04",
    title: "Progress over Perfection",
    statement: "Career growth is an iterative system, not a single one-time event.",
    description: "Your career profile evolves continuously as you complete projects, master technologies, and refine your goals.",
  },
  {
    number: "05",
    title: "Augment Judgment, Don't Replace",
    statement: "AI is an advisor that equips you to make better, more confident decisions.",
    description: "You remain in complete control of your career trajectory. Our AI provides deep market intelligence and simulation to help you navigate choices intentionally.",
  },
  {
    number: "06",
    title: "Accessibility for All",
    statement: "Tier-1 executive career guidance should not be reserved for the few.",
    description: "We are committed to democratizing institutional-grade career intelligence for students, career changers, and engineers worldwide.",
  },
];

export interface TrustPillar {
  title: string;
  badge: string;
  description: string;
  icon: any;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: "Zero Private Model Training",
    badge: "Confidentiality",
    description: "Your resume text and career history are processed strictly in isolated sessions and never used to train public AI models.",
    icon: Lock,
  },
  {
    title: "Deterministic Grounding",
    badge: "Accuracy",
    description: "Core metrics and section scores are calculated using deterministic rules and validated evidence anchors to prevent AI hallucination.",
    icon: ShieldCheck,
  },
  {
    title: "User-Controlled Data",
    badge: "Sovereignty",
    description: "You own your data. You can delete, modify, or export your career profile, versions, and analysis history at any time.",
    icon: Users,
  },
  {
    title: "Encrypted Transmission",
    badge: "Security",
    description: "All payload transmissions and authentication states utilize TLS 1.3 encryption and secure tokenized authentication.",
    icon: Shield,
  },
];
