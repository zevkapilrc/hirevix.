"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { InterviewOverviewWorkspace } from "@/src/components/interview/InterviewOverviewWorkspace";
import { QuestionBankWorkspace } from "@/src/components/interview/QuestionBankWorkspace";
import { InterviewPrepWorkspace } from "@/src/components/interview/InterviewPrepWorkspace";
import { MockInterviewWorkspace } from "@/src/components/interview/MockInterviewWorkspace";
import { InterviewAnalyticsWorkspace } from "@/src/components/interview/InterviewAnalyticsWorkspace";

function InterviewContent() {
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab");

  if (tab === "questions") {
    return <QuestionBankWorkspace />;
  }

  if (tab === "plan" || tab === "prep") {
    return <InterviewPrepWorkspace />;
  }

  if (tab === "mock") {
    return <MockInterviewWorkspace />;
  }

  if (tab === "analytics") {
    return <InterviewAnalyticsWorkspace />;
  }

  return <InterviewOverviewWorkspace />;
}

export default function InterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center font-mono text-xs text-[#51607A]">
          Loading Interview Workspace...
        </div>
      }
    >
      <HirevixAppShell
        nextBestActionProps={{
          actionText: "Prepare your project architecture defense: Explain model scaling and caching trade-offs.",
          impactLabel: "+6% Readiness",
          ctaText: "Practice Drill",
          ctaHref: "/interview/mock",
          module: "interview",
        }}
      >
        <InterviewContent />
      </HirevixAppShell>
    </Suspense>
  );
}
