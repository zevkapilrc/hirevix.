import "@/src/styles/tokens.css";
import "@/app/globals.css";
import { ReactNode } from "react";
import { fontBricolageGrotesque, fontGeistMono, fontInter, fontManrope, fontSora } from "@/src/styles/fonts";
import ThemeProvider from "@/src/components/shared/ThemeProvider";
import { ConsentProvider } from "@/src/context/ConsentContext";
import { FirebaseAuthProvider } from "@/src/context/FirebaseAuthContext";
import { ResumeProvider } from "@/src/context/ResumeContext";
import ScrollToTopOnNavigation from "@/src/components/shared/ScrollToTopOnNavigation";
import { SmoothScrollProvider } from "@/lib/motion";
import {
  ClientTopScrollProgress,
  ClientRootOverlays,
} from "@/src/components/layout/ClientRootOverlays";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://hirevix.com"),
  title: {
    default: "Hirevix. — Your Career, Connected",
    template: "%s — Hirevix.",
  },
  description:
    "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
  keywords:
    "AI career operating system, resume builder, ATS score, interview prep, skill gap analysis, job matching, career roadmap",
  manifest: "/manifest.json",
  icons: {
    icon: [
      {
        url: "/favicon.svg?v=3",
        type: "image/svg+xml",
      },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Hirevix — Your Career, Connected",
    description:
      "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
    type: "website",
    siteName: "Hirevix.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirevix — Your Career, Connected",
    description:
      "AI Career Operating System for candidates and engineers. Know where you stand. Know what is next.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F5F2" },
    { media: "(prefers-color-scheme: dark)", color: "#141218" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${fontBricolageGrotesque.variable} ${fontManrope.variable} ${fontInter.variable} ${fontGeistMono.variable} ${fontSora.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#F7F5F2] text-[#28252D] min-h-screen antialiased selection:bg-[#E8DFF0] selection:text-[#5F4A8B] font-sans">
        {/* Pinned 2px scroll progress bar */}
        <ClientTopScrollProgress />

        {/* Skip to Main Content Link for WCAG 2.2 AA Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#5F4A8B] focus:text-white focus:rounded-lg focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[#E6E1EC] font-sans text-sm font-semibold transition-all"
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
                  <ClientRootOverlays />
                </SmoothScrollProvider>
              </ResumeProvider>
            </FirebaseAuthProvider>
          </ThemeProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
