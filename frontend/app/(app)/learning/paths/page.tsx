"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPlatformShell } from "@/src/components/learning/LearningPlatformShell";

export default function LearningPathsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Career Learning Paths...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Select an end-to-end curriculum roadmap calibrated to high-demand engineering roles.",
          impactLabel: "+15% Role Readiness",
          ctaText: "Select Learning Path",
          ctaHref: "/learning/paths",
          module: "learning",
        }}
      >
        <LearningPlatformShell initialTab="paths" />
      </HirevixAppShell>
    </Suspense>
  );
}
