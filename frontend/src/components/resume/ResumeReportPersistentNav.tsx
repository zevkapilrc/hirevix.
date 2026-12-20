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
  const badgeTone =
    overallScore >= 80
      ? "bg-tint-mint text-[#287A55] border-[#CBE3D6]"
      : overallScore >= 60
      ? "bg-tint-amber text-[#5F4A8B] border-[#E6E1EC]/35"
      : "bg-tint-rose text-[#B74747] border-[#F2D2D2]/50";

  return (
    <aside
      aria-label="Report Quick Navigation"
      className="hidden xl:flex flex-col w-64 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] bg-surface rounded-[20px] border border-line shadow-level-1 p-5 select-none overflow-y-auto space-y-5"
    >
      {/* ── 1. Compact Telemetry Header (Single Ring stays on Hero) ── */}
      <div className="p-3.5 rounded-[14px] bg-subtle border border-line space-y-2.5 text-left">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-mono uppercase tracking-wider text-ink-500 font-semibold">
            Report Summary
          </span>
          <span className="font-display font-bold text-lg text-ink-950 tabular-nums">
            {overallScore}/100
          </span>
        </div>

        <div>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeTone}`}>
            <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>{verdict}</span>
          </span>
          <p className="text-[11px] text-[#575163] mt-1.5 leading-snug">
            {overallScore >= 80
              ? "Strong baseline. Recommended for top-tier enterprise ATS systems."
              : "Actionable improvements found. Fix weak bullets & format gaps below."}
          </p>
        </div>
      </div>

      {/* ── 2. Category Completion Checkmarks ── */}
      <div className="space-y-1.5 pt-4 border-t border-[#E6E1EC]">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] px-2 block mb-2">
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
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#5F4A8B]/30 shadow-2xs"
                  : "bg-[#FFFFFF] text-[#28252D] border-transparent hover:bg-[#F7F5F2]"
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                {item.status === "pass" ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : item.status === "warn" ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-[#E6E1EC] shrink-0" />
                )}
                <span className="truncate">{item.label}</span>
              </div>

              {item.score !== undefined && (
                <span className="text-[11px] font-mono font-bold text-[#575163]">
                  {item.score}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── 3. Quick Jump Anchors ── */}
      <div className="space-y-1 pt-4 border-t border-[#E6E1EC] text-xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] px-2 block mb-1">
          Interactive Modules
        </span>
        <button
          type="button"
          onClick={() => onSelectSection("diff-view")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
          <span>Original vs Optimized</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("repetition")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
          <span>Repetition Analyzer</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("recommended-templates")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
        >
          <LayoutTemplate className="w-3.5 h-3.5 text-blue-500" />
          <span>Recommended Templates</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectSection("tailor-jd")}
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
        >
          <Target className="w-3.5 h-3.5 text-emerald-500" />
          <span>Job Description Match</span>
        </button>
      </div>

      {/* ── 4. Primary CTA: Edit in Studio ── */}
      <div className="pt-4 border-t border-[#E6E1EC]">
        <button
          type="button"
          onClick={onOpenBuilder}
          className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer border-none"
        >
          <span>Edit & Fix in Studio</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
