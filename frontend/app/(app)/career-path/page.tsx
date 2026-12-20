"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CareerPathIntelligenceView } from "./components/CareerPathIntelligenceView";

export default function CareerPathPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#7E778B]">
          Loading Career Path Intelligence...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Prioritize containerization: Master Docker & FastAPI to close your #1 target qualification gap.",
          impactLabel: "+14% Role Match",
          ctaText: "Start Learning",
          ctaHref: "#learning-path",
          module: "career",
        }}
      >
        <CareerPathIntelligenceView />
      </HirevixAppShell>
    </Suspense>
  );
}
