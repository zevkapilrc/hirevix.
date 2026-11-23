"use client";

import React from "react";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  FileText,
  Sparkles,
  Target,
  LayoutTemplate,
  RotateCcw,
  Layers,
} from "lucide-react";

interface CategoryStatusItem {
  id: string;
  label: string;
  status: "pass" | "warn" | "fail";
  score?: number;
}

interface ResumeReportPersistentNavProps {
  overallScore: number;
  verdict: string;
  items: CategoryStatusItem[];
  activeSectionId?: string;
  onSelectSection: (id: string) => void;
  onOpenBuilder: () => void;
}

export function ResumeReportPersistentNav({
  overallScore,
  verdict,
  items,
  activeSectionId,
  onSelectSection,
  onOpenBuilder,
}: ResumeReportPersistentNavProps) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  const scoreColor =
    overallScore >= 80 ? "#10B981" : overallScore >= 60 ? "#F59E0B" : "#EF4444";
  const textColor =
    overallScore >= 80 ? "text-emerald-600" : overallScore >= 60 ? "text-amber-600" : "text-red-600";

  return (
    <aside
      aria-label="Report Quick Navigation"
      className="hidden xl:flex flex-col w-72 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] bg-white rounded-2xl border border-[#E9E2FF] shadow-xs p-5 select-none overflow-y-auto space-y-6"
    >
      {/* ── 1. Circular Radial Gauge ── */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="#F0ECFF"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={scoreColor}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-black ${textColor} tabular-nums`}>
              {overallScore}
            </span>
            <span className="text-[10px] uppercase font-bold text-[#51607A]">out of 100</span>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
            <span>{verdict}</span>
          </span>
          <p className="text-[11px] text-[#51607A] mt-1.5 leading-snug">
            {overallScore >= 80
              ? "Strong baseline. Recommended for top-tier enterprise ATS systems."
              : "Actionable improvements found. Fix weak bullets & format gaps below."}
          </p>
        </div>
      </div>

      {/* ── 2. Category Completion Checkmarks ── */}
      <div className="space-y-1.5 pt-4 border-t border-[#E9E2FF]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] px-2 block mb-2">
          Core Audit Pillars
        </span>
        {items.map((item) => {
          const isSelected = activeSectionId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border text-left ${
                isSelected
                  ? "bg-[#F0ECFF] text-[#6941F5] border-[#6941F5]/30 shadow-2xs"
                  : "bg-white text-[#17143F] border-transparent hover:bg-[#FAF8FF]"
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                {item.status === "pass" ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : item.status === "warn" ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-gray-300 shrink-0" />
                )}
                <span className="truncate">{item.label}</span>
              </div>

              {item.score !== undefined && (
                <span className="text-[11px] font-mono font-bold text-[#51607A]">
                  {item.score}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── 3. Quick Jump Anchors ── */}
      <div className="space-y-1 pt-4 border-t border-[#E9E2FF] text-xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] px-2 block mb-1">
          Interactive Modules
        </span>
        <button
          type="button"
          onClick={() => onSelectSection("diff-view")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#6941F5]" />
          <span>Original vs Optimized</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("repetition")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
          <span>Repetition Analyzer</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("recommended-templates")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
        >
          <LayoutTemplate className="w-3.5 h-3.5 text-blue-500" />
          <span>Recommended Templates</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("tailor-jd")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
        >
          <Target className="w-3.5 h-3.5 text-emerald-500" />
          <span>Job Description Match</span>
        </button>
      </div>

      {/* ── 4. Primary CTA: Edit in Studio ── */}
      <div className="pt-4 border-t border-[#E9E2FF]">
        <button
          type="button"
          onClick={onOpenBuilder}
          className="w-full py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer border-none"
        >
          <span>Edit & Fix in Studio</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
