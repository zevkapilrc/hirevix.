"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  Lock,
  Sparkles,
  BookOpen,
  Briefcase,
  Check,
} from "lucide-react";
import { CareerLearningPath, LearningPathStep } from "../types";

interface LearningPathProgressionProps {
  path: CareerLearningPath;
  completedModuleIds: string[];
  onToggleCompleteModule: (moduleId: string) => void;
  onOpenSkillModule: (skill: string) => void;
  onExploreJobsForPath: (query: string) => void;
}

export const LearningPathProgression: React.FC<LearningPathProgressionProps> = ({
  path,
  completedModuleIds,
  onToggleCompleteModule,
  onOpenSkillModule,
  onExploreJobsForPath,
}) => {
  const completedCount = path.steps.filter((st) => completedModuleIds.includes(st.moduleId)).length;
  const progressPercent = Math.round((completedCount / path.steps.length) * 100);

  return (
    <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
              Curriculum Roadmap
            </span>
            <span className="text-xs text-[#E6E1EC]">•</span>
            <span className="text-xs text-[#575163] font-medium">
              Beginner → Production Competence
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#28252D] tracking-tight m-0">
            {path.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
            {path.description}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#575163]">
            <span className="flex items-center gap-1 font-medium">
              <Clock size={12} className="text-[#575163]" />
              <span>~{path.totalEstimatedHours} hours total</span>
            </span>
            <span className="text-[#E6E1EC]">•</span>
            <span className="capitalize">{path.difficulty} Level</span>
            <span className="text-[#E6E1EC]">•</span>
            <span className="text-[#10B981] font-semibold">100% Free Resources</span>
          </div>
        </div>

        {/* Progress & Quick Stats Card */}
        <div className="bg-[#F7F5F2] rounded-xl border border-[#E6E1EC] p-4 space-y-3 shrink-0 lg:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#575163] font-medium">Milestones Complete:</span>
            <span className="font-mono font-bold text-[#28252D]">
              {completedCount} / {path.steps.length} ({progressPercent}%)
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#F7F5F2] overflow-hidden">
            <div
              className="h-full bg-[#5F4A8B] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="pt-1 flex items-center justify-between text-[11px]">
            <span className="text-[#575163]">Target Role:</span>
            <button
              onClick={() => onExploreJobsForPath(path.shortTitle)}
              className="text-[#28252D] font-semibold hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
            >
              <Briefcase size={11} />
              <span>Explore {path.shortTitle} Jobs →</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step by Step Progression List */}
      <div className="space-y-3">
        {path.steps.map((step, idx) => {
          const isCompleted = completedModuleIds.includes(step.moduleId);

          const isNextRecommended =
            !isCompleted &&
            (idx === 0 || completedModuleIds.includes(path.steps[idx - 1].moduleId));

          const isPrereqLocked =
            step.prerequisiteSkill &&
            idx > 0 &&
            !completedModuleIds.includes(path.steps[idx - 1].moduleId) &&
            !isCompleted;

          return (
            <div
              key={step.stepNumber}
              className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isCompleted
                  ? "bg-[#F7F5F2]/60 border-[#E6E1EC] opacity-90"
                  : isNextRecommended
                  ? "bg-[#FFFFFF] border-[#000000] shadow-xs ring-1 ring-[#000000]/20"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC]"
              }`}
            >
              {/* Left Column: Number, Title, Description, Skills */}
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                {/* Step Number Badge */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                    isCompleted
                      ? "bg-[#10B981] text-white"
                      : isNextRecommended
                      ? "bg-[#5F4A8B] text-white"
                      : "bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163]"
                  }`}
                >
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : String(step.stepNumber).padStart(2, "0")}
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#575163]">
                      {step.level}
                    </span>

                    {isCompleted && (
                      <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-full border border-[#10B981]/20">
                        ✓ Milestone Complete
                      </span>
                    )}

                    {isNextRecommended && (
                      <span className="text-[10px] font-bold font-mono text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-full border border-[#000000]/20 flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>Recommended Next</span>
                      </span>
                    )}

                    {isPrereqLocked && (
                      <span className="text-[10px] font-medium text-[#575163] flex items-center gap-1">
                        <Lock size={10} />
                        <span>Prerequisite: {step.prerequisiteSkill}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#28252D] leading-snug m-0">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#575163] leading-relaxed m-0">
                    {step.description}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-[#575163]">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock size={11} className="text-[#575163]" />
                      <span>~{step.estimatedHours} hours</span>
                    </span>
                    <span className="text-[#E6E1EC]">•</span>
                    <span className="font-medium text-[#28252D]">
                      {step.resourcesCount} free verified materials
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="flex items-center gap-2 shrink-0 sm:self-center">
                <button
                  onClick={() => onOpenSkillModule(step.skill)}
                  className="px-3.5 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#000000]/30 text-[#28252D] hover:text-[#28252D] text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen size={13} className="text-[#28252D]" />
                  <span>Learn {step.skill}</span>
                  <ArrowRight size={12} />
                </button>

                <button
                  onClick={() => onToggleCompleteModule(step.moduleId)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    isCompleted
                      ? "bg-[#EBF5EE] border-[#10B981]/30 text-[#10B981]"
                      : "border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#575163]"
                  }`}
                  title={isCompleted ? "Mark milestone incomplete" : "Mark milestone complete"}
                  aria-label={isCompleted ? "Mark incomplete" : "Mark complete"}
                >
                  <CheckCircle2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
