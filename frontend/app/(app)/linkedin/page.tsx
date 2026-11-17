"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { LinkedInOptimizerShell } from "@/src/components/workspace/LinkedInOptimizer/LinkedInOptimizerShell";

export default function LinkedInPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#110D12] text-white">
      <GlobalNavbar />
      <div className="border-b border-white/5 bg-[#171219]/60 px-6 py-2.5">
        <div className="max-w-[1720px] mx-auto flex items-center justify-between text-xs text-white/60">
          <Link
            href="/resume-ai"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors no-underline text-white/70"
          >
            <ArrowLeft size={14} />
            <span>Back to Resume Intelligence</span>
          </Link>
          <span className="hidden sm:inline text-white/40 font-mono text-[11px]">
            Career OS • LinkedIn Optimization Engine
          </span>
        </div>
      </div>
      <main className="flex-1">
        <LinkedInOptimizerShell />
      </main>
      <GlobalFooter />
    </div>
  );
}
