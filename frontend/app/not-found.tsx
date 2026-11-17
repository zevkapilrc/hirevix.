"use client";

import React from "react";
import Link from "next/link";
import { Home, Compass, FileText } from "lucide-react";
import { HirevixPublicNavbar } from "@/src/components/layout/HirevixPublicNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col justify-between font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <HirevixPublicNavbar />

      <main className="flex-1 flex flex-col items-center justify-center py-20 px-4 sm:px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF] text-[11px] font-mono font-semibold mb-6">
          <span>STATUS 404 · PAGE NOT FOUND</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-6xl text-[#17143F] tracking-tight leading-[1.08] mb-4">
          Lost the <span className="text-[#6941F5]">career thread?</span>
        </h1>

        <p className="text-base sm:text-lg text-[#51607A] leading-relaxed max-w-lg mx-auto mb-8">
          This URL doesn&apos;t exist. Maybe a parser missed it, or a requisition moved, or we simply haven&apos;t built this route.
        </p>

        <div className="mb-10 p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] shadow-xs max-w-md w-full text-left">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-[#51607A] uppercase tracking-wider font-semibold">
              DIAGNOSTIC HINT
            </span>
            <span className="text-[10px] font-mono font-bold text-[#6941F5]">
              HTTP 404
            </span>
          </div>
          <p className="text-sm text-[#17143F] leading-snug m-0">
            &ldquo;Don&apos;t panic. Unlike a silent ATS rejection, this error tells you exactly what happened: the requested route wasn&apos;t found.&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center gap-2 transition-colors no-underline shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/resume/analyze"
            className="px-6 py-2.5 rounded-full bg-white border border-[#E9E2FF] hover:border-[#6941F5] text-[#17143F] hover:text-[#6941F5] text-xs font-semibold flex items-center gap-2 transition-all no-underline shadow-xs"
          >
            <FileText className="w-4 h-4 text-[#6941F5]" />
            <span>Check my resume</span>
          </Link>

          <Link
            href="/dashboard"
            className="px-6 py-2.5 rounded-full border border-transparent hover:bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] text-xs font-semibold flex items-center gap-1.5 transition-all no-underline"
          >
            <Compass className="w-4 h-4" />
            <span>Open dashboard</span>
          </Link>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E9E2FF] w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#51607A]">
          <span className="font-semibold text-[#17143F]">Popular destinations:</span>
          <Link href="/templates" className="hover:text-[#6941F5] transition-colors no-underline">
            ATS Templates
          </Link>
          <span>·</span>
          <Link href="/pricing" className="hover:text-[#6941F5] transition-colors no-underline">
            Pricing
          </Link>
          <span>·</span>
          <Link href="/tools" className="hover:text-[#6941F5] transition-colors no-underline">
            Career Tools
          </Link>
          <span>·</span>
          <Link href="/about" className="hover:text-[#6941F5] transition-colors no-underline">
            About
          </Link>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
