"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewAnalyticsWorkspace } from "@/src/components/interview/InterviewAnalyticsWorkspace";

export default function AnalyticsInterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Interview Analytics...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Review your 5-dimensional interview readiness metrics and address high-priority concept gaps.",
          impactLabel: "+10% Readiness",
          ctaText: "Explore Weaknesses",
          ctaHref: "/interview/analytics",
          module: "interview",
        }}
      >
        <InterviewAnalyticsWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
