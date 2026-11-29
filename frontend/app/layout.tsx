import "@/src/styles/tokens.css";
import "@/app/globals.css";
import { ReactNode } from "react";
import { fontSatoshi, fontGeneralSans, fontGeistMono, fontHand } from "@/src/styles/fonts";
import ThemeProvider from "@/src/components/shared/ThemeProvider";
import { ConsentProvider } from "@/src/context/ConsentContext";
import { FirebaseAuthProvider } from "@/src/context/FirebaseAuthContext";
import { ResumeProvider } from "@/src/context/ResumeContext";
import HelixAIPanel from "@/src/components/layout/HelixAIPanel";
import { MobileBottomNav } from "@/src/components/layout/MobileBottomNav";
import { CookieConsentManager } from "@/src/components/privacy/CookieConsentManager";
import ScrollToTopOnNavigation from "@/src/components/shared/ScrollToTopOnNavigation";
import { GlobalCommandCenterUniversal } from "@/src/components/shared/GlobalCommandCenter";
import { SmoothScrollProvider, ScrollProgressBar } from "@/lib/motion";
import { GlobalStatusToaster } from "@/src/components/shared/UiverseStatusToast";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://hirevix.com"),
  title: "Hirevix - Your career, connected.",
  description:
    "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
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
    title: "Hirevix - Your career, connected.",
    description:
      "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
    type: "website",
    siteName: "Hirevix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirevix - Your career, connected.",
    description:
      "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  viewportFit: "cover",
  themeColor: "#09090B",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontSatoshi.variable} ${fontGeneralSans.variable} ${fontGeistMono.variable} ${fontHand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bitter:wght@400;600;700&family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Merriweather:wght@400;700&family=PT+Serif:wght@400;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Roboto:wght@400;500;700&family=Rubik:wght@400;500;600;700;800&display=swap"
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
        <ConsentProvider>
          <ThemeProvider>
            <FirebaseAuthProvider>
              <ResumeProvider>
                <SmoothScrollProvider>
                  {children}
                  <GlobalStatusToaster />
                  <GlobalCommandCenterUniversal />
                  <HelixAIPanel />
                  <MobileBottomNav />
                  <CookieConsentManager />
                </SmoothScrollProvider>
              </ResumeProvider>
            </FirebaseAuthProvider>
          </ThemeProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
