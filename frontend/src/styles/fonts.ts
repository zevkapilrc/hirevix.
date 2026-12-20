import { Bricolage_Grotesque, Inter, Manrope, Sora } from "next/font/google";
import { GeistMono } from "geist/font/mono";

/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX PERMANENT GLOBAL TYPOGRAPHY SYSTEM
 * Official & Non-Negotiable 3-Family Typography Identity:
 * - Manrope:    Hero headings (750), Page headings (700), Section headings (600)
 * - Inter:      Body text (400), Navigation (500), Buttons (600), Dashboard numbers (600)
 * - Geist Mono: Technical labels (400)
 * ═══════════════════════════════════════════════════════════════
 */

export const fontBricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
});

export const fontManrope = Manrope({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-manrope",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontInter = Inter({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-inter",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontGeistMono = GeistMono;

export const fontSora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});
