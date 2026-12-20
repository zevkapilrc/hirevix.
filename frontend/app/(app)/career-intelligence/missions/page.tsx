"use client";

import React, { Suspense } from "react";
import AdaptiveMissionsWorkspace from "@/src/components/career/AdaptiveMissionsWorkspace";

export default function CareerMissionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[500px] bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Adaptive Career Missions...
        </div>
      }
    >
      <AdaptiveMissionsWorkspace />
    </Suspense>
  );
}
