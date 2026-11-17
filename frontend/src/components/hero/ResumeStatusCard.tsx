"use client";

import React from "react";
import { Sparkles, ShieldCheck, TrendingUp, CheckCircle2 } from "lucide-react";
import { ResumePreviewItem } from "@/src/data/resumePreviewData";

interface ResumeStatusCardProps {
  currentResume?: ResumePreviewItem;
  className?: string;
}

export function ResumeStatusCard({ currentResume, className = "" }: ResumeStatusCardProps) {
  const score = currentResume?.score || 96;
  const role = currentResume?.role || "Senior AI Engineer";
  const metrics = currentResume?.metrics || "Top 2% · 40M+ Inference Calls";
  const candidateName = currentResume?.candidateName || "Elena Rostova";

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl bg-white/95 border border-[#E7E3F5] shadow-xl backdrop-blur-md flex flex-col gap-3 transition-all duration-300 ${className}`}
      style={{
        boxShadow: "0 18px 42px rgba(16, 40, 68, 0.09), 0 4px 14px rgba(0, 0, 0, 0.04)",
      }}
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-3 border-b border-[#FAF8FF] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-[#FAF8FF] flex items-center justify-center text-[#B42318]">
            <Sparkles size={13} className="animate-pulse text-[#AA3B5D]" />
          </div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B42318]">
            AI Parser Audit
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] text-[11px] font-bold text-[#15803D]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-ping" />
          <span>ATS Pass {score}%</span>
        </div>
      </div>

      {/* Candidate Name & Role */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold text-[#120D2B] truncate">{role}</span>
          <span className="text-[11px] font-mono text-[#15803D] font-semibold flex items-center gap-1">
            <ShieldCheck size={13} />
            Workday Safe
          </span>
        </div>
        <div className="text-[11px] text-[#6B6585] font-mono flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#B42318] font-semibold truncate">
            <TrendingUp size={12} className="shrink-0" />
            <span>{metrics}</span>
          </span>
          <span className="text-[10px] text-[#6B6585] hidden sm:inline">{candidateName}</span>
        </div>
      </div>

      {/* Recruiter Verdict Badge */}
      <div className="pt-2 border-t border-[#FAF8FF] flex items-center justify-between text-[10px] font-mono">
        <span className="text-[#6B6585]">Recruiter Verdict:</span>
        <span className="text-[#15803D] font-bold flex items-center gap-1">
          <CheckCircle2 size={11} />
          Strong Hire Candidate
        </span>
      </div>
    </div>
  );
}

export default ResumeStatusCard;

