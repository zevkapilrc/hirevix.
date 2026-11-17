"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { QuestionBankWorkspace } from "@/src/components/interview/QuestionBankWorkspace";

export default function QuestionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Question Bank...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Practice technical and behavioral questions categorized by senior hiring bar criteria.",
          impactLabel: "+8% Preparation",
          ctaText: "Filter by Role",
          ctaHref: "/interview/questions",
          module: "interview",
        }}
      >
        <QuestionBankWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
