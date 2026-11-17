"use client";

import React from "react";
import { Brain, ArrowUpRight, AlertCircle, CheckCircle, Target } from "lucide-react";
import type { FullAnalysisResult } from "@/src/modules/resume-ai/types";

interface AIExecutiveSummaryProps {
  data: FullAnalysisResult;
}

export const AIExecutiveSummary: React.FC<AIExecutiveSummaryProps> = ({ data }) => {
  const contact = data.contact || {};
  const verdict = data.finalVerdict || { overallScore: 70, grade: "B", atsStatus: "Mostly ATS Compatible", careerReadiness: "Entry-Level Ready" };
  const recruiter = data.recruiter || {};
  const priority = data.priorityActions || { high: [], medium: [], low: [] };
  const targetRole = data.career?.best_role || "Software Engineer";
  const experienceYears = data.career?.experience_years ?? 0;
  const isFresher = data.isFresher;

  return (
    <div className="p-6 rounded-3xl bg-[#0C0C10] border border-[#1B1535]/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#1B1535]/30 border border-[#1B1535]/50 text-rose-400">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">AI Executive Intelligence Summary</h3>
            <p className="text-xs text-slate-400 font-mono">
              Generated from multi-stage text & evidence verification pipeline
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#1B1535]/20 border border-[#1B1535]/40 text-rose-300 text-xs font-semibold">
          High-Precision Audit
        </span>
      </div>

      {/* Trajectory & Overview */}
      <div className="space-y-3">
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          <strong className="text-white">{contact.name || "Candidate"}</strong> is evaluated as an{" "}
          <span className="text-rose-400 font-bold">{verdict.careerReadiness}</span> candidate targeting{" "}
          <strong className="text-white">{targetRole}</strong>.
          {isFresher ? (
            <span> As a student/fresher profile, evaluation emphasizes project technical depth, education, and skill diversity.</span>
          ) : (
            <span> The resume reflects ~{experienceYears} year(s) of practical background.</span>
          )}
        </p>
      </div>

      {/* 3 Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            Target Fit
          </span>
          <span className="text-sm font-bold text-white flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-rose-400" />
            {targetRole}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            ATS Readiness
          </span>
          <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            {verdict.atsStatus}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
            Top Priority Fix
          </span>
          <span className="text-xs font-medium text-rose-300 line-clamp-1">
            {priority.high[0] || "Quantify achievement bullets"}
          </span>
        </div>
      </div>

      {/* First Impression Box */}
      {recruiter.first_impression && (
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <ArrowUpRight className="w-3.5 h-3.5 text-rose-400" />
            6-Second Recruiter Impression
          </span>
          <p className="text-xs text-slate-300 italic leading-relaxed">
            &quot;{typeof recruiter.first_impression === "string" ? recruiter.first_impression : (recruiter.first_impression as any)?.reason}&quot;
          </p>
        </div>
      )}
    </div>
  );
};
