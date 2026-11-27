"use client";

import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  LayoutList,
  Eye,
  FileCode,
  Zap,
  Sparkles,
  Columns,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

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
  baseScore = 87,
  verdictTitle = "Executive Tier Resume",
  scoreDelta = "+12 since baseline",
  appliedCount,
  totalFixableCount = 7,
  activeViewMode,
  onChangeViewMode,
  onJumpToTopAction,
  activeFilter,
  onChangeFilter,
  onOpenOriginalVsHirevix,
}: HirevixScoreHeroProps) {
  const [animatedScore, setAnimatedScore] = useState(score);

  // Smooth count animation on score change
  useEffect(() => {
    const duration = 500;
    const steps = 25;
    const stepTime = duration / steps;
    const diff = score - animatedScore;
    if (diff === 0) return;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setAnimatedScore((prev) => {
        if (step >= steps) {
          clearInterval(timer);
          return score;
        }
        return Math.round(prev + diff / steps);
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [score]);

  // Circular gauge values
  const size = 132;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Strict 4-tier Score Scale: Emerald (80-100), Teal (60-79), Amber (40-59), Danger (0-39). Burgundy is NEVER used for scores.
  const ringColor =
    animatedScore >= 80
      ? "#10B981"
      : animatedScore >= 60
      ? "#0D9488"
      : animatedScore >= 40
      ? "#F59E0B"
      : "#DC2626";

  // Category evaluation progress metrics with feature accents
  const categoryMetrics = [
    {
      label: "Content & Impact",
      score: Math.min(100, 78 + appliedCount * 6),
      status: appliedCount >= 2 ? "Strong" : "2 fixes available",
      statusType: appliedCount >= 2 ? "success" : "warning",
      barColor: "bg-[#4F46E5]", // Indigo (Resume & ATS)
    },
    {
      label: "ATS Parsing",
      score: 95,
      status: "Verified standard",
      statusType: "success",
      barColor: "bg-[#10B981]", // Emerald
    },
    {
      label: "Keyword Parity",
      score: 84,
      status: "8 target skills match",
      statusType: "info",
      barColor: "bg-[#0D9488]", // Teal (Career Path)
    },
    {
      label: "Evidence Signal",
      score: Math.min(100, 76 + appliedCount * 8),
      status: "STAR metrics detected",
      statusType: "warning",
      barColor: "bg-[#F59E0B]", // Amber (Readiness)
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white border-b border-[#E9E2FF] py-6 px-4 sm:px-6 lg:px-12 select-none">
      <HomeHeroBackdrop />
      <div className="max-w-[1400px] mx-auto space-y-5 relative z-10">
        {/* Main Hero Diagnostic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left: Circular ATS Score Dial (3.5 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 flex items-center gap-5 justify-center lg:justify-start">
            <div className="relative shrink-0 flex items-center justify-center p-1">
              <svg width={size} height={size} className="transform -rotate-90">
                {/* Background Track */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="#E7E3F5"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                {/* Score Arc */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={ringColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              {/* Center Score Number */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-data text-4xl font-bold tracking-tight text-navy-900">
                  {animatedScore}
                </span>
                <span className="font-ui text-[10px] font-semibold uppercase tracking-wider text-[#6B6585] -mt-0.5">
                  out of 100
                </span>
              </div>
            </div>

            {/* Verdict & Delta */}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#E7E3F5] text-[#16A34A] text-xs font-ui font-semibold border border-[#16A34A]/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{verdictTitle}</span>
              </div>

              <div className="text-xs text-[#6B6585] font-ui font-semibold flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-[#E7E3F5] flex items-center justify-center text-[#16A34A] shrink-0">
                  <TrendingUp className="w-2.5 h-2.5" />
                </div>
                <span>{scoreDelta}</span>
              </div>

              <div className="text-[11px] font-body text-[#6B6585]">
                Outperforms <strong className="text-navy-900 font-semibold">82%</strong> of candidate submissions
              </div>
            </div>
          </div>

          {/* Center: 4 Category Diagnostic Meters (4 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 grid grid-cols-2 gap-2.5 p-3.5 bg-[#FFFFFF] rounded-xl border border-slate-200">
            {categoryMetrics.map((cat, i) => (
              <div key={i} className="space-y-1 bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-ui">
                  <span className="font-semibold text-navy-900 truncate text-[11px]">{cat.label}</span>
                  <span className="font-data font-bold text-navy-900">{cat.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E7E3F5] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${cat.barColor} rounded-full transition-all duration-500`}
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-ui">
                  <span className="text-[#6B6585]">Status:</span>
                  <span
                    className={`font-semibold ${
                      cat.statusType === "success"
                        ? "text-[#16A34A]"
                        : cat.statusType === "warning"
                        ? "text-[#A56600]"
                        : "text-[#3D66A8]"
                    }`}
                  >
                    {cat.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Key Diagnostic Recommendation (4 cols) */}
          <div className="lg:col-span-4 p-4 rounded-xl bg-[#FFFFFF] border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#6941F5]" />
                Highest-Impact Optimization
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                +6 pts possible
              </span>
            </div>

            <p className="text-xs text-[#6B6585] leading-relaxed m-0 font-medium">
              Quantify achievement metrics on recommendation engine experience bullets to satisfy recruiter screening criteria.
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-slate-200">
              <span className="text-xs text-[#6B6585]">
                Target Potential:{" "}
                <strong className="font-mono text-emerald-700 font-bold">{score} → 98</strong>
              </span>

              {onJumpToTopAction && (
                <button
                  onClick={onJumpToTopAction}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6941F5] hover:bg-[#5B3FD9] text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer border-none"
                >
                  <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                  <span>1-Click Fix</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Mode Switcher + Action Filter Tabs */}
        <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Hyrevix View Switcher (8-10px radius, neutral background) */}
          <div className="inline-flex p-1 rounded-lg bg-[#FAF8FF] border border-slate-200 text-xs self-start sm:self-auto">
            <button
              onClick={() => onChangeViewMode("studio")}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                activeViewMode === "studio"
                  ? "bg-white text-navy-900 border-slate-200 shadow-2xs"
                  : "border-transparent text-[#6B6585] hover:text-navy-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#6941F5]" />
              <span>Hyrevix Studio</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#FAF8FF] text-[#6941F5] font-bold">
                Live Fixes
              </span>
            </button>

            <button
              onClick={() => onChangeViewMode("report")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                activeViewMode === "report"
                  ? "bg-white text-navy-900 border-slate-200 shadow-2xs"
                  : "border-transparent text-[#6B6585] hover:text-navy-900"
              }`}
            >
              <LayoutList className="w-3.5 h-3.5 text-[#6B6585]" />
              <span>Executive Report</span>
            </button>

            <button
              onClick={() => onChangeViewMode("recruiter")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                activeViewMode === "recruiter"
                  ? "bg-white text-navy-900 border-slate-200 shadow-2xs"
                  : "border-transparent text-[#6B6585] hover:text-navy-900"
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-[#6B6585]" />
              <span>Recruiter 6s Scan</span>
            </button>

            <button
              onClick={() => onChangeViewMode("ats")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                activeViewMode === "ats"
                  ? "bg-white text-navy-900 border-slate-200 shadow-2xs"
                  : "border-transparent text-[#6B6585] hover:text-navy-900"
              }`}
            >
              <FileCode className="w-3.5 h-3.5 text-[#6B6585]" />
              <span>ATS Raw Text</span>
            </button>

            {onOpenOriginalVsHirevix && (
              <button
                onClick={onOpenOriginalVsHirevix}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold text-white bg-[#0B1220] hover:bg-[#1E293B] shadow-2xs cursor-pointer transition-colors ml-1 border-none"
              >
                <Columns className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Original vs Hyrevix</span>
              </button>
            )}
          </div>

          {/* Quick Issue Filter Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-medium text-[#6B6585] mr-1 hidden lg:inline">Filter checks:</span>
            <button
              onClick={() => onChangeFilter("all")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeFilter === "all"
                  ? "bg-navy-900 text-white shadow-2xs"
                  : "bg-white text-[#6B6585] border border-slate-200 hover:bg-[#FAF8FF]"
              }`}
            >
              All Checks ({totalFixableCount})
            </button>

            <button
              onClick={() => onChangeFilter("open")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeFilter === "open"
                  ? "bg-[#6941F5] text-white shadow-2xs"
                  : "bg-[#FAF8FF] text-[#6941F5] border border-[#6941F5]/30 hover:bg-[#DBEAFE]"
              }`}
            >
              Needs Attention ({Math.max(0, totalFixableCount - appliedCount)})
            </button>

            <button
              onClick={() => onChangeFilter("applied")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                activeFilter === "applied"
                  ? "bg-[#10B981] text-white shadow-2xs"
                  : "bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30 hover:bg-[#FAF8FF]/80"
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
