"use client";

import React from "react";
import { UserCheck, Eye, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import type { RecruiterAssessment as RecruiterType } from "@/src/modules/resume-ai/types";

interface RecruiterAssessmentProps {
  recruiter: RecruiterType;
}

export const RecruiterAssessment: React.FC<RecruiterAssessmentProps> = ({ recruiter }) => {
  if (!recruiter) return null;

  const decision = recruiter.shortlistDecision || {};
  const heatmap = recruiter.heatmap_zones || [];
  const rating = recruiter.overallRecruiterRating || "Average";

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">6-Second Recruiter Visual Audit</h3>
          </div>
          <p className="text-xs text-[#7E778B]">
            Simulates a senior technical recruiter scanning your resume during initial triage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-sm font-bold text-white font-mono">{rating} Rating</span>
            <span className="text-[10px] text-[#7E778B] block font-mono">Screening Result</span>
          </div>
          <span
            className={`px-3 py-1 rounded-xl text-xs font-bold border ${
              decision.verdict === "YES"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : decision.verdict === "MAYBE"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                : "bg-rose-500/10 border-rose-500/30 text-rose-400"
            }`}
          >
            {decision.decision || (decision.verdict === "YES" ? "Likely Shortlist" : "Needs Work")}
          </span>
        </div>
      </div>

      {/* Decision Rationale */}
      {decision.reason && (
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <span className="text-[10px] font-bold text-rose-300 uppercase tracking-wider block">
            Recruiter Rationale
          </span>
          <p className="text-xs text-[#28252D] leading-relaxed font-medium">{decision.reason}</p>
        </div>
      )}

      {/* Dynamic Heatmap Dwell Zones */}
      {heatmap.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-rose-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Eye-Tracking Heatmap Intensity
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {heatmap.map((zone, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{zone.section}</span>
                  <span className="text-[11px] font-mono text-rose-400 font-bold">
                    {zone.gaze_intensity}% Dwell Time
                  </span>
                </div>
                <p className="text-[11px] text-[#7E778B] italic bg-black/40 p-2 rounded-lg border border-white/5">
                  &quot;{zone.snippet}&quot;
                </p>
                <p className="text-[10px] text-[#7E778B]">
                  <strong className="text-[#28252D]">Recruiter Focus:</strong> {zone.recruiter_focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
