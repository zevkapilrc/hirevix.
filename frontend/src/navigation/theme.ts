// HIREVIX NAVIGATION DESIGN SYSTEM & COLOR SPECIFICATIONS
// Aligned with Forest Green (#5F4A8B) & Mist Gray (#F7F5F2)

import {
  BRAND_COLORS,
  FEATURE_ACCENTS,
  LIGHT_SURFACES,
} from "@/src/styles/tokens";

export const HIREVIX_COLORS = {
  navy: BRAND_COLORS.text,
  deepNavy: BRAND_COLORS.primary,
  navySurface: BRAND_COLORS.primaryActive,
  cobalt: BRAND_COLORS.primary,
  cobaltHover: BRAND_COLORS.primaryHover,
  cobaltSoft: BRAND_COLORS.primarySubtle,
  cobaltBorder: BRAND_COLORS.borderStrong,

  burgundy: BRAND_COLORS.primary,
  deepBurgundy: BRAND_COLORS.primaryActive,
  secondaryBurgundy: BRAND_COLORS.primaryHover,
  lightBurgundy: BRAND_COLORS.primaryHover,
  hoverBurgundy: BRAND_COLORS.primaryHover,
  softBurgundy: BRAND_COLORS.primarySubtle,
  tintBurgundy: BRAND_COLORS.surfaceSecondary,

  background: LIGHT_SURFACES.pageBg,
  surface: LIGHT_SURFACES.surface,
  softSurface: LIGHT_SURFACES.surfaceSecondary,
  primaryText: LIGHT_SURFACES.textPrimary,
  secondaryText: LIGHT_SURFACES.textSecondary,
  mutedText: LIGHT_SURFACES.textMuted,
  border: LIGHT_SURFACES.border,
  dropdownBorder: LIGHT_SURFACES.border,
  dropdownBorderHover: LIGHT_SURFACES.borderStrong,
  navbarBorder: LIGHT_SURFACES.border,

  resume: FEATURE_ACCENTS.resume.main,
  resumeSoft: FEATURE_ACCENTS.resume.tint,
  templates: FEATURE_ACCENTS.skills.main,
  templatesSoft: FEATURE_ACCENTS.skills.tint,
  career: FEATURE_ACCENTS.radar.main,
  careerSoft: FEATURE_ACCENTS.radar.tint,
  skillgap: FEATURE_ACCENTS.skills.main,
  skillgapSoft: FEATURE_ACCENTS.skills.tint,
  learning: FEATURE_ACCENTS.radar.main,
  learningSoft: FEATURE_ACCENTS.radar.tint,
  jobs: FEATURE_ACCENTS.jobs.main,
  jobsSoft: FEATURE_ACCENTS.jobs.tint,
  interview: FEATURE_ACCENTS.interview.main,
  interviewSoft: FEATURE_ACCENTS.interview.tint,
  tools: FEATURE_ACCENTS.tools.main,
  toolsSoft: FEATURE_ACCENTS.tools.tint,
} as const;

export type NavigationCategoryKey =
  | "resume"
  | "templates"
  | "tools"
  | "career"
  | "learning"
  | "jobs"
  | "interview"
  | "pricing"
  | "about";

export interface CategoryTheme {
  key: NavigationCategoryKey;
  name: string;
  primaryColor: string;
  softBg: string;
  hoverBg: string;
  borderHover: string;
  headerAccent: string;
}

export const CATEGORY_THEMES: Record<NavigationCategoryKey, CategoryTheme> = {
  resume: {
    key: "resume",
    name: "Resume AI",
    primaryColor: BRAND_COLORS.primary,
    softBg: BRAND_COLORS.surfaceSecondary,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primary,
  },
  templates: {
    key: "templates",
    name: "Templates",
    primaryColor: BRAND_COLORS.primary,
    softBg: BRAND_COLORS.primarySubtle,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primary,
  },
  tools: {
    key: "tools",
    name: "Tools",
    primaryColor: "#B8563A",
    softBg: "#FBEFEA",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#EAC5B8",
    headerAccent: "#B8563A",
  },
  career: {
    key: "career",
    name: "Career",
    primaryColor: "#2B5B84",
    softBg: "#EAF1F8",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#BED4EB",
    headerAccent: "#2B5B84",
  },
  learning: {
    key: "learning",
    name: "Learning",
    primaryColor: "#1E7A55",
    softBg: "#E3F4EC",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#B8DFCD",
    headerAccent: "#1E7A55",
  },
  jobs: {
    key: "jobs",
    name: "Jobs",
    primaryColor: "#0F766E",
    softBg: "#E5F4F2",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#B5DFDA",
    headerAccent: "#0F766E",
  },
  interview: {
    key: "interview",
    name: "Interview",
    primaryColor: "#B07D3C",
    softBg: "#FEF8D4",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#E5D2B0",
    headerAccent: "#B07D3C",
  },
  pricing: {
    key: "pricing",
    name: "Pricing",
    primaryColor: BRAND_COLORS.primary,
    softBg: BRAND_COLORS.primarySubtle,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primary,
  },
  about: {
    key: "about",
    name: "About",
    primaryColor: BRAND_COLORS.text,
    softBg: BRAND_COLORS.surfaceSecondary,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.border,
    headerAccent: BRAND_COLORS.primary,
  },
};

export function getCategoryTheme(category: NavigationCategoryKey | string = "resume"): CategoryTheme {
  const normalized = category.toLowerCase() as NavigationCategoryKey;
  return CATEGORY_THEMES[normalized] || CATEGORY_THEMES.resume;
}
