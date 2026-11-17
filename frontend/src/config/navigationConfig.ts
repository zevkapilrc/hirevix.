import React from "react";
import {
  FileText,
  LayoutTemplate,
  Upload,
  FileSearch,
  ShieldCheck,
  BarChart2,
  Wand2,
  Target,
  PenTool,
  Sparkles,
  Mail,
  FolderOpen,
  Briefcase,
  Building2,
  Bookmark,
  Bell,
  Compass,
  TrendingUp,
  Dna,
  UserCheck,
  Mic,
  MessageSquare,
  HelpCircle,
  Activity,
  Bot,
  GraduationCap,
  School,
  Building,
  Users,
  LayoutDashboard,
  LineChart,
  Shield,
  Layers,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

export interface NavCategory {
  title: string;
  items: NavSubItem[];
}

export interface MegaMenuConfig {
  id: string;
  label: string;
  href?: string;
  categories: NavCategory[];
  featured?: {
    tag: string;
    title: string;
    description: string;
    href: string;
    actionLabel: string;
    icon?: React.ElementType;
  };
}

/* ═══════════════════════════════════════════════════════════════
   1. RESUME MEGA MENU CONFIGURATION
   Categories: Create, Analyze, Optimize, Documents
   ═══════════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════════
   1. RESUME MENU CONFIGURATION (Upload Resume & Create Resume)
   ═══════════════════════════════════════════════════════════════ */
export const RESUME_MEGA_MENU: MegaMenuConfig = {
  id: "resume",
  label: "Resume",
  categories: [
    {
      title: "RESUME ACTIONS",
      items: [
        {
          title: "Upload Resume",
          description: "Upload existing PDF or DOCX resume for deep AI diagnostics, ATS score & audit",
          href: "/resume-ai",
          icon: Upload,
          badge: "Instant Audit",
        },
        {
          title: "Create Resume",
          description: "Build an ATS-optimized resume from scratch with live interactive canvas editor",
          href: "/resume/builder",
          icon: FileText,
          badge: "Live Builder",
        },
      ],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════
   1B. TEMPLATES CONFIGURATION (All Templates)
   ═══════════════════════════════════════════════════════════════ */
export const TEMPLATES_MEGA_MENU: MegaMenuConfig = {
  id: "templates",
  label: "Templates",
  href: "/templates",
  categories: [
    {
      title: "ALL TEMPLATES GALLERY",
      items: [
        {
          title: "All 30+ Templates",
          description: "Explore the full gallery of ATS-compliant, executive and modern designs",
          href: "/templates",
          icon: LayoutTemplate,
          badge: "30+ Free",
        },
        {
          title: "ATS-Compliant Templates",
          description: "Single-column layouts guaranteed to parse through Taleo & Workday",
          href: "/templates?category=ats",
          icon: ShieldCheck,
          badge: "99% Parse",
        },
        {
          title: "Modern Executive",
          description: "Sleek dual-column templates tailored for senior leaders and managers",
          href: "/templates?category=executive",
          icon: LayoutTemplate,
        },
        {
          title: "Creative & Engineering",
          description: "Specialized layouts for tech developers, UI/UX designers and engineers",
          href: "/templates?category=creative",
          icon: Wand2,
        },
      ],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════
   2. TOOLS MEGA MENU CONFIGURATION (Remaining All Tools)
   Categories:
     - Resume & ATS Diagnostics
     - Interview Arena & Prep
     - Career Intelligence & Growth
     - Applications & Documents
     + Featured AI Copilot Spotlight
   ═══════════════════════════════════════════════════════════════ */
export const TOOLS_MEGA_MENU: MegaMenuConfig = {
  id: "tools",
  label: "Tools",
  featured: {
    tag: "CAREER OPERATING SYSTEM",
    title: "Hirevix Intelligence Hub",
    description: "One unified career intelligence layer powering resume scoring, tailored job matching, interview rehearsal, and verified skill blueprints.",
    href: "/resume-ai",
    actionLabel: "Open Hub",
    icon: Sparkles,
  },
  categories: [
    {
      title: "RESUME & DOCUMENTS",
      items: [
        {
          title: "Resume Analyzer",
          description: "Comprehensive 28-point intelligence report & ATS score",
          href: "/resume-ai",
          icon: FileSearch,
          badge: "Central Hub",
        },
        {
          title: "Resume Forge",
          description: "Live interactive document editor with 14 curated palettes",
          href: "/resume/builder",
          icon: FileText,
          badge: "Builder",
        },
        {
          title: "Cover Letter",
          description: "AI-tailored cover letters matched to role and company tone",
          href: "/cover-letter",
          icon: Mail,
        },
        {
          title: "Professional Summary",
          description: "Elevate your identity with verified impact statements",
          href: "/resume/builder?tool=summary",
          icon: Wand2,
        },
        {
          title: "Summary / Objective Generator",
          description: "Generate tailored objectives for new grads and career pivots",
          href: "/resume/builder?tool=objective",
          icon: Sparkles,
        },
      ],
    },
    {
      title: "CAREER & JOBS",
      items: [
        {
          title: "Jobs",
          description: "Real-time verified jobs scored against your resume",
          href: "/jobs",
          icon: Briefcase,
          badge: "Match Intel",
        },
        {
          title: "Job Application",
          description: "Track hiring pipelines, stages, interviews & offers",
          href: "/application-tracker",
          icon: Target,
        },
        {
          title: "Career Path",
          description: "Milestone blueprint from student to production leader",
          href: "/career-path",
          icon: Compass,
        },
        {
          title: "Career Insights",
          description: "Profile strength, skill growth velocity & market trends",
          href: "/career-insights",
          icon: TrendingUp,
        },
      ],
    },
    {
      title: "INTERVIEW & SKILLS",
      items: [
        {
          title: "Interview Intelligence OS",
          description: "Job-specific preparation War Room, reverse-engineered blueprints & defense labs",
          href: "/interview",
          icon: Mic,
          badge: "War Room",
        },
        {
          title: "Skill Gap",
          description: "Identify missing competencies with structured roadmaps",
          href: "/skill-gap",
          icon: Dna,
        },
      ],
    },
  ],
};

/* ═══════════════════════════════════════════════════════════════
   3. ORGANIZATIONS MEGA MENU CONFIGURATION
   Categories: Education, Enterprise, Platform + Institutional CTA
   ═══════════════════════════════════════════════════════════════ */
export const ORGANIZATIONS_MEGA_MENU: MegaMenuConfig = {
  id: "organizations",
  label: "Organizations",
  featured: {
    tag: "INSTITUTIONAL PARTNERSHIP",
    title: "Hirevix for Enterprise",
    description: "Empower your students or workforce with career intelligence, verified skills analytics, and automated screening.",
    href: "/enterprise",
    actionLabel: "Explore Enterprise",
    icon: Building2,
  },
  categories: [
    {
      title: "SOLUTIONS",
      items: [
        {
          title: "For Colleges",
          description: "Career services, student placement tracking & AI coaching",
          href: "/institution",
          icon: GraduationCap,
          badge: "Colleges",
        },
        {
          title: "For Recruiters",
          description: "Candidate benchmarking, role matching & structured evaluation",
          href: "/recruiter",
          icon: Users,
          badge: "Recruiters",
        },
        {
          title: "For Organizations",
          description: "Internal skill mapping, training & career progression planning",
          href: "/enterprise",
          icon: TrendingUp,
        },
        {
          title: "Enterprise",
          description: "Custom workforce intelligence & automated skills verification",
          href: "/enterprise",
          icon: Building,
          badge: "Custom",
        },
      ],
    },
    {
      title: "PLATFORM",
      items: [
        {
          title: "Organization Dashboard",
          description: "Centralized workspace to manage cohorts and programs",
          href: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "Analytics & Insights",
          description: "Real-time hiring pipelines and placement metrics",
          href: "/analytics",
          icon: LineChart,
        },
        {
          title: "Admin Console",
          description: "Role-based access control, security & audit logs",
          href: "/admin",
          icon: Shield,
        },
      ],
    },
  ],
};
