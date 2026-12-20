/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX DESIGN TOKENS — TypeScript (Canonical Single Source of Truth)
 * Primary Purple (#5F4A8B) · Deep Purple (#49376F) · Soft Purple (#7966A0)
 * Signature Butter Cream (#FEF8D4) · Lavender Tint (#E8DFF0)
 * Pure White (#FFFFFF) · Warm Neutral (#F7F5F2) · Soft Charcoal (#28252D)
 * ═══════════════════════════════════════════════════════════════
 */

/* ── 1. OFFICIAL ROYAL PURPLE BRAND SCALE ─────────────────────── */
export const BRAND_FOREST = {
  950: "#2D2147",
  900: "#392A59",
  800: "#49376F",
  700: "#49376F", // Deep Purple / Primary Hover
  600: "#5F4A8B", // OFFICIAL PRIMARY BRAND PURPLE
  500: "#7966A0", // Soft Purple
  400: "#9484B5",
  300: "#B8ACCA",
  200: "#D9CEE6",
  100: "#E8DFF0", // Lavender Tint
  50:  "#F7F5F2", // Warm Neutral Canvas
} as const;

export const BRAND_AUBERGINE = BRAND_FOREST;
export const BRAND_PURPLE = BRAND_FOREST;
export const PURPLE = BRAND_FOREST;
export const BUTTER_CREAM = "#FEF8D4";
export const WARM_NEUTRAL = "#F7F5F2";
export const SOFT_CHARCOAL = "#28252D";
export const PRIMARY_PURPLE = "#5F4A8B";
export const PRIMARY_PURPLE_HOVER = "#49376F";
export const PRIMARY_PURPLE_TINT = "#E8DFF0";
export const PRIMARY_PURPLE_DEEP = "#49376F";

/* Backward compatibility scales */
export const BRAND_NAVY = {
  950: "#2D2147",
  900: "#28252D",
  800: "#392A59",
  700: "#49376F",
  600: "#5F4A8B",
  500: "#7966A0",
  400: "#7E778B",
  300: "#AEA7BA",
  200: "#E6E1EC",
  100: "#E8DFF0",
  50:  "#F7F5F2",
} as const;

export const NAVY = BRAND_NAVY;
export const PRIMARY_NAVY = "#5F4A8B";
export const PRIMARY_HOVER = "#49376F";
export const PRIMARY_ACTIVE = "#392A59";

export const WINE = BRAND_FOREST;
export const BRAND_BLUE = BRAND_FOREST;
export const COBALT_SCALE = BRAND_FOREST;
export const NAVY_SCALE = BRAND_FOREST;
export const BURGUNDY_SCALE = BRAND_FOREST;

export const ACTION_AZURE = {
  500:   "#5F4A8B",
  600:   "#49376F",
  400:   "#7966A0",
  tint:  "#E8DFF0",
} as const;

export const PRIMARY_BLUE = "#5F4A8B";
export const PRIMARY_BLUE_HOVER = "#49376F";

/* ── 2. HARMONIZED BRAND FEATURE ACCENTS ───────────────────────── */
export const FEATURE_COLORS = {
  resume:    "#5F4A8B",
  ats:       "#49376F",
  career:    "#7966A0",
  interview: "#5F4A8B",
  jobs:      "#247A57",
  tools:     "#49376F",
  amber:     "#9C6B21",
} as const;

export const FEATURE_ACCENTS = {
  resume:    { main: "#5F4A8B", tint: "#E8DFF0" },
  skills:    { main: "#49376F", tint: "#E8DFF0" },
  ats:       { main: "#5F4A8B", tint: "#FEF8D4" },
  radar:     { main: "#7966A0", tint: "#E8DFF0" },
  career:    { main: "#5F4A8B", tint: "#FEF8D4" },
  interview: { main: "#49376F", tint: "#E8DFF0" },
  jobs:      { main: "#247A57", tint: "#E7F4EE" },
  tools:     { main: "#7966A0", tint: "#FEF8D4" },
  amber:     { main: "#9C6B21", tint: "#FEF8D4" },
} as const;

export const HIGHLIGHT_AMBER = "#FEF8D4";
export const AMBER = "#9C6B21";

/* ── 3. SEMANTIC STATUS ────────────────────────────────────────── */
export const SEMANTIC = {
  success: { main: "#247A57", tint: "#E7F4EE", text: "#247A57" },
  warning: { main: "#9C6B21", tint: "#FEF8D4", text: "#7D5417" },
  danger:  { main: "#B34040", tint: "#FCEEEE", text: "#B34040" },
  info:    { main: "#4D5E8C", tint: "#EDF1FA", text: "#4D5E8C" },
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
      hex: "#1E6B4F",
      bgClass: "bg-[#E3F2EC]",
      textClass: "text-[#1E6B4F]",
      borderClass: "border-[#B8D9CC]",
      label: "Excellent",
    };
  }
  if (score >= 60) {
    return {
      hex: "#31473A",
      bgClass: "bg-[#E1ECE8]",
      textClass: "text-[#31473A]",
      borderClass: "border-[#CFDCD7]",
      label: "Good",
    };
  }
  if (score >= 40) {
    return {
      hex: "#8F6224",
      bgClass: "bg-[#F5EFE2]",
      textClass: "text-[#8F6224]",
      borderClass: "border-[#DFCFAF]",
      label: "Needs Attention",
    };
  }
  return {
    hex: "#A63A3A",
    bgClass: "bg-[#F8EBEB]",
    textClass: "text-[#A63A3A]",
    borderClass: "border-[#E2C1C1]",
    label: "Critical Issues",
  };
}

/* ── 4. MIST GRAY CANVAS & ARCHITECTURAL SURFACES ─────────────── */
export const NEUTRALS = {
  ink:            "#141F19",
  muted:          "#3E5046",
  onDarkMuted:    "#9EB7A8",
  border:         "#CFDCD7",
  lavenderBorder: "#CFDCD7",
  surface:        "#EDF4F2",
  white:          "#FFFFFF",
} as const;

export const BRAND_COLORS = {
  primary: "#31473A",
  primaryHover: "#26382E",
  primaryActive: "#1D2D24",
  primarySubtle: "#E1ECE8",
  text: "#141F19",
  textSecondary: "#3E5046",
  border: "#CFDCD7",
  borderStrong: "#B4C7C0",
  surfaceSecondary: "#E1ECE8",
  warmIvory: "#EDF4F2",
  softRose: "#CFDCD7",
  champagne: "#4A6B58",
  champagneSoft: "#E5EFEA",
  charcoal: "#141F19",
  brass: "#4A6B58",
  brassSoft: "#E5EFEA",
};

export const LIGHT_SURFACES = {
  pageBg: "#EDF4F2",
  surface: "#FFFFFF",
  surfaceSecondary: "#E1ECE8",
  softSurface: "#F5F9F8",
  mutedSurface: "#D6E4DF",
  textPrimary: "#141F19",
  textSecondary: "#3E5046",
  textMuted: "#5E7166",
  border: "#CFDCD7",
  borderStrong: "#B4C7C0",
};

export const WARM_NEUTRALS = {
  paper: "#FFFFFF",
  subtle: "#EDF4F2",
  border: "#CFDCD7",
};

export const RADII = {
  card:      "12px",
  modal:     "16px",
  button:    "8px",
  input:     "8px",
  pill:      "9999px",
} as const;

/* ── 5. GLOBAL TYPOGRAPHY TOKENS ──────────────────────────────── */
export const TYPOGRAPHY_FAMILIES = {
  bricolageGrotesque: "var(--font-bricolage-grotesque), 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif",
  manrope: "var(--font-manrope), 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  inter: "var(--font-inter), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  geistMono: "var(--font-geist-mono), 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;

export const TYPOGRAPHY_ROLES = {
  heroHeading:     { fontFamily: TYPOGRAPHY_FAMILIES.bricolageGrotesque, fontWeight: 750 },
  pageHeading:     { fontFamily: TYPOGRAPHY_FAMILIES.bricolageGrotesque, fontWeight: 700 },
  sectionHeading:  { fontFamily: TYPOGRAPHY_FAMILIES.bricolageGrotesque, fontWeight: 600 },
  bodyText:        { fontFamily: TYPOGRAPHY_FAMILIES.inter,              fontWeight: 400 },
  button:          { fontFamily: TYPOGRAPHY_FAMILIES.inter,              fontWeight: 600 },
  navigation:      { fontFamily: TYPOGRAPHY_FAMILIES.inter,              fontWeight: 500 },
  dashboardNumber: { fontFamily: TYPOGRAPHY_FAMILIES.inter,              fontWeight: 600 },
  technicalLabel:  { fontFamily: TYPOGRAPHY_FAMILIES.geistMono,          fontWeight: 400 },
} as const;
