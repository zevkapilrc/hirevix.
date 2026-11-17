import "@/src/styles/tokens.css";
import "@/app/globals.css";
import { ReactNode } from "react";
import { Plus_Jakarta_Sans, Sora, Inter, DM_Sans, Space_Grotesk, Caveat, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/src/components/shared/ThemeProvider";
import { FirebaseAuthProvider } from "@/src/context/FirebaseAuthContext";
import { ResumeProvider } from "@/src/context/ResumeContext";
import HelixAIPanel from "@/src/components/layout/HelixAIPanel";
import { MobileBottomNav } from "@/src/components/layout/MobileBottomNav";
import ScrollToTopOnNavigation from "@/src/components/shared/ScrollToTopOnNavigation";
import { GlobalCommandCenterUniversal } from "@/src/components/shared/GlobalCommandCenter";
import { SmoothScrollProvider, ScrollProgressBar } from "@/lib/motion";

/* ── Plus Jakarta Sans — Definitive brand typography ── */
const fontJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: false,
});

/* ── Sora — Headings & display fallback ── */
const fontHeading = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  adjustFontFallback: false,
});

/* ── Inter — Interface fallback typography ── */
const fontInter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
});

/* ── DM Sans — Body & interface typography ── */
const fontBody = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dmsans",
  display: "swap",
  adjustFontFallback: false,
});

/* ── Space Grotesk — Numbers & technical metrics ── */
const fontNumbers = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-spacegrotesk",
  display: "swap",
  adjustFontFallback: false,
});

/* ── Caveat — Handwritten annotations ── */
const fontHand = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
  adjustFontFallback: false,
});

/* ── JetBrains Mono — Identifiers, scores, deterministic code ── */
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://hirevix.com"),
  title: "Hirevix — Your career, connected.",
  description:
    "AI Career Operating System for students and early-career professionals. Know where you stand. Know what's next.",
  keywords:
    "AI career operating system, resume builder, ATS score, interview prep, skill gap analysis, job matching, career roadmap",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/icon.svg",
  },
  openGraph: {
    title: "Hirevix — Your career, connected.",
    description:
      "AI Career Operating System for students and early-career professionals. Know where you stand. Know what's next.",
    type: "website",
    siteName: "Hirevix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirevix — Your career, connected.",
    description:
      "AI Career Operating System for students and early-career professionals. Know where you stand. Know what's next.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#5B3FD9",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontJakarta.variable} ${fontHeading.variable} ${fontInter.variable} ${fontBody.variable} ${fontNumbers.variable} ${fontMono.variable} ${fontHand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-ink-950 min-h-screen antialiased selection:bg-lavender-200 selection:text-violet-600 font-sans">
        {/* Pinned 2px purple scroll progress bar */}
        <ScrollProgressBar />

        {/* Skip to Main Content Link for WCAG AA Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-xl focus:shadow-md focus:outline-none focus:ring-2 focus:ring-violet-500 font-sans text-sm font-semibold transition-all"
        >
          Skip to main content
        </a>
        <ScrollToTopOnNavigation />
        <ThemeProvider>
          <FirebaseAuthProvider>
            <ResumeProvider>
              <SmoothScrollProvider>
                {children}
                <GlobalCommandCenterUniversal />
                <HelixAIPanel />
                <MobileBottomNav />
              </SmoothScrollProvider>
            </ResumeProvider>
          </FirebaseAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
