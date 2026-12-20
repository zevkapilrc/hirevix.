"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  Circle,
  ArrowRight,
  ExternalLink,
  Target,
  Briefcase,
  Layers,
  ChevronRight,
  BookOpen,
  FolderGit2,
  Check,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { PROJECT_CATALOG } from "@/src/modules/learning/data/projectCatalog";
import { LearningHubNav } from "./LearningHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export function LearningPathsWorkspace() {
  const searchParams = useSearchParams();
  const pathParam = searchParams?.get("path") || searchParams?.get("id");

  const {
    activePathId,
    setActivePathId,
    enrolledPathIds,
    enrollInPath,
    completedModuleIds,
    toggleCompleteModule,
  } = useLearningStore();

  const [selectedPathId, setSelectedPathId] = useState<string>(
    pathParam || activePathId || "ai-engineer"
  );

  const selectedPath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === selectedPathId) ||
      CAREER_LEARNING_PATHS[0]
    );
  }, [selectedPathId]);

  const isEnrolled = enrolledPathIds.includes(selectedPath.id);

  // Compute progress for this path
  const completedInPath = selectedPath.steps.filter((s) =>
    completedModuleIds.includes(s.moduleId)
  ).length;
  const progressPercent = Math.min(
    100,
    Math.round(
      (completedInPath / Math.max(selectedPath.steps.length, 1)) * 100
    )
  );

  // Recommended projects for this path
  const pathProjects = useMemo(() => {
    return PROJECT_CATALOG.filter((p) =>
      selectedPath.recommendedProjects.includes(p.id)
    );
  }, [selectedPath]);

  const handleEnrollToggle = () => {
    enrollInPath(selectedPath.id);
    setActivePathId(selectedPath.id);
    toast.success(`Enrolled in ${selectedPath.title}!`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. SHARED LEARNING NAVIGATION HUB ── */}
      <LearningHubNav activeTab="skills" />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-surface rounded-[24px] border border-line p-6 sm:p-10 shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full border border-primary-200">
                Curated Career Tracks
              </span>
              <span className="text-xs font-bold text-ink-600">
                10 Canonical Engineering Learning Paths
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
              Career Learning Paths
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0">
              End-to-end curriculum roadmaps structured from mathematical foundations to production architectures. Progress through sequential competencies with verified coursework and capstone projects.
            </p>
          </div>

          <Link
            href="/learning/my-learning"
            className="px-5 py-2.5 rounded-xl border border-line hover:border-primary-600 text-xs font-bold text-ink-950 bg-surface transition no-underline shrink-0"
          >
            View Enrolled Paths
          </Link>
        </div>
      </section>

      {/* ── 03. PATH SELECTOR HORIZONTAL BAR ── */}
      <div className="bg-surface rounded-2xl border border-line p-2 shadow-2xs flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CAREER_LEARNING_PATHS.map((p) => {
          const isSelected = p.id === selectedPath.id;
          const userEnrolled = enrolledPathIds.includes(p.id);

          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPathId(p.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 flex items-center gap-2 ${
                isSelected
                  ? "bg-primary-600 text-white shadow-xs"
                  : "bg-surface text-ink-600 hover:bg-subtle hover:text-ink-950"
              }`}
            >
              <span>{p.shortTitle}</span>
              {userEnrolled && (
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? "bg-[#FFFFFF]" : "bg-[#5F4A8B]"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── 04. SELECTED PATH OVERVIEW HERO CARD ── */}
      <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#E6E1EC]">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                {selectedPath.category}
              </span>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#ECF5F0] border border-[#CBE3D6] text-[#10B981]">
                {selectedPath.difficulty.toUpperCase()} LEVEL
              </span>
              <span className="text-xs text-[#575163] flex items-center gap-1 font-semibold">
                <Clock size={13} />
                <span>{selectedPath.totalEstimatedHours} Estimated Hours</span>
              </span>
            </div>

            <h2 className="text-2xl font-bold font-display text-[#28252D] leading-snug m-0">
              {selectedPath.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
              {selectedPath.description}
            </p>

            {/* Target Roles */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="font-bold text-[#28252D]">Target Roles:</span>
              {selectedPath.targetRoles.map((role, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] font-medium text-[11px]"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Market Demand Note */}
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163]">
              <strong className="text-[#28252D]">Industry Demand Insight: </strong>
              <span>{selectedPath.jobMarketDemandNote}</span>
            </div>
          </div>

          {/* Action & Progress Widget */}
          <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-4 min-w-[240px] text-center md:text-left shrink-0">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] block">
                Your Path Completion
              </span>
              <div className="text-2xl font-extrabold text-[#5F4A8B] font-mono">
                {progressPercent}%
              </div>
              <p className="text-[11px] text-[#575163] m-0">
                {completedInPath} of {selectedPath.steps.length} modules completed
              </p>
            </div>

            <div className="w-full bg-[#FFFFFF] h-2 rounded-full overflow-hidden border border-[#E6E1EC]">
              <div
                className="bg-[#5F4A8B] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={handleEnrollToggle}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${
                isEnrolled
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white"
              }`}
            >
              <Check size={14} />
              <span>{isEnrolled ? "Enrolled in Path" : "Enroll in Learning Path"}</span>
            </button>
          </div>
        </div>

        {/* ── 05. STEP-BY-STEP CURRICULUM SEQUENCE ── */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-display text-[#28252D] uppercase tracking-wider m-0">
              Curriculum Sequence ({selectedPath.steps.length} Steps)
            </h3>
            <span className="text-xs text-[#575163]">
              Sequential Mastery Progression
            </span>
          </div>

          <div className="space-y-3">
            {selectedPath.steps.map((step) => {
              const isCompleted = completedModuleIds.includes(step.moduleId);

              return (
                <div
                  key={step.stepNumber}
                  className={`p-5 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left ${
                    isCompleted
                      ? "bg-emerald-50/20 border-[#CBE3D6]"
                      : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox toggle */}
                    <button
                      type="button"
                      onClick={() => toggleCompleteModule(step.moduleId)}
                      className="mt-0.5 text-[#575163] hover:text-[#10B981] transition cursor-pointer"
                      title={
                        isCompleted
                          ? "Mark as incomplete"
                          : "Mark module as complete"
                      }
                    >
                      {isCompleted ? (
                        <CheckCircle2 size={20} className="text-[#10B981]" />
                      ) : (
                        <Circle size={20} className="text-[#E6E1EC]" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                          Step {step.stepNumber} • {step.level.toUpperCase()}
                        </span>
                        <span className="font-extrabold text-sm text-[#28252D]">
                          {step.title}
                        </span>
                      </div>

                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {step.description}
                      </p>

                      <div className="flex items-center gap-3 text-[11px] text-[#575163] pt-0.5">
                        <span>Core Skill: <strong className="text-[#28252D]">{step.skill}</strong></span>
                        <span>•</span>
                        <span>{step.estimatedHours} Hours</span>
                        <span>•</span>
                        <span>{step.resourcesCount} Curated Resources</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                    <Link
                      href={`/learning/courses`}
                      className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs font-bold text-[#5F4A8B] bg-[#FFFFFF] transition no-underline"
                    >
                      Browse Lessons
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 06. RECOMMENDED CAPSTONE PROJECTS ── */}
        {pathProjects.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-[#E6E1EC]">
            <h3 className="text-base font-bold font-display text-[#28252D] uppercase tracking-wider m-0">
              Recommended Capstone Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pathProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#28252D]">
                      {proj.title}
                    </span>
                    <span className="text-[#575163]">
                      {proj.estimatedHours} Hours
                    </span>
                  </div>
                  <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 m-0">
                    {proj.objective}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-semibold text-[#10B981]">
                      Passport Deliverable
                    </span>
                    <Link
                      href="/career-intelligence/passport"
                      className="text-xs font-bold text-[#5F4A8B] hover:underline no-underline"
                    >
                      Connect in Passport &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningPathsWorkspace;

