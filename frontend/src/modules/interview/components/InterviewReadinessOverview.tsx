"use client";

import React, { useState } from "react";
import { TrendingUp, HelpCircle, CheckCircle2, ShieldCheck, AlertCircle, Info, Zap } from "lucide-react";
import { InterviewReadiness } from "../types";

interface InterviewReadinessOverviewProps {
  readiness: InterviewReadiness;
  targetRole: string;
}

export const InterviewReadinessOverview: React.FC<InterviewReadinessOverviewProps> = ({
  readiness,
  targetRole,
}) => {
  const [showMethodology, setShowMethodology] = useState(false);

  const domains = [
    { name: "Technical Domain", score: readiness.technical, key: "technical", note: "Languages, core APIs, and frameworks" },
    { name: "Coding & Algorithms", score: readiness.coding, key: "coding", note: "DSA patterns & complexity analysis" },
    { name: "System Design", score: readiness.systemDesign, key: "systemDesign", note: "Scalability, caching, and pipelines" },
    { name: "Technical Communication", score: readiness.communication, key: "communication", note: "Clarity and tradeoff articulation" },
    { name: "Role-Specific Depth", score: readiness.roleKnowledge, key: "roleKnowledge", note: `Alignment with ${targetRole} expectations` },
    { name: "Behavioral (STAR)", score: readiness.behavioral, key: "behavioral", note: "Leadership, conflict, and ownership" },
  ];

  const minScore = Math.min(...domains.map((d) => d.score));

  return (
    <section className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFF0] p-6 sm:p-8 shadow-xs space-y-6 select-none">
      
      {/* Top Bar: Title & Trend & Methodology Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DFF0] pb-5">
        <div>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#28252D] block mb-1">
            Interview Analytics & Benchmark
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#28252D] tracking-tight m-0">
            Interview Readiness & Preparation Workspace
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0FAF4] border border-[#D0F0DE] text-[#10B981] text-xs font-sans font-medium">
            <TrendingUp size={13} />
            <span>+<strong className="font-mono">{readiness.monthlyDelta}%</strong> this month</span>
          </div>

          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="text-xs font-sans font-medium text-[#5F4A8B] hover:text-[#49376F] flex items-center gap-1 cursor-pointer bg-[#F7F5F2] hover:bg-[#F7F5F2] px-3 py-1.5 rounded-lg border border-[#E8DFF0] transition-colors"
          >
            <HelpCircle size={13} />
            <span>Calculation Logic</span>
          </button>
        </div>
      </div>

      {/* Methodology Explainer Popover */}
      {showMethodology && (
        <div className="bg-[#F7F5F2] rounded-xl p-4 border border-[#E8DFF0] space-y-2 text-xs font-sans leading-relaxed">
          <div className="flex items-center gap-2 text-[#28252D] font-semibold">
            <Info size={14} className="text-[#28252D]" />
            <span>Methodology Transparency</span>
          </div>
          <p className="text-[#575163] m-0">
            Readiness scores synthesize your verified resume technical bullets, completed coding problems, system design benchmarks, and mock interview drills against industry hiring committee criteria for <strong>{targetRole}</strong>.
          </p>
        </div>
      )}

      {/* Main Grid: Overall Gauge + 6 Domain Analytical Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left Column: Overall Metric Card */}
        <div className="lg:col-span-4 bg-[#F7F5F2] rounded-xl border border-[#E8DFF0] p-6 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-[#575163] block mb-1">
              Readiness Score
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-mono font-bold text-[#28252D] tracking-tight">
                {readiness.overallScore}%
              </span>
              <span className="text-xs font-sans font-semibold text-[#575163]">
                Benchmarked
              </span>
            </div>
            <p className="text-xs font-sans text-[#575163] mt-2 leading-relaxed m-0">
              {readiness.explainableWhy}
            </p>
          </div>

          <div className="pt-3 border-t border-[#E8DFF0] text-[11px] font-sans text-[#575163] flex items-center justify-between">
            <span>Status: <strong className="text-[#28252D] font-semibold">Interview Ready</strong></span>
            <span>Pacing: <strong className="text-[#10B981] font-semibold">On Schedule</strong></span>
          </div>
        </div>

        {/* Right Column: 6 Horizontal Domain Bars */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {domains.map((d) => {
            const isWeakest = d.score === minScore;
            return (
              <div
                key={d.key}
                className={`rounded-xl p-3.5 border space-y-2 transition shadow-2xs ${
                  isWeakest
                    ? "bg-[#FDF9F0] border-[#FCEECF]"
                    : "bg-[#FFFFFF] border-[#E8DFF0] hover:border-[#E8DFF0]"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-sans">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-[#28252D]">{d.name}</span>
                    {isWeakest && (
                      <span className="text-[9px] font-mono font-bold text-[#9A6700] bg-[#FDF9F0] px-1.5 py-0.5 rounded border border-[#FCEECF]">
                        Focus Area
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-bold text-[#28252D]">{d.score}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isWeakest
                        ? "bg-[#9A6700]"
                        : d.score >= 75
                        ? "bg-[#10B981]"
                        : "bg-[#5F4A8B]"
                    }`}
                    style={{ width: `${d.score}%` }}
                  />
                </div>

                <span className="text-[10px] font-sans text-[#575163] block truncate">
                  {d.note}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
