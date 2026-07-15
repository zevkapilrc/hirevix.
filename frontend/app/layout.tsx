import "@/app/globals.css";
import { ReactNode } from "react";
import ThemeProvider from "@/src/components/shared/ThemeProvider";
import { FirebaseAuthProvider } from "@/src/context/FirebaseAuthContext";
import { ResumeProvider } from "@/src/context/ResumeContext";

export const metadata = {
  title: "Hirevix — The AI Career Operating System",
  description:
    "Build, analyze, and optimize your career with AI. Resume analysis, interview prep, career prediction, skill gap detection, and personalized learning — all powered by Google Gemini.",
  keywords:
    "AI resume analyzer, career intelligence, ATS score, interview prep, skill gap analysis, job matching, career roadmap, salary predictor",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Hirevix — The AI Career Operating System",
    description:
      "One resume upload powers your entire career journey. AI-driven insights for resumes, interviews, skills, and career growth.",
    type: "website",
    siteName: "Hirevix",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirevix — The AI Career Operating System",
    description:
      "Build, analyze, and optimize your career with AI intelligence.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#6B1238",
};

import HelixAIPanel from "@/src/components/layout/HelixAIPanel";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400;500;600;700&f[]=clash-display@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <FirebaseAuthProvider>
            <ResumeProvider>
              {children}
              <HelixAIPanel />
            </ResumeProvider>
          </FirebaseAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
