"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPlatformShell } from "@/src/components/learning/LearningPlatformShell";

export default function LearningCoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Technical Courses...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Browse verified engineering courses from leading computer science faculties.",
          impactLabel: "+8% Competency",
          ctaText: "Filter Courses",
          ctaHref: "/learning/courses",
          module: "learning",
        }}
      >
        <LearningPlatformShell initialTab="courses" />
      </HirevixAppShell>
    </Suspense>
  );
}
