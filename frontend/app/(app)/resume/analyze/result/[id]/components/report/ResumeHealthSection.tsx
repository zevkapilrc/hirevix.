"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Sparkles,
  Zap,
  CheckCircle2,
} from "lucide-react";
import {
  RESUME_HEALTH_DIMENSIONS,
  TOP_OPPORTUNITY_DATA,
  HealthDimension,
} from "../../data/mockReportData";
import {
  VisualizationCard,
  ChartHeader,
  PremiumRadarChart,
  ProgressIndicator,
} from "@/src/components/visualizations";

interface ResumeHealthSectionProps {
  onReviewTopBullets: () => void;
}

export function ResumeHealthSection({ onReviewTopBullets }: ResumeHealthSectionProps) {
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);
  const [showOpportunityWhy, setShowOpportunityWhy] = useState(false);

  const radarData = RESUME_HEALTH_DIMENSIONS.map((dim) => ({
    axis: dim.name.split(" ")[0],
    value: dim.score,
    benchmark: 95,
  }));

  return (
    <section id="overview" className="scroll-mt-28 py-8 space-y-6">
      <VisualizationCard ariaLabel="Executive Resume Health and Radar Calibration">
        <ChartHeader
          eyebrow="SECTION 00 · MULTI-DIMENSIONAL RUBRIC"
          title="Executive Resume Health & Radar Calibration"
          subtitle="Five-dimensional evaluation calibrated against structural clarity, impact metrics, and role benchmarks."
          provenance="Deterministic Engine"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-[#E5EEEC] bg-[#FAF8F5] p-4 sm:p-5">
            <PremiumRadarChart
              data={radarData}
              primaryLabel="Your Resume"
              benchmarkLabel="Target Benchmark (95%)"
              size={280}
            />
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#E5EEEC] bg-[#FFFFFF] divide-y divide-[#E5EEEC] overflow-hidden">
            {RESUME_HEALTH_DIMENSIONS.map((dim: HealthDimension) => {
              const isExpanded = selectedDimension === dim.id;
              return (
                <div key={dim.id}>
                  <button
                    onClick={() => setSelectedDimension(isExpanded ? null : dim.id)}
                    className="w-full text-left p-4 flex items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors cursor-pointer bg-transparent border-none"
                  >
                    <div className="flex-1 min-w-0">
                      <ProgressIndicator
                        label={dim.name}
                        value={dim.score}
                        max={100}
                        target={95}
                        size="sm"
                        helperText={dim.benchmark}
                      />
                    </div>
                    <div className="shrink-0 text-[#7E778B]">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-2 bg-[#FAF8F5] text-xs text-[#575163] space-y-2 border-t border-[#E5EEEC]">
                      <p className="leading-relaxed m-0">{dim.description}</p>
                      <div className="inline-flex items-center gap-1.5 text-[11px] text-[#5F4A8B] font-medium bg-[#ECF4F1] px-2.5 py-1 rounded-md border border-[#C5DBD2]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Calibration Target: {dim.benchmark}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </VisualizationCard>

      <VisualizationCard ariaLabel="Top Optimization Opportunity">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.12em] text-[#5F4A8B] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#5F4A8B]" />
            Single Highest-Impact Opportunity
          </span>
          <span className="type-dashboard-number text-xs font-semibold text-[#5F4A8B] bg-[#ECF4F1] px-2.5 py-1 rounded-full border border-[#C5DBD2] tabular-nums">
            +{TOP_OPPORTUNITY_DATA.potentialGain} points potential
          </span>
        </div>

        <h3 className="type-section-heading font-heading text-base font-semibold text-[#28252D] m-0">
          {TOP_OPPORTUNITY_DATA.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed mt-1.5 m-0">
          {TOP_OPPORTUNITY_DATA.foundSummary}
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={onReviewTopBullets}
            className="type-button inline-flex items-center gap-1.5 px-4 py-2 bg-[#5F4A8B] hover:bg-[#113A2E] text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer border-none"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A964]" />
            <span>Review & Fix 3 Bullets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setShowOpportunityWhy(!showOpportunityWhy)}
            className="text-xs font-medium text-[#575163] hover:text-[#28252D] px-3 py-2 rounded-xl hover:bg-[#FAF8F5] transition-colors cursor-pointer bg-transparent border border-[#E6E1EC]"
          >
            Why does this matter?
          </button>
        </div>

        {showOpportunityWhy && (
          <div className="p-3.5 bg-[#FAF8F5] rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] flex items-start gap-2.5 mt-3 leading-relaxed">
            <AlertCircle className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5" />
            <span>{TOP_OPPORTUNITY_DATA.whyItMatters}</span>
          </div>
        )}
      </VisualizationCard>
    </section>
  );
}
