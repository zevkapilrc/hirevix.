"use client";

import React from "react";
import {
  GraduationCap,
  Clock,
  ArrowRight,
  Bookmark,
  ExternalLink,
  Layers,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { CareerLearningPath, LearningResource } from "../types";
import { CURATED_FREE_RESOURCES } from "../data/curatedFreeResources";

interface MyLearningDashboardProps {
  activePath: CareerLearningPath;
  enrolledPaths: CareerLearningPath[];
  completedModuleIds: string[];
  savedResourceIds: string[];
  userSkills: string[];
  onSelectPath: (pathId: string) => void;
  onOpenSkillModule: (skill: string) => void;
  onRemoveSavedResource: (resourceId: string) => void;
  onBrowseExplore?: () => void;
}

export const MyLearningDashboard: React.FC<MyLearningDashboardProps> = ({
  activePath,
  enrolledPaths,
  completedModuleIds,
  savedResourceIds,
  userSkills,
  onSelectPath,
  onOpenSkillModule,
  onRemoveSavedResource,
  onBrowseExplore,
}) => {
  const completedCount = activePath.steps.filter((st) =>
    completedModuleIds.includes(st.moduleId)
  ).length;
  const progressPercent = Math.round((completedCount / activePath.steps.length) * 100);

  const savedResources: LearningResource[] = CURATED_FREE_RESOURCES.filter((r) =>
    savedResourceIds.includes(r.id)
  );

  return (
    <div className="space-y-6">
      {/* ── 1. ACTIVE PATH PROGRESS HERO ── */}
      <div className="bg-white rounded-2xl border border-[#E9E2FF] p-6 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#F5F7FC] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
              Active Curriculum
            </span>
            <span className="text-xs text-[#E9E2FF]">•</span>
            <span className="text-xs text-[#4A5578] font-medium">Persisted State</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B1535] leading-snug m-0">
            {activePath.title}
          </h3>

          <p className="text-xs text-[#4A5578] leading-relaxed m-0">
            {activePath.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#4A5578]">
            <span>
              Completed <strong className="text-[#0B1535] font-semibold">{completedCount}</strong> of {activePath.steps.length} milestones
            </span>
            <span className="text-[#E9E2FF]">•</span>
            <span className="font-mono font-bold text-[#120D2B]">{progressPercent}% Progress</span>
          </div>
        </div>

        {/* Progress Bar & Continue Button */}
        <div className="flex flex-col items-center gap-3 shrink-0 p-5 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] lg:w-64">
          <div className="w-full h-2 rounded-full bg-[#F5F7FC] overflow-hidden">
            <div
              className="h-full bg-[#120D2B] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(5, progressPercent)}%` }}
            />
          </div>

          <button
            onClick={() =>
              onOpenSkillModule(
                activePath.steps[completedCount]?.skill || activePath.steps[0].skill
              )
            }
            className="w-full px-4 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-xs font-semibold transition shadow-xs flex items-center justify-center gap-2 cursor-pointer border-none"
          >
            <span>Continue Next Step</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Enrolled Paths & Saved Resources (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Enrolled Paths */}
          <div className="bg-white rounded-2xl border border-[#E9E2FF] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#0B1535] flex items-center gap-2 m-0">
                <GraduationCap size={16} className="text-[#120D2B]" />
                <span>Enrolled Learning Tracks ({enrolledPaths.length})</span>
              </h4>
            </div>

            <div className="space-y-2.5">
              {enrolledPaths.map((p) => {
                const isSelected = p.id === activePath.id;
                const pCompleted = p.steps.filter((s) => completedModuleIds.includes(s.moduleId)).length;
                const pPercent = Math.round((pCompleted / p.steps.length) * 100);

                return (
                  <div
                    key={p.id}
                    onClick={() => onSelectPath(p.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-[#F5F7FC] border-[#120D2B] ring-1 ring-[#120D2B]/20"
                        : "bg-white border-[#E9E2FF] hover:border-[#E9E2FF] hover:bg-[#F5F7FC]/50"
                    }`}
                  >
                    <div>
                      <h5 className="font-bold text-xs text-[#0B1535] hover:text-[#120D2B] m-0">
                        {p.title}
                      </h5>
                      <span className="text-[11px] text-[#4A5578]">
                        {p.steps.length} milestones · ~{p.totalEstimatedHours}h · {pPercent}% done
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#120D2B] flex items-center gap-1 shrink-0">
                      <span>{isSelected ? "Active Track" : "Switch Track"}</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saved Resources */}
          <div className="bg-white rounded-2xl border border-[#E9E2FF] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
              <h4 className="font-bold text-sm text-[#0B1535] flex items-center gap-2 m-0">
                <Bookmark size={15} className="text-[#120D2B]" />
                <span>Saved Free Resources ({savedResources.length})</span>
              </h4>
            </div>

            {savedResources.length > 0 ? (
              <div className="space-y-2.5">
                {savedResources.map((res) => (
                  <div
                    key={res.id}
                    className="p-3.5 rounded-xl border border-[#E9E2FF] hover:border-[#E9E2FF] bg-white transition flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h5 className="font-bold text-xs text-[#0B1535] truncate m-0">
                        {res.title}
                      </h5>
                      <span className="text-[11px] text-[#4A5578]">
                        {res.provider} · <strong className="text-[#10B981]">FREE</strong> · {res.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-[11px] font-semibold transition flex items-center gap-1 no-underline"
                      >
                        <span>Open</span>
                        <ExternalLink size={11} />
                      </a>

                      <button
                        onClick={() => onRemoveSavedResource(res.id)}
                        className="p-1.5 rounded-lg text-[#4A5578] hover:text-[#B42318] hover:bg-[#FDF2F2] transition cursor-pointer"
                        title="Remove from saved"
                        aria-label="Remove resource"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-[#F5F7FC] rounded-xl text-xs text-[#4A5578] space-y-2">
                <p className="m-0">You haven&apos;t bookmarked any free learning resources yet.</p>
                {onBrowseExplore && (
                  <button
                    onClick={onBrowseExplore}
                    className="text-xs font-semibold text-[#120D2B] hover:underline cursor-pointer bg-transparent border-none"
                  >
                    Explore Free Resources →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Skill Development Matrix (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E9E2FF] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
            <h4 className="font-bold text-sm text-[#0B1535] flex items-center gap-2 m-0">
              <Layers size={15} className="text-[#120D2B]" />
              <span>Skill Gap &amp; Mastery Matrix</span>
            </h4>
            <span className="text-[10px] text-[#4A5578] font-mono uppercase">TARGET ROADMAP</span>
          </div>

          <p className="text-xs text-[#4A5578] leading-relaxed m-0">
            Compare skills covered in your active track against your current verified profile.
          </p>

          <div className="space-y-2">
            {activePath.skillsCovered.map((skill) => {
              const hasSkill = userSkills.some((s) =>
                s.toLowerCase().includes(skill.toLowerCase())
              );
              const isCompleted = completedModuleIds.some((m) =>
                m.toLowerCase().includes(skill.toLowerCase())
              );

              return (
                <div
                  key={skill}
                  onClick={() => onOpenSkillModule(skill)}
                  className="p-3 rounded-xl border border-[#E9E2FF] hover:border-[#E9E2FF] hover:bg-[#F5F7FC] transition cursor-pointer flex items-center justify-between gap-2"
                >
                  <span className="font-bold text-xs text-[#0B1535]">{skill}</span>

                  {isCompleted ? (
                    <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-md border border-[#10B981]/20">
                      ✓ Mastered
                    </span>
                  ) : hasSkill ? (
                    <span className="text-[10px] font-bold font-mono text-[#120D2B] bg-[#F5F7FC] px-2 py-0.5 rounded-md border border-[#120D2B]/20">
                      Developing
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold font-mono text-[#9A6700] bg-[#FFF8E6] px-2 py-0.5 rounded-md border border-[#9A6700]/20">
                      Skill Gap
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
