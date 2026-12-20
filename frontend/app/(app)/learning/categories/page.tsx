"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPlatformShell } from "@/src/components/learning/LearningPlatformShell";

export default function LearningCategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Learning Categories...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Browse core domain modules across Cloud, Backend, System Design, and Machine Learning.",
          impactLabel: "+8% Domain Breadth",
          ctaText: "Browse Categories",
          ctaHref: "/learning/categories",
          module: "learning",
        }}
      >
        <LearningPlatformShell initialTab="categories" />
      </HirevixAppShell>
    </Suspense>
  );
}
