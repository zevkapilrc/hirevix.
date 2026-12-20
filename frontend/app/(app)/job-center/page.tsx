"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { JobCenterShell } from "@/src/components/workspace/JobCenter/JobCenterShell";

export default function JobCenterPage() {
  const { isAnalyzed } = useResume();

  return (
    <div className="flex flex-col min-h-screen bg-[#FCFCFD] text-[#28252D]">
      <GlobalNavbar />
      <div className="border-b border-[#E6E1EC] bg-[#FFFFFF]/70 px-6 py-2.5">
        <div className="max-w-[1720px] mx-auto flex items-center justify-between text-xs text-[#7E778B]">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 hover:text-[#28252D] transition-colors no-underline font-medium text-[#7E778B]"
          >
            <ArrowLeft size={14} />
            <span>Back to Job Search</span>
          </Link>
          <span className="hidden sm:inline font-mono text-[11px] text-[#7E778B]">
            Career OS • Job Center & Opportunities
          </span>
        </div>
      </div>
      <main className="flex-1">
        {!isAnalyzed ? <WorkspaceOnboarding module="job-center" /> : <JobCenterShell />}
      </main>
      <GlobalFooter />
    </div>
  );
}
