"use client";

import React, { Suspense } from "react";
import { UnifiedTemplateStudio } from "@/src/modules/templates/components/UnifiedTemplateStudio";

export default function UnifiedTemplateStudioPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans text-xs text-[#51607A] gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#E9E2FF] border-t-[#6941F5] animate-spin" />
          <p className="font-semibold text-[#0F172A]">Loading Hyrevix Template Studio...</p>
        </div>
      }
    >
      <UnifiedTemplateStudio />
    </Suspense>
  );
}
