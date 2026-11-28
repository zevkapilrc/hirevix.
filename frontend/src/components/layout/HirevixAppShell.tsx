"use client";

import React, { useState } from "react";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { NextBestActionBar } from "@/src/components/ui/NextBestActionBar";

export interface HirevixAppShellProps {
  children: React.ReactNode;
  showNextBestAction?: boolean;
  nextBestActionProps?: {
    actionText?: string;
    impactLabel?: string;
    ctaText?: string;
    ctaHref?: string;
    module?: "resume" | "career" | "jobs" | "interview" | "learning";
  };
}

/**
 * Hyrevix Authenticated App Shell
 * Renders the universal, authoritative 72px sticky navbar across all workspace and dashboard pages,
 * with consistent authenticated navigation (Home, Resume, Templates, Career, Interview, Jobs, Learning, Profile Menu).
 */
export function HirevixAppShell({
  children,
  showNextBestAction = false,
  nextBestActionProps,
}: HirevixAppShellProps) {
  const [nextActionDismissed, setNextActionDismissed] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans flex flex-col selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* ── Universal Authoritative Sticky 72px Navbar ── */}
      <MarketingNavbar isAuthenticated={true} />

      {/* ── Persistent Next Best Action Bar (Compact Strip) ── */}
      {showNextBestAction && !nextActionDismissed && (
        <div className="w-full border-b border-[#EBE5FF] bg-[#FAF8FF]/70">
          <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-1.5">
            <NextBestActionBar
              actionText={
                nextBestActionProps?.actionText ||
                "Upload your latest resume to compute your 28-point ATS diagnostic score."
              }
              impactLabel={nextBestActionProps?.impactLabel || "+28 Checks"}
              ctaText={nextBestActionProps?.ctaText || "Analyze resume"}
              ctaHref={nextBestActionProps?.ctaHref || "/resume/analyze"}
              module={nextBestActionProps?.module || "resume"}
              onDismiss={() => setNextActionDismissed(true)}
            />
          </div>
        </div>
      )}

      {/* ── Main Content Container (Compact 7xl Container) ── */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-5 pb-24 lg:pb-8">
        {children}
      </main>
    </div>
  );
}

export default HirevixAppShell;
