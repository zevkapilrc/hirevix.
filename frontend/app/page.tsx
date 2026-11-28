"use client";

import React from "react";
import HirevixPublicNavbar from "@/src/components/layout/HirevixPublicNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  HomeHero,
  HomeCapabilities,
  HomeModuleTabs,
  HomeAtsDemo,
  HomeHowItWorks,
  HomePricingSection,
  HomeFaqSection,
  HomeFinalCta,
} from "@/src/components/home";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 text-ink-950 dark:text-white font-sans antialiased selection:bg-lavender-200 selection:text-violet-600 bg-noise-grain overflow-x-clip">
      <HirevixPublicNavbar />

      <main id="main-content" className="relative overflow-x-clip">
        <HomeHero />
        <HomeModuleTabs />
        <HomeCapabilities />
        <HomeAtsDemo />
        <HomeHowItWorks />
        <HomePricingSection />
        <HomeFaqSection />
        <HomeFinalCta />
      </main>

      <HirevixFooter />
    </div>
  );
}
