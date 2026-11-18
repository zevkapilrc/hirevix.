/**
 * 🎨 Hirevix Design System Master (Violet, Lavender & Deep Ink Editorial)
 * Canonical Design Tokens & Helper Utilities
 * Primary Brand Action: #5B3FD9 | Canvas: #FFFFFF / #FAF8FF | Deep Ink: #1B1535
 */

export const HirevixDesignSystem = {
  name: "Hirevix Design System",
  version: "3.1",

  primaryColors: {
    background: "#FFFFFF",           // Pure White Canvas
    secondaryBackground: "#FAF8FF",  // Airy Base Canvas
    cardBackground: "#FFFFFF",       // Pure White Card Surface
    elevatedSurface: "#FFFFFF",      // Elevated Content
    hoverSurface: "#F3EFFF",         // Soft Lavender Hover
  },

  brandColors: {
    primary: "#5B3FD9",             // Canonical Brand Primary (#5B3FD9)
    deep: "#3A2692",                // Brand Active (#3A2692)
    dark: "#1B1535",                // Brand Ink (#1B1535)
    hover: "#4A31B8",               // Brand Primary Hover (#4A31B8)
    soft: "#FAF8FF",                // Base Canvas Soft (#FAF8FF)
    veryLight: "#F3EFFF",           // Soft Pill Hover (#F3EFFF)
    softBackground: "rgba(91, 63, 217, 0.08)",
  },

  typographyColors: {
    primary: "#1B1535",             // High-contrast Headings (#1B1535)
    secondary: "#3B3558",           // Subheadings & Labels (#3B3558)
    muted: "#6B6585",               // Secondary & Body (#6B6585)
    disabled: "#B7B2CC",            // Disabled / Hairlines (#B7B2CC)
  },

  semanticColors: {
    success: {
      main: "#16A34A",
      bg: "#F0FDF4",
    },
    warning: {
      main: "#D97706",
      bg: "#FFFBEB",
    },
    error: {
      main: "#DC2626",
      bg: "#FEF2F2",
    },
    info: {
      main: "#2563EB",
      bg: "#EFF6FF",
    },
  },

  atsScoreColors: {
    range0_39: "#DC2626",
    range40_59: "#D97706",
    range60_79: "#2563EB",
    range80_89: "#16A34A",
    range90_100: "#16A34A",
  },

  chartColors: {
    primary: "#5B3FD9",
    secondary: "#7355EA",
    success: "#16A34A",
    warning: "#D97706",
    error: "#DC2626",
    info: "#2563EB",
  },

  borders: {
    normal: "#E7E3F5",
    hover: "#D9CEFF",
    active: "#5B3FD9",
  },

  shadows: {
    cards: "0 1px 2px rgba(18, 13, 43, 0.04)",
    premiumGlow: "0 2px 8px rgba(91, 63, 217, 0.08)",
    hoverGlow: "0 4px 16px rgba(91, 63, 217, 0.15)",
  },

  gradients: {
    brandGradient: "none",
    darkSurface: "none",
    heroAccent: "none",
  },

  fonts: {
    headings: 'var(--font-satoshi), var(--font-heading), "Satoshi", sans-serif',
    body: 'var(--font-general-sans), var(--font-body), "General Sans", sans-serif',
    numbers: 'var(--font-general-sans), var(--font-numeric), "General Sans", sans-serif',
    display: 'var(--font-satoshi), var(--font-display), "Satoshi", sans-serif',
    data: 'var(--font-general-sans), var(--font-numeric), "General Sans", sans-serif',
    mono: 'var(--font-geist-mono), var(--font-mono), "Geist Mono", monospace',
  },
} as const;

/**
 * Returns the exact ATS score color for a score between 0 and 100
 */
export function getAtsScoreColor(score: number): {
  color: string;
  category: "Critical" | "Low" | "Moderate" | "Good" | "Excellent";
  bg: string;
  border: string;
  text: string;
} {
  if (score < 40) {
    return {
      color: "#EF4444",
      category: "Critical",
      bg: "rgba(239, 68, 68, 0.12)",
      border: "rgba(239, 68, 68, 0.3)",
      text: "text-red-400",
    };
  }
  if (score < 60) {
    return {
      color: "#F97316",
      category: "Low",
      bg: "rgba(249, 115, 22, 0.12)",
      border: "rgba(249, 115, 22, 0.3)",
      text: "text-orange-400",
    };
  }
  if (score < 80) {
    return {
      color: "#FACC15",
      category: "Moderate",
      bg: "rgba(250, 204, 21, 0.12)",
      border: "rgba(250, 204, 21, 0.3)",
      text: "text-yellow-400",
    };
  }
  if (score < 90) {
    return {
      color: "#84CC16",
      category: "Good",
      bg: "rgba(132, 204, 22, 0.12)",
      border: "rgba(132, 204, 22, 0.3)",
      text: "text-lime-400",
    };
  }
  return {
    color: "#22C55E",
    category: "Excellent",
    bg: "rgba(34, 197, 94, 0.12)",
    border: "rgba(34, 197, 94, 0.3)",
    text: "text-emerald-400",
  };
}
