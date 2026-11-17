"use client";

import React from "react";
import { Award, ShieldCheck, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import type { FinalVerdict } from "@/src/modules/resume-ai/types";

interface FinalVerdictCardProps {
  verdict: FinalVerdict;
  onTabChange?: (tab: string) => void;
}

export const FinalVerdictCard: React.FC<FinalVerdictCardProps> = ({ verdict, onTabChange }) => {
  if (!verdict) return null;

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0C0C10] via-[#120D2B] to-[#08080C] border border-[#1B1535]/40 shadow-2xl space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#1B1535]/30 border border-[#1B1535]/50 text-rose-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Final Intelligence Verdict</h3>
            <p className="text-xs text-slate-400">Consolidated score and hiring readiness summary</p>
          </div>
        </div>

        <span className="text-2xl font-black text-white font-mono bg-white/5 px-4 py-1.5 rounded-xl border border-white/10">
          Grade {verdict.grade}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* ATS Compatibility */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            ATS Status
          </span>
          <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            {verdict.atsStatus}
          </span>
        </div>

        {/* Career Readiness */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            Career Readiness
          </span>
          <span className="text-sm font-bold text-rose-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-rose-400" />
            {verdict.careerReadiness}
          </span>
        </div>

        {/* Shortlist Readiness */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            Recruiter Shortlist
          </span>
          <span
            className={`text-sm font-bold capitalize flex items-center gap-1.5 ${
              verdict.shortlistReadiness === "strong"
                ? "text-emerald-400"
                : verdict.shortlistReadiness === "moderate"
                ? "text-amber-400"
                : "text-rose-400"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {verdict.shortlistReadiness} Readiness
          </span>
        </div>
      </div>

      {/* Recommended Next Action */}
      {verdict.recommendedNextAction && (
        <div className="p-4 rounded-2xl bg-[#1B1535]/20 border border-[#1B1535]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 block">
              Recommended Next Action
            </span>
            <p className="text-xs text-white font-medium">{verdict.recommendedNextAction}</p>
          </div>

          {onTabChange && (
            <button
              onClick={() => onTabChange("roadmap")}
              className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shrink-0 flex items-center gap-1 transition-all"
            >
              Action Plan <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
