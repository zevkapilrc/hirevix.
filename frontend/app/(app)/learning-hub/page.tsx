"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { ExploreLearningWorkspace } from "@/src/components/learning/ExploreLearningWorkspace";

export default function LearningHubPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Learning Hub...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Advance your career competencies with verified coursework and production blueprints.",
          impactLabel: "+10% Skill Passport",
          ctaText: "Explore Courses",
          ctaHref: "/learning/courses",
          module: "learning",
        }}
      >
        <ExploreLearningWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
