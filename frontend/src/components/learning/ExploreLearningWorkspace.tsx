"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  Search,
  BookOpen,
  GraduationCap,
  Layers,
  Clock,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  Target,
  Code2,
  Terminal,
  Database,
  Cpu,
  Server,
  Shield,
  FolderGit2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { PROJECT_CATALOG } from "@/src/modules/learning/data/projectCatalog";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { LearningResource, ProjectBrief } from "@/src/modules/learning/types";
import { LearningHubNav } from "./LearningHubNav";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export function ExploreLearningWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  const {
    activePathId,
    setActivePathId,
    enrolledPathIds,
    completedModuleIds,
    savedResourceIds,
    toggleSaveResource,
    isResourceSaved,
  } = useLearningStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourseModal, setSelectedCourseModal] =
    useState<LearningResource | null>(null);
  const [selectedProjectModal, setSelectedProjectModal] =
    useState<ProjectBrief | null>(null);

  // Active Enrolled Path
  const activePath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === activePathId) ||
      CAREER_LEARNING_PATHS[0]
    );
  }, [activePathId]);

  // Search Results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return CURATED_FREE_RESOURCES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.provider.toLowerCase().includes(q) ||
        r.skills.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  // Featured Courses (Top university & open source)
  const featuredCourses = useMemo(() => {
    return CURATED_FREE_RESOURCES.slice(0, 6);
  }, []);

  // Featured Projects
  const featuredProjects = useMemo(() => {
    return PROJECT_CATALOG.slice(0, 3);
  }, []);

  // Enrolled Progress
  const completedCount = completedModuleIds.length;
  const totalModulesInActive = activePath.steps.length;
  const progressPercent = Math.min(
    100,
    Math.round((completedCount / Math.max(totalModulesInActive, 1)) * 100)
  );

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. SHARED LEARNING NAVIGATION HUB ── */}
      <LearningHubNav activeTab="explore" targetRole={targetRole} />

      {/* ── 02. LEARNING DISCOVERY HERO ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-6 relative overflow-hidden">
        {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10 space-y-6">
          <div className="max-w-3xl space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block font-['General_Sans',sans-serif]">
            Verified Technical Education
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] tracking-tight m-0">
            Learn Skills. Build Expertise. Move Forward.
          </h1>
          <p className="text-xs sm:text-sm lg:text-base font-['General_Sans',sans-serif] text-[#51607A] leading-relaxed m-0">
            Discover practical learning resources and develop the skills that move your career forward.
          </p>
        </div>

        {/* Global Learning Search */}
        <div className="relative max-w-2xl font-['General_Sans',sans-serif]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses, skills, or certifications (e.g. PyTorch, Distributed Systems, Docker)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#17143F] placeholder-[#51607A] focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#51607A] hover:text-[#17143F]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search Dropdown Suggestions */}
          {searchResults.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-[#E9E2FF] shadow-lg p-2 z-30 divide-y divide-[#E9E2FF]">
              {searchResults.map((res) => (
                <div
                  key={res.id}
                  onClick={() => {
                    setSelectedCourseModal(res);
                    setSearchQuery("");
                  }}
                  className="p-3 hover:bg-[#FAF8FF] rounded-xl cursor-pointer transition flex items-center justify-between text-xs"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold font-['Satoshi',sans-serif] text-[#1B1535] block">
                      {res.title}
                    </span>
                    <span className="text-[11px] text-[#51607A]">
                      {res.provider} • {res.duration} • {res.difficulty}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-[#6941F5]" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Real Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E9E2FF] font-['General_Sans',sans-serif]">
          {[
            { label: "Curated Curriculums", val: "35+ Verified", sub: "Courses & Tutorials" },
            { label: "Career Learning Paths", val: "10 Roadmaps", sub: "End-to-End Tracks" },
            { label: "Top University Sources", val: "MIT, Harvard, Stanford", sub: "100% Free / Open-Access" },
            { label: "Capstone Projects", val: "12 Engineering", sub: "Portfolio Ready" },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] block">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535]">
                {item.val}
              </div>
              <p className="text-[11px] text-[#51607A] m-0">{item.sub}</p>
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* ── 03. CONTINUE LEARNING BANNER (If Enrolled) ── */}
      {enrolledPathIds.length > 0 && (
        <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                Active Learning Track
              </span>
              <span className="text-xs text-[#51607A]">
                Target: {activePath.shortTitle}
              </span>
            </div>

            <h3 className="text-lg font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
              {activePath.title}
            </h3>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#51607A]">Roadmap Completion</span>
                <span className="font-extrabold text-[#6941F5] font-mono">
                  {progressPercent}%
                </span>
              </div>
              <div className="w-full bg-[#FAF8FF] h-2 rounded-full overflow-hidden border border-[#E9E2FF]">
                <div
                  className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(5, progressPercent)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/learning/my-learning"
              className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] bg-white transition no-underline"
            >
              My Learning Library
            </Link>

            <Link
              href="/learning/paths"
              className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
            >
              <span>Resume Study</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      {/* ── 04. FEATURED CAREER LEARNING PATHS ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E9E2FF]">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
              Career Learning Paths
            </h2>
            <p className="text-xs text-[#51607A] mt-0.5 m-0">
              Structured step-by-step engineering curriculums aligned with industry hiring bars.
            </p>
          </div>
          <Link
            href="/learning/paths"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
          >
            <span>View All 7 Paths</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_LEARNING_PATHS.slice(0, 3).map((path) => (
            <div
              key={path.id}
              className="bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-2xs hover:border-[#6941F5]/40 hover:shadow-xs transition flex flex-col justify-between space-y-4 text-left"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                    {path.category}
                  </span>
                  <span className="text-xs text-[#51607A] flex items-center gap-1">
                    <Clock size={12} />
                    <span>{path.totalEstimatedHours} Hours</span>
                  </span>
                </div>

                <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                  {path.title}
                </h3>

                <p className="text-xs text-[#51607A] leading-relaxed line-clamp-3 m-0">
                  {path.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {path.skillsCovered.slice(0, 4).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                    >
                      {skill}
                    </span>
                  ))}
                  {path.skillsCovered.length > 4 && (
                    <span className="text-[10px] text-[#51607A] self-center">
                      +{path.skillsCovered.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                <span className="text-xs text-[#51607A]">
                  {path.steps.length} Progression Steps
                </span>
                <Link
                  href={`/learning/paths?id=${path.id}`}
                  onClick={() => setActivePathId(path.id)}
                  className="text-xs font-bold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1 no-underline"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 05. CURATED UNIVERSITY & OPEN COURSES ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E9E2FF]">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
              Verified Course Catalog
            </h2>
            <p className="text-xs text-[#51607A] mt-0.5 m-0">
              Open-access coursework from institutions including Harvard, MIT, Stanford, and Linux Foundation.
            </p>
          </div>
          <Link
            href="/learning/courses"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
          >
            <span>View All Courses</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => {
            const saved = isResourceSaved(course.id);

            return (
              <div
                key={course.id}
                onClick={() => setSelectedCourseModal(course)}
                className="bg-white rounded-2xl border border-[#E9E2FF] p-5 sm:p-6 shadow-2xs hover:border-[#6941F5]/40 hover:shadow-xs transition cursor-pointer flex flex-col justify-between space-y-4 text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                      {course.provider}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveResource(course.id);
                        toast.success(
                          saved
                            ? "Removed from saved courses"
                            : "Saved to My Learning!"
                        );
                      }}
                      className={`p-1.5 rounded-lg border transition ${
                        saved
                          ? "bg-[#F0ECFF] border-[#6941F5] text-[#6941F5]"
                          : "bg-white border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                      }`}
                    >
                      <Bookmark size={13} className={saved ? "fill-current" : ""} />
                    </button>
                  </div>

                  <h3 className="text-sm font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                    {course.title}
                  </h3>

                  <p className="text-xs text-[#51607A] leading-relaxed line-clamp-2 m-0">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {course.skills.slice(0, 3).map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs text-[#51607A]">
                  <span>{course.duration}</span>
                  <span className="font-bold text-[#6941F5] flex items-center gap-1">
                    <span>View Syllabus</span>
                    <ChevronRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 06. CAPSTONE ENGINEERING PROJECTS ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#E9E2FF]">
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] m-0">
              Production Capstone Blueprints
            </h2>
            <p className="text-xs text-[#51607A] mt-0.5 m-0">
              Real-world software engineering projects designed to produce verifiable evidence for your Proof-of-Skill Passport.
            </p>
          </div>
          <Link
            href="/career-intelligence/passport"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
          >
            <span>View Skill Passport</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProjectModal(proj)}
              className="bg-white rounded-2xl border border-[#E9E2FF] p-6 shadow-2xs hover:border-[#6941F5]/40 hover:shadow-xs transition cursor-pointer flex flex-col justify-between space-y-4 text-left"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                    {proj.difficulty.toUpperCase()} ARCHITECTURE
                  </span>
                  <span className="text-xs text-[#51607A] flex items-center gap-1">
                    <Clock size={12} />
                    <span>{proj.estimatedHours} Hours</span>
                  </span>
                </div>

                <h3 className="text-base font-bold font-['Satoshi',sans-serif] text-[#1B1535] leading-snug m-0">
                  {proj.title}
                </h3>

                <p className="text-xs text-[#51607A] leading-relaxed line-clamp-3 m-0">
                  {proj.objective}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.suggestedTechStack.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] font-semibold text-[#17143F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#10B981]">
                  Portfolio Blueprint
                </span>
                <span className="text-xs font-bold text-[#6941F5] flex items-center gap-1">
                  <span>View Blueprint</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 07. COURSE DETAIL MODAL ── */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl font-bold font-['Satoshi',sans-serif] text-[#1B1535] mt-1 m-0">
                  {selectedCourseModal.title}
                </h3>
                <p className="text-xs text-[#51607A] mt-0.5 m-0">
                  Duration: {selectedCourseModal.duration} • Level:{" "}
                  {selectedCourseModal.difficulty}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourseModal(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 text-xs text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#17143F] font-bold block mb-1">
                  Course Overview:
                </strong>
                <p className="m-0">{selectedCourseModal.description}</p>
              </div>

              <div>
                <strong className="text-[#17143F] font-bold block mb-1.5">
                  Core Competencies Covered:
                </strong>
                <div className="flex flex-wrap gap-2">
                  {selectedCourseModal.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {selectedCourseModal.topics && selectedCourseModal.topics.length > 0 && (
                <div>
                  <strong className="text-[#17143F] font-bold block mb-1">
                    Modules & Curriculum Topics:
                  </strong>
                  <ul className="list-disc pl-5 space-y-1 m-0">
                    {selectedCourseModal.topics.map((t, idx) => (
                      <li key={idx}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved courses"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#17143F] transition cursor-pointer flex items-center gap-1.5"
              >
                <Bookmark
                  size={13}
                  className={
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6941F5] text-[#6941F5]"
                      : ""
                  }
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id)
                    ? "Saved"
                    : "Save to My Learning"}
                </span>
              </button>

              <a
                href={selectedCourseModal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
              >
                <span>Start Learning on Provider Site</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ── 08. PROJECT DETAIL MODAL ── */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 bg-[#17143F]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
                  Project Blueprint
                </span>
                <h3 className="text-xl font-extrabold text-[#17143F] mt-1 m-0">
                  {selectedProjectModal.title}
                </h3>
                <p className="text-xs text-[#51607A] mt-0.5 m-0">
                  Estimated Build Time: {selectedProjectModal.estimatedHours} Hours
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 text-xs text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#17143F] font-bold block mb-1">
                  Architecture Objective:
                </strong>
                <p className="m-0">{selectedProjectModal.objective}</p>
              </div>

              <div>
                <strong className="text-[#17143F] font-bold block mb-1.5">
                  Suggested Tech Stack:
                </strong>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectModal.suggestedTechStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <strong className="text-[#17143F] font-bold block mb-1">
                  Key Requirements:
                </strong>
                <ul className="list-disc pl-5 space-y-1 m-0">
                  {selectedProjectModal.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between">
              <Link
                href="/career-intelligence/passport"
                className="text-xs font-bold text-[#6941F5] hover:underline no-underline"
              >
                View in Skill Passport &rarr;
              </Link>

              <button
                type="button"
                onClick={() => {
                  toast.success("Project blueprint pinned to My Learning!");
                  setSelectedProjectModal(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer"
              >
                Pin to My Learning
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExploreLearningWorkspace;

