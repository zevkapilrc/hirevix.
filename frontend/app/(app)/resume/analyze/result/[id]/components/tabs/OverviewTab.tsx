"use client";

import React from "react";
import { CheckCircle2, XCircle, FileText } from "lucide-react";
import {
  VisualizationCard,
  ChartHeader,
  PremiumRadarChart,
  PremiumLineChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

interface OverviewTabProps {
  strengths: { title: string; evidence: string }[];
  weaknesses: { title: string; evidence: string }[];
  scoreBreakdown: { category: string; score: number; benchmark: number }[];
  scoreTrend: { version: string; score: number }[];
  aiSummary: string;
}

/**
 * OverviewTab — Resume Analysis Diagnostic Dashboard
 * Executive audit summary, verified strengths vs gaps, radar benchmarks, and progression trend.
 */
export function OverviewTab({
  strengths,
  weaknesses,
  scoreBreakdown,
  scoreTrend,
  aiSummary,
}: OverviewTabProps) {
  return (
    <div className="space-y-6 sm:space-y-8" role="tabpanel" id="tabpanel-overview">
      {/* Executive Summary */}
      <VisualizationCard ariaLabel="Executive Audit Summary">
        <div className="flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0 mt-0.5">
            <FileText size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="type-section-heading font-heading text-base font-semibold text-[#28252D] m-0 mb-1.5 tracking-tight">
              Executive Audit Summary
            </h3>
            <p className="type-body font-sans text-sm text-[#575163] leading-relaxed m-0 font-normal">
              {aiSummary || "Audit completed against deterministic ATS structure and content quality rubrics."}
            </p>
          </div>
        </div>
      </VisualizationCard>

      {/* Strengths vs Identified Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <VisualizationCard ariaLabel="Verified Strengths">
          <ChartHeader
            eyebrow="POSITIVE EVIDENCE"
            title="Verified Strengths"
            provenance="Verified Evidence"
          />
          {strengths.length === 0 ? (
            <p className="text-xs text-[#7E778B] m-0">No verified highlights recorded yet.</p>
          ) : (
            <div className="space-y-3.5">
              {strengths.map((s, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#ECF4F1] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5 border border-[#C5DBD2]">
                    <CheckCircle2 size={12} />
                  </span>
                  <div className="min-w-0">
                    <span className="font-sans text-sm font-medium text-[#28252D]">
                      {s.title}
                    </span>
                    <p className="font-mono text-[11px] text-[#575163] mt-1 m-0 leading-relaxed bg-[#FAF8F5] border border-[#E5EEEC] rounded-md px-2 py-0.5 inline-block max-w-full break-words">
                      {s.evidence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </VisualizationCard>

        <VisualizationCard ariaLabel="Identified Remediation Points">
          <ChartHeader
            eyebrow="REMEDIATION"
            title="Identified Remediation Points"
            provenance="Verified Evidence"
          />
          {weaknesses.length === 0 ? (
            <p className="text-xs text-[#7E778B] m-0">No critical gaps flagged in this document.</p>
          ) : (
            <div className="space-y-3.5">
              {weaknesses.map((w, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FEF2F2] text-[#B42318] flex items-center justify-center shrink-0 mt-0.5 border border-[#FECACA]">
                    <XCircle size={12} />
                  </span>
                  <div className="min-w-0">
                    <span className="font-sans text-sm font-medium text-[#28252D]">
                      {w.title}
                    </span>
                    <p className="font-mono text-[11px] text-[#575163] mt-1 m-0 leading-relaxed bg-[#FAF8F5] border border-[#E5EEEC] rounded-md px-2 py-0.5 inline-block max-w-full break-words">
                      {w.evidence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </VisualizationCard>
      </div>

      {/* Unified Visualization Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualizationCard ariaLabel="Score Breakdown vs Role Benchmark">
          <ChartHeader
            eyebrow="COMPETENCY CALIBRATION"
            title="Score Breakdown vs Role Benchmark"
            subtitle="Deterministic rubric dimension comparison against target benchmark."
            provenance="Deterministic Engine"
          />
          <PremiumRadarChart
            data={(scoreBreakdown || []).map((item) => ({
              axis: item.category,
              value: item.score,
              benchmark: item.benchmark,
            }))}
            primaryLabel="Your Score"
            benchmarkLabel="Role Benchmark"
          />
        </VisualizationCard>

        <VisualizationCard ariaLabel="Score Trend Across Iterations">
          <ChartHeader
            eyebrow="REVISION HISTORY"
            title="Score Trend Across Iterations"
            subtitle="Recorded ATS score snapshots across your saved revisions."
            provenance="Verified Evidence"
          />
          <PremiumLineChart
            data={(scoreTrend || []).map((pt) => ({
              label: pt.version,
              value: pt.score,
            }))}
            primaryLabel="ATS Score"
            valueSuffix="/100"
            height={250}
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            emptyTitle="Single scan recorded"
            emptyDescription="Re-run analysis after applying edits to plot version-over-version score gains."
          />
        </VisualizationCard>
      </div>
    </div>
  );
}
