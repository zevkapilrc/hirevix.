"use client";

import React, { Suspense } from "react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { CareerPlatformShell } from "@/src/components/career/CareerPlatformShell";

export default function CareerSkillPassportCanonicalPage() {
  return (
    <HirevixAppShell>
      <Suspense
        fallback={
          <div className="min-h-[420px] bg-[#F7F5F2] flex items-center justify-center font-mono text-xs text-[#575163]">
            Loading Proof-of-Skill Passport...
          </div>
        }
      >
        <CareerPlatformShell initialTab="passport" />
      </Suspense>
    </HirevixAppShell>
  );
}
