"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { ApplicationTrackerWorkspace } from "@/src/components/jobs/ApplicationTrackerWorkspace";

export default function JobsTrackerCanonicalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Application Tracker...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Track and advance your job applications through each recruitment stage in real time.",
          impactLabel: "+15% Velocity",
          ctaText: "Open Pipeline",
          ctaHref: "/jobs/tracker",
          module: "jobs",
        }}
      >
        <div className="w-full max-w-full overflow-x-hidden">
          <ApplicationTrackerWorkspace />
        </div>
      </HirevixAppShell>
    </Suspense>
  );
}
