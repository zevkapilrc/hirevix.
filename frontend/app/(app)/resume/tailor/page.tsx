"use client";

import React, { Suspense } from "react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { ResumeHubNav } from "@/src/components/resume/ResumeHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { JobTailoringShell } from "@/src/components/workspace/JobTailoring/JobTailoringShell";

export default function ResumeTailorPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <ResumeHubNav activeTab="tailor" />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-[#575163]">
              Loading Job Tailoring Studio...
            </div>
          }
        >
          <JobTailoringShell />
        </Suspense>
      </main>

      <HirevixFooter />
    </div>
  );
}
