"use client";

import React from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import {
  HomeHero,
  HomeTemplatesCarousel,
  HomeAtsDemo,
  HomeCapabilities,
  HomeHowItWorks,
  HomeRoleExamples,
  HomeModuleTabs,
  HomePricingSection,
  HomeFaqSection,
  HomeFinalCta,
} from "@/src/components/home";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17132B]">
      <MarketingNavbar />

      <main className="flex-1 overflow-x-hidden">
        <HomeHero />
        <HomeTemplatesCarousel />
        <HomeAtsDemo />
        <HomeCapabilities />
        <HomeHowItWorks />
        <HomeRoleExamples />
        <HomeModuleTabs />
        <HomePricingSection />
        <HomeFaqSection />
        <HomeFinalCta />
      </main>

      <HirevixFooter />
    </div>
  );
}
