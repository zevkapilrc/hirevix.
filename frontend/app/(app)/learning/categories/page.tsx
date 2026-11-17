"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CategoriesWorkspace } from "@/src/components/learning/CategoriesWorkspace";

export default function LearningCategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Learning Categories...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Browse core domain modules across Cloud, Backend, System Design, and Machine Learning.",
          impactLabel: "+8% Domain Breadth",
          ctaText: "Browse Categories",
          ctaHref: "/learning/categories",
          module: "learning",
        }}
      >
        <CategoriesWorkspace />
      </HirevixAppShell>
    </Suspense>
  );
}
