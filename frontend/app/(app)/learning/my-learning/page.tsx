"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPlatformShell } from "@/src/components/learning/LearningPlatformShell";

export default function MyLearningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading My Learning Progress...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Resume active courses, project blueprints, and code exercises in progress.",
          impactLabel: "+6% Weekly Momentum",
          ctaText: "Resume Study",
          ctaHref: "/learning/my-learning",
          module: "learning",
        }}
      >
        <LearningPlatformShell initialTab="mylearning" />
      </HirevixAppShell>
    </Suspense>
  );
}
