"use client";

import React from "react";
import { CheckCircle2, TrendingUp, AlertTriangle, HelpCircle, Layers, ShieldCheck, ChevronRight } from "lucide-react";
import { ReadinessBreakdown } from "../types";

interface SkillGapSummaryBarProps {
  targetRole: string;
  counts: {
    strong: number;
    developing: number;
    needsDevelopment: number;
    missing: number;
    total: number;
  };
  readiness: ReadinessBreakdown;
  onOpenMethodology: () => void;
}

export const SkillGapSummaryBar: React.FC<SkillGapSummaryBarProps> = ({
  targetRole,
  counts,
  readiness,
  onOpenMethodology,
}) => {
  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      {/* Top Header of Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#6B6585] block mb-1">
            Analysis Summary
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            Your {targetRole} Competency Profile
          </h2>
        </div>

        <button
          onClick={onOpenMethodology}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#120D2B] hover:text-[#0A1F5C] transition bg-[#EEE9E0] hover:bg-[#E5DED3] px-3 py-1.5 rounded-xl border border-[#E7E3F5] cursor-pointer self-start sm:self-auto"
        >
          <HelpCircle size={13} />
          <span>How is this calculated?</span>
        </button>
      </div>

      {/* Main Grid: Status Counters & Readiness Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: 4 Status Counters (Section 6 & 10) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Strong */}
          <div className="p-4 rounded-2xl bg-[#FAF8FF]/70 border border-[#16A34A]/30 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#16A34A]">Strong</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
            </div>
            <div className="text-3xl font-black text-[#16A34A] tracking-tight">
              {counts.strong}
            </div>
            <p className="text-[11px] text-[#16A34A]/80 mt-1 leading-snug">
              Verified with multi-source evidence
            </p>
          </div>

          {/* Developing */}
          <div className="p-4 rounded-2xl bg-[#FAF8FF]/70 border border-[#3D66A8]/30 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#3D66A8]">Developing</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3D66A8]" />
            </div>
            <div className="text-3xl font-black text-[#3D66A8] tracking-tight">
              {counts.developing}
            </div>
            <p className="text-[11px] text-[#3D66A8]/80 mt-1 leading-snug">
              Partial knowledge or active learning
            </p>
          </div>

          {/* Needs Development */}
          <div className="p-4 rounded-2xl bg-[#FAF8FF]/70 border border-[#D97706]/30 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#D97706]">Needs Dev</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
            </div>
            <div className="text-3xl font-black text-[#D97706] tracking-tight">
              {counts.needsDevelopment}
            </div>
            <p className="text-[11px] text-[#D97706]/80 mt-1 leading-snug">
              Beginner depth for target role
            </p>
          </div>

          {/* Missing / No Evidence */}
          <div className="p-4 rounded-2xl bg-[#EEE9E0]/60 border border-[#E7E3F5] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#6B6585]">No Evidence</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#6B6585]" />
            </div>
            <div className="text-3xl font-black text-[#1B1535] tracking-tight">
              {counts.missing}
            </div>
            <p className="text-[11px] text-[#6B6585] mt-1 leading-snug">
              No verified records detected yet
            </p>
          </div>
        </div>

        {/* Right Column: Overall Readiness Indicator (Section 7 & 8) */}
        <div className="lg:col-span-5 bg-[#EEE9E0]/50 rounded-2xl border border-[#E7E3F5] p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585] block mb-0.5">
                Benchmark Score
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[#1B1535] tracking-tight">
                  {readiness.overallScore}%
                </span>
                <span className="text-xs font-bold text-[#6B6585]">
                  Evidence Coverage
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FFFCF7] text-[#120D2B] border border-[#E7E3F5]">
                {targetRole}
              </span>
            </div>
          </div>

          {/* Visual Bar */}
          <div className="space-y-1.5">
            <div className="w-full bg-[#E7E3F5] h-2.5 rounded-full overflow-hidden flex">
              <div
                className="bg-[#16A34A] h-full transition-all duration-500"
                style={{ width: `${(counts.strong / counts.total) * 100}%` }}
                title={`Strong: ${counts.strong}`}
              />
              <div
                className="bg-[#3D66A8] h-full transition-all duration-500"
                style={{ width: `${(counts.developing / counts.total) * 100}%` }}
                title={`Developing: ${counts.developing}`}
              />
              <div
                className="bg-[#B39A72] h-full transition-all duration-500"
                style={{ width: `${(counts.needsDevelopment / counts.total) * 100}%` }}
                title={`Needs Dev: ${counts.needsDevelopment}`}
              />
              <div
                className="bg-[#E7E3F5] h-full transition-all duration-500"
                style={{ width: `${(counts.missing / counts.total) * 100}%` }}
                title={`No Evidence: ${counts.missing}`}
              />
            </div>
            
            <p className="text-[11px] text-[#6B6585] leading-snug">
              Calculated from {counts.total} role benchmark skills. Internal indicator based on available profile evidence; not a hiring guarantee.
            </p>
          </div>
        </div>

      </div>

      {/* Breakdown by Core Dimensions (Section 40 & 41) */}
      <div className="pt-4 border-t border-[#E7E3F5] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B6585] font-medium">Technical Foundation</span>
            <span className="font-bold text-[#1B1535]">{readiness.technicalFoundation}%</span>
          </div>
          <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#120D2B] h-full rounded-full"
              style={{ width: `${readiness.technicalFoundation}%` }}
            />
          </div>
        </div>

        <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B6585] font-medium">Core Role Skills</span>
            <span className="font-bold text-[#1B1535]">{readiness.coreRoleSkills}%</span>
          </div>
          <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#120D2B] h-full rounded-full"
              style={{ width: `${readiness.coreRoleSkills}%` }}
            />
          </div>
        </div>

        <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B6585] font-medium">Advanced Skills</span>
            <span className="font-bold text-[#1B1535]">{readiness.advancedSkills}%</span>
          </div>
          <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#120D2B] h-full rounded-full"
              style={{ width: `${readiness.advancedSkills}%` }}
            />
          </div>
        </div>

        <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B6585] font-medium">Production & MLOps</span>
            <span className="font-bold text-[#1B1535]">{readiness.productionSkills}%</span>
          </div>
          <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#120D2B] h-full rounded-full"
              style={{ width: `${readiness.productionSkills}%` }}
            />
          </div>
        </div>

        <div className="bg-[#EEE9E0]/40 p-3 rounded-xl border border-[#E7E3F5] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B6585] font-medium">Practical Evidence</span>
            <span className="font-bold text-[#1B1535]">{readiness.practicalEvidence}%</span>
          </div>
          <div className="w-full bg-[#E7E3F5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#120D2B] h-full rounded-full"
              style={{ width: `${readiness.practicalEvidence}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
