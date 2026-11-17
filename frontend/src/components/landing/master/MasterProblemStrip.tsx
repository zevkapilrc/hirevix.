"use client";

import React from "react";
import {
  FileText,
  Briefcase,
  Code2,
  FileSpreadsheet,
  ArrowRight,
} from "lucide-react";

const FRAGMENTED_TOOLS = [
  {
    icon: FileText,
    label: "Template Sites",
    sub: "Downloads isolated PDF with zero ATS validation",
    tint: "bg-[#FCEAEB] text-[#C2272D]",
  },
  {
    icon: Briefcase,
    label: "Cold Job Boards",
    sub: "Black-hole applications with no feedback",
    tint: "bg-[#FCF4E8] text-[#C98A1B]",
  },
  {
    icon: Code2,
    label: "Generic Quiz Apps",
    sub: "LeetCode drills disconnected from your projects",
    tint: "bg-[#F2F4FD] text-[#6941F5]",
  },
  {
    icon: FileSpreadsheet,
    label: "Manual Trackers",
    sub: "Excel sheets that go stale in three days",
    tint: "bg-[#F4F6F9] text-[#6B6585]",
  },
];

export function MasterProblemStrip() {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-[#E5EAF1]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Asymmetric 5/7 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column (5 cols): Narrative */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs font-bold text-[#17143F] uppercase tracking-wider block">
              01 / The Disconnected Tools Problem
            </span>
            
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#120D2B] tracking-tight leading-[1.12] m-0"
              style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
            >
              Your career prep lives in ten browser tabs. None of them <span className="text-[#17143F]">talk</span> to each other.
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#6B6585] leading-relaxed m-0">
              You rewrite your resume on one site, paste it into another for an ATS score, copy keywords into a cold job board, and guess what technical questions to practice. If you change a project bullet, you repeat the entire loop.
            </p>

            <div className="pt-2 flex items-center gap-2 font-mono text-xs text-[#6B6585]">
              <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
              <span>Hirevix collapses this into one continuous resume model.</span>
            </div>
          </div>

          {/* Right Column (7 cols): Visual Contrast Diagram */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* The Fragmented Reality (Strikethrough / Muted) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FRAGMENTED_TOOLS.map((tool, idx) => {
                const IconComp = tool.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-[#E5EAF1] flex items-start gap-3.5 shadow-2xs"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${tool.tint}`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-sans text-xs font-bold text-[#120D2B]">
                        {tool.label}
                      </div>
                      <p className="font-sans text-[11px] text-[#6B6585] leading-relaxed m-0">
                        {tool.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* The Unified Hirevix Solution Card (Deep Wine accent, hairline border, corner ticks) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#F4F6F9] border border-[#CFD7E2] shadow-wine-sm corner-ticks">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#17143F] bg-[#FAF8FF] px-2 py-0.5 rounded-md border border-[#CFD7E2]">
                      The Hirevix Model
                    </span>
                    <span className="text-xs text-[#6B6585]">• One shared career data model</span>
                  </div>
                  <div className="font-serif text-lg font-bold text-[#120D2B]">
                    Fix once. Propagate everywhere.
                  </div>
                  <p className="font-sans text-xs text-[#6B6585] m-0 max-w-lg leading-relaxed">
                    Update a quantified bullet in your resume draft. Your ATS score updates instantly, your skill-gap shrinks, your job matches recalculate, and your mock interview drills adjust their questions.
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-1 font-mono text-xs font-bold text-[#17143F]">
                  <span>Zero re-upload</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterProblemStrip;
