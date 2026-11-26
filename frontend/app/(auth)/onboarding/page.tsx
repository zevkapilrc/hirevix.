"use client";

import React from "react";
import Link from "next/link";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { CareerOnboardingFlow } from "@/src/components/auth/CareerOnboardingFlow";

export default function OnboardingPage() {
  return (
    <div className="min-h-screen w-full bg-[#FAF8FF] text-[#17143F] font-sans flex flex-col justify-between selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={false} />
        <Link
          href="/dashboard"
          className="text-xs font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors no-underline"
        >
          Skip to Dashboard →
        </Link>
      </header>

      {/* Guided Onboarding Flow */}
      <main className="flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
        <CareerOnboardingFlow />
      </main>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-[11px] text-[#51607A]">
        <span>© {new Date().getFullYear()} Hyrevix · Private career workspace</span>
      </footer>
    </div>
  );
}
