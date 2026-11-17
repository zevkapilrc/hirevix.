"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import AdaptiveMissionsWorkspace from "@/src/components/career/AdaptiveMissionsWorkspace";

export default function CareerMissionsCanonicalPage() {
  return (
    <HirevixAppShell>
      <div className="w-full bg-[#FAF8FF] min-h-[calc(100vh-64px)] py-6 sm:py-8">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Suspense
            fallback={
              <div className="min-h-[500px] bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
                Loading Adaptive Career Missions...
              </div>
            }
          >
            <AdaptiveMissionsWorkspace />
          </Suspense>
        </div>
      </div>
    </HirevixAppShell>
  );
}
