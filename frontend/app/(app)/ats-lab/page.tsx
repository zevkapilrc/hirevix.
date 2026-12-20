"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { ATSLabShell } from "@/src/components/workspace/ATSLab/ATSLabShell";

export default function ATSLabPage() {
  return (
    <HirevixAppShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#73738A] border-b border-[#E9E8F0] pb-2.5">
          <Link
            href="/resume/analyze"
            className="inline-flex items-center gap-1.5 text-[#4A4964] hover:text-[#5F4A8B] transition-colors no-underline font-medium"
          >
            <ArrowLeft size={14} />
            <span>Back to ATS Scanner</span>
          </Link>
          <span className="hidden sm:inline font-mono text-[11px] text-[#73738A]">
            Career OS · ATS Diagnostics Lab
          </span>
        </div>
        <ATSLabShell />
      </div>
    </HirevixAppShell>
  );
}
