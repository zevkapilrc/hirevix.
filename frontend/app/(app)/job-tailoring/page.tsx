"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { JobTailoringShell } from "@/src/components/workspace/JobTailoring/JobTailoringShell";

export default function JobTailoringPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFFFF] text-[#28252D]">
      <GlobalNavbar />
      <div className="border-b border-[#E6E1EC] bg-[#F7F5F2] px-6 py-2.5">
        <div className="max-w-[1720px] mx-auto flex items-center justify-between text-xs text-[#536174]">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 hover:text-[#5F4A8B] transition-colors no-underline font-medium text-[#28252D]"
          >
            <ArrowLeft size={14} />
            <span>Back to Job Opportunities</span>
          </Link>
          <span className="hidden sm:inline font-mono text-[11px] text-[#758196]">
            Career OS • Multi-Strategy ATS Tailoring
          </span>
        </div>
      </div>
      <main className="flex-1">
        <JobTailoringShell />
      </main>
      <GlobalFooter />
    </div>
  );
}
