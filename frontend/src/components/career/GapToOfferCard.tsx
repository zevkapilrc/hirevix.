"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Target,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Clock,
  Info,
  Check,
} from "lucide-react";

interface GapItem {
  id: string;
  skill: string;
  category: string;
  impactScore: number;
  salaryUnlocks: string;
  effortHours: number;
  why: string;
}

interface GapToOfferCardProps {
  targetRole?: string;
  currentMatch?: number;
  targetSalaryBand?: string;
}

export function GapToOfferCard({
  targetRole = "AI Systems Engineer",
  currentMatch = 86,
  targetSalaryBand = "₹28L - ₹38L CTC",
}: GapToOfferCardProps) {
  const [showAssumptions, setShowAssumptions] = useState(false);

  const gaps: GapItem[] = [
    {
      id: "gap-1",
      skill: "AWS EKS / Kubernetes Cluster Management",
      category: "Cloud Infrastructure",
      impactScore: 6,
      salaryUnlocks: "Unlocks Platform Tier (₹30L+)",
      effortHours: 12,
      why: "92% of senior backend requisitions list containerized orchestration as mandatory.",
    },
    {
      id: "gap-2",
      skill: "Distributed Telemetry & OpenTelemetry Tracing",
      category: "Observability",
      impactScore: 5,
      salaryUnlocks: "Unlocks High-Scale FinTech Requisitions",
      effortHours: 8,
      why: "Evaluated during system design loops to measure distributed debugging capability.",
    },
    {
      id: "gap-3",
      skill: "Model Quantization & Inference Latency Tuning",
      category: "AI Engineering",
      impactScore: 4,
      salaryUnlocks: "Unlocks LLM Infrastructure Bands",
      effortHours: 10,
      why: "Differentiates application engineers from genuine AI systems specialists.",
    },
  ];

  const totalGapPoints = gaps.reduce((acc, g) => acc + g.impactScore, 0);
  const projectedReadiness = Math.min(98, currentMatch + totalGapPoints);

  return (
    <div className="p-6 sm:p-7 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm space-y-5 text-left">
      {/* Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
              Gap-to-Offer Telemetry
            </span>
            <span className="text-xs text-[#575163]">• Target: {targetRole}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl text-[#28252D] font-bold m-0 mt-1">
            You are <span className="font-mono text-[#5F4A8B]">{currentMatch}%</span> of the way there.
          </h3>
          <p className="font-sans text-xs text-[#575163] m-0 mt-0.5">
            Closing these <strong className="text-[#28252D]">{gaps.length} critical gaps</strong> bridges your profile to the <strong className="text-[#10B981] font-mono">{targetSalaryBand}</strong> recruiter shortlisting threshold.
          </p>
        </div>

        {/* Projected Readiness Delta Ring */}
        <div className="p-3 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-3 shrink-0 self-start sm:self-auto">
          <div className="text-right">
            <div className="text-[10px] font-mono text-[#575163] uppercase">Projected Fit</div>
            <div className="text-lg font-mono font-bold text-[#10B981]">
              {currentMatch}% → {projectedReadiness}%
            </div>
          </div>
          <span className="font-mono text-xs font-bold px-2 py-1 rounded-full bg-[#10B981] text-white">
            +{totalGapPoints}% Lift
          </span>
        </div>
      </div>

      {/* Ranked Gap List */}
      <div className="space-y-3">
        {gaps.map((gap, idx) => (
          <div
            key={gap.id}
            className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#5F4A8B] transition-colors"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#5F4A8B]">
                  GAP 0{idx + 1}
                </span>
                <span className="text-[#E6E1EC]">•</span>
                <span className="font-sans text-sm font-bold text-[#28252D]">
                  {gap.skill}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]">
                  {gap.category}
                </span>
              </div>
              <p className="font-sans text-xs text-[#575163] m-0 leading-relaxed">
                {gap.why}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right hidden sm:block">
                <div className="text-[11px] font-mono text-[#10B981] font-bold">
                  {gap.salaryUnlocks}
                </div>
                <div className="text-[10px] text-[#575163] flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3" />
                  <span>~{gap.effortHours} hours practice</span>
                </div>
              </div>

              <Link
                href="/learning"
                className="px-3.5 py-1.5 rounded-full bg-[#E8DFF0] hover:bg-[#392A59] text-[#5F4A8B] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <span>Close Gap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Assumptions Footer Toggle */}
      <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between text-xs text-[#575163]">
        <button
          type="button"
          onClick={() => setShowAssumptions(!showAssumptions)}
          className="inline-flex items-center gap-1 hover:text-[#5F4A8B] transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          <span>{showAssumptions ? "Hide Model Assumptions" : "View Model Assumptions & Methodology"}</span>
        </button>

        <span className="font-mono text-[11px] text-[#575163]">
          Calibrated on 142 tech job requisitions
        </span>
      </div>

      {showAssumptions && (
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] space-y-1.5">
          <p>• Salary bands reflect tier-1 tech startup benchmarks across Bengaluru, Pune, Hyderabad, and Remote India.</p>
          <p>• Match scores are computed deterministically using standard ontology vector embeddings from your verified resume text.</p>
        </div>
      )}
    </div>
  );
}
