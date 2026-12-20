"use client";

import React from "react";
import Link from "next/link";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { CareerOnboardingFlow } from "@/src/components/auth/CareerOnboardingFlow";

export default function OnboardingPage() {
  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] text-[#28252D] font-sans flex flex-col justify-between selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={false} />
        <Link
          href="/dashboard"
          className="type-nav text-xs text-[#575163] hover:text-[#5F4A8B] transition-colors no-underline"
        >
          Dashboard →
        </Link>
      </header>

      {/* Guided Onboarding Flow */}
      <main className="flex-1 flex items-start justify-center px-4 py-6 sm:py-10">
        <CareerOnboardingFlow />
      </main>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-[11px] text-[#575163]">
        <span>© {new Date().getFullYear()} Hirevix. · Private career workspace</span>
      </footer>
    </div>
  );
}
