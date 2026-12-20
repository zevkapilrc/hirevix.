"use client";

import React from "react";
import Link from "next/link";
import { Target, FileText, UserCheck, Sparkles, ArrowRight } from "lucide-react";

interface SkillGapEmptyStateProps {
  onSelectRole: (role: string) => void;
}

export const SkillGapEmptyState: React.FC<SkillGapEmptyStateProps> = ({
  onSelectRole,
}) => {
  return (
    <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-xs">
      <div className="w-14 h-14 rounded-2xl bg-[#5F4A8B]/10 text-[#28252D] flex items-center justify-center mx-auto">
        <Target size={28} />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold text-[#575163] tracking-tight">
          Select a Target Career to Begin
        </h2>
        <p className="text-xs sm:text-sm text-[#7E778B] max-w-md mx-auto leading-relaxed">
          Hirevix. compares your verified resume bullets, projects, and coursework against benchmark engineering competencies for your target role.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
        {["AI Engineer", "Machine Learning Engineer", "Data Scientist", "Full Stack Developer", "DevOps Engineer"].map((role) => (
          <button
            key={role}
            onClick={() => onSelectRole(role)}
            className="px-3.5 py-2 rounded-xl bg-[#F7F5F2]/60 hover:bg-[#5F4A8B] text-[#7E778B] hover:text-white border border-[#E7E3F5] text-xs font-bold transition cursor-pointer"
          >
            {role}
          </button>
        ))}
      </div>

      <div className="pt-4 border-t border-[#E7E3F5] flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/resume-ai"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
        >
          <FileText size={14} />
          <span>Upload & Analyze Resume</span>
        </Link>
        <Link
          href="/career-path"
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] font-bold text-xs border border-[#E7E3F5] transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <UserCheck size={14} />
          <span>Complete Career Profile</span>
        </Link>
      </div>
    </div>
  );
};
