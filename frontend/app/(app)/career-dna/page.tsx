"use client";

import React, { useState } from "react";
import { HirevixCareerDNAStudio } from "@/src/components/workspace/CareerDNA/HirevixCareerDNAStudio";
import CareerRadarStudio from "@/src/components/workspace/CareerDNA/CareerRadarStudio";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";

export default function CareerDNAPage() {
  const [viewMode, setViewMode] = useState<"dna" | "radar">("dna");

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] flex flex-col">
      <GlobalNavbar />

      {/* Top Sub-Nav Switcher */}
      <div className="bg-white border-b border-[#E5E7EB] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-[#17143F] font-mono shrink-0">
              Career OS
            </span>
            <span className="text-xs text-[#9CA3AF]">/</span>
            <span className="text-xs font-semibold text-[#111827] truncate">
              {viewMode === "dna" ? "Career DNA & Intelligence Graph" : "Career Radar Studio"}
            </span>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-[#FAF9F7] border border-[#ECEAE6] text-xs font-semibold overflow-x-auto max-w-full no-scrollbar">
            <button
              onClick={() => setViewMode("dna")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === "dna"
                  ? "bg-white text-[#111827] shadow-xs border border-[#E5E7EB]"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Career DNA &amp; Intelligence Graph
            </button>
            <button
              onClick={() => setViewMode("radar")}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === "radar"
                  ? "bg-white text-[#111827] shadow-xs border border-[#E5E7EB]"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Career Radar Studio
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {viewMode === "dna" ? (
          <HirevixCareerDNAStudio />
        ) : (
          <CareerRadarStudio />
        )}
      </main>
      <GlobalFooter />
    </div>
  );
}
