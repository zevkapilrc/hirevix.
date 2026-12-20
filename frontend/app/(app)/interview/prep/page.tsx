"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewPlatformShell } from "@/src/components/interview/InterviewPlatformShell";

export default function InterviewPrepPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Interview Preparation Plan...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Structured 21-Day Preparation Roadmap: Progress through foundational data structures, distributed systems, and STAR behavioral drills.",
          impactLabel: "+12% Interview Readiness",
          ctaText: "Resume Daily Plan",
          ctaHref: "/interview/prep",
          module: "interview",
        }}
      >
        <InterviewPlatformShell initialTab="prep" />
      </HirevixAppShell>
    </Suspense>
  );
}
