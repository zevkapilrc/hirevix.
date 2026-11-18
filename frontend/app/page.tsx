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
import MasterProblemStrip from "@/src/components/landing/master/MasterProblemStrip";
import MasterRecruiterSkimDemo from "@/src/components/landing/master/MasterRecruiterSkimDemo";
import MasterJdInteractiveDemo from "@/src/components/landing/master/MasterJdInteractiveDemo";
import MasterWhoWeServe from "@/src/components/landing/master/MasterWhoWeServe";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 text-ink-950 dark:text-white font-sans antialiased selection:bg-lavender-200 selection:text-violet-600 bg-noise-grain overflow-x-hidden">
      {/* ── Sticky Universal 72px Navbar ── */}
      <HirevixPublicNavbar />

      <main id="main-content" className="relative overflow-x-hidden">
        {/* 1. Hero: Eyebrow + 80px Title with Serif Italic + Vector Trajectory Stream + Tilted ResumeSheet + 3 Floating Chips */}
        <HomeHero />

        {/* 2. Trust Marquee: Enterprise ATS compatibility monogram tiles with infinite edge-fade scroll */}
        <HomeTrustMarquee />

        {/* 3. The Fragmentation Problem: Why 10 browser tabs fail vs Hirevix unified career model */}
        <MasterProblemStrip />

        {/* 4. Next Best Action Showcase: Real-time AI decision cockpit with priority action cards */}
        <HomeNextBestActionShowcase />

        {/* 5. How It Works: 4 continuous steps with code-rendered mini product visuals */}
        <HomeHowItWorks />

        {/* 6. Asymmetric Feature Bento: 6 core platform capabilities with live previews */}
        <HomeFeatureBento />

        {/* 7. Live ATS Diagnostic Demo: Split-screen scan beam and heuristic breakdown */}
        <HomeAtsDemo />

        {/* 8. Recruiter Readability: 6-Second Skim Simulation with Eye-Tracking Heatmaps */}
        <MasterRecruiterSkimDemo />

        {/* 9. Requisition Calibration: Interactive JD Match & STAR Bullet Rewriter */}
        <MasterJdInteractiveDemo />

        {/* 10. Who We Empower: 4 Candidate Archetypes across the career trajectory */}
        <MasterWhoWeServe />

        {/* 11. Career Twin & Skill Passport: Dark graph topology comparing Candidate today vs Target Role */}
        <HomeCareerTwinShowcase />

        {/* 12. Pricing Teaser: Free vs Pro comparison with monthly/annual sliding pill toggle */}
        <HomePricingSection />

        {/* 13. FAQ Accordion: 45° rotating plus-to-cross animation */}
        <HomeFaqSection />

        {/* 14. Final High-Conversion Action Billboard: Dark hero surface with file dropzone */}
        <HomeFinalCta />
      </main>

      {/* ── Universal Master Dark Footer ── */}
      <HirevixFooter />
    </div>
  );
}
