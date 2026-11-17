"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewPrepWorkspace } from "@/src/components/interview/InterviewPrepWorkspace";

export default function InterviewPrepPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Interview Preparation Plan...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Structured 21-Day Preparation Roadmap: Progress through foundational data structures, distributed systems, and STAR behavioral drills.",
          impactLabel: "+12% Interview Readiness",
          ctaText: "Resume Daily Plan",
          ctaHref: "/interview/prep",
          module: "interview",
        }}
      >
        <InterviewPrepWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
