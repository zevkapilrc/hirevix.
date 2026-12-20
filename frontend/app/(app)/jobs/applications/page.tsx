"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { JobsPlatformShell } from "@/src/components/jobs/JobsPlatformShell";

export default function JobsApplicationsRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading My Applications...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Manage your active job submissions, upcoming interview rounds, and follow-up milestones.",
          impactLabel: "+12% Follow-up Rate",
          ctaText: "View Applications",
          ctaHref: "/jobs/applications",
          module: "jobs",
        }}
      >
        <JobsPlatformShell initialTab="applications" />
      </HirevixAppShell>
    </Suspense>
  );
}
