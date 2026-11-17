"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { MockInterviewWorkspace } from "@/src/components/interview/MockInterviewWorkspace";

export default function MockInterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Mock Interview Simulation...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Experience realistic 5-round hiring loop simulations with timed answer drafting and senior rubric evaluation.",
          impactLabel: "+15% Simulation Mastery",
          ctaText: "Launch Simulation",
          ctaHref: "/interview/mock",
          module: "interview",
        }}
      >
        <MockInterviewWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
