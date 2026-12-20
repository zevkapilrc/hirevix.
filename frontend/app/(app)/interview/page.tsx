"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewPlatformShell } from "@/src/components/interview/InterviewPlatformShell";

function InterviewContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");
  return (
    <InterviewPlatformShell initialTab={tab || undefined} showProfileBanner />
  );
}

export default function InterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs text-[#575163]">
          Loading Interview Workspace...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText:
            "Prepare your project architecture defense: Explain model scaling and caching trade-offs.",
          impactLabel: "+6% Readiness",
          ctaText: "Practice Questions",
          ctaHref: "/interview/questions",
          module: "interview",
        }}
      >
        <InterviewContent />
      </HirevixAppShell>
    </Suspense>
  );
}
