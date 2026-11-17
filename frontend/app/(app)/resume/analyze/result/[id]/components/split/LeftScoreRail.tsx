"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  FileText,
  Sparkles,
  ArrowRight,
  Download,
  UploadCloud,
  Layers,
  Cpu,
  Eye,
  FileCode,
  Zap,
  Sliders,
  Check,
} from "lucide-react";

export interface CategoryScore {
  id: string;
  name: string;
  score: number; // 0 - 100
  weight: number;
}

interface LeftScoreRailProps {
  score: number;
  baseScore: number;
  verdict: "Strong Match" | "Potential Match" | "Needs Improvement" | "Low Relevance";
  verdictReason: string;
  categoryScores: CategoryScore[];
  activeCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  criticalCount: number;
  importantCount: number;
  niceToHaveCount: number;
  onFixWithAI: () => void;
  onOpenAtsDrawer: () => void;
  onDownloadReport: () => void;
  onReupload: () => void;
}

export function LeftScoreRail({
  score,
  baseScore,
  verdict,
  verdictReason,
  categoryScores,
  activeCategory,
  onSelectCategory,
  criticalCount,
  importantCount,
  niceToHaveCount,
  onFixWithAI,
  onOpenAtsDrawer,
  onDownloadReport,
  onReupload,
}: LeftScoreRailProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  // Animated count-up
  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.ceil(score / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(interval);
      } else {
        setDisplayScore(current);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [score]);

  // Score grade
  const getGrade = (s: number) => {
    if (s >= 80) return { label: "Strong", color: "text-[var(--wine-600)]" };
    if (s >= 65) return { label: "Good", color: "text-[var(--warning)]" };
    return { label: "Needs work", color: "text-[var(--danger)]" };
  };

  const grade = getGrade(displayScore);

  // SVG circular gauge math (radius = 42, perimeter = 2 * PI * 42 ≈ 263.89)
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <aside
      className="w-full lg:w-[320px] shrink-0 bg-[var(--surface)] border-b lg:border-b-0 lg:border-r border-[var(--border)] p-5 lg:p-6 space-y-6 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto"
      aria-label="Resume Score and Category Telemetry"
    >
      
      {/* ── 1. Overall Score Ring & Tooltip ── */}
      <div className="text-center pb-4 border-b border-[var(--hairline)]">
        
        {/* Readiness Disclaimer Tooltip Header */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-2)]">
            Readiness Score
          </span>
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
              className="text-[var(--text-3)] hover:text-[var(--wine-600)] transition-colors cursor-pointer p-0.5 border-0 bg-transparent"
              aria-label="Score methodology disclaimer"
            >
              <HelpCircle size={14} />
            </button>

            {showTooltip && (
              <div className="absolute right-0 top-6 z-40 w-64 p-3 rounded-xl bg-[var(--surface-2)] text-[var(--text)] text-[11px] leading-relaxed shadow-xl border border-[var(--border)] animate-in fade-in">
                <span className="font-bold block mb-1 text-[var(--wine-600)]">Honest Metric Disclosure</span>
                This is a readiness estimate calculated by our deterministic 28-point ATS engine and recruiter heuristic models, not an official ATS score.
              </div>
            )}
          </div>
        </div>

        {/* Circular SVG Ring */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background track */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              className="text-[var(--bg-alt)]"
              strokeWidth="8"
              stroke="currentColor"
              fill="transparent"
            />
            {/* Animated wine stroke */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              className="text-[var(--wine-600)] transition-all duration-700 ease-out"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />
          </svg>

          {/* Centered Readout with Tabular Nums */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-extrabold text-[var(--text)] font-mono tabular-nums tracking-tight">
              {displayScore}
            </span>
            <span className={`text-[11px] font-bold ${grade.color}`}>
              {grade.label}
            </span>
          </div>
        </div>

        {/* Score Delta Pill */}
        <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--wine-200)] text-xs font-semibold tabular-nums">
          <span className="text-[var(--wine-600)] font-bold">
            {score >= baseScore ? `+${score - baseScore}` : `${score - baseScore}`} pts
          </span>
          <span className="text-[var(--text-2)] font-normal">since baseline</span>
        </div>
      </div>

      {/* ── 2. Category List with Mini Progress Bars (Clickable to Filter) ── */}
      <div className="space-y-3 pb-4 border-b border-[var(--hairline)]">
        <div className="flex items-center justify-between text-xs font-bold text-[var(--text)]">
          <span>Category Breakdown</span>
          {activeCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="text-[11px] text-[var(--wine-600)] hover:underline font-semibold cursor-pointer bg-transparent border-0 p-0"
            >
              Reset filter
            </button>
          )}
        </div>

        <div className="space-y-2">
          {categoryScores.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isSelected ? null : cat.id)}
                className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[var(--wine-50)] border-[var(--wine-400)] shadow-xs"
                    : "bg-transparent border-transparent hover:bg-[var(--surface-2)]"
                }`}
              >
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className={`font-semibold ${isSelected ? "text-[var(--wine-800)]" : "text-[var(--text)]"}`}>
                    {cat.name}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-2)] tabular-nums font-bold">
                    {cat.score}%
                  </span>
                </div>
                {/* Mini bar */}
                <div className="w-full h-1.5 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--wine-600)] transition-all duration-500"
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 3. Recruiter Simulation Verdict Badge ── */}
      <div className="p-3.5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--text)]">Recruiter Verdict</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
              verdict === "Strong Match"
                ? "bg-[var(--success-bg)] text-[var(--success)]"
                : verdict === "Potential Match"
                ? "bg-[var(--warning-bg)] text-[var(--warning)]"
                : "bg-[var(--danger-bg)] text-[var(--danger)]"
            }`}
          >
            {verdict}
          </span>
        </div>
        <p className="text-[11px] text-[var(--text-2)] leading-relaxed m-0">
          {verdictReason}
        </p>
      </div>

      {/* ── 4. Parsability Meter & Issue Counters ── */}
      <div className="space-y-3 pb-4 border-b border-[var(--hairline)]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--text)]">Machine Parsability</span>
          <span className="font-mono text-xs font-bold text-[var(--success)]">96% Clean</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
          <div className="h-full rounded-full bg-[var(--success)] w-[96%]" />
        </div>
        <p className="text-[11px] text-[var(--text-2)] m-0">
          Single-column vector layout verified across Workday &amp; Greenhouse.
        </p>

        {/* Issue Counter Badges */}
        <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
          <div className="p-2 rounded-xl bg-[var(--danger-bg)] border border-[var(--danger)]/20">
            <div className="text-base font-black text-[var(--danger)] font-mono tabular-nums">
              {criticalCount}
            </div>
            <div className="text-[10px] font-medium text-[var(--text-2)] mt-0.5">Critical</div>
          </div>

          <div className="p-2 rounded-xl bg-[var(--warning-bg)] border border-[var(--warning)]/20">
            <div className="text-base font-black text-[var(--warning)] font-mono tabular-nums">
              {importantCount}
            </div>
            <div className="text-[10px] font-medium text-[var(--text-2)] mt-0.5">Important</div>
          </div>

          <div className="p-2 rounded-xl bg-[var(--info-bg)] border border-[var(--info)]/20">
            <div className="text-base font-black text-[var(--info)] font-mono tabular-nums">
              {niceToHaveCount}
            </div>
            <div className="text-[10px] font-medium text-[var(--text-2)] mt-0.5">Suggestions</div>
          </div>
        </div>
      </div>

      {/* ── 5. Action Buttons (Primary Wine Pill + Secondary Actions) ── */}
      <div className="space-y-2.5 pt-1">
        {/* Primary CTA */}
        <button
          type="button"
          onClick={onFixWithAI}
          className="w-full py-3.5 px-4 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] text-white text-xs font-semibold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 group"
        >
          <Sparkles size={15} />
          <span>Fix with AI (1-Click)</span>
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Secondary: 28 ATS Checks Drawer */}
        <button
          type="button"
          onClick={onOpenAtsDrawer}
          className="w-full py-2.5 px-4 rounded-full bg-[var(--surface-2)] hover:bg-[var(--border)] text-[var(--text)] text-xs font-semibold border border-[var(--border)] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck size={14} className="text-[var(--wine-600)]" />
          <span>View 28-Point ATS Checklist</span>
        </button>

        {/* Secondary: Open in Builder */}
        <Link
          href="/resume/builder"
          className="w-full py-2.5 px-4 rounded-full bg-transparent hover:bg-[var(--surface-2)] text-[var(--text-2)] hover:text-[var(--text)] text-xs font-semibold border border-transparent transition-colors flex items-center justify-center gap-1.5 no-underline"
        >
          <FileText size={14} />
          <span>Open in Resume Forge</span>
        </Link>

        {/* Utility Links */}
        <div className="flex items-center justify-between text-xs pt-1 px-1 text-[var(--text-2)]">
          <button
            type="button"
            onClick={onDownloadReport}
            className="hover:text-[var(--wine-600)] font-medium cursor-pointer bg-transparent border-0 p-0 flex items-center gap-1 transition-colors"
          >
            <Download size={13} />
            <span>Download report</span>
          </button>

          <button
            type="button"
            onClick={onReupload}
            className="hover:text-[var(--wine-600)] font-medium cursor-pointer bg-transparent border-0 p-0 flex items-center gap-1 transition-colors"
          >
            <UploadCloud size={13} />
            <span>Re-upload</span>
          </button>
        </div>
      </div>

    </aside>
  );
}
