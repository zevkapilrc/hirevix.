import localFont from "next/font/local";
import { Caveat } from "next/font/google";

/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX CANONICAL TYPOGRAPHY SYSTEM
 * - Satoshi: Primary brand & display typeface (Fontshare / ITF)
 * - General Sans: Primary product interface & body (Fontshare / ITF)
 * - Geist Mono: Monospaced technical typography (Vercel)
 * - Caveat: Handwritten annotations (Google)
 * ═══════════════════════════════════════════════════════════════
 */

export const fontSatoshi = localFont({
  src: [
    {
      path: "../../public/fonts/satoshi/Satoshi-Variable.woff2",
      style: "normal",
      weight: "300 900",
    },
    {
      path: "../../public/fonts/satoshi/Satoshi-VariableItalic.woff2",
      style: "italic",
      weight: "300 900",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontGeneralSans = localFont({
  src: [
    {
      path: "../../public/fonts/general-sans/GeneralSans-Variable.woff2",
      style: "normal",
      weight: "200 700",
    },
    {
      path: "../../public/fonts/general-sans/GeneralSans-VariableItalic.woff2",
      style: "italic",
      weight: "200 700",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontGeistMono = localFont({
  src: [
    {
      path: "../../public/fonts/geist-mono/GeistMono-Variable.woff2",
      style: "normal",
      weight: "100 900",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
});

export const fontHand = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
  adjustFontFallback: false,
});
