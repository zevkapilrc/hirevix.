/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX DESIGN TOKENS — TypeScript (Canonical Single Source of Truth)
 * White Canvas · Soft Lavender · Royal Purple Accents
 * ═══════════════════════════════════════════════════════════════
 */

/* ── 1. PRIMARY ROYAL PURPLE SCALE ─────────────────────────── */
export const BRAND_PURPLE = {
  950: "#2E1065",
  900: "#3B0764",
  800: "#431DB5",
  700: "#5427D9", // Primary Purple Hover
  600: "#6941F5", // PRIMARY BRAND ACTION
  500: "#7C3AED",
  400: "#8B5CF6",
  300: "#A78BFA",
  200: "#C4B5FD",
  100: "#DDD6FE", // Lavender border
  50:  "#F0ECFF", // Soft lavender tint
} as const;

export const PURPLE = BRAND_PURPLE;
export const PRIMARY_PURPLE = "#6941F5";
export const PRIMARY_PURPLE_HOVER = "#5427D9";
export const PRIMARY_PURPLE_TINT = "#F0ECFF";
export const PRIMARY_PURPLE_DEEP = "#431DB5";

/* Backward compatibility scales */
export const BRAND_NAVY = {
  950: "#0F172A",
  900: "#1E293B",
  800: "#334155",
  700: "#475569",
  600: "#5427D9",
  500: "#6941F5",
  400: "#8B5CF6",
  300: "#C4B5FD",
  200: "#DDD6FE",
  100: "#F0ECFF",
  50:  "#F8F7FF",
} as const;

export const NAVY = BRAND_NAVY;
export const PRIMARY_NAVY = "#6941F5";
export const PRIMARY_HOVER = "#5427D9";
export const PRIMARY_ACTIVE = "#431DB5";

export const WINE = BRAND_PURPLE;
export const BRAND_BLUE = BRAND_PURPLE;
export const COBALT_SCALE = BRAND_PURPLE;
export const NAVY_SCALE = BRAND_PURPLE;
export const BURGUNDY_SCALE = BRAND_PURPLE;

export const ACTION_AZURE = {
  500:   "#6941F5",
  600:   "#5427D9",
  400:   "#8B5CF6",
  tint:  "#F0ECFF",
} as const;

export const PRIMARY_BLUE = "#6941F5";
export const PRIMARY_BLUE_HOVER = "#5427D9";

/* ── 2. FEATURE ACCENTS ───────────────────────────────────────── */
export const FEATURE_COLORS = {
  resume:    "#6941F5", // Royal Purple
  ats:       "#10B981", // Emerald ATS
  career:    "#7C3AED", // Violet Career
  interview: "#F59E0B", // Amber Interview
  jobs:      "#10B981", // Green Jobs
  tools:     "#8B5CF6", // Purple Tools
  amber:     "#F59E0B",
} as const;

export const FEATURE_ACCENTS = {
  resume:    { main: "#6941F5", tint: "#F0ECFF" },
  skills:    { main: "#10B981", tint: "#ECFDF5" },
  ats:       { main: "#10B981", tint: "#ECFDF5" },
  radar:     { main: "#7C3AED", tint: "#F0ECFF" },
  career:    { main: "#7C3AED", tint: "#F0ECFF" },
  interview: { main: "#F59E0B", tint: "#FAF8FF" },
  jobs:      { main: "#10B981", tint: "#ECFDF5" },
  tools:     { main: "#8B5CF6", tint: "#F0ECFF" },
  amber:     { main: "#F59E0B", tint: "#FAF8FF" },
} as const;

export const HIGHLIGHT_AMBER = "#F59E0B";
export const AMBER = "#F59E0B";

/* ── 3. SEMANTIC STATUS (WCAG AA COMPLIANT) ───────────────────── */
export const SEMANTIC = {
  success: { main: "#10B981", tint: "#ECFDF5", text: "#065F46" },
  warning: { main: "#F59E0B", tint: "#FAF8FF", text: "#D97706" },
  danger:  { main: "#EF4444", tint: "#FEF2F2", text: "#991B1B" },
  info:    { main: "#6941F5", tint: "#F0ECFF", text: "#431DB5" },
} as const;

/* Deterministic score color helper for ScoreGauge */
export interface ScoreColorInfo {
  hex: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  label: string;
}

export function getScoreColor(score: number): ScoreColorInfo {
  if (score >= 80) {
    return {
      hex: "#10B981",
      bgClass: "bg-[#ECFDF5]",
      textClass: "text-[#065F46]",
      borderClass: "border-[#ECFDF5]",
      label: "Excellent",
    };
  }
  if (score >= 60) {
    return {
      hex: "#6941F5",
      bgClass: "bg-[#F0ECFF]",
      textClass: "text-[#431DB5]",
      borderClass: "border-[#DDD6FE]",
      label: "Good",
    };
  }
  if (score >= 40) {
    return {
      hex: "#F59E0B",
      bgClass: "bg-[#FAF8FF]",
      textClass: "text-[#D97706]",
      borderClass: "border-[#FDE68A]",
      label: "Needs Attention",
    };
  }
  return {
    hex: "#EF4444",
    bgClass: "bg-[#FEF2F2]",
    textClass: "text-[#991B1B]",
    borderClass: "border-[#FECACA]",
    label: "Critical Issues",
  };
}

/* ── 4. WHITE CANVAS & SOFT LAVENDER SURFACES ─────────────────── */
export const NEUTRALS = {
  ink:         "#0F172A", // Primary typography (Slate 900)
  muted:       "#475569", // Secondary text (Slate 600)
  onDarkMuted: "#94A3B8",
  border:      "#E5E9F0", // Clean subtle border
  lavenderBorder: "#E9E2FF",
  surface:     "#F8F7FF", // Soft lavender bento background
  white:       "#FFFFFF", // Pure white card surface
} as const;

/* Legacy Theme Compatibility Objects */
export const BRAND_COLORS = {
  primary: "#6941F5",
  primaryHover: "#5427D9",
  primaryActive: "#431DB5",
  primarySubtle: "#F0ECFF",
  text: "#0F172A",
  textSecondary: "#475569",
  border: "#E5E9F0",
  borderStrong: "#E9E2FF",
  surfaceSecondary: "#F8F7FF",
  brass: "#F59E0B",
  brassSoft: "#FAF8FF",
};

export const LIGHT_SURFACES = {
  pageBg: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceSecondary: "#F8F7FF",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#51607A",
  border: "#E5E9F0",
  borderStrong: "#E9E2FF",
};

export const WARM_NEUTRALS = {
  paper: "#FFFFFF",
  subtle: "#F8F7FF",
  border: "#E5E9F0",
};

/* ── 5. UNIFORM 20PX RADII & PILL BUTTONS ─────────────────────── */
export const RADII = {
  card:      "20px",
  modal:     "24px",
  button:    "9999px",
  input:     "12px",
  pill:      "9999px",
} as const;
