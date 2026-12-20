"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { LearningPlatformShell } from "@/src/components/learning/LearningPlatformShell";

function LearningRouterContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");
  return (
    <LearningPlatformShell initialTab={tab || undefined} showProfileBanner />
  );
}

export default function LearningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Learning Ecosystem...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Advance your career competencies with verified coursework and production blueprints.",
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
