"use client";

import React from "react";
import HirevixPublicNavbar from "@/src/components/layout/HirevixPublicNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  HomeHero,
  HomeTrustMarquee,
  HomeNextBestActionShowcase,
  HomeHowItWorks,
  HomeFeatureBento,
  HomeAtsDemo,
  HomeCareerTwinShowcase,
  HomePricingSection,
  HomeFaqSection,
  HomeFinalCta,
} from "@/src/components/home";
import MasterRecruiterSkimDemo from "@/src/components/landing/master/MasterRecruiterSkimDemo";
import MasterJdInteractiveDemo from "@/src/components/landing/master/MasterJdInteractiveDemo";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 text-ink-950 dark:text-white font-sans antialiased selection:bg-lavender-200 selection:text-violet-600 bg-noise-grain overflow-x-hidden">
      {/* ── Sticky Universal 72px Navbar ── */}
      <HirevixPublicNavbar />

      <main id="main-content" className="relative overflow-x-hidden">
        {/* 1. Hero: Eyebrow + 80px Title with Serif Italic + Tilted ResumeSheet + 3 Floating Chips */}
        <HomeHero />

        {/* 2. Trust Marquee: Monogram tiles with infinite edge-fade scroll */}
        <HomeTrustMarquee />

        {/* 3. Next Best Action Showcase: Dark ink spotlight panel with 3 priority action cards */}
        <HomeNextBestActionShowcase />

        {/* 4. How It Works: 4 continuous steps with code-rendered mini product visuals */}
        <HomeHowItWorks />

        {/* 5. Asymmetric Feature Bento: 6 core platform capabilities with live previews */}
        <HomeFeatureBento />

        {/* 6. Live ATS Diagnostic Demo: Split-screen scan beam and heuristic breakdown */}
        <HomeAtsDemo />

        {/* 7. Recruiter Readability: 6-Second Skim Simulation with Eye-Tracking Heatmaps */}
        <MasterRecruiterSkimDemo />

        {/* 8. Requisition Calibration: Interactive JD Match & STAR Bullet Rewriter */}
        <MasterJdInteractiveDemo />

        {/* 9. Career Twin & Skill Passport: Dark graph topology comparing Candidate today vs Target Role */}
        <HomeCareerTwinShowcase />

        {/* 10. Pricing Teaser: Free vs Pro comparison with monthly/annual sliding pill toggle */}
        <HomePricingSection />

        {/* 11. FAQ Accordion: 45° rotating plus-to-cross animation */}
        <HomeFaqSection />

        {/* 12. Final High-Conversion Action Billboard: Dark hero surface with file dropzone */}
        <HomeFinalCta />
      </main>

      {/* ── Universal Master Dark Footer ── */}
      <HirevixFooter />
    </div>
  );
}
