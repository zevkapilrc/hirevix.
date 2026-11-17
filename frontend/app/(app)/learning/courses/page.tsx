"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CoursesWorkspace } from "@/src/components/learning/CoursesWorkspace";

export default function LearningCoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Technical Courses...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Browse verified engineering courses from leading computer science faculties.",
          impactLabel: "+8% Competency",
          ctaText: "Filter Courses",
          ctaHref: "/learning/courses",
          module: "learning",
        }}
      >
        <CoursesWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
