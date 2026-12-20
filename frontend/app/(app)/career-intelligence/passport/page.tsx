"use client";

import React, { Suspense } from "react";
import SkillPassportWorkspace from "@/src/components/career/SkillPassportWorkspace";

export default function SkillPassportPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[500px] bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Proof-of-Skill Passport...
        </div>
      }
    >
      <SkillPassportWorkspace />
    </Suspense>
  );
}
