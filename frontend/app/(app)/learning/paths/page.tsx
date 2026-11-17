"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPathsWorkspace } from "@/src/components/learning/LearningPathsWorkspace";

export default function LearningPathsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Career Learning Paths...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Select an end-to-end curriculum roadmap calibrated to high-demand engineering roles.",
          impactLabel: "+15% Role Readiness",
          ctaText: "Select Learning Path",
          ctaHref: "/learning/paths",
          module: "learning",
        }}
      >
        <LearningPathsWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
