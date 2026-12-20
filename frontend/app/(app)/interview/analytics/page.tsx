"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewPlatformShell } from "@/src/components/interview/InterviewPlatformShell";

export default function AnalyticsInterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Interview Analytics...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Review your 5-dimensional interview readiness metrics and address high-priority concept gaps.",
          impactLabel: "+10% Readiness",
          ctaText: "Explore Weaknesses",
          ctaHref: "/interview/analytics",
          module: "interview",
        }}
      >
        <InterviewPlatformShell initialTab="analytics" />
      </HirevixAppShell>
    </Suspense>
  );
}
