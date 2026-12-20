"use client";

import React, { Suspense } from "react";
import { CoverLetterShell } from "@/src/components/workspace/CoverLetter/CoverLetterShell";

export default function CoverLetterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center font-sans text-xs text-[#51607A] gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#E8DFF0] border-t-[#5F4A8B] animate-spin" />
          <p className="font-semibold text-[#17143F]">Loading Cover Letter Workspace...</p>
        </div>
      }
    >
      <CoverLetterShell />
    </Suspense>
  );
}
