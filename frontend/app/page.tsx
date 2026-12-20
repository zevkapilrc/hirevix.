"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  Sparkles,
  Layers,
  LayoutTemplate,
  ScanLine,
  Compass,
  Briefcase,
  Video,
  GraduationCap,
  CreditCard,
  HelpCircle,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { HomeHero } from "@/src/components/home/HomeHero";
import {
  FixedSectionJumpBar,
  type SectionJumpItem,
} from "@/src/components/navigation/FixedSectionJumpBar";

const HomeProblemSection = dynamic(() => import("@/src/components/home/HomeProblemSection").then((m) => m.HomeProblemSection));
const HomeEcosystemFlow = dynamic(() => import("@/src/components/home/HomeEcosystemFlow").then((m) => m.HomeEcosystemFlow));
const HomeTemplatesCarousel = dynamic(() => import("@/src/components/home/HomeTemplatesCarousel").then((m) => m.HomeTemplatesCarousel));
const HomeResumeIntelligence = dynamic(() => import("@/src/components/home/HomeResumeIntelligence").then((m) => m.HomeResumeIntelligence));
const HomeCareerIntelligence = dynamic(() => import("@/src/components/home/HomeCareerIntelligence").then((m) => m.HomeCareerIntelligence));
const HomeJobTracking = dynamic(() => import("@/src/components/home/HomeJobTracking").then((m) => m.HomeJobTracking));
const HomeInterviewPreparation = dynamic(() => import("@/src/components/home/HomeInterviewPreparation").then((m) => m.HomeInterviewPreparation));
const HomeLearningSkills = dynamic(() => import("@/src/components/home/HomeLearningSkills").then((m) => m.HomeLearningSkills));
const HomeHowItWorks = dynamic(() => import("@/src/components/home/HomeHowItWorks").then((m) => m.HomeHowItWorks));
const HomeConnectedDashboard = dynamic(() => import("@/src/components/home/HomeConnectedDashboard").then((m) => m.HomeConnectedDashboard));
const HomePricingSection = dynamic(() => import("@/src/components/home/HomePricingSection").then((m) => m.HomePricingSection));
const HomeComparisonChart = dynamic(() => import("@/src/components/home/HomeComparisonChart").then((m) => m.HomeComparisonChart));
const HomeFaqSection = dynamic(() => import("@/src/components/home/HomeFaqSection").then((m) => m.HomeFaqSection));
const HomeFinalCta = dynamic(() => import("@/src/components/home/HomeFinalCta").then((m) => m.HomeFinalCta));

const HOME_SECTION_ITEMS: SectionJumpItem[] = [
  { id: "overview", label: "Overview", targetId: "home-overview", icon: Sparkles },
  { id: "platform", label: "Platform", targetId: "home-platform", icon: Layers },
  { id: "templates", label: "Templates", targetId: "home-templates", icon: LayoutTemplate },
  { id: "resume", label: "Resume & ATS", shortLabel: "ATS", targetId: "home-resume", icon: ScanLine },
  { id: "career", label: "Career OS", shortLabel: "Career", targetId: "home-career", icon: Compass },
  { id: "jobs", label: "Jobs", targetId: "home-jobs", icon: Briefcase },
  { id: "interview", label: "Interview", targetId: "home-interview", icon: Video },
  { id: "learning", label: "Learning", targetId: "home-learning", icon: GraduationCap },
  { id: "pricing", label: "Pricing", targetId: "home-pricing", icon: CreditCard },
  { id: "faq", label: "FAQ", targetId: "home-faq", icon: HelpCircle },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2] text-[#28252D]">
      <MarketingNavbar />
      <FixedSectionJumpBar
        testIdPrefix="home"
        ariaLabel="Home Page Sections"
        items={HOME_SECTION_ITEMS}
      />

      <main id="main-content" className="flex-1 overflow-x-clip">
        <div id="home-overview">
          <HomeHero />
        </div>
        <div id="home-platform">
          <HomeProblemSection />
          <HomeEcosystemFlow />
        </div>
        <div id="home-templates">
          <HomeTemplatesCarousel />
        </div>
        <div id="home-resume">
          <HomeResumeIntelligence />
        </div>
        <div id="home-career">
          <HomeCareerIntelligence />
        </div>
        <div id="home-jobs">
          <HomeJobTracking />
        </div>
        <div id="home-interview">
          <HomeInterviewPreparation />
        </div>
        <div id="home-learning">
          <HomeLearningSkills />
          <HomeHowItWorks />
          <HomeConnectedDashboard />
        </div>
        <div id="home-pricing">
          <HomePricingSection />
          <HomeComparisonChart />
        </div>
        <div id="home-faq">
          <HomeFaqSection />
          <HomeFinalCta />
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
