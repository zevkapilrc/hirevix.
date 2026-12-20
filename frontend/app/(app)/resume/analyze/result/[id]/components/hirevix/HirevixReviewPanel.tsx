"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Edit3,
  Check,
  Lock,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  IssueItem,
  SectionKey,
  CategoryGroupId,
  WHATS_ALREADY_GOOD,
} from "../../data/mockSplitViewData";

export interface HirevixReviewPanelProps {
  activeIssue: IssueItem | null;
  issues: IssueItem[];
  appliedFixIds: string[];
  ignoredFixIds: string[];
  activeFilter: "all" | "open" | "applied";
  onSelectIssue: (issue: IssueItem) => void;
  onApplyFix: (id: string) => void;
  onIgnoreFix: (id: string) => void;
  onEditManually: (issue: IssueItem) => void;
}

export function HirevixReviewPanel({
  activeIssue,
  issues,
  appliedFixIds,
  ignoredFixIds,
  activeFilter,
  onSelectIssue,
  onApplyFix,
  onIgnoreFix,
  onEditManually,
}: HirevixReviewPanelProps) {
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>("all");
  const [showAlreadyGood, setShowAlreadyGood] = useState(false);

  // Filter issues by active filter and category
  const filteredIssues = issues.filter((iss) => {
    if (ignoredFixIds.includes(iss.id)) return false;
    const isApplied = appliedFixIds.includes(iss.id);
    if (activeFilter === "open" && isApplied) return false;
    if (activeFilter === "applied" && !isApplied) return false;

    if (selectedCategoryTab !== "all" && iss.groupId !== selectedCategoryTab) {
      return false;
    }
    return true;
  });

  const categories = [
    { id: "all", label: "All Items" },
    { id: "content", label: "Impact & Content" },
    { id: "ats", label: "ATS & Format" },
    { id: "skills", label: "Skills & Keywords" },
  ];

  return (
    <aside className="w-full lg:w-[42%] xl:w-[40%] shrink-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto bg-slate-50/60 border-l border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-5 select-none custom-scrollbar">
      <div className="space-y-4">
        {/* Header & Category Filter Tabs */}
        <div className="space-y-2.5 pb-2 border-b border-[#E6E1EC]">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-navy-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
              <span>Hirevix. Audit Checks</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7E778B] font-bold border border-[#E6E1EC] shadow-2xs">
                {filteredIssues.length} {filteredIssues.length === 1 ? "check" : "checks"}
              </span>
            </h2>
            <span className="text-[11px] font-semibold text-[#5F4A8B] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#5F4A8B]/25">
              1-Click Instant Fixes
            </span>
          </div>

          {/* Sub-category pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategoryTab(c.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategoryTab === c.id
                    ? "bg-[#5F4A8B] text-white shadow-2xs"
                    : "text-[#7E778B] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-slate-100/80"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Issue Card Stack */}
        <div className="space-y-3.5">
          {filteredIssues.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-[#FFFFFF] border border-slate-200/80 space-y-2.5 shadow-2xs">
              <div className="w-12 h-12 rounded-full bg-[#ECF5F0] text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-[#28252D]">All checks in this category resolved!</div>
              <p className="text-xs text-[#7E778B] max-w-xs mx-auto">
                Your resume meets or exceeds the industry benchmarks for this section.
              </p>
            </div>
          ) : (
            filteredIssues.map((iss) => {
              const isApplied = appliedFixIds.includes(iss.id);
              const isSelected = activeIssue?.id === iss.id;

              return (
                <div
                  key={iss.id}
                  id={`review-card-${iss.id}`}
                  onClick={() => onSelectIssue(iss)}
                  className={`rounded-xl border transition-all p-4 space-y-3 cursor-pointer ${
                    isSelected
                      ? "ring-2 ring-[#5F4A8B]/30 border-[#5F4A8B] bg-[#FFFFFF] shadow-md"
                      : isApplied
                      ? "border-[#CBE3D6] bg-emerald-50/40 hover:bg-emerald-50/60"
                      : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] shadow-2xs hover:shadow-xs"
                  }`}
                >
                  {/* Card Header: Category + Status Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC]">
                        {iss.groupId.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-[#7E778B]">
                        Line {iss.resumeLine}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isApplied ? (
                        <span className="text-[11px] font-extrabold text-[#287A55] bg-emerald-100/90 px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#CBE3D6]">
                          <Check className="w-3 h-3 text-[#287A55]" />
                          <span>Applied</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-[#5F4A8B] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-[#5F4A8B]/25">
                          +{iss.pointsGain} pts potential
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-[#28252D] leading-snug">
                      {iss.title}
                    </h3>
                    <p className="text-[11.5px] text-[#7E778B] leading-relaxed">
                      {iss.whyItMatters}
                    </p>
                  </div>

                  {/* Quote from Resume */}
                  <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-slate-200/70 space-y-1 text-xs">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#7E778B] block">
                      Detected in Resume:
                    </span>
                    <blockquote className="text-[#575163] italic text-[11px] leading-relaxed">
                      &ldquo;{iss.currentQuote}&rdquo;
                    </blockquote>
                  </div>

                  {/* 1-Click AI Diff Suggestion */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Suggested Optimization:</span>
                    </span>

                    {iss.isPro ? (
                      <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] text-center space-y-1.5">
                        <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[#28252D]">
                          <Lock className="w-3.5 h-3.5 text-[#5F4A8B]" />
                          <span>Hirevix. Executive Check</span>
                        </div>
                        <p className="text-[11px] text-[#7E778B]">
                          Advanced containerization and cloud infrastructure tailoring.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] overflow-hidden text-xs shadow-2xs">
                        {/* Red removed line */}
                        <div className="bg-[#FDF0F0] text-[#B74747] p-2.5 border-b border-rose-100 text-[11px] leading-relaxed">
                          <span className="line-through opacity-80">- {iss.diff.removed}</span>
                        </div>
                        {/* Green added line */}
                        <div className="bg-emerald-50/80 text-[#28252D] p-2.5 text-[11px] font-medium leading-relaxed">
                          <span className="text-[#287A55] font-bold">+ </span>
                          <span className="font-semibold text-emerald-950">{iss.diff.added}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {!iss.isPro && (
                    <div className="pt-1 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {isApplied ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onApplyFix(iss.id);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7E778B] hover:text-[#B74747] bg-[#FFFFFF] hover:bg-[#E6E1EC] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Undo fix</span>
                          </button>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onApplyFix(iss.id);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#5F4A8B] hover:bg-[#392A59] text-white shadow-xs transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                            <span>Apply Fix</span>
                            <span className="text-[10px] text-[#F7F5F2]">(+{iss.pointsGain} pts)</span>
                          </button>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditManually(iss);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3 text-[#7E778B]" />
                          <span>Customize</span>
                        </button>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onIgnoreFix(iss.id);
                        }}
                        className="text-xs text-[#7E778B] hover:text-[#575163] font-semibold cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* "What's already good" (Hirevix. passed checks drawer) */}
        <div className="pt-2">
          <button
            onClick={() => setShowAlreadyGood(!showAlreadyGood)}
            className="w-full flex items-center justify-between text-xs font-bold text-[#28252D] pb-2 border-b border-[#E6E1EC] cursor-pointer"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              <span>Passed Baseline Checks ({WHATS_ALREADY_GOOD.length})</span>
            </div>
            {showAlreadyGood ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#7E778B]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#7E778B]" />
            )}
          </button>

          {showAlreadyGood && (
            <ul className="mt-2.5 space-y-2 text-xs text-[#7E778B]">
              {WHATS_ALREADY_GOOD.map((good, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed bg-[#FFFFFF] p-2 rounded-lg border border-slate-200/60">
                  <span className="text-emerald-600 font-bold select-none shrink-0">✓</span>
                  <span>{good}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="pt-3 border-t border-[#E6E1EC] text-[11px] text-[#7E778B] flex items-center justify-between">
        <span className="font-semibold">Hirevix. Neural Verification Suite</span>
        <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B]" />
      </div>
    </aside>
  );
}
