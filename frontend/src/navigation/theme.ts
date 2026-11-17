// HIREVIX NAVIGATION DESIGN SYSTEM & COLOR SPECIFICATIONS
// Aligned with tokens.css, tokens.ts & tailwind.config.ts

import {
  COBALT_SCALE,
  NAVY_SCALE,
  BRAND_COLORS,
  FEATURE_ACCENTS,
  LIGHT_SURFACES,
  WARM_NEUTRALS,
  BURGUNDY_SCALE,
} from "@/src/styles/tokens";

export const HIREVIX_COLORS = {
  // Canonical Brand: Deep Wine & Warm Ivory
  navy: BRAND_COLORS.text,
  deepNavy: BRAND_COLORS.primary,
  navySurface: BRAND_COLORS.primaryActive,
  cobalt: BRAND_COLORS.primary,
  cobaltHover: BRAND_COLORS.primaryHover,
  cobaltSoft: BRAND_COLORS.primarySubtle,
  cobaltBorder: BRAND_COLORS.borderStrong,

  // Compatibility mapping for legacy references
  burgundy: BRAND_COLORS.primary,
  deepBurgundy: BRAND_COLORS.primaryActive,
  secondaryBurgundy: BRAND_COLORS.primaryHover,
  lightBurgundy: BRAND_COLORS.primaryHover,
  hoverBurgundy: BRAND_COLORS.primaryHover,
  softBurgundy: BRAND_COLORS.primarySubtle,
  tintBurgundy: BRAND_COLORS.surfaceSecondary,

  // Surfaces & Neutrals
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

  // Feature Module Accents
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
  | "organizations"
  | "pricing"
  | "about";

export interface CategoryTheme {
  key: NavigationCategoryKey;
  name: string;
  primaryColor: string; // The stronger icon and title-hover color
  softBg: string; // The icon container background
  hoverBg: string; // The menu item hover background tint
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
    primaryColor: BRAND_COLORS.brass,
    softBg: BRAND_COLORS.brassSoft,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.brass,
  },
  career: {
    key: "career",
    name: "Career",
    primaryColor: BRAND_COLORS.primaryHover,
    softBg: BRAND_COLORS.primarySubtle,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primaryHover,
  },
  learning: {
    key: "learning",
    name: "Learning",
    primaryColor: BRAND_COLORS.primaryHover,
    softBg: BRAND_COLORS.primarySubtle,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primaryHover,
  },
  jobs: {
    key: "jobs",
    name: "Jobs",
    primaryColor: "#3F6B50",
    softBg: "#E8F0E8",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#C2D9C8",
    headerAccent: "#3F6B50",
  },
  interview: {
    key: "interview",
    name: "Interview",
    primaryColor: "#8A5B21",
    softBg: "#F7EDDA",
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: "#ECD9B5",
    headerAccent: "#8A5B21",
  },
  organizations: {
    key: "organizations",
    name: "Organizations",
    primaryColor: BRAND_COLORS.primary,
    softBg: BRAND_COLORS.surfaceSecondary,
    hoverBg: BRAND_COLORS.surfaceSecondary,
    borderHover: BRAND_COLORS.borderStrong,
    headerAccent: BRAND_COLORS.primary,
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
