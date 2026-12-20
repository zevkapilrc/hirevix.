"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { JobsPlatformShell } from "@/src/components/jobs/JobsPlatformShell";

export default function JobsSavedRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Saved Jobs...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Review your shortlisted career opportunities and prepare targeted interview materials.",
          impactLabel: "+8% Preparedness",
          ctaText: "Review Shortlist",
          ctaHref: "/jobs/saved",
          module: "jobs",
        }}
      >
        <JobsPlatformShell initialTab="saved" />
      </HirevixAppShell>
    </Suspense>
  );
}
