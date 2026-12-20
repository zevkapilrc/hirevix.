"use client";

import React, { useState } from "react";
import { Sliders, Sparkles, ArrowRight, CheckCircle2, X } from "lucide-react";

const EXAMPLES = [
  {
    category: "Project Experience",
    before: "Built a basic AI-driven career suggestion system.",
    after: "Developed an AI-assisted career recommendation platform that analyses structured user inputs to suggest relevant career paths.",
    annotations: ["Stronger action verb ('Developed')", "Clearer product purpose ('AI-assisted career recommendation')", "Improved recruiter readability"]
  },
  {
    category: "Work Experience Bullet",
    before: "Helped team with database maintenance and fixed SQL query bugs.",
    after: "Optimized PostgreSQL database queries and indexing strategies across 12 core tables, improving query response time by 38%.",
    annotations: ["Quantified business outcome ('38% faster')", "Explicit technical scope ('PostgreSQL indexing')", "Removed weak passive wording ('Helped with')"]
  },
  {
    category: "Professional Summary",
    before: "Hardworking data enthusiast looking for a challenging entry-level role.",
    after: "Data Analyst skilled in Python, SQL, and Power BI with a background in building data pipelines for retail transaction insights.",
    annotations: ["Focused technical hook", "Lists core stack DNA", "Removed generic buzzwords ('Hardworking enthusiast')"]
  }
];

export default function BeforeAfterSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentExample = EXAMPLES[activeIdx];

  return (
    <section className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <Sparkles size={13} className="text-rose-400" />
            <span>Before & After Transformation</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Small changes can create a much stronger story.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            See how Hirevix. reframes weak bullet points, project descriptions, and summaries into clear, compelling professional statements.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={ex.category}
              onClick={() => setActiveIdx(i)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap border ${
                activeIdx === i
                  ? "bg-[#5F4A8B] text-white border-rose-400/40 shadow-lg shadow-[#5F4A8B]/10/30"
                  : "bg-white/[0.04] text-[#B9B2B4] hover:text-white border-white/[0.08]"
              }`}
            >
              {ex.category}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Workbench */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#101010] border border-white/[0.12] shadow-2xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Before Card */}
            <div className="p-6 rounded-2xl bg-[#161313] border border-rose-500/30 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-rose-400 font-bold uppercase flex items-center gap-1.5">
                  <X size={14} /> Before (Weak / Generic)
                </span>
              </div>
              <p className="text-sm font-sans text-[#575163] italic leading-relaxed">
                &quot;{currentExample.before}&quot;
              </p>
            </div>

            {/* After Card */}
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> After (Hirevix. Optimized)
                </span>
              </div>
              <p className="text-sm font-sans text-emerald-200 font-semibold leading-relaxed">
                &quot;{currentExample.after}&quot;
              </p>
            </div>

          </div>

          {/* Annotations Strip */}
          <div className="pt-4 border-t border-white/[0.08] space-y-3 font-mono text-xs">
            <span className="text-[#7E778B] uppercase font-bold">Optimization Annotations:</span>
            <div className="flex flex-wrap gap-3 font-sans">
              {currentExample.annotations.map((ann) => (
                <div key={ann} className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-rose-300 flex items-center gap-2">
                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                  <span>{ann}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
