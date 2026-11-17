"use client";

import React from "react";
import { AlertCircle, Zap, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";
import type { PriorityActions } from "@/src/modules/resume-ai/types";

interface PriorityActionPlanProps {
  priority: PriorityActions;
  onTabChange?: (tab: string) => void;
}

export const PriorityActionPlan: React.FC<PriorityActionPlanProps> = ({ priority, onTabChange }) => {
  const high = priority?.high || [];
  const medium = priority?.medium || [];
  const low = priority?.low || [];

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">Prioritized Resume Action Plan</h3>
          </div>
          <p className="text-xs text-slate-400">
            Step-by-step roadmap ordered by highest impact on ATS score & recruiter response.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* High Priority Column */}
        <div className="p-6 rounded-3xl bg-[#0C0C10] border border-rose-500/30 space-y-4">
          <div className="flex items-center gap-2 text-rose-400 pb-3 border-b border-rose-500/10">
            <AlertCircle className="w-5 h-5" />
            <h4 className="text-sm font-bold text-white">High Priority (Immediate)</h4>
          </div>

          {high.length > 0 ? (
            <ol className="space-y-3 text-xs text-slate-300">
              {high.map((act, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-rose-500/[0.04] border border-rose-500/10">
                  <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 font-bold flex items-center justify-center text-[10px] shrink-0 font-mono">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{act}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-emerald-400 italic">No high-priority issues detected.</p>
          )}
        </div>

        {/* Medium Priority Column */}
        <div className="p-6 rounded-3xl bg-[#0C0C10] border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 pb-3 border-b border-amber-500/10">
            <Zap className="w-5 h-5" />
            <h4 className="text-sm font-bold text-white">Medium Priority (Quick Wins)</h4>
          </div>

          {medium.length > 0 ? (
            <ol className="space-y-3 text-xs text-slate-300">
              {medium.map((act, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-500/[0.04] border border-amber-500/10">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center text-[10px] shrink-0 font-mono">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{act}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-slate-500 italic">No medium-priority actions.</p>
          )}
        </div>

        {/* Low Priority Column */}
        <div className="p-6 rounded-3xl bg-[#0C0C10] border border-[#6941F5]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#245FA8] pb-3 border-b border-[#6941F5]/20">
            <CheckCircle2 className="w-5 h-5 text-[#245FA8]" />
            <h4 className="text-sm font-bold text-white">Low Priority (Polishing)</h4>
          </div>

          {low.length > 0 ? (
            <ol className="space-y-3 text-xs text-slate-300">
              {low.map((act, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#6941F5]/20 border border-[#6941F5]/30">
                  <span className="w-5 h-5 rounded-full bg-[#6941F5] text-[#90B0D5] font-bold flex items-center justify-center text-[10px] shrink-0 font-mono">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{act}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-xs text-slate-500 italic">No low-priority actions.</p>
          )}
        </div>
      </div>
    </div>
  );
};
