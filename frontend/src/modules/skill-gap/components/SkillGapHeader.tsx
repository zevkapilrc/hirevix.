"use client";

import React, { useState } from "react";
import { Target, Sparkles, RotateCcw, CheckCircle2, FileText, UserCheck, BookOpen, FolderGit2 } from "lucide-react";
import { HeroMesh } from "@/src/components/backgrounds/HeroMesh";

interface SkillGapHeaderProps {
  targetRole: string;
  onTargetRoleChange: (newRole: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  sourcesUsed: {
    hasResume: boolean;
    hasProfile: boolean;
    hasLearning: boolean;
    hasProjects: boolean;
  };
}

const COMMON_ROLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Scientist",
  "Full Stack Developer",
  "Software Engineer",
  "DevOps Engineer",
  "Data Analyst",
];

export const SkillGapHeader: React.FC<SkillGapHeaderProps> = ({
  targetRole,
  onTargetRoleChange,
  onAnalyze,
  isAnalyzing,
  sourcesUsed,
}) => {
  const [isChangingRole, setIsChangingRole] = useState(false);

  return (
    <HeroMesh
      variant="hero"
      showBottomTransition={false}
      className="rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-9 shadow-md relative space-y-6 bg-[#FFFFFF]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-navy-50 px-3 py-1 rounded-full border border-slate-200 flex items-center gap-1.5 shadow-xs">
              <Sparkles size={11} className="text-[#120D2B]" />
              <span>Hyrevix Career Intelligence</span>
            </span>
            <span className="text-xs text-slate-300">•</span>
            <span className="text-xs text-[#6B6585] font-medium">Competency Benchmarking</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight m-0">
            Skill Gap <span className="italic font-display font-medium text-[#120D2B]">Intelligence</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed max-w-xl m-0">
            Understand the skills you already have, identify what your target role requires, verify supporting evidence, and execute a clear plan to close high-priority gaps.
          </p>

          {/* Evidence Sources Indicator */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] font-bold text-[#6B6585] uppercase tracking-wider mr-1">
              Evidence Sources:
            </span>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              sourcesUsed.hasResume ? "bg-[#E8F3EA] text-[#246342] border-[#246342]/20" : "bg-[#FFFFFF] text-[#6B6585] border-slate-200"
            }`}>
              <FileText size={11} className={sourcesUsed.hasResume ? "text-[#246342]" : "text-[#6B6585]"} />
              <span>Resume Analysis</span>
            </span>

            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              sourcesUsed.hasProfile ? "bg-[#E8F3EA] text-[#246342] border-[#246342]/20" : "bg-[#FFFFFF] text-[#6B6585] border-slate-200"
            }`}>
              <UserCheck size={11} className={sourcesUsed.hasProfile ? "text-[#246342]" : "text-[#6B6585]"} />
              <span>Career Profile</span>
            </span>

            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              sourcesUsed.hasLearning ? "bg-[#E8F3EA] text-[#246342] border-[#246342]/20" : "bg-[#FFFFFF] text-[#6B6585] border-slate-200"
            }`}>
              <BookOpen size={11} className={sourcesUsed.hasLearning ? "text-[#246342]" : "text-[#6B6585]"} />
              <span>Completed Learning</span>
            </span>

            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
              sourcesUsed.hasProjects ? "bg-[#E8F3EA] text-[#246342] border-[#246342]/20" : "bg-[#FFFFFF] text-[#6B6585] border-slate-200"
            }`}>
              <FolderGit2 size={11} className={sourcesUsed.hasProjects ? "text-[#246342]" : "text-[#6B6585]"} />
              <span>Projects</span>
            </span>
          </div>
        </div>

        {/* Target Role Selector Card */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-slate-200 p-5 space-y-3.5 shrink-0 lg:w-84 shadow-sm">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-200">
            <span className="font-bold text-[#120D2B] uppercase tracking-wider text-[10px]">
              Target Career Benchmark
            </span>
            <button
              onClick={() => setIsChangingRole(!isChangingRole)}
              className="text-[#120D2B] hover:text-[#0A1F5C] font-bold text-xs hover:underline cursor-pointer transition-colors"
            >
              {isChangingRole ? "Cancel" : "Change"}
            </button>
          </div>

          {isChangingRole ? (
            <div className="space-y-2">
              <select
                value={targetRole}
                onChange={(e) => {
                  onTargetRoleChange(e.target.value);
                  setIsChangingRole(false);
                }}
                className="w-full py-2 px-3 rounded-xl border border-[#D9CDD6] bg-[#FFFFFF] text-xs font-semibold text-navy-900 outline-none focus:border-[#2B5A8F]"
              >
                {COMMON_ROLES.map((role) => (
                  <option key={role} value={role} className="bg-[#FFFFFF] text-navy-900">
                    {role}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-navy-50 border border-slate-200 text-[#120D2B] flex items-center justify-center shrink-0">
                <Target size={17} />
              </div>
              <div>
                <span className="text-[10px] text-[#6B6585] block font-medium">Target Role:</span>
                <span className="text-sm font-extrabold text-navy-900 leading-snug">
                  {targetRole}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="w-full py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] active:bg-[#0B1D33] text-white text-xs font-semibold transition-all duration-200 shadow-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 active:scale-[0.98]"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Calibrating Competencies...</span>
              </span>
            ) : (
              <>
                <RotateCcw size={12} className="text-white" />
                <span>Re-Analyze Skill Gap</span>
              </>
            )}
          </button>
        </div>
      </div>
    </HeroMesh>
  );
};

