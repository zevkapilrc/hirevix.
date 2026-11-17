"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle } from "lucide-react";
import type { FullAnalysisResult } from "@/src/modules/resume-ai/types";

interface StrengthsWeaknessesProps {
  data: FullAnalysisResult;
}

export const StrengthsWeaknesses: React.FC<StrengthsWeaknessesProps> = ({ data }) => {
  const strengths = data.strengths || [];
  const weaknesses = data.weaknesses || [];
  const missingSections = data.missingSections || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Verified Strengths Column */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-emerald-500/20 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-emerald-500/10">
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="text-sm font-semibold text-white">Where your resume is strong</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
            {strengths.length} areas
          </span>
        </div>

        {strengths.length > 0 ? (
          <ul className="space-y-2.5 text-xs text-slate-300">
            {strengths.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{str}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500 italic">No specific strengths found.</p>
        )}
      </div>

      {/* Improvement Opportunities Column */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-rose-500/20 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-rose-500/10">
          <div className="flex items-center gap-2 text-rose-400">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="text-sm font-semibold text-white">Your resume could be stronger here</h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 text-xs font-medium">
            {weaknesses.length + missingSections.length} areas
          </span>
        </div>

        <div className="space-y-3">
          {missingSections.length > 0 && (
            <div className="p-3 rounded-2xl bg-[#1B1535]/20 border border-[#1B1535]/40 space-y-1">
              <span className="text-[10px] font-bold text-rose-300 uppercase tracking-wider block">
                Missing Sections / Links
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {missingSections.map((sec, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-800/40 text-[11px] font-medium text-rose-200">
                    Missing {sec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {weaknesses.length > 0 ? (
            <ul className="space-y-2.5 text-xs text-slate-300">
              {weaknesses.map((weak, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-rose-500/[0.03] border border-rose-500/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{weak}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500 italic">No critical weaknesses detected.</p>
          )}
        </div>
      </div>
    </div>
  );
};
