"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { RecommendationCenterWorkspace } from "@/src/components/recommendations/RecommendationCenterWorkspace";

export default function RecommendationsPage() {
  return (
    <HirevixAppShell showNextBestAction={false}>
      <Suspense
        fallback={
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="h-64 rounded-3xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          </div>
        }
      >
        <RecommendationCenterWorkspace />
      </Suspense>
    </HirevixAppShell>
  );
}
