"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Target,
  GraduationCap,
  BookOpen,
  FolderGit2,
  Bookmark,
  Clock,
  CheckCircle2,
  Trash2,
  ExternalLink,
  ArrowRight,
  Search,
  Layers,
  ChevronRight,
  Flame,
  Award,
  PlayCircle,
  Play,
  FileCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { PROJECT_CATALOG } from "@/src/modules/learning/data/projectCatalog";
import { LearningHubNav } from "./LearningHubNav";
import { CoursePlayerModal } from "./CoursePlayerModal";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export function MyLearningWorkspace() {
  const {
    activePathId,
    enrolledPathIds,
    completedModuleIds,
    completedProjectIds,
    savedResourceIds,
    toggleSaveResource,
    toggleCompleteModule,
  } = useLearningStore();

  const [playerCourse, setPlayerCourse] = useState<any | null>(null);

  // Active Path & Current Step
  const activePath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === activePathId) ||
      CAREER_LEARNING_PATHS.find((p) => enrolledPathIds.includes(p.id)) ||
      CAREER_LEARNING_PATHS[0]
    );
  }, [activePathId, enrolledPathIds]);

  const activePathCompletedSteps = useMemo(() => {
    return activePath.steps.filter((s) =>
      completedModuleIds.includes(s.moduleId)
    ).length;
  }, [activePath, completedModuleIds]);

  const activePathPercent = Math.min(
    100,
    Math.round(
      (activePathCompletedSteps / Math.max(activePath.steps.length, 1)) * 100
    )
  );

  const currentStep = useMemo(() => {
    return (
      activePath.steps.find((s) => !completedModuleIds.includes(s.moduleId)) ||
      activePath.steps[activePath.steps.length - 1]
    );
  }, [activePath, completedModuleIds]);

  // Enrolled Paths
  const enrolledPaths = useMemo(() => {
    return CAREER_LEARNING_PATHS.filter((p) =>
      enrolledPathIds.includes(p.id)
    );
  }, [enrolledPathIds]);

  // Saved Resources
  const savedResources = useMemo(() => {
    return CURATED_FREE_RESOURCES.filter((r) =>
      savedResourceIds.includes(r.id)
    );
  }, [savedResourceIds]);

  // Completed Projects
  const completedProjects = useMemo(() => {
    return PROJECT_CATALOG.filter((p) =>
      completedProjectIds.includes(p.id)
    );
  }, [completedProjectIds]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. SHARED LEARNING NAVIGATION HUB ── */}
      <LearningHubNav activeTab="mylearning" />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-surface rounded-[24px] border border-line p-6 sm:p-10 shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full border border-primary-200">
                Personal Learning Workspace
              </span>
              <span className="text-xs font-bold text-ink-600 tabular-nums">
                {enrolledPaths.length} Active Track{enrolledPaths.length !== 1 ? "s" : ""} •{" "}
                {savedResources.length} Saved
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
              My Learning Library
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0">
              Track your ongoing career path completions, review completed competency modules, and access your personal shortlist of bookmarked technical coursework.
            </p>
          </div>

          <Link
            href="/learning/courses"
            className="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs shrink-0 no-underline"
          >
            <Search size={14} />
            <span>Browse Course Catalog</span>
          </Link>
        </div>
      </section>

      {/* ── 03. LEARNING PROGRESS METRICS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Enrolled Paths",
            val: enrolledPaths.length,
            sub: "Active curriculum roadmaps",
            color: "text-ink-950",
            border: "border-line",
          },
          {
            label: "Completed Modules",
            val: completedModuleIds.length,
            sub: "Verified competencies",
            color: "text-primary-600",
            border: "border-primary-200",
          },
          {
            label: "Completed Projects",
            val: completedProjectIds.length,
            sub: "Portfolio deliverables",
            color: "text-emerald-600",
            border: "border-[#CBE3D6]",
          },
          {
            label: "Saved Resources",
            val: savedResources.length,
            sub: "Personal reading shortlist",
            color: "text-ink-950",
            border: "border-line",
          },
        ].map((kpi, idx) => (
          <div
            key={idx}
            className={`bg-surface rounded-2xl border ${kpi.border} p-5 shadow-2xs space-y-1 text-left`}
          >
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-500 block">
              {kpi.label}
            </span>
            <div data-numeric="true" className={`type-dashboard-number text-2xl font-semibold font-sans tabular-nums ${kpi.color}`}>
              {kpi.val}
            </div>
            <p className="text-[11px] text-ink-600 m-0">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* ── 04. CONTINUE LEARNING SPOTLIGHT & VELOCITY ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning Active Track Card */}
        <div className="lg:col-span-2 bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-5 text-left flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#E6E1EC]">
                Continue Learning Track
              </span>
              <span className="text-xs font-mono font-bold text-[#5F4A8B]">
                {activePathPercent}% Complete
              </span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-[#28252D] m-0">
                {activePath.title}
              </h2>
              <p className="text-xs text-[#575163] mt-1 m-0">
                Next Milestone: <strong className="text-[#28252D]">Step {currentStep.stepNumber}: {currentStep.title}</strong>
              </p>
            </div>

            {/* Progress bar */}
            <div className="space-y-1">
              <div className="w-full bg-[#FFFFFF] h-2 rounded-full overflow-hidden border border-[#E6E1EC]">
                <div
                  className="bg-[#5F4A8B] h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(5, activePathPercent)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#575163]">
                <span>{activePathCompletedSteps} of {activePath.steps.length} modules completed</span>
                <span>Est. {currentStep.estimatedHours}h to complete step</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-4">
            <span className="text-xs text-[#575163]">
              Focus Skill: <strong className="text-[#28252D]">{currentStep.skill}</strong>
            </span>
            <Link
              href={`/learning/paths?id=${activePath.id}`}
              className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline shrink-0"
            >
              <PlayCircle size={14} />
              <span>Resume Step {currentStep.stepNumber}</span>
            </Link>
          </div>
        </div>

        {/* Weekly Goals & Learning Velocity */}
        <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-4 text-left flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#287A55] bg-[#ECF5F0] px-2.5 py-0.5 rounded-md border border-[#CBE3D6]">
                Weekly Velocity
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-amber-600">
                <Flame size={14} className="fill-amber-500 text-amber-500" />
                <span>4-Day Streak</span>
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold font-display text-[#28252D] m-0">
                Learning Goals
              </h3>
              <p className="text-xs text-[#575163] mt-0.5 m-0">
                Weekly Target: 5.0h • Logged: 3.5h
              </p>
            </div>

            <div className="space-y-1">
              <div className="w-full bg-[#FFFFFF] h-2 rounded-full overflow-hidden border border-[#E6E1EC]">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: "70%" }}
                />
              </div>
              <span className="text-[10px] text-[#575163] block">70% of weekly commitment achieved</span>
            </div>

            <div className="pt-2 border-t border-[#E6E1EC] space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] block">
                Active Target Skills
              </span>
              <div className="flex flex-wrap gap-1">
                {["Python", "SQL", "Docker", "PyTorch"].map((sk) => (
                  <span
                    key={sk}
                    className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-semibold text-[#28252D]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/learning/courses"
            className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 no-underline pt-1"
          >
            <span>Log Study Activity</span>
            <ChevronRight size={13} />
          </Link>
        </div>
      </div>

      {/* ── 05. ACTIVE ENROLLED PATHS ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-[#28252D] m-0">
              Active Enrolled Roadmaps ({enrolledPaths.length})
            </h2>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Comprehensive curriculums you are currently progressing through.
            </p>
          </div>

          <Link
            href="/learning/paths"
            className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 no-underline"
          >
            <span>All Learning Paths</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {enrolledPaths.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-10 text-center space-y-3">
            <GraduationCap size={24} className="text-[#5F4A8B] mx-auto" />
            <h3 className="text-base font-extrabold text-[#28252D] m-0">
              No enrolled paths yet
            </h3>
            <p className="text-xs text-[#575163] max-w-md mx-auto m-0 leading-relaxed">
              Enroll in a career learning path to track your sequential progress through foundational and production modules.
            </p>
            <Link
              href="/learning/paths"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold no-underline pt-2"
            >
              <span>Explore Paths</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enrolledPaths.map((path) => {
              const completedCount = path.steps.filter((s) =>
                completedModuleIds.includes(s.moduleId)
              ).length;
              const percent = Math.min(
                100,
                Math.round(
                  (completedCount / Math.max(path.steps.length, 1)) * 100
                )
              );

              return (
                <div
                  key={path.id}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-2xs hover:border-[#5F4A8B]/40 transition space-y-4 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                        {path.category}
                      </span>
                      <h3 className="text-base font-bold font-display text-[#28252D] leading-snug m-0">
                        {path.title}
                      </h3>
                      <p className="text-xs text-[#575163] flex items-center gap-2 m-0">
                        <span>{path.totalEstimatedHours} Hours Total</span>
                        <span>•</span>
                        <span>{path.steps.length} Progression Steps</span>
                      </p>
                    </div>

                    <span className="text-base font-extrabold font-mono text-[#5F4A8B]">
                      {percent}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-[#575163]">
                      <span>{completedCount} of {path.steps.length} Steps Completed</span>
                      <span className="font-semibold">{percent}% Done</span>
                    </div>
                    <div className="w-full bg-[#FFFFFF] h-2 rounded-full overflow-hidden border border-[#E6E1EC]">
                      <div
                        className="bg-[#5F4A8B] h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(5, percent)}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between">
                    <span className="text-xs text-[#575163]">
                      Difficulty: {path.difficulty}
                    </span>

                    <Link
                      href={`/learning/paths?id=${path.id}`}
                      className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
                    >
                      <span>Resume Roadmap</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── 05. SAVED LEARNING RESOURCES SHORTLIST ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-[#28252D] m-0">
              Saved Course Shortlist ({savedResources.length})
            </h2>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Courses, tutorials, and documentation you have bookmarked for study.
            </p>
          </div>

          <Link
            href="/learning/courses"
            className="text-xs font-bold text-[#5F4A8B] hover:underline no-underline"
          >
            Find More Courses &rarr;
          </Link>
        </div>

        {savedResources.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-8 text-center text-xs text-[#575163] space-y-2">
            <Bookmark size={20} className="text-[#5F4A8B] mx-auto" />
            <p className="m-0">You have no saved courses right now.</p>
            <Link
              href="/learning/courses"
              className="text-[#5F4A8B] font-bold hover:underline no-underline inline-block pt-1"
            >
              Browse Open Courses &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedResources.map((res) => (
              <div
                key={res.id}
                className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-2xs hover:border-[#5F4A8B]/40 transition space-y-3 flex flex-col justify-between text-left"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                      {res.provider}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        toggleSaveResource(res.id);
                        toast.success("Removed from saved library");
                      }}
                      title="Remove bookmark"
                      className="text-[#575163] hover:text-[#B74747] transition cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <h4 className="text-sm font-bold font-display text-[#28252D] leading-snug m-0">
                    {res.title}
                  </h4>

                  <p className="text-xs text-[#575163] line-clamp-2 m-0">
                    {res.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between text-xs">
                  <span className="text-[#575163]">{res.duration}</span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 no-underline"
                  >
                    <span>Open Lesson</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── 06. COMPLETED MODULES REGISTER ── */}
      {completedModuleIds.length > 0 && (
        <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-4 text-left">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <div>
              <h3 className="text-base font-bold font-display text-[#28252D] m-0">
                Completed Competency Modules ({completedModuleIds.length})
              </h3>
              <p className="text-xs text-[#575163] mt-0.5 m-0">
                Foundational skills and architecture milestones verified complete.
              </p>
            </div>
            <span className="text-xs font-bold text-[#10B981] flex items-center gap-1">
              <CheckCircle2 size={14} />
              <span>Verified Milestones</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {completedModuleIds.map((modId) => (
              <div
                key={modId}
                className="p-3.5 rounded-xl border border-[#CBE3D6] bg-emerald-50/20 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#10B981] shrink-0" />
                  <span className="font-bold text-[#28252D] capitalize">
                    {modId.replace("mod-", "").replace("-", " ")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCompleteModule(modId)}
                  className="text-[10px] text-[#575163] hover:text-[#B74747] transition cursor-pointer"
                  title="Uncheck module"
                >
                  Unmark
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 07. VERIFIED CREDENTIALS & SKILL PASSPORT PROOFS ── */}
      <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] px-2.5 py-0.5 rounded-md border border-[#E6E1EC]">
                Skill Evidence &amp; Proofs
              </span>
              <span className="text-xs font-bold text-[#10B981] flex items-center gap-1">
                <Award size={13} />
                <span>Validated Competencies</span>
              </span>
            </div>
            <h3 className="text-base font-bold font-display text-[#28252D] mt-1 m-0">
              Verified Credentials &amp; Deliverables
            </h3>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Accreditations issued by top faculties and capstone repositories ingested into your Career Twin.
            </p>
          </div>

          <Link
            href="/career-intelligence/passport"
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline shrink-0"
          >
            <Award size={14} />
            <span>View Skill Passport</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Provider-Issued Credential */}
          <div className="p-5 rounded-2xl border border-[#CBE3D6] bg-emerald-50/20 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#CBE3D6] text-[#287A55]">
                PROVIDER ACCREDITED
              </span>
              <span className="text-[11px] font-semibold text-[#287A55]">Issued Oct 2026</span>
            </div>
            <div>
              <h4 className="text-sm font-bold font-display text-[#28252D] m-0">
                CS50: Introduction to Programming with Python
              </h4>
              <p className="text-xs text-[#575163] mt-0.5 m-0">
                Harvard Division of Continuing Education • Grade: 100% Verified
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-[#575163]">
              <span>Skills: Python, Algorithms, Unit Testing</span>
              <span>•</span>
              <span className="text-[#5F4A8B] font-semibold">100% Proof Weight</span>
            </div>
          </div>

          {/* User-Uploaded Capstone Deliverable */}
          <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                CAPSTONE REPO PROOF
              </span>
              <span className="text-[11px] font-semibold text-[#575163]">GitHub Verified</span>
            </div>
            <div>
              <h4 className="text-sm font-bold font-display text-[#28252D] m-0">
                Distributed RAG Document Search Engine
              </h4>
              <p className="text-xs text-[#575163] mt-0.5 m-0">
                FastAPI, pgvector, LangChain, Docker • Capstone Project Submission
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-[#575163]">
              <span>Skills: Vector Databases, RAG, Docker</span>
              <span>•</span>
              <span className="text-[#10B981] font-semibold">Ready for Review</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 08. MODAL COURSE PLAYER ── */}
      {playerCourse && (
        <CoursePlayerModal
          course={playerCourse}
          onClose={() => setPlayerCourse(null)}
        />
      )}
    </div>
  );
}

export default MyLearningWorkspace;

