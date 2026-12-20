"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { SkillGapIntelligenceView } from "./components/SkillGapIntelligenceView";

export default function SkillGapPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Skill Gap Intelligence...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Close critical target gap: Master container orchestration (Docker & Kubernetes) to gain +14% role readiness.",
          impactLabel: "+14% Readiness",
          ctaText: "Start Learning",
          ctaHref: "/learning",
          module: "career",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <SkillGapIntelligenceView />
        </div>
      </HirevixAppShell>
    </Suspense>
  );
}
