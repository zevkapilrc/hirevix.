"use client";

import React, { Suspense } from "react";
import AdaptiveMissionsWorkspace from "@/src/components/career/AdaptiveMissionsWorkspace";

export default function CareerMissionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[500px] bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Adaptive Career Missions...
        </div>
      }
    >
      <AdaptiveMissionsWorkspace />
    </Suspense>
  );
}
