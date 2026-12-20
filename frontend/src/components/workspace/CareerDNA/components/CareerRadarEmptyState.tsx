"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Target,
  GraduationCap,
} from "lucide-react";

export function CareerRadarEmptyState() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 sm:p-10 text-center">
      <div className="max-w-2xl w-full bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-8 sm:p-12 shadow-sm space-y-8">
        
        {/* Radar Icon Badge */}
        <div className="w-16 h-16 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] flex items-center justify-center mx-auto shadow-xs">
          <Compass size={32} className="animate-spin-slow" />
        </div>

        {/* Headlines */}
        <div className="space-y-3">
          <span className="px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] text-xs font-medium">
            Career path
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#28252D] tracking-tight m-0">
            Build your career foundation.
          </h2>
          <p className="text-sm text-[#7E778B] leading-relaxed max-w-lg mx-auto m-0">
            Upload a resume to create your career baseline and unlock your personalized career path.
          </p>
        </div>

        {/* Feature Unlocks Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-md mx-auto text-xs text-[#575163]">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F5F2] border border-slate-200/80">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span className="font-medium">Clear career progression</span>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F5F2] border border-slate-200/80">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span className="font-medium">Targeted job matches</span>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F5F2] border border-slate-200/80">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span className="font-medium">Skill gap analysis</span>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F5F2] border border-slate-200/80">
            <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
            <span className="font-medium">Salary and market benchmarks</span>
          </div>
        </div>

        {/* Primary Upload CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/resume-ai"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-sm font-medium transition flex items-center justify-center gap-2 shadow-xs no-underline"
          >
            <Upload size={16} />
            <span>Upload resume</span>
          </Link>

          <Link
            href="/profile"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] text-sm font-medium transition flex items-center justify-center gap-1.5 no-underline"
          >
            <span>Complete profile</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
