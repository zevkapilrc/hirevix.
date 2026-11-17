export * from "./resume";
export * from "./templates";
export * from "./tools";
export * from "./organizations";
export * from "./career";
export * from "./learning";
export * from "./jobs";
export * from "./interview";
export * from "./pricing";
export * from "./about";

import { RESUME_DROPDOWN_CONFIG } from "./resume";
import { TEMPLATES_DROPDOWN_CONFIG } from "./templates";
import { TOOLS_DROPDOWN_CONFIG } from "./tools";
import { ORGANIZATIONS_DROPDOWN_CONFIG } from "./organizations";
import { CAREER_DROPDOWN_CONFIG } from "./career";
import { LEARNING_DROPDOWN_CONFIG } from "./learning";
import { JOBS_DROPDOWN_CONFIG } from "./jobs";
import { INTERVIEW_DROPDOWN_CONFIG } from "./interview";
import { ABOUT_DROPDOWN_CONFIG } from "./about";
import { PRICING_DROPDOWN_CONFIG } from "./pricing";
import { SecondaryContextNav } from "../types";
import {
  LayoutDashboard,
  Users,
  Award,
  LineChart,
  UserCheck,
  Briefcase,
  Settings,
  Building2,
  FileText,
  Activity,
  Compass,
  ScanText,
  FilePlus2,
  LayoutTemplate,
  Layers,
  Sparkles,
  Target,
  Zap,
  Crosshair,
  FolderGit2,
  TrendingUp,
  GraduationCap,
  BrainCircuit,
  Search,
  Bookmark,
  Send,
  CheckCircle2,
  Bell,
  FileEdit,
  BookOpen,
  HelpCircle,
  Mic,
  BarChart3,
} from "lucide-react";

// Backward Compatibility Aliases for Mode A (Marketing)
export const MARKETING_RESUME_DROPDOWN = RESUME_DROPDOWN_CONFIG;
export const MARKETING_TEMPLATES_DROPDOWN = TEMPLATES_DROPDOWN_CONFIG;
export const MARKETING_TOOLS_DROPDOWN = TOOLS_DROPDOWN_CONFIG;
export const MARKETING_ORGANIZATIONS_DROPDOWN = ORGANIZATIONS_DROPDOWN_CONFIG;
export const MARKETING_ABOUT_DROPDOWN = ABOUT_DROPDOWN_CONFIG;
export const MARKETING_PRICING_DROPDOWN = PRICING_DROPDOWN_CONFIG;

// Backward Compatibility Aliases for Mode B (Product)
export const PRODUCT_RESUME_DROPDOWN = RESUME_DROPDOWN_CONFIG;
export const PRODUCT_CAREER_DROPDOWN = CAREER_DROPDOWN_CONFIG;
export const PRODUCT_LEARNING_DROPDOWN = LEARNING_DROPDOWN_CONFIG;
export const PRODUCT_JOBS_DROPDOWN = JOBS_DROPDOWN_CONFIG;
export const PRODUCT_INTERVIEW_DROPDOWN = INTERVIEW_DROPDOWN_CONFIG;
export const PRODUCT_TOOLS_DROPDOWN = TOOLS_DROPDOWN_CONFIG;

// Role navigation items
export const ORGANIZATION_NAV_ITEMS = [
  { id: "org-dash", label: "Dashboard", href: "/organizations", icon: LayoutDashboard },
  { id: "org-talent", label: "Talent", href: "/organizations#talent", icon: Users },
  { id: "org-prog", label: "Programs", href: "/organizations#programs", icon: Award },
  { id: "org-analytics", label: "Analytics", href: "/organizations#analytics", icon: LineChart },
  { id: "org-candidates", label: "Candidates", href: "/organizations#candidates", icon: UserCheck },
  { id: "org-jobs", label: "Jobs", href: "/organizations#jobs", icon: Briefcase },
  { id: "org-settings", label: "Settings", href: "/organizations#settings", icon: Settings },
];

export const ADMIN_NAV_ITEMS = [
  { id: "adm-overview", label: "Overview", href: "/admin", icon: LayoutDashboard },
  { id: "adm-users", label: "Users", href: "/admin/users", icon: Users },
  { id: "adm-orgs", label: "Organizations", href: "/admin/organizations", icon: Building2 },
  { id: "adm-analytics", label: "Analytics", href: "/admin/analytics", icon: LineChart },
  { id: "adm-content", label: "Content", href: "/admin/resumes", icon: FileText },
  { id: "adm-jobs", label: "Jobs", href: "/admin/jobs", icon: Briefcase },
  { id: "adm-system", label: "System", href: "/admin/system-health", icon: Activity },
];

// Contextual sub-navigation configurations with premium icons
export const CONTEXT_NAV_CONFIGS: Record<string, SecondaryContextNav> = {
  resume: {
    area: "resume",
    title: "Resume",
    items: [
      { id: "overview", label: "Overview", href: "/resume-ai", icon: Compass },
      { id: "analyzer", label: "Analyzer", href: "/resume-ai#analyzer", icon: ScanText },
      { id: "forge", label: "Forge", href: "/resume/builder", icon: FilePlus2 },
      { id: "templates", label: "Templates", href: "/templates", icon: LayoutTemplate },
      { id: "versions", label: "Versions", href: "/document-studio", icon: Layers },
      { id: "optimization", label: "Optimization", href: "/resume-ai?tab=optimization", icon: Sparkles },
    ],
  },
  career: {
    area: "career",
    title: "Career Architecture",
    items: [
      { id: "roadmap", label: "Roadmap", href: "/career-path", icon: Compass },
      { id: "goals", label: "Goals", href: "/career-dna", icon: Target },
      { id: "skills", label: "Skills", href: "/skill-gap", icon: Zap },
      { id: "gaps", label: "Gaps", href: "/skill-gap#gaps", icon: Crosshair },
      { id: "roles", label: "Roles", href: "/career-insights", icon: Briefcase },
      { id: "projects", label: "Projects", href: "/portfolio", icon: FolderGit2 },
      { id: "progress", label: "Progress", href: "/career-radar", icon: TrendingUp },
    ],
  },
  learning: {
    area: "learning",
    title: "Learning Engine",
    items: [
      { id: "for-you", label: "For You", href: "/learning-hub", icon: Sparkles },
      { id: "courses", label: "Courses", href: "/learning-roadmap", icon: GraduationCap },
      { id: "skills", label: "Skills", href: "/skill-gap", icon: Target },
      { id: "projects", label: "Projects", href: "/portfolio", icon: FolderGit2 },
      { id: "practice", label: "Practice", href: "/interview", icon: BrainCircuit },
      { id: "certifications", label: "Certifications", href: "/learning-hub#certifications", icon: Award },
      { id: "progress", label: "Progress", href: "/learning-hub#progress", icon: TrendingUp },
    ],
  },
  jobs: {
    area: "jobs",
    title: "Job Intelligence",
    items: [
      { id: "recommended", label: "Recommended", href: "/jobs", icon: Sparkles },
      { id: "search", label: "Search", href: "/jobs#search", icon: Search },
      { id: "saved", label: "Saved", href: "/saved-jobs", icon: Bookmark },
      { id: "applied", label: "Applied", href: "/application-tracker", icon: Send },
      { id: "matches", label: "Matches", href: "/job-match", icon: CheckCircle2 },
      { id: "alerts", label: "Alerts", href: "/settings#alerts", icon: Bell },
      { id: "preparation", label: "Preparation", href: "/job-tailoring", icon: FileEdit },
    ],
  },
  interview: {
    area: "interview",
    title: "Interview Arenas",
    items: [
      { id: "dashboard", label: "Dashboard", href: "/interview", icon: LayoutDashboard },
      { id: "preparation", label: "Preparation", href: "/interview#prep-role", icon: BookOpen },
      { id: "questions", label: "Questions", href: "/interview#questions", icon: HelpCircle },
      { id: "mock", label: "Mock Interview", href: "/interview#mock", icon: Mic },
      { id: "resources", label: "Resources", href: "/interview#resources", icon: FileText },
      { id: "reports", label: "Reports", href: "/interview#reports", icon: BarChart3 },
    ],
  },
};
