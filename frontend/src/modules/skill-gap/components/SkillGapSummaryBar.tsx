"use client";

import React from "react";
import { HelpCircle } from "lucide-react";
import { ReadinessBreakdown } from "../types";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
} from "@/src/components/visualizations";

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
  const safeTotal = Math.max(1, counts.total);

  return (
    <VisualizationCard ariaLabel="Skill Gap Competency Summary" className="space-y-6">
      <ChartHeader
        eyebrow="SKILL GAP ANALYSIS SUMMARY"
        title={`Your ${targetRole} Competency Profile`}
        provenance="Deterministic Engine"
        actions={
          <button
            onClick={onOpenMethodology}
            className="type-button inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] bg-[#ECF4F1] hover:bg-[#DDECE6] px-3 py-1.5 rounded-xl border border-[#C5DBD2] cursor-pointer transition-colors"
          >
            <HelpCircle size={13} />
            <span>How is this calculated?</span>
          </button>
        }
      />

      {/* Main Grid: Status Counters & Readiness Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#ECF4F1]/60 border border-[#C5DBD2] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#5F4A8B]">Strong</span>
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            </div>
            <div
              data-numeric="true"
              className="type-dashboard-number text-3xl font-semibold text-[#5F4A8B] tabular-nums"
            >
              {counts.strong}
            </div>
            <p className="text-[11px] text-[#575163] mt-1 leading-snug m-0">
              Multi-source verified evidence
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#ECFDFB] border border-[#BAE6E0] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#0F766E]">Developing</span>
              <span className="w-2 h-2 rounded-full bg-[#0F766E]" />
            </div>
            <div
              data-numeric="true"
              className="type-dashboard-number text-3xl font-semibold text-[#0F766E] tabular-nums"
            >
              {counts.developing}
            </div>
            <p className="text-[11px] text-[#575163] mt-1 leading-snug m-0">
              Partial or active learning
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FEF7EC] border border-[#F3D9B1] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#B45309]">Needs Dev</span>
              <span className="w-2 h-2 rounded-full bg-[#B45309]" />
            </div>
            <div
              data-numeric="true"
              className="type-dashboard-number text-3xl font-semibold text-[#B45309] tabular-nums"
            >
              {counts.needsDevelopment}
            </div>
            <p className="text-[11px] text-[#575163] mt-1 leading-snug m-0">
              Beginner depth for target role
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7FAF9] border border-[#E6E1EC] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#7E778B]">No Evidence</span>
              <span className="w-2 h-2 rounded-full bg-[#8CA096]" />
            </div>
            <div
              data-numeric="true"
              className="type-dashboard-number text-3xl font-semibold text-[#575163] tabular-nums"
            >
              {counts.missing}
            </div>
            <p className="text-[11px] text-[#7E778B] mt-1 leading-snug m-0">
              No recorded evidence yet
            </p>
          </div>
        </div>

        {/* Right Column: Overall Readiness Indicator */}
        <div className="lg:col-span-5 bg-[#F7FAF9] rounded-2xl border border-[#E6E1EC] p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between gap-4">
            <ScoreIndicator
              score={readiness.overallScore}
              maxScore={100}
              size={84}
              variant="ring"
              showPercentage
              showTierBadge
            />
            <div className="text-right space-y-1">
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B] block">
                Evidence Coverage
              </span>
              <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
                {targetRole}
              </span>
            </div>
          </div>

          {/* Stacked Composition Bar */}
          <div className="space-y-1.5">
            <div className="w-full bg-[#E6E1EC] h-2 rounded-full overflow-hidden flex">
              <div
                className="bg-[#5F4A8B] h-full transition-all duration-500"
                style={{ width: `${(counts.strong / safeTotal) * 100}%` }}
                title={`Strong: ${counts.strong}`}
              />
              <div
                className="bg-[#0F766E] h-full transition-all duration-500"
                style={{ width: `${(counts.developing / safeTotal) * 100}%` }}
                title={`Developing: ${counts.developing}`}
              />
              <div
                className="bg-[#B45309] h-full transition-all duration-500"
                style={{ width: `${(counts.needsDevelopment / safeTotal) * 100}%` }}
                title={`Needs Dev: ${counts.needsDevelopment}`}
              />
              <div
                className="bg-[#CBD8D2] h-full transition-all duration-500"
                style={{ width: `${(counts.missing / safeTotal) * 100}%` }}
                title={`No Evidence: ${counts.missing}`}
              />
            </div>

            <p className="text-[11px] text-[#7E778B] leading-snug m-0">
              Calculated from {counts.total} benchmark role skills using verified profile evidence.
            </p>
          </div>
        </div>
      </div>

      {/* Breakdown by Core Dimensions */}
      <div className="pt-4 border-t border-[#E5EEEC] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: "Technical Foundation", val: readiness.technicalFoundation },
          { label: "Core Role Skills", val: readiness.coreRoleSkills },
          { label: "Advanced Skills", val: readiness.advancedSkills },
          { label: "Production & MLOps", val: readiness.productionSkills },
          { label: "Practical Evidence", val: readiness.practicalEvidence },
        ].map((dim) => (
          <div key={dim.label} className="bg-[#F7FAF9] p-3 rounded-xl border border-[#E5EEEC]">
            <ProgressIndicator label={dim.label} value={dim.val} max={100} size="sm" />
          </div>
        ))}
      </div>
    </VisualizationCard>
  );
};
