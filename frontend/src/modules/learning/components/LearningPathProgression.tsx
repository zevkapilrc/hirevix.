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
    <section className="bg-white rounded-2xl border border-[#E9E2FF] p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E9E2FF]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#F5F7FC] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
              Curriculum Roadmap
            </span>
            <span className="text-xs text-[#E9E2FF]">•</span>
            <span className="text-xs text-[#4A5578] font-medium">
              Beginner → Production Competence
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1535] tracking-tight m-0">
            {path.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#4A5578] leading-relaxed m-0">
            {path.description}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#4A5578]">
            <span className="flex items-center gap-1 font-medium">
              <Clock size={12} className="text-[#4A5578]" />
              <span>~{path.totalEstimatedHours} hours total</span>
            </span>
            <span className="text-[#E9E2FF]">•</span>
            <span className="capitalize">{path.difficulty} Level</span>
            <span className="text-[#E9E2FF]">•</span>
            <span className="text-[#10B981] font-semibold">100% Free Resources</span>
          </div>
        </div>

        {/* Progress & Quick Stats Card */}
        <div className="bg-[#F5F7FC] rounded-xl border border-[#E9E2FF] p-4 space-y-3 shrink-0 lg:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#4A5578] font-medium">Milestones Complete:</span>
            <span className="font-mono font-bold text-[#0B1535]">
              {completedCount} / {path.steps.length} ({progressPercent}%)
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#F5F7FC] overflow-hidden">
            <div
              className="h-full bg-[#120D2B] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="pt-1 flex items-center justify-between text-[11px]">
            <span className="text-[#4A5578]">Target Role:</span>
            <button
              onClick={() => onExploreJobsForPath(path.shortTitle)}
              className="text-[#120D2B] font-semibold hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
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
                  ? "bg-[#F5F7FC]/60 border-[#E9E2FF] opacity-90"
                  : isNextRecommended
                  ? "bg-white border-[#120D2B] shadow-xs ring-1 ring-[#120D2B]/20"
                  : "bg-white border-[#E9E2FF] hover:border-[#E9E2FF]"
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
                      ? "bg-[#120D2B] text-white"
                      : "bg-[#F5F7FC] border border-[#E9E2FF] text-[#4A5578]"
                  }`}
                >
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : String(step.stepNumber).padStart(2, "0")}
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#4A5578]">
                      {step.level}
                    </span>

                    {isCompleted && (
                      <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-full border border-[#10B981]/20">
                        ✓ Milestone Complete
                      </span>
                    )}

                    {isNextRecommended && (
                      <span className="text-[10px] font-bold font-mono text-[#120D2B] bg-[#F5F7FC] px-2 py-0.5 rounded-full border border-[#120D2B]/20 flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>Recommended Next</span>
                      </span>
                    )}

                    {isPrereqLocked && (
                      <span className="text-[10px] font-medium text-[#4A5578] flex items-center gap-1">
                        <Lock size={10} />
                        <span>Prerequisite: {step.prerequisiteSkill}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#0B1535] leading-snug m-0">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#4A5578] leading-relaxed m-0">
                    {step.description}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-[#4A5578]">
                    <span className="flex items-center gap-1 font-medium">
                      <Clock size={11} className="text-[#4A5578]" />
                      <span>~{step.estimatedHours} hours</span>
                    </span>
                    <span className="text-[#E9E2FF]">•</span>
                    <span className="font-medium text-[#0B1535]">
                      {step.resourcesCount} free verified materials
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="flex items-center gap-2 shrink-0 sm:self-center">
                <button
                  onClick={() => onOpenSkillModule(step.skill)}
                  className="px-3.5 py-2 rounded-xl bg-[#F5F7FC] hover:bg-[#F5F7FC] border border-[#E9E2FF] hover:border-[#120D2B]/30 text-[#0B1535] hover:text-[#120D2B] text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen size={13} className="text-[#120D2B]" />
                  <span>Learn {step.skill}</span>
                  <ArrowRight size={12} />
                </button>

                <button
                  onClick={() => onToggleCompleteModule(step.moduleId)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    isCompleted
                      ? "bg-[#EBF5EE] border-[#10B981]/30 text-[#10B981]"
                      : "border-[#E9E2FF] hover:bg-[#F5F7FC] text-[#4A5578]"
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
