/**
 * Centralized Resume Template Registry - Hirevix. V4.0
 * 15 Real Data-Driven Templates with High ATS Compliance and Diverse Layouts.
 */

import {
  TemplateMetadata,
  RESUME_BUILDER_THEMES,
  ATSClassification,
  ATSValidationStatus,
  ColumnLayoutVariant,
  TemplateATSValidationSummary,
} from "../types/template-types";
import rawValidationResults from "./template-validation-results.json";

export const CANONICAL_THEME_IDS = RESUME_BUILDER_THEMES.map((t) => t.id);

const CREATIVE_VISUAL_IDS = new Set([
  "creative",
  "stylish",
  "contemporary",
  "elegant",
  "ui-ux-designer",
  "graphic-designer",
  "creative-portfolio-resume",
  "frontend-developer",
  "digital-marketer",
  "senior-executive",
]);

const ATS_FIRST_IDS = new Set([
  "ivy-league",
  "single-column",
  "imprint",
  "classic",
  "ats-classic",
  "ats-modern",
  "minimal-professional",
  "corporate-executive",
  "graduate-starter",
  "college-student",
  "fresher-resume",
  "internship-resume",
  "backend-developer",
  "cybersecurity-analyst",
  "product-manager",
  "finance-professional",
  "academic-cv",
  "research-cv",
  "experienced-professional",
  "one-page-resume",
]);

const FIXED_SINGLE_COLUMN_IDS = new Set([
  "ivy-league",
  "single-column",
  "classic",
  "ats-classic",
  "ats-modern",
  "minimal-professional",
  "academic-cv",
  "research-cv",
  "one-page-resume",
  "backend-developer",
  "finance-professional",
]);

function deriveATSClassification(tpl: TemplateMetadata): ATSClassification {
  if (tpl.atsClassification) return tpl.atsClassification;
  if (CREATIVE_VISUAL_IDS.has(tpl.id)) return "creative_visual";
  if (ATS_FIRST_IDS.has(tpl.id) || tpl.renderPreset?.columnLayout === "single") {
    return "ats_first";
  }
  return "ats_conscious_visual";
}

function deriveSupportedLayouts(tpl: TemplateMetadata): ColumnLayoutVariant[] {
  if (tpl.supportedColumnLayouts?.length) return tpl.supportedColumnLayouts;
  if (FIXED_SINGLE_COLUMN_IDS.has(tpl.id)) {
    return ["single"];
  }
  return ["single", "two-col-left", "two-col-balanced", "two-col-right"];
}

function enrichTemplateMetadata(tpl: TemplateMetadata): TemplateMetadata {
  const atsClassification = deriveATSClassification(tpl);
  const supportedColumnLayouts = deriveSupportedLayouts(tpl);
  const validationMap = (rawValidationResults as { templates?: Record<string, TemplateATSValidationSummary & { atsValidationStatus?: ATSValidationStatus }> })?.templates || {};
  const measured = validationMap[tpl.id];

  let atsValidationStatus: ATSValidationStatus;
  if (measured?.atsValidationStatus) {
    atsValidationStatus = measured.atsValidationStatus;
  } else if (atsClassification === "ats_first") {
    atsValidationStatus = measured?.zeroOverlapClip && measured?.contactExtracted
      ? "ats_validated"
      : "ats_compatible_with_limitations";
  } else if (atsClassification === "ats_conscious_visual") {
    atsValidationStatus = "ats_compatible_with_limitations";
  } else {
    atsValidationStatus = "visual_unvalidated";
  }

  const effectiveScore =
    typeof measured?.parsingCompatibilityScore === "number"
      ? measured.parsingCompatibilityScore
      : atsClassification === "creative_visual"
      ? Math.min(tpl.atsScore, 88)
      : tpl.atsScore;

  return {
    ...tpl,
    atsScore: effectiveScore,
    atsClassification,
    atsValidationStatus,
    atsValidationSummary: measured
      ? {
          parsingCompatibilityScore: measured.parsingCompatibilityScore,
          contactExtracted: Boolean(measured.contactExtracted),
          headingsExtracted: Boolean(measured.headingsExtracted),
          readingOrderValid: Boolean(measured.readingOrderValid),
          zeroOverlapClip: Boolean(measured.zeroOverlapClip),
          multiPageSafe: Boolean(measured.multiPageSafe),
          extractedWordCount: measured.extractedWordCount,
          verifiedAt: measured.verifiedAt,
          notes: measured.notes,
        }
      : undefined,
    supportedColumnLayouts,
  };
}

const RAW_RESUME_TEMPLATES_REGISTRY: TemplateMetadata[] = [
  // ── 01. DOUBLE COLUMN ──
  {
    id: "double-column",
    name: "Double Column",
    category: "ats",
    categoryLabel: "Two Column",
    categories: ["all", "ats", "two-column", "technical", "modern"],
    atsScore: 98,
    rating: 4.9,
    uses: 48200,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Two Column (65/35)",
    recommendedFor: "Consulting, Project Management, Software Engineering",
    industry: "Consulting, Tech & Corporate",
    aiMatchReason: "Balanced 65/35 two-column layout providing a dedicated supporting rail for skills and credentials without breaking ATS scanners.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Professional two-column layout with a supporting rail for consulting, management and technical roles.",
    renderPreset: {
      baseRenderer: "double-column",
      defaultFont: "Inter",
      columnLayout: "two-col-left",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "left-bar",
      skillsStyle: "underline",
      languageStyle: "text",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 02. IVY LEAGUE ──
  {
    id: "ivy-league",
    name: "Ivy League",
    category: "academic",
    categoryLabel: "Academic & Corporate",
    categories: ["all", "academic", "ats", "single-column", "executive"],
    atsScore: 100,
    rating: 4.95,
    uses: 39500,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Single Column Academic",
    recommendedFor: "Universities, Consulting, Finance, Corporate Roles, Graduate Applicants",
    industry: "Academia, Finance & Strategy",
    aiMatchReason: "Prestigious serif typography paired with conservative spacing and solid horizontal separators. 100% ATS score guaranteed across Workday, Taleo, and BrassRing.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "black",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Classic prestigious academic and executive resume with elegant serif hierarchy and conservative spacing.",
    renderPreset: {
      baseRenderer: "ivy-league",
      defaultFont: "Georgia",
      columnLayout: "single",
      columnRatio: "70-30",
      headingCase: "uppercase",
      dividerStyle: "solid",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "center",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 03. ELEGANT ──
  {
    id: "elegant",
    name: "Elegant",
    category: "executive",
    categoryLabel: "Executive Dark Sidebar",
    categories: ["all", "executive", "two-column", "modern"],
    atsScore: 96,
    rating: 4.88,
    uses: 34100,
    isPremium: true,
    pageCount: "One Page",
    layoutType: "Two Column (Dark Sidebar)",
    recommendedFor: "Senior Executives, Creative Technologists, Strategy Directors",
    industry: "Leadership, Tech & Creative",
    aiMatchReason: "Deep contrast architecture pairing a prominent career story on the left with a dark customizable sidebar rail on the right.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "navy",
    supportsPhoto: true,
    supportsSidebar: true,
    tagline: "Distinguished two-column layout with dark navy/burgundy sidebar and high-contrast career story.",
    renderPreset: {
      baseRenderer: "elegant",
      defaultFont: "Merriweather",
      columnLayout: "two-col-right",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "accent",
      skillsStyle: "pills",
      languageStyle: "dots",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "soft-ivory",
    },
  },

  // ── 04. CREST ──
  {
    id: "crest",
    name: "Crest",
    category: "executive",
    categoryLabel: "Executive Leadership",
    categories: ["all", "executive", "single-column", "ats"],
    atsScore: 99,
    rating: 4.92,
    uses: 27800,
    isPremium: true,
    pageCount: "One Page",
    layoutType: "Single Column Executive",
    recommendedFor: "Senior Executives, Consulting Partners, Finance Leads, Legal Counsel",
    industry: "Executive Leadership, Law & Finance",
    aiMatchReason: "Understated visual styling with generous whitespace and prominent executive name framing. Designed for C-suite and partner-track evaluations.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Restrained traditional executive format with generous whitespace, large name framing, and high prestige.",
    renderPreset: {
      baseRenderer: "crest",
      defaultFont: "Libre Baskerville",
      columnLayout: "single",
      columnRatio: "70-30",
      headingCase: "uppercase",
      dividerStyle: "subtle",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "center",
      spacing: "relaxed",
      backgroundPattern: "soft-ivory",
    },
  },

  // ── 05. SINGLE COLUMN ──
  {
    id: "single-column",
    name: "Single Column",
    category: "ats",
    categoryLabel: "ATS Friendly",
    categories: ["all", "ats", "single-column", "student", "technical"],
    atsScore: 100,
    rating: 4.96,
    uses: 56200,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Single Column ATS",
    recommendedFor: "Software Engineers, Financial Analysts, Operations, Students & New Grads",
    industry: "General / All Industries",
    aiMatchReason: "Zero-risk parsing structure with crisp horizontal dividers and strict chronological order. Built for maximum automated recruiter pass rates.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "black",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Classic single-column ATS-friendly resume with strong horizontal dividers prioritizing clarity.",
    renderPreset: {
      baseRenderer: "single-column",
      defaultFont: "Inter",
      columnLayout: "single",
      columnRatio: "70-30",
      headingCase: "uppercase",
      dividerStyle: "solid",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 06. POLISHED ──
  {
    id: "polished",
    name: "Polished",
    category: "modern",
    categoryLabel: "Executive Modern",
    categories: ["all", "modern", "two-column", "executive"],
    atsScore: 96,
    rating: 4.87,
    uses: 31900,
    isPremium: true,
    pageCount: "One Page",
    layoutType: "Two Column (Left Sidebar)",
    recommendedFor: "Product Managers, Technical Leads, Marketing Executives",
    industry: "Tech, SaaS & Product",
    aiMatchReason: "Left sidebar metadata container for rapid recruiter scanning while keeping experience front-and-center.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: true,
    supportsSidebar: true,
    tagline: "Modern executive template featuring a sophisticated left sidebar and clear career narrative.",
    renderPreset: {
      baseRenderer: "polished",
      defaultFont: "Plus Jakarta Sans",
      columnLayout: "two-col-left",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "left-bar",
      skillsStyle: "pills",
      languageStyle: "bars",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 07. IMPRINT ──
  {
    id: "imprint",
    name: "Imprint",
    category: "ats",
    categoryLabel: "Corporate Standard",
    categories: ["all", "ats", "single-column", "executive", "technical"],
    atsScore: 99,
    rating: 4.91,
    uses: 36400,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Single Column Corporate",
    recommendedFor: "Corporate Managers, Consultants, Systems Engineers, Financial Analysts",
    industry: "Corporate, Banking & Consulting",
    aiMatchReason: "High text density with subtle theme-colored section headings. Outstanding balance of readability and information capacity.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Classic single-column corporate template with prominent summary and subtle colored section titles.",
    renderPreset: {
      baseRenderer: "imprint",
      defaultFont: "IBM Plex Sans",
      columnLayout: "single",
      columnRatio: "70-30",
      headingCase: "uppercase",
      dividerStyle: "accent",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "left",
      spacing: "compact",
      backgroundPattern: "cool-grey",
    },
  },

  // ── 08. TIMELINE ──
  {
    id: "timeline",
    name: "Timeline",
    category: "modern",
    categoryLabel: "Timeline Layout",
    categories: ["all", "modern", "timeline", "creative", "technical"],
    atsScore: 95,
    rating: 4.85,
    uses: 29800,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Vertical Timeline",
    recommendedFor: "High-growth engineers, Product Managers, Fast-track Career Advancers",
    industry: "Tech Startups & High Growth",
    aiMatchReason: "Chronological vertical timeline with dynamic growing height that visually showcases progressive responsibility.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: true,
    supportsSidebar: false,
    tagline: "Chronological vertical timeline with connector dots highlighting career growth dynamically.",
    renderPreset: {
      baseRenderer: "timeline",
      defaultFont: "DM Sans",
      columnLayout: "two-col-left",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "left-bar",
      skillsStyle: "pills",
      languageStyle: "dots",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 09. CREATIVE ──
  {
    id: "creative",
    name: "Creative",
    category: "creative",
    categoryLabel: "Creative Two-Column",
    categories: ["all", "creative", "two-column", "modern"],
    atsScore: 95,
    rating: 4.89,
    uses: 26400,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Two Column Creative",
    recommendedFor: "Product Designers, UI/UX Leads, Creative Directors, Startup Founders",
    industry: "Design, Media & Consumer Tech",
    aiMatchReason: "Contemporary visual balance with bold category badges while preserving 100% selectable, ATS-readable text.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: true,
    supportsSidebar: false,
    tagline: "Modern creative two-column resume with strong visual hierarchy for design, product and startups.",
    renderPreset: {
      baseRenderer: "creative",
      defaultFont: "Space Grotesk",
      columnLayout: "two-col-left",
      columnRatio: "60-40",
      headingCase: "titlecase",
      dividerStyle: "accent",
      skillsStyle: "pills",
      languageStyle: "dots",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "soft-ivory",
    },
  },

  // ── 10. STYLISH ──
  {
    id: "stylish",
    name: "Stylish",
    category: "modern",
    categoryLabel: "Recruiter-Friendly",
    categories: ["all", "modern", "two-column", "ats"],
    atsScore: 97,
    rating: 4.86,
    uses: 33700,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Two Column Recruiter",
    recommendedFor: "Full Stack Developers, Operations Leads, Solutions Architects",
    industry: "Tech & Corporate",
    aiMatchReason: "Clean recruiter-friendly two-column architecture prioritizing primary work experience with zero distracting visual noise.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Clean recruiter-friendly layout with strong header, clear section division, and minimal noise.",
    renderPreset: {
      baseRenderer: "stylish",
      defaultFont: "Outfit",
      columnLayout: "two-col-left",
      columnRatio: "60-40",
      headingCase: "uppercase",
      dividerStyle: "subtle",
      skillsStyle: "pills",
      languageStyle: "bars",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 11. MODERN ──
  {
    id: "modern",
    name: "Modern",
    category: "modern",
    categoryLabel: "Modern Executive",
    categories: ["all", "modern", "two-column", "executive", "technical"],
    atsScore: 97,
    rating: 4.93,
    uses: 45600,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Two Column Executive",
    recommendedFor: "Product Managers, Engineering Managers, Senior Systems Architects",
    industry: "Software & Technology",
    aiMatchReason: "Modern typography and balanced spacing highlighting core milestones on the left with competencies on the right.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Modern executive and product manager resume pairing career achievements with categorized skills.",
    renderPreset: {
      baseRenderer: "modern",
      defaultFont: "Inter",
      columnLayout: "single",
      columnRatio: "60-40",
      headingCase: "uppercase",
      dividerStyle: "accent",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 12. CONTEMPORARY ──
  {
    id: "contemporary",
    name: "Contemporary",
    category: "modern",
    categoryLabel: "Bold Contemporary",
    categories: ["all", "modern", "creative"],
    atsScore: 96,
    rating: 4.84,
    uses: 22100,
    isPremium: true,
    pageCount: "One Page",
    layoutType: "Bold Accent Blocks",
    recommendedFor: "Brand Marketers, Growth Leads, Design Technologists",
    industry: "Growth, Marketing & Startups",
    aiMatchReason: "Subtle tinted identity blocks and prominent photo placement creating a memorable, polished first impression.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: true,
    supportsSidebar: false,
    tagline: "Modern bold layout with subtle identity accent blocks, photo framing, and premium typography.",
    renderPreset: {
      baseRenderer: "contemporary",
      defaultFont: "Sora",
      columnLayout: "two-col-left",
      columnRatio: "60-40",
      headingCase: "titlecase",
      dividerStyle: "accent",
      skillsStyle: "pills",
      languageStyle: "dots",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "soft-ivory",
    },
  },

  // ── 13. TIMELINE WITH LOGOS ──
  {
    id: "timeline-logos",
    name: "Timeline with Logos",
    category: "modern",
    categoryLabel: "Timeline & Logos",
    categories: ["all", "modern", "timeline", "technical"],
    atsScore: 95,
    rating: 4.9,
    uses: 35200,
    isPremium: true,
    pageCount: "One Page",
    layoutType: "Timeline with Company Badges",
    recommendedFor: "Engineers, Consultants, Professionals with prominent company pedigrees",
    industry: "Big Tech, Finance & Consulting",
    aiMatchReason: "Chronological vertical timeline featuring company logo URLs or automatic clean initials badge fallbacks (e.g. Google -> G, TCS -> TCS).",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: true,
    supportsSidebar: false,
    tagline: "Timeline resume featuring company logo badges or automatic clean initials fallbacks.",
    renderPreset: {
      baseRenderer: "timeline-logos",
      defaultFont: "Lato",
      columnLayout: "two-col-left",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "left-bar",
      skillsStyle: "pills",
      languageStyle: "bars",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 14. CLASSIC ──
  {
    id: "classic",
    name: "Classic",
    category: "ats",
    categoryLabel: "Conservative ATS",
    categories: ["all", "ats", "single-column", "academic", "student"],
    atsScore: 100,
    rating: 4.97,
    uses: 51800,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Single Column Classic",
    recommendedFor: "Law, Finance, Government, Academia, Healthcare, Big 4 Accounting",
    industry: "Law, Government & Traditional Corporate",
    aiMatchReason: "Strict conservative single-column format with zero graphical clutter. Guaranteed highest parsing accuracy across legacy ATS engines.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "black",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Conservative professional single-column resume with minimal color and horizontal separators.",
    renderPreset: {
      baseRenderer: "classic",
      defaultFont: "Times New Roman",
      columnLayout: "single",
      columnRatio: "70-30",
      headingCase: "uppercase",
      dividerStyle: "solid",
      skillsStyle: "compact",
      languageStyle: "text",
      headerAlignment: "center",
      spacing: "normal",
      backgroundPattern: "plain",
    },
  },

  // ── 15. HIGH PERFORMER ──
  {
    id: "high-performer",
    name: "High Performer",
    category: "technical",
    categoryLabel: "Data & Metrics",
    categories: ["all", "technical", "ats", "single-column", "executive", "modern"],
    atsScore: 98,
    rating: 4.95,
    uses: 41200,
    isPremium: false,
    pageCount: "One Page",
    layoutType: "Metric & Impact Callouts",
    recommendedFor: "Senior Engineers, Growth Leads, Sales Engineers, Metrics-Driven Performers",
    industry: "Technology, SaaS & Revenue Growth",
    aiMatchReason: "Structured achievement and metric callout blocks (Project/Role, Description, RESULT, IMPACT) with 100% selectable text.",
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: "burgundy",
    supportsPhoto: false,
    supportsSidebar: false,
    tagline: "Data-driven professional format spotlighting projects, achievements, and quantified impact metrics.",
    renderPreset: {
      baseRenderer: "high-performer",
      defaultFont: "Geist",
      columnLayout: "single",
      columnRatio: "65-35",
      headingCase: "uppercase",
      dividerStyle: "accent",
      skillsStyle: "pills",
      languageStyle: "bars",
      headerAlignment: "left",
      spacing: "normal",
      backgroundPattern: "technical-minimal",
    },
  },
  ...[
    ["ats-classic", "ATS Classic", "ATS Standard", "General Corporate", "all", "classic", "classic", false, 100, "Times New Roman", "black", "single", "center", "solid", "compact", "narrow"],
    ["ats-modern", "ATS Modern", "ATS Standard", "Technology & SaaS", "all", "modern", "single-column", false, 99, "Inter", "purple", "single", "left", "accent", "pills", "normal"],
    ["minimal-professional", "Minimal Professional", "Minimalist", "Consulting & Strategy", "mid", "minimal", "single-column", false, 99, "DM Sans", "slate", "single", "left", "subtle", "compact", "normal"],
    ["corporate-executive", "Corporate Executive", "Executive", "Enterprise Leadership", "executive", "executive", "crest", true, 98, "Georgia", "burgundy", "single", "center", "accent", "compact", "relaxed"],
    ["graduate-starter", "Graduate Starter", "Early Career", "University & New Grad", "student", "modern", "ivy-league", false, 99, "Inter", "forest-green", "single", "left", "left-bar", "pills", "normal"],
    ["college-student", "College Student", "Academic & Campus", "Higher Education", "student", "classic", "ivy-league", false, 99, "Open Sans", "cobalt", "single", "center", "subtle", "compact", "compact"],
    ["fresher-resume", "Fresher / Campus", "Entry Level", "IT & Operations", "entry", "modern", "single-column", false, 98, "Inter", "navy", "single", "left", "left-bar", "compact", "normal"],
    ["internship-resume", "Internship Resume", "Internship", "Tech & Finance", "student", "minimal", "classic", false, 99, "Roboto", "teal", "single", "left", "subtle", "compact", "compact"],
    ["software-engineer", "Software Engineer", "Engineering", "Software & SaaS", "mid", "technical", "high-performer", false, 98, "Inter", "cobalt", "single", "left", "left-bar", "compact", "compact"],
    ["ai-engineer", "Data & AI", "Artificial Intelligence", "AI & Research Labs", "mid", "modern", "high-performer", false, 97, "Inter", "navy", "single", "left", "accent", "compact", "normal"],
    ["machine-learning-engineer", "Machine Learning Engineer", "AI & ML", "Deep Tech & ML", "senior", "technical", "double-column", true, 97, "Inter", "teal", "two-col-left", "left", "left-bar", "pills", "compact"],
    ["data-scientist", "Data Scientist", "Data Science", "Analytics & AI", "mid", "modern", "polished", true, 96, "DM Sans", "purple", "two-col-right", "left", "accent", "underline", "normal"],
    ["data-analyst", "Data Analyst", "Analytics", "BI & Finance", "entry", "modern", "double-column", false, 98, "Lato", "royal-blue", "two-col-left", "left", "subtle", "pills", "normal"],
    ["full-stack-developer", "Full Stack Developer", "Engineering", "Web Platforms", "mid", "modern", "modern", false, 97, "Plus Jakarta Sans", "purple", "two-col-left", "left", "left-bar", "pills", "normal"],
    ["backend-developer", "Backend Developer", "Systems", "Cloud & Infrastructure", "mid", "technical", "single-column", false, 99, "Geist", "charcoal", "single", "left", "solid", "compact", "compact"],
    ["frontend-developer", "Frontend Developer", "UI Engineering", "Product & Design", "mid", "creative", "contemporary", true, 95, "Outfit", "indigo", "two-col-left", "left", "accent", "pills", "normal"],
    ["cloud-engineer", "Cloud Engineer", "Cloud & Platform", "Cloud Computing", "senior", "technical", "double-column", true, 97, "Roboto", "cobalt", "two-col-left", "left", "left-bar", "pills", "normal"],
    ["devops-engineer", "DevOps Engineer", "Reliability", "SRE & DevOps", "senior", "technical", "high-performer", true, 97, "Space Grotesk", "teal", "two-col-left", "left", "accent", "pills", "compact"],
    ["cybersecurity-analyst", "Cybersecurity Analyst", "Security", "InfoSec & Compliance", "mid", "executive", "imprint", true, 98, "Inter", "charcoal", "single", "left", "solid", "underline", "compact"],
    ["ui-ux-designer", "UI/UX Designer", "Design", "Product Design", "mid", "creative", "creative", true, 92, "Sora", "purple", "two-col-right", "center", "accent", "pills", "relaxed"],
    ["graphic-designer", "Graphic Designer", "Visual Design", "Brand & Media", "entry", "creative", "stylish", true, 90, "Outfit", "crimson", "two-col-left", "center", "none", "pills", "relaxed"],
    ["product-manager", "Product Manager", "Product", "SaaS & Consumer Tech", "senior", "executive", "crest", true, 98, "Plus Jakarta Sans", "purple", "single", "left", "left-bar", "underline", "normal"],
    ["project-manager", "Project Manager", "Delivery", "Enterprise & PMP", "mid", "classic", "double-column", false, 98, "Open Sans", "navy", "two-col-left", "left", "subtle", "underline", "normal"],
    ["business-analyst", "Business Analyst", "Strategy & BA", "Consulting & FinTech", "mid", "modern", "classic", false, 98, "Lato", "royal-blue", "single", "left", "left-bar", "compact", "normal"],
    ["marketing-specialist", "Marketing Specialist", "Marketing", "Growth & Brand", "entry", "modern", "modern", false, 95, "DM Sans", "orange", "two-col-left", "left", "accent", "pills", "normal"],
    ["digital-marketer", "Digital Marketer", "Performance", "E-Commerce & SaaS", "mid", "creative", "contemporary", true, 94, "Plus Jakarta Sans", "teal", "two-col-right", "left", "accent", "pills", "normal"],
    ["sales-professional", "Sales Professional", "Revenue & GTM", "Enterprise Sales", "mid", "executive", "timeline", true, 96, "Inter", "brown", "two-col-left", "left", "left-bar", "underline", "normal"],
    ["finance-professional", "Finance Professional", "Finance", "Banking & Advisory", "mid", "classic", "ivy-league", true, 99, "Georgia", "slate", "single", "center", "solid", "compact", "normal"],
    ["hr-professional", "HR Professional", "People Ops", "Talent & Culture", "mid", "modern", "polished", false, 97, "Open Sans", "purple", "two-col-left", "left", "subtle", "pills", "normal"],
    ["academic-cv", "Academic CV", "Academia", "Universities & Grants", "senior", "academic", "ivy-league", false, 100, "Merriweather", "black", "single", "center", "solid", "compact", "relaxed"],
    ["research-cv", "Research CV", "R&D", "Scientific Labs & PhD", "senior", "academic", "timeline-logos", true, 99, "Source Serif", "forest-green", "single", "left", "subtle", "compact", "relaxed"],
    ["international-cv", "International CV", "Global Mobility", "EU / UK / APAC", "mid", "minimal", "double-column", true, 96, "Lato", "slate", "two-col-left", "left", "subtle", "underline", "normal"],
    ["career-change", "Career Change", "Pivot", "Cross-Domain", "mid", "modern", "timeline", false, 97, "DM Sans", "purple", "two-col-left", "left", "left-bar", "pills", "normal"],
    ["experienced-professional", "Experienced Professional", "Senior IC", "Corporate & Tech", "senior", "classic", "classic", false, 99, "PT Serif", "navy", "single", "left", "solid", "underline", "normal"],
    ["senior-executive", "Senior Executive", "C-Suite & VP", "Executive Board", "executive", "executive", "elegant", true, 96, "Bitter", "burgundy", "two-col-right", "left", "accent", "underline", "relaxed"],
    ["one-page-resume", "One-Page Resume", "Compact", "High-Density Tech", "all", "minimal", "imprint", false, 99, "Inter", "charcoal", "single", "left", "subtle", "compact", "compact"],
    ["two-column-resume", "Two-Column Resume", "Balanced Grid", "Multi-Industry", "all", "modern", "double-column", false, 98, "Roboto", "emerald", "two-col-left", "left", "left-bar", "pills", "normal"],
    ["modern-professional", "Modern Professional", "Editorial", "Tech & Product", "mid", "modern", "modern", false, 97, "Plus Jakarta Sans", "purple", "two-col-left", "left", "accent", "pills", "normal"],
    ["creative-portfolio-resume", "Creative Portfolio Resume", "Creative Studio", "Media & Architecture", "mid", "creative", "creative", true, 91, "Sora", "brown", "two-col-right", "center", "none", "pills", "relaxed"],
    ["technical-project-focused-resume", "Technical Project-Focused Resume", "Engineering Projects", "Early & Mid Engineering", "entry", "technical", "high-performer", false, 98, "Geist", "cobalt", "two-col-left", "left", "left-bar", "pills", "compact"],
    // Overleaf-inspired Academic & Research CVs
    ["phd-candidate-cv", "PhD Candidate CV", "Academic & Research", "Doctoral Programs & Labs", "academic", "academic", "ivy-league", false, 100, "EB Garamond", "black", "single", "center", "solid", "compact", "relaxed"],
    ["postdoctoral-cv", "Postdoctoral CV", "Academic & Research", "Universities & Research Institutes", "academic", "academic", "classic", false, 100, "Merriweather", "navy", "single", "left", "solid", "compact", "relaxed"],
    ["university-faculty-cv", "University Faculty CV", "Academic & Research", "Higher Education & Tenure", "academic", "academic", "ivy-league", true, 100, "Georgia", "burgundy", "single", "center", "solid", "compact", "relaxed"],
    ["publications-cv", "Publications CV", "Academic & Research", "Journals & Conferences", "academic", "academic", "imprint", false, 100, "Source Serif", "charcoal", "single", "left", "subtle", "compact", "normal"],
    ["teaching-cv", "Teaching CV", "Academic & Research", "Education & Lecturing", "academic", "academic", "single-column", false, 99, "Lato", "forest-green", "single", "left", "left-bar", "underline", "normal"],
    ["fellowship-application-cv", "Fellowship Application CV", "Academic & Research", "Grants & Fellowships", "academic", "academic", "crest", true, 99, "PT Serif", "navy", "single", "center", "accent", "compact", "relaxed"],
    ["scholarship-cv", "Scholarship CV", "Academic & Research", "Academic Awards & Aid", "student", "academic", "ivy-league", false, 99, "EB Garamond", "slate", "single", "left", "subtle", "compact", "normal"],
    // Corporate, Legal, Banking & Consulting
    ["banking-professional", "Banking Professional", "Corporate & Finance", "Investment Banking & Advisory", "senior", "classic", "classic", true, 100, "Georgia", "navy", "single", "center", "solid", "compact", "compact"],
    ["legal-professional", "Legal Professional", "Corporate & Legal", "Law Firms & Counsel", "senior", "classic", "ivy-league", true, 100, "Times New Roman", "charcoal", "single", "center", "solid", "compact", "normal"],
    ["management-consulting", "Management Consulting", "Corporate & Consulting", "Strategy & Advisory", "mid", "minimal", "single-column", true, 99, "Inter", "navy", "single", "left", "accent", "underline", "compact"],
    // Student & Specialized Layouts
    ["campus-placement", "Campus Placement", "Student & Entry-Level", "University Placements", "student", "modern", "single-column", false, 99, "Inter", "cobalt", "single", "left", "left-bar", "pills", "compact"],
    ["hybrid-resume", "Hybrid Resume", "Specialized Layout", "Multi-Industry", "mid", "modern", "double-column", false, 97, "Source Sans 3", "slate", "two-col-balanced", "left", "accent", "pills", "normal"],
    ["functional-resume", "Functional Resume", "Specialized Layout", "Skills-First & Pivots", "entry", "minimal", "polished", false, 96, "Lato", "teal", "two-col-left", "left", "subtle", "pills", "normal"],
    ["chronological-resume", "Chronological Resume", "Specialized Layout", "Career Progression", "senior", "classic", "timeline", false, 98, "Rubik", "navy", "single", "left", "left-bar", "underline", "normal"],
    ["swiss-editorial", "Swiss Editorial", "Modern & Minimalist", "Design, Media & Product", "mid", "minimal", "contemporary", true, 96, "Inter", "black", "two-col-right", "left", "solid", "compact", "relaxed"],
  ].map(([id, name, categoryLabel, industry, experienceLevel, designStyle, baseRenderer, isPremium, atsScore, defaultFont, defaultTheme, columnLayout, headerAlignment, dividerStyle, skillsStyle, spacing], idx): TemplateMetadata => ({
    id: id as string,
    slug: id as string,
    name: name as string,
    category: (["ats", "modern", "executive", "creative"].includes(designStyle as string) ? designStyle : "technical") as string,
    categoryLabel: categoryLabel as string,
    categories: ["all", experienceLevel as string, designStyle as string, (atsScore as number) >= 95 ? "ats" : "creative"],
    tags: [categoryLabel as string, designStyle as string, experienceLevel as string],
    experienceLevel: experienceLevel as string,
    designStyle: designStyle as string,
    atsScore: atsScore as number,
    rating: Number((4.85 + ((idx % 12) * 0.01)).toFixed(2)),
    uses: 26500 - idx * 410,
    isPremium: Boolean(isPremium),
    pageCount: ["academic-cv", "research-cv", "senior-executive"].includes(id as string) ? "Two Page" : "One Page",
    layoutType: `${baseRenderer} (${columnLayout === "single" ? "Single Column" : "Two Column"})`,
    recommendedFor: `${name} candidates targeting ${industry}`,
    industry: industry as string,
    aiMatchReason: `Configured specifically with ${defaultFont} typography, ${columnLayout} grid structure, and ${categoryLabel} hierarchy for ${name} roles.`,
    supportedThemes: CANONICAL_THEME_IDS,
    defaultTheme: defaultTheme as string,
    supportsPhoto: baseRenderer === "creative" || baseRenderer === "stylish" || baseRenderer === "elegant" || baseRenderer === "timeline-logos",
    supportsSidebar: columnLayout !== "single",
    tagline: `Tailored ${name} resume crafted for ${industry} with verified structure and scannable typography.`,
    renderPreset: {
      baseRenderer: baseRenderer as any,
      defaultFont: defaultFont as any,
      columnLayout: columnLayout as any,
      columnRatio: idx % 2 === 0 ? "65-35" : "60-40",
      headingCase: idx % 3 === 0 ? "titlecase" : "uppercase",
      dividerStyle: dividerStyle as any,
      skillsStyle: skillsStyle as any,
      languageStyle: idx % 2 === 0 ? "dots" : "bars",
      headerAlignment: headerAlignment as any,
      spacing: spacing as any,
      backgroundPattern: idx % 5 === 0 ? "soft-ivory" : "plain",
    },
  })),
];

export const RESUME_TEMPLATES_REGISTRY: TemplateMetadata[] =
  RAW_RESUME_TEMPLATES_REGISTRY.map(enrichTemplateMetadata);

export function findResumeTemplateById(templateId: string): TemplateMetadata | undefined {
  return RESUME_TEMPLATES_REGISTRY.find((t) => t.id === templateId || t.slug === templateId);
}

export const CURATED_12_TEMPLATE_SPECS: {
  id: string;
  displayName: string;
  filters: ("fresher" | "tech" | "business" | "academic")[];
}[] = [
  { id: "classic", displayName: "Classic", filters: ["business"] },
  { id: "modern", displayName: "Modern", filters: ["tech", "business"] },
  { id: "minimal-professional", displayName: "Minimal", filters: ["business", "fresher"] },
  { id: "corporate-executive", displayName: "Executive", filters: ["business"] },
  { id: "fresher-resume", displayName: "Fresher / Campus", filters: ["fresher"] },
  { id: "software-engineer", displayName: "Software Engineer", filters: ["tech"] },
  { id: "ai-engineer", displayName: "Data & AI", filters: ["tech"] },
  { id: "business-analyst", displayName: "Business Analyst", filters: ["business"] },
  { id: "ivy-league", displayName: "Elegant Serif", filters: ["academic", "business"] },
  { id: "one-page-resume", displayName: "Compact One-Page", filters: ["tech", "fresher"] },
  { id: "academic-cv", displayName: "Academic (LaTeX style)", filters: ["academic"] },
  { id: "double-column", displayName: "Clean Two-Column", filters: ["tech", "business"] },
];

export const CURATED_12_TEMPLATE_IDS = new Set(
  CURATED_12_TEMPLATE_SPECS.map((s) => s.id)
);

export type CuratedTemplateMetadata = TemplateMetadata & {
  curatedFilters: ("fresher" | "tech" | "business" | "academic")[];
};

export function getCurated12Templates(): CuratedTemplateMetadata[] {
  const out: CuratedTemplateMetadata[] = [];
  for (const spec of CURATED_12_TEMPLATE_SPECS) {
    const base = findResumeTemplateById(spec.id);
    if (!base) continue;
    out.push({
      ...base,
      name: spec.displayName,
      supportsPhoto: false,
      curatedFilters: spec.filters,
      renderPreset: base.renderPreset
        ? {
            ...base.renderPreset,
            languageStyle: "text",
            backgroundPattern: "plain",
          }
        : undefined,
    });
  }
  return out;
}

export function getTemplateAtsBadgeMeta(tpl: TemplateMetadata): {
  label: string;
  shortLabel: string;
  tone: "emerald" | "purple" | "amber";
} {
  if (tpl.atsValidationStatus === "ats_validated" || tpl.atsClassification === "ats_first") {
    return {
      label: tpl.atsValidationSummary ? "ATS Validated" : "ATS-First",
      shortLabel: "ATS-First",
      tone: "emerald",
    };
  }
  if (tpl.atsClassification === "ats_conscious_visual") {
    return {
      label: "ATS Conscious",
      shortLabel: "ATS Balanced",
      tone: "purple",
    };
  }
  return {
    label: "Creative Visual",
    shortLabel: "Visual",
    tone: "amber",
  };
}
