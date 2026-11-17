"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, SlidersHorizontal, Sparkles } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { JobTailoringShell } from "@/src/components/workspace/JobTailoring/JobTailoringShell";

export default function ResumeTailorPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFFFF] text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      {/* Top Context Subheader */}
      <div className="border-b border-[#E9E2FF] bg-gradient-to-r from-[#FAF8FF] via-white to-[#FAF8FF] px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[#51607A]">
          <nav className="flex items-center gap-1.5 font-medium">
            <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
            <Link href="/resume" className="hover:text-[#6941F5] transition-colors">Resume</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
            <span className="text-[#6941F5] font-semibold">Job Description Tailoring</span>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] text-[11px] font-semibold border border-[#E9E2FF]">
              <Sparkles className="w-3 h-3" />
              Evidence-Grounded Alignment
            </span>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1 text-[#51607A] hover:text-[#6941F5] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Resume Overview</span>
            </Link>
          </div>
        </div>
      </div>

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-[#51607A]">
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

