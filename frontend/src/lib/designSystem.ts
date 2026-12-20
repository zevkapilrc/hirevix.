/**
 * Hirevix Architectural Forest & Mist Design System
 * Primary Brand Green: #5F4A8B | Canvas: #F7F5F2 | Surface: #FFFFFF | Ink: #28252D
 */

export const HirevixDesignSystem = {
  name: "Hirevix Forest & Mist System",
  version: "4.0",

  primaryColors: {
    background: "#F7F5F2",
    secondaryBackground: "#F7F5F2",
    cardBackground: "#FFFFFF",
    elevatedSurface: "#FFFFFF",
    hoverSurface: "#E8DFF0",
  },

  brandColors: {
    primary: "#5F4A8B",
    deep: "#392A59",
    dark: "#28252D",
    hover: "#49376F",
    soft: "#F7F5F2",
    veryLight: "#E8DFF0",
    softBackground: "rgba(49, 71, 58, 0.08)",
  },

  typographyColors: {
    primary: "#28252D",
    secondary: "#575163",
    muted: "#7E778B",
    disabled: "#7E778B",
  },

  semanticColors: {
    success: {
      main: "#1E6B4F",
      bg: "#E3F2EC",
    },
    warning: {
      main: "#8F6224",
      bg: "#F5EFE2",
    },
    error: {
      main: "#A63A3A",
      bg: "#F8EBEB",
    },
    info: {
      main: "#2E586D",
      bg: "#E7F0F5",
    },
  },

  atsScoreColors: {
    range0_39: "#A63A3A",
    range40_59: "#8F6224",
    range60_79: "#2E586D",
    range80_89: "#1E6B4F",
    range90_100: "#5F4A8B",
  },

  chartColors: {
    primary: "#5F4A8B",
    secondary: "#7966A0",
    success: "#1E6B4F",
    warning: "#8F6224",
    error: "#A63A3A",
    info: "#2E586D",
  },

  borders: {
    normal: "#E6E1EC",
    hover: "#CFC7DC",
    active: "#5F4A8B",
  },

  shadows: {
    cards: "0 1px 2px rgba(49, 71, 58, 0.05)",
    premiumGlow: "0 2px 8px rgba(49, 71, 58, 0.10)",
    hoverGlow: "0 6px 18px rgba(49, 71, 58, 0.16)",
  },

  gradients: {
    brandGradient: "none",
    darkSurface: "none",
    heroAccent: "none",
  },

  fonts: {
    headings: 'var(--font-manrope), var(--font-inter), "Manrope", sans-serif',
    body: 'var(--font-manrope), var(--font-inter), "Manrope", sans-serif',
    numbers: 'var(--font-manrope), var(--font-inter), "Manrope", sans-serif',
    display: 'var(--font-manrope), var(--font-inter), "Manrope", sans-serif',
    data: 'var(--font-manrope), var(--font-inter), "Manrope", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
} as const;

export function getAtsScoreColor(score: number): {
  color: string;
  category: "Critical" | "Low" | "Moderate" | "Good" | "Excellent";
  bg: string;
  border: string;
  text: string;
} {
  if (score < 40) {
    return {
      color: "#A63A3A",
      category: "Critical",
      bg: "rgba(166, 58, 58, 0.10)",
      border: "rgba(166, 58, 58, 0.25)",
      text: "text-[#A63A3A]",
    };
  }
  if (score < 60) {
    return {
      color: "#8F6224",
      category: "Low",
      bg: "rgba(143, 98, 36, 0.10)",
      border: "rgba(143, 98, 36, 0.25)",
      text: "text-[#8F6224]",
    };
  }
  if (score < 80) {
    return {
      color: "#2E586D",
      category: "Moderate",
      bg: "rgba(46, 88, 109, 0.10)",
      border: "rgba(46, 88, 109, 0.25)",
      text: "text-[#2E586D]",
    };
  }
  if (score < 90) {
    return {
      color: "#1E6B4F",
      category: "Good",
      bg: "rgba(30, 107, 79, 0.10)",
      border: "rgba(30, 107, 79, 0.25)",
      text: "text-[#1E6B4F]",
    };
  }
  return {
    color: "#5F4A8B",
    category: "Excellent",
    bg: "rgba(49, 71, 58, 0.10)",
    border: "rgba(49, 71, 58, 0.28)",
    text: "text-[#5F4A8B]",
  };
}
