import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Master Brand Primary Violet Scale ── */
        violet: {
          500: "#7355EA",
          600: "#5B3FD9", // Brand Primary Action
          700: "#4A31B8", // Hover
          800: "#3A2692", // Deep
          DEFAULT: "#5B3FD9",
        },
        primary: {
          DEFAULT: "#5B3FD9",
          50:  "#FAF8FF",
          100: "#F3EFFF",
          200: "#E9E2FF",
          300: "#D9CEFF",
          400: "#8B5CF6",
          500: "#7355EA",
          600: "#5B3FD9", // Brand Primary
          700: "#4A31B8",
          800: "#3A2692",
          900: "#1B1535",
          950: "#120D2B",
        },
        "primary-2": "#7C5CFF",
        deep: "#1D1550",
        soft: "#EFEAFF",
        muted: "#6B6585",
        line: "#E7E3F5",
        success: "#16A34A",
        warning: "#D97706",
        danger: "#DC2626",
        info: "#2563EB",

        /* ── Area Tints (Product Area Coding) ── */
        tint: {
          lavender: "#F1ECFF", // Resume
          mint:     "#E6F7F0", // Analysis / Skills
          peach:    "#FFF0E8", // Templates / Writing
          sky:      "#E8F1FF", // Jobs / Learning
        },

        /* ── Canvas & Surfaces (Pure White Canvas & Soft Lavender) ── */
        page:      "#FAF8FF",
        surface:   "#FFFFFF",
        subtle:    "#EFEAFF",
        secondary: "#EFEAFF",
        tinted:    "#FAF8FF",
        paper:     "#FFFFFF",

        /* ── Royal Purple Scale (Definitive Brand Primary: #6941F5) ── */
        purple: {
          50:  "#F0ECFF",
          100: "#E9E2FF",
          200: "#D2C7FE",
          300: "#B3A0FF",
          400: "#9378FF",
          500: "#7C5CFF",
          600: "#6941F5", // PRIMARY ACTION
          700: "#5427D9", // HOVER / DEEP PURPLE
          800: "#3B1B9C",
          900: "#261763",
          950: "#17143F",
          DEFAULT: "#6941F5",
        },

        /* ── Soft Lavender Scale ── */
        lavender: {
          50:     "#FAF8FF",
          100:    "#F0ECFF",
          200:    "#E9E2FF",
          300:    "#D2C7FE",
          400:    "#B3A0FF",
          soft:   "#F8F7FF",
          tint:   "#F0ECFF",
          border: "#E9E2FF",
          DEFAULT: "#F8F7FF",
        },

        /* ── Pastel Feature Accents ── */
        pink: {
          light: "#FCEBFA",
          50:    "#FDF2FB",
          100:   "#FCEBFA",
          DEFAULT: "#FCEBFA",
        },
        mint: {
          soft:  "#E6F7F0",
          50:    "#F0FAF5",
          100:   "#E6F7F0",
          DEFAULT: "#E6F7F0",
        },
        lightBlue: {
          light: "#EAF0FF",
          50:    "#F4F7FF",
          100:   "#EAF0FF",
          DEFAULT: "#EAF0FF",
        },

        /* ── Deep Navy Scale (Secondary Dark Text & Panels) ── */
        navy: {
          50:  "#F4F7FB",
          100: "#EAF2FF",
          200: "#C9D6E8",
          300: "#90B0D5",
          400: "#7C5CFF",
          500: "#6941F5",
          600: "#5427D9",
          700: "#35316E",
          800: "#232055",
          900: "#17143F", // DEEP NAVY
          950: "#0F0D2E",
          DEFAULT: "#17143F",
        },

        /* ── Action Azure Scale (Interactive Accents) ── */
        azure: {
          50:   "#F0ECFF",
          100:  "#E9E2FF",
          400:  "#7C5CFF",
          500:  "#6941F5", // PRIMARY ACTION
          600:  "#5427D9", // HOVER
          tint: "#F0ECFF",
          DEFAULT: "#6941F5",
        },

        /* ── Backward Compatibility: Alias Wine & Burgundy to Purple/Navy ── */
        wine: {
          50:  "#F0ECFF",
          100: "#E9E2FF",
          500: "#6941F5",
          600: "#5427D9",
          900: "#17143F",
          DEFAULT: "#6941F5",
        },
        burgundy: {
          50:  "#F0ECFF",
          100: "#E9E2FF",
          500: "#6941F5",
          600: "#5427D9",
          900: "#17143F",
          DEFAULT: "#6941F5",
        },
        rose: {
          50:  "#FDF2FB",
          100: "#FCEBFA",
          200: "#F9D5F5",
          DEFAULT: "#FCEBFA",
        },

        /* ── Master Ink Scale (Dark Surfaces & Text) ── */
        ink: {
          950: "#120D2B",
          900: "#1B1535",
          700: "#3B3558",
          500: "#6B6585",
          300: "#B7B2CC",
          DEFAULT: "#1B1535",
        },
        peach: {
          500: "#FFB88A",
          DEFAULT: "#FFB88A",
        },

        /* ── Feature Accents ── */
        accent: {
          amber:     "#FFC857",
          resume:    "#6941F5",
          ats:       "#10B981",
          career:    "#7C5CFF",
          interview: "#FF8A3D",
          jobs:      "#10B981",
          tools:     "#8B5CF6",
          pink:      "#FCEBFA",
          mint:      "#E6F7F0",
          blue:      "#EAF0FF",
        },
        module: {
          resume:    "#6941F5",
          ats:       "#10B981",
          career:    "#7C5CFF",
          interview: "#FF8A3D",
          jobs:      "#10B981",
          tools:     "#8B5CF6",
        },

        /* ── Semantic Status Colors ── */
        semantic: {
          success:      "#10B981",
          "success-bg": "#E6F7F0",
          warning:      "#F5A524",
          "warning-bg": "#FFF4DB",
          danger:       "#E5484D",
          "danger-bg":  "#FDEBEC",
          info:         "#6941F5",
          "info-bg":    "#F0ECFF",
        },

        /* ── Backward Compatibility ── */
        status: {
          success:      "#10B981",
          "success-bg": "#E6F7F0",
          warning:      "#F5A524",
          "warning-bg": "#FFF4DB",
          danger:       "#E5484D",
          "danger-bg":  "#FDEBEC",
          info:         "#6941F5",
          "info-bg":    "#F0ECFF",
        },
        neutral: {
          bg:       "#FFFFFF",
          "bg-alt": "#F8F7FF",
          surface:  "#FFFFFF",
          border:   "#E5E9F0",
          text:     "#17143F",
          "text-2": "#51607A",
          "text-3": "#64748B",
          disabled: "#E5E9F0",
        },
        brand: {
          950:           "#0F0D2E",
          900:           "#17143F",
          800:           "#232055",
          700:           "#35316E",
          600:           "#5427D9",
          500:           "#6941F5",
          400:           "#7C5CFF",
          100:           "#F0ECFF",
          surface:       "#F8F7FF",
          white:         "#FFFFFF",
          primary:       "#6941F5",
          hover:         "#5427D9",
          active:        "#431DB5",
          subtle:        "#F0ECFF",
          muted:         "#51607A",
          ink:           "#17143F",
          textPrimary:   "#17143F",
          textSecondary: "#51607A",
          textMuted:     "#64748B",
          amber:         "#FFC857",
          DEFAULT:       "#6941F5",
        },
        border: {
          DEFAULT: "#E7E3F5",
          default: "#E7E3F5",
          strong:  "#D9CEFF",
          subtle:  "#E7E3F5",
          divider: "#E7E3F5",
          lavender:"#E9E2FF",
        },
      },

      fontFamily: {
        sans:      ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        general:   ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        body:      ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        ui:        ["var(--font-general-sans)", "General Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        satoshi:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        heading:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display:   ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        title:     ["var(--font-satoshi)", "Satoshi", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        editorial: ["'Instrument Serif'", "Georgia", "serif"],
        numbers:   ["var(--font-general-sans)", "General Sans", "sans-serif"],
        numeric:   ["var(--font-general-sans)", "General Sans", "sans-serif"],
        mono:      ["var(--font-geist-mono)", "Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        hand:      ["var(--font-caveat)", "Caveat", "cursive"],
      },

      fontWeight: {
        thin:       "100",
        extralight: "200",
        light:      "300",
        normal:     "400",
        medium:     "500",
        semibold:   "600",
        bold:       "700",
        extrabold:  "700", // Normalized to normal bold (700) for clean typography
        black:      "700", // Normalized to normal bold (700) for clean typography
      },

      fontSize: {
        "display-xl": ["var(--text-display-xl, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg": ["var(--text-display-lg, 2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }],
        display:      ["var(--text-display-lg, 2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }],
        h1:           ["var(--text-h1, 2.25rem)", { lineHeight: "1.2", letterSpacing: "-0.015em", fontWeight: "700" }],
        h2:           ["var(--text-h2, 1.875rem)", { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "700" }],
        h3:           ["var(--text-h3, 1.5rem)", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "700" }],
        h4:           ["var(--text-h4, 1.25rem)", { lineHeight: "1.35", letterSpacing: "-0.005em", fontWeight: "700" }],
        h5:           ["var(--text-h5, 1.125rem)", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "700" }],
        h6:           ["var(--text-h6, 1rem)", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "700" }],
        lead:         ["1.125rem", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
        "body-lg":    ["1.125rem", { lineHeight: "1.65", letterSpacing: "0", fontWeight: "400" }],
        body:         ["1rem", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "body-sm":    ["0.875rem", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        small:        ["0.875rem", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        label:        ["0.875rem", { lineHeight: "1.4", letterSpacing: "0.01em", fontWeight: "500" }],
        caption:      ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.01em", fontWeight: "500" }],
        eyebrow:      ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.05em", fontWeight: "600" }],
        "metric-xl":  ["3rem", { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "metric-lg":  ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" }],
        "metric-md":  ["1.5rem", { lineHeight: "1.2", letterSpacing: "0", fontWeight: "600" }],
        data:         ["0.875rem", { lineHeight: "1.4", fontWeight: "500" }],
      },

      maxWidth: {
        prose:     "62ch",
        content:   "1200px",
        container: "1200px",
        wide:      "1360px",
        narrow:    "720px",
        text:      "62ch",
      },

      borderRadius: {
        "10": "10px",
        "14": "14px",
        "20": "20px",
        "28": "28px",
        sm:    "10px",
        md:    "14px",
        lg:    "20px",
        xl:    "28px",
        chip:  "999px",
        btn:   "9999px",
        input: "12px",
        card:  "20px",
        panel: "20px",
        modal: "24px",
        pill:  "9999px",
        badge: "9999px",
      },

      boxShadow: {
        "soft-purple": "0 8px 30px rgba(91, 61, 245, 0.08)",
        subtle: "0 1px 3px rgba(23, 20, 63, 0.05), 0 1px 2px rgba(23, 20, 63, 0.03)",
        card:   "0 4px 20px -2px rgba(105, 65, 245, 0.05), 0 2px 6px -1px rgba(23, 20, 63, 0.03)",
        hover:  "0 16px 36px -6px rgba(105, 65, 245, 0.12), 0 4px 12px -2px rgba(23, 20, 63, 0.04)",
        panel:  "0 12px 32px rgba(23, 20, 63, 0.08), 0 2px 6px rgba(105, 65, 245, 0.04)",
        modal:  "0 20px 48px -10px rgba(23, 20, 63, 0.14), 0 4px 16px -2px rgba(105, 65, 245, 0.06)",
        popover:"0 20px 48px -10px rgba(23, 20, 63, 0.14), 0 4px 16px -2px rgba(105, 65, 245, 0.06)",
        a4:     "0 20px 48px -12px rgba(23, 20, 63, 0.18), 0 8px 16px -4px rgba(23, 20, 63, 0.08)",
        sm: "0 1px 3px rgba(23, 20, 63, 0.05)",
        md: "0 4px 14px rgba(105, 65, 245, 0.06)",
        lg: "0 12px 32px rgba(105, 65, 245, 0.10)",
        "soft-sm": "0 1px 3px rgba(23, 20, 63, 0.05)",
        "soft-md": "0 4px 14px rgba(105, 65, 245, 0.06)",
      },

      transitionTimingFunction: {
        expo:    "cubic-bezier(0.16, 1, 0.3, 1)",
        inout:   "cubic-bezier(0.65, 0, 0.35, 1)",
        standard: "cubic-bezier(0.16, 1, 0.3, 1)",
      },

      transitionDuration: {
        micro:   "150ms",
        base:    "280ms",
        section: "640ms",
        hero:    "900ms",
        ui:      "280ms",
        macro:   "640ms",
      },

      animation: {
        "fade-in":     "fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up":     "fade-up 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in":    "scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "ring-draw":   "ring-draw 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-amber": "pulse-amber 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "flow-beam":   "flow-beam 2.4s ease-in-out infinite",
        shimmer:       "shimmer 1.8s infinite",
      },

      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "scale-in": { from: { opacity: "0", transform: "scale(0.97)" }, to: { opacity: "1", transform: "scale(1)" } },
        "ring-draw": { from: { strokeDashoffset: "283" }, to: { strokeDashoffset: "0" } },
        "pulse-amber": {
          "0%, 100%": { transform: "scale(1)", opacity: "0" },
          "50%": { transform: "scale(1.6)", opacity: "0.4" },
        },
        "flow-beam": {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "-100" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
    },
  },
  plugins: [],
};

export default config;
