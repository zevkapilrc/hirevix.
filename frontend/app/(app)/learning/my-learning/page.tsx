"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { MyLearningWorkspace } from "@/src/components/learning/MyLearningWorkspace";

export default function MyLearningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading My Learning Progress...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Resume active courses, project blueprints, and code exercises in progress.",
          impactLabel: "+6% Weekly Momentum",
          ctaText: "Resume Study",
          ctaHref: "/learning/my-learning",
          module: "learning",
        }}
      >
        <MyLearningWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
