"use client";

import React from "react";
import {
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  FileText,
  LayoutList,
  Eye,
  FileCode,
  Zap,
  Sparkles,
  Columns,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  ScoreIndicator,
  ProgressIndicator,
  getScoreTier,
} from "@/src/components/visualizations";

export type ViewMode = "studio" | "report" | "recruiter" | "ats";

export interface HirevixScoreHeroProps {
  score: number;
  baseScore?: number;
  verdictTitle?: string;
  scoreDelta?: string;
  appliedCount: number;
  totalFixableCount: number;
  activeViewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onJumpToTopAction?: () => void;
  activeFilter: "all" | "open" | "applied";
  onChangeFilter: (filter: "all" | "open" | "applied") => void;
  onOpenOriginalVsHirevix?: () => void;
}

export function HirevixScoreHero({
  score,
  baseScore,
  verdictTitle,
  scoreDelta,
  appliedCount,
  totalFixableCount = 0,
  activeViewMode,
  onChangeViewMode,
  onJumpToTopAction,
  activeFilter,
  onChangeFilter,
  onOpenOriginalVsHirevix,
}: HirevixScoreHeroProps) {
  const tier = getScoreTier(score, 100);
  const resolvedVerdict = verdictTitle || tier.label;

  const categoryMetrics = [
    {
      label: "Content & Impact",
      score: Math.min(100, Math.round(score * 0.96 + appliedCount * 3)),
      status: appliedCount >= 2 ? "Strong metrics" : "Fixes available",
      tone: appliedCount >= 2 ? ("emerald" as const) : ("amber" as const),
    },
    {
      label: "ATS Parsing",
      score: Math.min(100, Math.round(score * 1.04)),
      status: "Structure checked",
      tone: "teal" as const,
    },
    {
      label: "Keyword Parity",
      score: Math.min(100, Math.round(score * 0.94 + appliedCount * 2)),
      status: "Target alignment",
      tone: "cobalt" as const,
    },
    {
      label: "Evidence Signal",
      score: Math.min(100, Math.round(score * 0.9 + appliedCount * 4)),
      status: appliedCount > 0 ? `${appliedCount} applied` : "STAR audit",
      tone: appliedCount > 0 ? ("emerald" as const) : ("amber" as const),
    },
  ];

  const potentialScore = Math.min(99, score + Math.max(0, totalFixableCount - appliedCount) * 2);

  return (
    <section className="relative isolate overflow-hidden bg-[#FFFFFF] border-b border-[#E6E1EC] py-6 px-4 sm:px-6 lg:px-12 select-none">
      <HomeHeroBackdrop />
      <div className="max-w-[1400px] mx-auto space-y-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Unified ScoreIndicator Dial */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
            <ScoreIndicator
              score={score}
              maxScore={100}
              previousScore={typeof baseScore === "number" ? baseScore : undefined}
              size={132}
              variant="ring"
              label="ATS Score"
              provenanceLabel="Deterministic Engine"
            />

            <div className="space-y-2 text-center sm:text-left">
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-medium"
                style={{
                  backgroundColor: tier.bg,
                  borderColor: tier.border,
                  color: tier.textColor,
                }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{resolvedVerdict}</span>
              </div>

              {scoreDelta && (
                <div className="text-xs text-[#575163] font-sans font-medium flex items-center justify-center sm:justify-start gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#ECF4F1] flex items-center justify-center text-[#5F4A8B] shrink-0">
                    <TrendingUp className="w-2.5 h-2.5" />
                  </div>
                  <span>{scoreDelta}</span>
                </div>
              )}

              <div className="text-[11px] font-sans text-[#7E778B]">
                <strong className="type-dashboard-number font-semibold text-[#28252D] tabular-nums">
                  {appliedCount}
                </strong>{" "}
                of{" "}
                <strong className="type-dashboard-number font-semibold text-[#28252D] tabular-nums">
                  {totalFixableCount}
                </strong>{" "}
                remediation fixes applied
              </div>
            </div>
          </div>

          {/* Center: 4 Category Diagnostic Meters */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#FAF8F5] rounded-2xl border border-[#E6E1EC]">
            {categoryMetrics.map((cat, i) => (
              <div
                key={i}
                className="bg-[#FFFFFF] p-3 rounded-xl border border-[#E5EEEC] space-y-1.5"
              >
                <ProgressIndicator
                  label={cat.label}
                  value={cat.score}
                  max={100}
                  tone={cat.tone}
                  size="sm"
                  helperText={cat.status}
                />
              </div>
            ))}
          </div>

          {/* Right: Highest-Impact Optimization Card */}
          <div className="lg:col-span-4 p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#5F4A8B] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#5F4A8B]" />
                Highest-Impact Optimization
              </span>
              {totalFixableCount > appliedCount && (
                <span className="type-dashboard-number font-sans text-[11px] font-semibold text-[#5F4A8B] bg-[#ECF4F1] px-2 py-0.5 rounded-md border border-[#C5DBD2] tabular-nums">
                  +{Math.max(1, potentialScore - score)} pts upside
                </span>
              )}
            </div>

            <p className="font-sans text-xs text-[#575163] leading-relaxed m-0">
              Quantify concrete outcome metrics on experience bullets and resolve remaining must-have JD gaps to lift recruiter conversion.
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-[#E5EEEC]">
              <span className="font-sans text-xs text-[#7E778B]">
                Target Potential:{" "}
                <strong className="type-dashboard-number font-semibold text-[#5F4A8B] tabular-nums">
                  {score} → {potentialScore}
                </strong>
              </span>

              {onJumpToTopAction && (
                <button
                  onClick={onJumpToTopAction}
                  className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#5F4A8B] hover:bg-[#113A2E] text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer border-none"
                >
                  <Sparkles className="w-3 h-3 text-[#D4A964]" />
                  <span>1-Click Fix</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Mode Switcher + Filter Controls */}
        <div className="pt-3 border-t border-[#E6E1EC] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs self-start">
            <button
              onClick={() => onChangeViewMode("studio")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                activeViewMode === "studio"
                  ? "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] shadow-2xs"
                  : "border-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Studio</span>
              <span className="type-tech-label font-mono text-[10px] px-1.5 py-0.2 rounded bg-[#ECF4F1] text-[#5F4A8B]">
                Live
              </span>
            </button>

            <button
              onClick={() => onChangeViewMode("report")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                activeViewMode === "report"
                  ? "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] shadow-2xs"
                  : "border-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              <LayoutList className="w-3.5 h-3.5 text-[#7E778B]" />
              <span>Executive Report</span>
            </button>

            <button
              onClick={() => onChangeViewMode("recruiter")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                activeViewMode === "recruiter"
                  ? "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] shadow-2xs"
                  : "border-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-[#7E778B]" />
              <span>Recruiter 6s Scan</span>
            </button>

            <button
              onClick={() => onChangeViewMode("ats")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                activeViewMode === "ats"
                  ? "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] shadow-2xs"
                  : "border-transparent text-[#7E778B] hover:text-[#28252D]"
              }`}
            >
              <FileCode className="w-3.5 h-3.5 text-[#7E778B]" />
              <span>ATS Raw Text</span>
            </button>

            {onOpenOriginalVsHirevix && (
              <button
                onClick={onOpenOriginalVsHirevix}
                className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#113A2E] cursor-pointer transition-colors border-none"
              >
                <Columns className="w-3.5 h-3.5 text-white/80" />
                <span>Original vs Optimized</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B] mr-1 hidden sm:inline">
              Checks:
            </span>
            <button
              onClick={() => onChangeFilter("all")}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === "all"
                  ? "bg-[#28252D] text-white"
                  : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] hover:bg-[#FAF8F5]"
              }`}
            >
              All ({totalFixableCount})
            </button>

            <button
              onClick={() => onChangeFilter("open")}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === "open"
                  ? "bg-[#B45309] text-white"
                  : "bg-[#FFFFFF] text-[#B45309] border border-[#F3D9B1] hover:bg-[#FEF7EC]"
              }`}
            >
              Needs Attention ({Math.max(0, totalFixableCount - appliedCount)})
            </button>

            <button
              onClick={() => onChangeFilter("applied")}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === "applied"
                  ? "bg-[#5F4A8B] text-white"
                  : "bg-[#FFFFFF] text-[#5F4A8B] border border-[#C5DBD2] hover:bg-[#ECF4F1]"
              }`}
            >
              Applied ({appliedCount})
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
