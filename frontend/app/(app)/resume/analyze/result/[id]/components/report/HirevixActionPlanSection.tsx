"use client";

import React, { useState } from "react";
import { Check, ArrowRight, Edit3, X, AlertCircle, Sparkles, Zap, Trophy } from "lucide-react";
import { ACTION_PLAN_ITEMS, ActionPlanItem } from "../../data/mockReportData";

interface HirevixActionPlanSectionProps {
  appliedActionIds: string[];
  onApplyAction: (id: string) => void;
  onEditAction: (item: ActionPlanItem) => void;
  currentScore: number;
}

export function HirevixActionPlanSection({
  appliedActionIds,
  onApplyAction,
  onEditAction,
  currentScore,
}: HirevixActionPlanSectionProps) {
  const [expandedActionId, setExpandedActionId] = useState<string | null>("act-1");

  return (
    <section id="action-plan" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#E6E1EC]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
            Section 09
          </span>
          <h2 className="text-xl font-serif font-bold tracking-tight text-navy-900">Your Hirevix. Action Roadmap</h2>
          <p className="text-xs text-[#7E778B] font-medium">
            Prioritized sequentially by maximum marginal lift on recruiter perception and ATS ranking
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right">
          Potential: <span className="text-[#16A34A] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#10B981]/30 font-mono">{currentScore} → 98</span>
        </div>
      </div>

      {/* Action Plan Items */}
      <div className="space-y-4">
        {ACTION_PLAN_ITEMS.map((item) => {
          const isExpanded = expandedActionId === item.id;
          const isApplied = appliedActionIds.includes(item.id);

          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isApplied
                  ? "bg-emerald-50/50 border-[#CBE3D6] shadow-2xs"
                  : "bg-[#FFFFFF] border-slate-200/90 shadow-2xs hover:shadow-xs"
              }`}
            >
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FFFFFF] text-[#5F4A8B] border border-[#DBEAFE]">
                      {item.rank}
                    </span>
                    <span className="text-[11px] font-medium text-[#7E778B]">({item.location})</span>
                  </div>
                  <h3 className={`text-sm font-bold ${isApplied ? "line-through text-[#7E778B]" : "text-navy-900"}`}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#7E778B] leading-relaxed font-medium">
                    {item.currentSummary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 sm:self-center">
                  <span className="text-xs font-bold text-[#16A34A] bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#10B981]/30 font-mono">
                    +{item.potentialPoints} points
                  </span>

                  {isApplied ? (
                    <span className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#10B981] text-white flex items-center gap-1.5 shadow-xs">
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => setExpandedActionId(isExpanded ? null : item.id)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-[#5F4A8B] hover:bg-[#392A59] text-white shadow-sm transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {item.actionLabel}
                    </button>
                  )}
                </div>
              </div>

              {/* Inline Fix Experience */}
              {isExpanded && !isApplied && (
                <div className="px-5 pb-6 pt-3 bg-slate-50/70 border-t border-[#E6E1EC] space-y-3.5 text-xs animate-fade-in">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#7E778B]">
                      Detected in Document:
                    </span>
                    <blockquote className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] text-[#575163] italic font-mono text-[11.5px] leading-relaxed shadow-2xs">
                      &ldquo;{item.currentText}&rdquo;
                    </blockquote>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Hirevix. High-Impact Bullet Proposal:
                    </span>
                    <div className="rounded-xl border border-[#E6E1EC] overflow-hidden font-mono text-xs shadow-xs">
                      <div className="bg-[#FFFFFF] text-[#DC2626] p-2.5 border-b border-[#DC2626]/20 line-through leading-relaxed">
                        - {item.diffRemoved}
                      </div>
                      <div className="bg-[#FFFFFF]/80 text-[#16A34A] p-2.5 leading-relaxed font-semibold">
                        + {item.diffAdded}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#5F4A8B] bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F59E0B]/30 flex items-start gap-2 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5" />
                    <span><strong>Honest AI Standard:</strong> {item.caution}</span>
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E6E1EC]">
                    <button
                      onClick={() => setExpandedActionId(null)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7E778B] hover:text-navy-900 cursor-pointer"
                    >
                      Dismiss
                    </button>

                    <button
                      onClick={() => onEditAction(item)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-navy-900 bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#FFFFFF] shadow-xs transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3 text-[#7E778B]" />
                      <span>Customize</span>
                    </button>

                    <button
                      onClick={() => onApplyAction(item.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5F4A8B] hover:bg-[#392A59] text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Apply Fix</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Potential Score Banner */}
      <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-[#000000] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1.5 relative">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-black uppercase tracking-wider">
            <Trophy className="w-3 h-3 text-amber-400" />
            <span>Target Projected Calibration</span>
          </div>
          <div className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Your Maximum Potential Score: <span className="text-emerald-400">{currentScore} → 98 / 100</span>
          </div>
          <p className="text-xs text-[#575163] max-w-xl font-medium leading-relaxed">
            Applying the top 3 evidence-based optimizations moves your resume into the top 2% of candidates reviewed by senior technical recruiters.
          </p>
        </div>

        <button
          onClick={() => {
            ACTION_PLAN_ITEMS.forEach((i) => onApplyAction(i.id));
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white rounded-xl text-xs font-black shadow-lg shadow-rose-900/30 shrink-0 transition-all cursor-pointer hover:scale-[1.03] active:scale-[0.98] relative"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Apply All Roadmap Fixes</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
