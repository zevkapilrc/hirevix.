"use client";

import React from "react";
import HirevixPublicNavbar from "@/src/components/layout/HirevixPublicNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  HomeHero,
  HomeCapabilities,
  HomeResumeIntelligence,
  HomeCareerIntelligence,
  HomeInterviewPreparation,
  HomeJobTracking,
  HomeLearningSkills,
  HomeHowItWorks,
  HomePricingSection,
  HomeFaqSection,
  HomeFinalCta,
} from "@/src/components/home";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 text-ink-950 dark:text-white font-sans antialiased selection:bg-lavender-200 selection:text-violet-600 bg-noise-grain overflow-x-clip">
      {/* ── Sticky Universal Navbar (PROTECTED - STRICTLY UNTOUCHED) ── */}
      <HirevixPublicNavbar />

      <main id="main-content" className="relative overflow-x-clip">
        {/* SECTION 01 — HERO (Background vectors & pattern preserved, contents & visuals transformed) */}
        <HomeHero />

        {/* SECTION 02 — PLATFORM CAPABILITIES */}
        <HomeCapabilities />

        {/* SECTION 03 — RESUME INTELLIGENCE */}
        <HomeResumeIntelligence />

        {/* SECTION 04 — CAREER INTELLIGENCE */}
        <HomeCareerIntelligence />

        {/* SECTION 05 — INTERVIEW PREPARATION */}
        <HomeInterviewPreparation />

        {/* SECTION 06 — JOB DISCOVERY AND APPLICATION TRACKING */}
        <HomeJobTracking />

        {/* SECTION 07 — LEARNING AND SKILL DEVELOPMENT */}
        <HomeLearningSkills />

        {/* SECTION 08 — HOW HYREVIX WORKS */}
        <HomeHowItWorks />

        {/* SECTION 09 — PRICING PREVIEW */}
        <HomePricingSection />

        {/* SECTION 10 — FAQ */}
        <HomeFaqSection />

        {/* SECTION 11 — FINAL CTA */}
        <HomeFinalCta />
      </main>

      {/* ── Universal Footer (PROTECTED) ── */}
      <HirevixFooter />
    </div>
  );
}
