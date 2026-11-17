"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { ExploreLearningWorkspace } from "@/src/components/learning/ExploreLearningWorkspace";
import { CoursesWorkspace } from "@/src/components/learning/CoursesWorkspace";
import { LearningPathsWorkspace } from "@/src/components/learning/LearningPathsWorkspace";
import { CategoriesWorkspace } from "@/src/components/learning/CategoriesWorkspace";
import { MyLearningWorkspace } from "@/src/components/learning/MyLearningWorkspace";

function LearningRouterContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");

  if (tab === "courses") {
    return <CoursesWorkspace />;
  }

  if (tab === "paths") {
    return <LearningPathsWorkspace />;
  }

  if (tab === "categories") {
    return <CategoriesWorkspace />;
  }

  if (tab === "mylearning") {
    return <MyLearningWorkspace />;
  }

  return <ExploreLearningWorkspace />;
}

export default function LearningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Learning Ecosystem...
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
        <LearningRouterContent />
      </HirevixAppShell>
    </Suspense>
  );
}
