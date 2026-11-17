"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Check,
  AlertTriangle,
  ArrowRight,
  Edit3,
  Columns,
  FileCode,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  CONTENT_SECTION_CHECKS,
  CONTENT_STRENGTH_METRICS,
  ContentCheckItem,
} from "../../data/mockReportData";

interface ContentAnalysisSectionProps {
  onApplyFix: (fixId: string) => void;
  appliedFixIds: string[];
  onOpenParsingDetails: () => void;
  onOpenOriginalVsHirevix: () => void;
}

export function ContentAnalysisSection({
  onApplyFix,
  appliedFixIds,
  onOpenParsingDetails,
  onOpenOriginalVsHirevix,
}: ContentAnalysisSectionProps) {
  const [expandedCheckId, setExpandedCheckId] = useState<string | null>("chk-quantify-impact");

  const toggleCheck = (id: string) => {
    setExpandedCheckId((curr) => (curr === id ? null : id));
  };

  return (
    <section id="content" className="scroll-mt-28 py-8 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 01
          </span>
          <h2 className="text-xl font-serif font-bold tracking-tight text-navy-900">
            Content & Impact Analysis
          </h2>
          <p className="text-xs text-[#6B6585] font-medium">
            How compellingly does your resume communicate quantifiable accomplishments?
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right">
          88 <span className="text-xs text-[#6B6585] font-medium">/ 100</span>
        </div>
      </div>

      {/* Editorial Rows */}
      <div className="rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-100 shadow-2xs overflow-hidden">
        {CONTENT_SECTION_CHECKS.map((chk: ContentCheckItem) => {
          const isExpanded = expandedCheckId === chk.id;
          const isApplied = appliedFixIds.includes(chk.id);

          return (
            <div key={chk.id} className="transition-colors">
              <button
                onClick={() => toggleCheck(chk.id)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-black text-slate-900">{chk.title}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5 max-w-sm sm:max-w-md font-medium">
                    {chk.whatWeFound}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      isApplied
                        ? "bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30"
                        : chk.status === "warning"
                        ? "bg-[#FAF8FF] text-[#6941F5] border border-[#DBEAFE]"
                        : "bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30"
                    }`}
                  >
                    {isApplied ? "✓ Applied" : chk.statusText}
                  </span>

                  <span className="font-mono text-xs font-black text-slate-900 w-12 text-right hidden sm:inline">
                    {chk.scoreDisplay}
                  </span>

                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-2 bg-slate-50/70 text-xs text-slate-600 space-y-4 border-t border-slate-100 animate-fade-in">
                  {/* What we found & Why it matters */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 bg-white p-3.5 rounded-xl border border-slate-200/80">
                      <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-400">
                        What We Detected
                      </span>
                      <p className="text-xs text-slate-800 font-semibold leading-relaxed">{chk.whatWeFound}</p>
                    </div>

                    <div className="space-y-1 bg-white p-3.5 rounded-xl border border-slate-200">
                      <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#6941F5]">
                        Recruiter Impact
                      </span>
                      <p className="text-xs text-navy-900 font-medium leading-relaxed">{chk.whyItMatters}</p>
                    </div>
                  </div>

                  {/* Evidence snippet */}
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1.5 shadow-xs">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#6941F5]">
                      Evidence from document ({chk.evidence.location})
                    </span>
                    <blockquote className="text-xs text-navy-900 font-mono italic bg-[#FAF8FF] p-2.5 rounded-lg border border-slate-200 leading-relaxed">
                      &ldquo;{chk.evidence.text}&rdquo;
                    </blockquote>
                  </div>

                  {/* Special buttons for Parse Rate and Original vs Hirevix */}
                  {chk.id === "chk-parse-rate" && (
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        onClick={onOpenParsingDetails}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-800 border border-slate-200 shadow-2xs transition-colors cursor-pointer"
                      >
                        <FileCode className="w-3.5 h-3.5 text-slate-500" />
                        <span>View raw AST parsing tree</span>
                      </button>

                      <button
                        onClick={onOpenOriginalVsHirevix}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-800 border border-slate-200 shadow-2xs transition-colors cursor-pointer"
                      >
                        <Columns className="w-3.5 h-3.5 text-slate-500" />
                        <span>Compare Original vs Hirevix Document</span>
                      </button>
                    </div>
                  )}

                  {/* Inline Fix Proposal if available */}
                  {chk.fixAvailable && chk.fixData && (
                    <div className="p-4 sm:p-5 bg-white rounded-xl border border-rose-200/80 space-y-3.5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          Hirevix Neural Bullet Optimization
                        </span>
                        <span className="text-[11px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300">
                          +{chk.potentialGain} points potential
                        </span>
                      </div>

                      <div className="rounded-xl border border-slate-200 overflow-hidden text-xs font-mono shadow-2xs">
                        <div className="bg-rose-50 text-rose-800 p-2.5 border-b border-rose-100 line-through leading-relaxed">
                          - {chk.fixData.diffRemoved}
                        </div>
                        <div className="bg-emerald-50/80 text-emerald-950 p-2.5 leading-relaxed font-semibold">
                          + {chk.fixData.diffAdded}
                        </div>
                      </div>

                      <p className="text-[11px] text-amber-800 bg-amber-50/70 p-2 rounded-lg border border-amber-200/60 leading-relaxed font-medium">
                        <strong>Honest Assessment:</strong> {chk.fixData.caution}
                      </p>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        {isApplied ? (
                          <span className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-700 text-white flex items-center gap-1.5 shadow-2xs">
                            <Check className="w-3.5 h-3.5" />
                            <span>Applied to Working Draft</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => onApplyFix(chk.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6941F5] hover:bg-[#5B3FD9] text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>Apply this bullet rewrite</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Content Strength Metrics Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#6941F5]" />
          <span>Content Strength Telemetry Diagnostics</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          {CONTENT_STRENGTH_METRICS.map((met) => (
            <div
              key={met.label}
              className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1"
            >
              <span className="text-[10px] text-slate-400 font-semibold leading-tight block truncate">{met.label}</span>
              <div className="font-mono text-sm font-black text-slate-900">{met.value}</div>
              <span className="text-[10.5px] font-bold text-emerald-700 block">{met.rating}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
