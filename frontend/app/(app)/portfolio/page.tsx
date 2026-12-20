"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { PortfolioBuilderShell } from "@/src/components/workspace/PortfolioBuilder/PortfolioBuilderShell";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFFFF]">
      <GlobalNavbar />
      <div className="border-b border-[#E6E1EC] bg-[#FFFFFF]/70 px-6 py-2.5">
        <div className="max-w-[1720px] mx-auto flex items-center justify-between text-xs text-[#7E778B]">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 hover:text-[#28252D] transition-colors no-underline font-medium text-[#7E778B]"
          >
            <ArrowLeft size={14} />
            <span>Back to Dashboard</span>
          </Link>
          <span className="hidden sm:inline font-mono text-[11px] text-[#7E778B]">
            Career OS • Creation Studio
          </span>
        </div>
      </div>
      <main className="flex-1">
        <PortfolioBuilderShell />
      </main>
      <GlobalFooter />
    </div>
  );
}
