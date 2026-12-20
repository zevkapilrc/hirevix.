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
import {
  VisualizationCard,
  ScoreIndicator,
  ProgressIndicator,
} from "@/src/components/visualizations";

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
      <VisualizationCard className="flex flex-col md:flex-row md:items-center justify-between gap-6" ariaLabel="Active Learning Curriculum">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="type-tech-label text-[10px] font-mono uppercase tracking-wider text-[#5F4A8B] bg-[#ECF4F1] px-2.5 py-0.5 rounded-full border border-[#C5DBD2]">
              Active Curriculum
            </span>
            <span className="text-xs text-[#E6E1EC]">•</span>
            <span className="type-tech-label text-[11px] font-mono text-[#7E778B]">
              Synced Progress
            </span>
          </div>

          <h3 className="type-section-heading font-heading text-xl sm:text-2xl font-semibold text-[#28252D] leading-snug m-0">
            {activePath.title}
          </h3>

          <p className="type-body text-xs sm:text-sm text-[#7E778B] leading-relaxed m-0">
            {activePath.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#575163]">
            <span>
              Completed{" "}
              <strong className="type-dashboard-number text-[#28252D] font-semibold tabular-nums">
                {completedCount}
              </strong>{" "}
              of{" "}
              <strong className="type-dashboard-number text-[#28252D] font-semibold tabular-nums">
                {activePath.steps.length}
              </strong>{" "}
              milestones
            </span>
          </div>
        </div>

        {/* Progress Ring & Continue Button */}
        <div className="flex flex-col items-center gap-3 shrink-0 p-5 rounded-2xl bg-[#F7FAF9] border border-[#E6E1EC] lg:w-64">
          <ScoreIndicator
            score={progressPercent}
            maxScore={100}
            size={84}
            variant="ring"
            showPercentage
            label="Path Done"
          />

          <ProgressIndicator
            value={completedCount}
            max={Math.max(1, activePath.steps.length)}
            valueSuffix={`/${activePath.steps.length}`}
            size="sm"
            showValue={false}
          />

          <button
            onClick={() =>
              onOpenSkillModule(
                activePath.steps[completedCount]?.skill || activePath.steps[0].skill
              )
            }
            className="type-button w-full px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer border-none"
          >
            <span>Continue Next Step</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </VisualizationCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Enrolled Paths & Saved Resources (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Enrolled Paths */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <h4 className="font-bold text-sm text-[#28252D] flex items-center gap-2 m-0">
                <GraduationCap size={16} className="text-[#28252D]" />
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
                        ? "bg-[#F7F5F2] border-[#000000] ring-1 ring-[#000000]/20"
                        : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#F7F5F2]/50"
                    }`}
                  >
                    <div>
                      <h5 className="font-bold text-xs text-[#28252D] hover:text-[#28252D] m-0">
                        {p.title}
                      </h5>
                      <span className="text-[11px] text-[#575163]">
                        {p.steps.length} milestones · ~{p.totalEstimatedHours}h · {pPercent}% done
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#28252D] flex items-center gap-1 shrink-0">
                      <span>{isSelected ? "Active Track" : "Switch Track"}</span>
                      <ArrowRight size={12} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saved Resources */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <h4 className="font-bold text-sm text-[#28252D] flex items-center gap-2 m-0">
                <Bookmark size={15} className="text-[#28252D]" />
                <span>Saved Free Resources ({savedResources.length})</span>
              </h4>
            </div>

            {savedResources.length > 0 ? (
              <div className="space-y-2.5">
                {savedResources.map((res) => (
                  <div
                    key={res.id}
                    className="p-3.5 rounded-xl border border-[#E6E1EC] hover:border-[#E6E1EC] bg-[#FFFFFF] transition flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h5 className="font-bold text-xs text-[#28252D] truncate m-0">
                        {res.title}
                      </h5>
                      <span className="text-[11px] text-[#575163]">
                        {res.provider} · <strong className="text-[#10B981]">FREE</strong> · {res.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11px] font-semibold transition flex items-center gap-1 no-underline"
                      >
                        <span>Open</span>
                        <ExternalLink size={11} />
                      </a>

                      <button
                        onClick={() => onRemoveSavedResource(res.id)}
                        className="p-1.5 rounded-lg text-[#575163] hover:text-[#B42318] hover:bg-[#FDF2F2] transition cursor-pointer"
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
              <div className="p-8 text-center bg-[#F7F5F2] rounded-xl text-xs text-[#575163] space-y-2">
                <p className="m-0">You haven&apos;t bookmarked any free learning resources yet.</p>
                {onBrowseExplore && (
                  <button
                    onClick={onBrowseExplore}
                    className="text-xs font-semibold text-[#28252D] hover:underline cursor-pointer bg-transparent border-none"
                  >
                    Explore Free Resources →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Skill Development Matrix (5 Cols) */}
        <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <h4 className="font-bold text-sm text-[#28252D] flex items-center gap-2 m-0">
              <Layers size={15} className="text-[#28252D]" />
              <span>Skill Gap &amp; Mastery Matrix</span>
            </h4>
            <span className="text-[10px] text-[#575163] font-mono uppercase">TARGET ROADMAP</span>
          </div>

          <p className="text-xs text-[#575163] leading-relaxed m-0">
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
                  className="p-3 rounded-xl border border-[#E6E1EC] hover:border-[#E6E1EC] hover:bg-[#F7F5F2] transition cursor-pointer flex items-center justify-between gap-2"
                >
                  <span className="font-bold text-xs text-[#28252D]">{skill}</span>

                  {isCompleted ? (
                    <span className="text-[10px] font-bold font-mono text-[#10B981] bg-[#EBF5EE] px-2 py-0.5 rounded-md border border-[#10B981]/20">
                      ✓ Mastered
                    </span>
                  ) : hasSkill ? (
                    <span className="text-[10px] font-bold font-mono text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-md border border-[#000000]/20">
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
