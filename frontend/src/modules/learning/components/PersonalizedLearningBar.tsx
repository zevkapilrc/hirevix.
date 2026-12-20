"use client";

import React from "react";
import { Target, ArrowRight, Sparkles, RotateCcw, BookOpen } from "lucide-react";

interface PersonalizedLearningBarProps {
  userName?: string;
  targetRole: string;
  progressPercent: number;
  currentSkillFocus?: string;
  onContinueLearning: () => void;
  onChooseCareerGoal: () => void;
  hasProfileData: boolean;
}

export const PersonalizedLearningBar: React.FC<PersonalizedLearningBarProps> = ({
  userName,
  targetRole,
  progressPercent,
  currentSkillFocus,
  onContinueLearning,
  onChooseCareerGoal,
  hasProfileData,
}) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const displayName = userName ? userName.split(" ")[0] : "Learner";

  return (
    <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
      {hasProfileData ? (
        <>
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center font-bold text-[#28252D] text-sm shrink-0">
              {displayName.charAt(0)}
            </div>

            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-[#575163] block leading-tight">
                {getGreeting()}, {displayName}
              </span>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                <span className="text-xs text-[#575163]">
                  Active Goal:
                </span>
                <span className="text-sm font-bold text-[#28252D] truncate">
                  {targetRole}
                </span>
                {currentSkillFocus && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-md border border-[#E6E1EC]">
                    <Sparkles size={10} />
                    <span>Focus: {currentSkillFocus}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end">
            {/* Real Progress Bar */}
            <div className="flex items-center gap-2.5">
              <div className="text-right">
                <span className="text-[10px] text-[#575163] block font-medium">Path Progress</span>
                <span className="text-xs font-bold font-mono text-[#28252D]">
                  {progressPercent}%
                </span>
              </div>
              <div className="w-24 sm:w-32 h-2 rounded-full bg-[#F7F5F2] overflow-hidden">
                <div
                  className="h-full bg-[#5F4A8B] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(5, progressPercent)}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={onContinueLearning}
                className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer border-none"
              >
                <span>Continue</span>
                <ArrowRight size={12} />
              </button>

              <button
                onClick={onChooseCareerGoal}
                className="p-1.5 rounded-xl border border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
                title="Change Target Career Path"
                aria-label="Change target career"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] shrink-0">
              <Target size={18} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#28252D] m-0">
                Start your structured career learning journey
              </h3>
              <p className="text-[11px] text-[#575163] mt-0.5 m-0">
                Choose a career goal or select a skill to follow a structured roadmap of free verified educational resources.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onChooseCareerGoal}
              className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer border-none"
            >
              <span>Choose Career Goal</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
