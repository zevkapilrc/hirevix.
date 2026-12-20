"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import {
  Compass,
  BookOpen,
  FolderGit2,
  Bookmark,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  Shield,
  Layers,
  Palette,
  Server,
  Terminal,
  ExternalLink,
  ShieldCheck,
  Target,
} from "lucide-react";

// Store & Data
import { useLearningStore } from "../store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "../data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "../data/curatedFreeResources";
import { PROJECT_CATALOG } from "../data/projectCatalog";
import { PRACTICE_CATALOG } from "../data/practiceCatalog";
import {
  getRecommendedPath,
  getRecommendedNextSkill,
  calculatePathProgress,
} from "../services/learningEngine";
import { LearningResource, ProjectBrief } from "../types";

// UI Components
import { LearningHero } from "./LearningHero";
import { PersonalizedLearningBar } from "./PersonalizedLearningBar";
import { LearningSearchBar } from "./LearningSearchBar";
import { CareerPathSelector } from "./CareerPathSelector";
import { LearningPathProgression } from "./LearningPathProgression";
import { FreeResourceExplorer } from "./FreeResourceExplorer";
import { ResourceCard } from "./ResourceCard";
import { ProjectCard } from "./ProjectCard";
import { PracticeSection } from "./PracticeSection";
import { MyLearningDashboard } from "./MyLearningDashboard";

// Modals
import { SkillModuleModal } from "./SkillModuleModal";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ResourceDetailModal } from "./ResourceDetailModal";
import { AILearningAssistantModal } from "./AILearningAssistantModal";
import toast from "react-hot-toast";

type LearningTab = "overview" | "explore" | "paths" | "projects" | "mylearning" | "saved";

export function HirevixLearningWorkspace({ initialTab }: { initialTab?: LearningTab } = {}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as LearningTab | null;

  // User Profile Data
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole = profile.targetRole || "AI Engineer";
  const userSkills = profile.skills || ["Python", "SQL", "Machine Learning"];
  const userName = profile.personalInfo?.name || "Learner";

  // Learning Store
  const {
    activePathId,
    setActivePathId,
    enrolledPathIds,
    completedModuleIds,
    savedResourceIds,
    toggleCompleteModule,
    toggleSaveResource,
    isResourceSaved,
    activeSkillModal,
    openSkillModal,
    closeSkillModal,
    activeProjectModal,
    openProjectModal,
    closeProjectModal,
    activeResourceModal,
    openResourceModal,
    closeResourceModal,
    isAIAssistantOpen,
    setAIAssistantOpen,
    saveStudyPlan,
  } = useLearningStore();

  // State
  const [activeTab, setActiveTab] = useState<LearningTab>(() => {
    if (tabParam && ["overview", "explore", "paths", "projects", "mylearning", "saved"].includes(tabParam)) {
      return tabParam;
    }
    if (initialTab && ["overview", "explore", "paths", "projects", "mylearning", "saved"].includes(initialTab)) {
      return initialTab;
    }
    return "overview";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [explorerCategory, setExplorerCategory] = useState<string>("all");

  useEffect(() => {
    if (tabParam && ["overview", "explore", "paths", "projects", "mylearning", "saved"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (newTab: LearningTab) => {
    setActiveTab(newTab);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("tab", newTab);
      router.replace(`/learning?${params.toString()}`, { scroll: false });
    }
  };

  // Current Active Path
  const currentPath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === activePathId) ||
      getRecommendedPath(targetRole)
    );
  }, [activePathId, targetRole]);

  // Enrolled Paths List
  const enrolledPathsList = useMemo(() => {
    return CAREER_LEARNING_PATHS.filter((p) => enrolledPathIds.includes(p.id));
  }, [enrolledPathIds]);

  // Progress Calculation
  const progressPercent = calculatePathProgress(currentPath, completedModuleIds);

  // Next recommended skill
  const nextSkillInfo = useMemo(() => {
    return getRecommendedNextSkill(currentPath, userSkills, completedModuleIds);
  }, [currentPath, userSkills, completedModuleIds]);

  // Saved resources list
  const savedResources = useMemo(() => {
    return CURATED_FREE_RESOURCES.filter((r) => savedResourceIds.includes(r.id));
  }, [savedResourceIds]);

  // Subject categories list with icons
  const CATEGORIES = [
    { id: "Programming", label: "Programming & Python", icon: Terminal, count: 6 },
    { id: "Web Development", label: "Web & Full-Stack", icon: Code2, count: 6 },
    { id: "Computer Science", label: "Computer Science & DSA", icon: Cpu, count: 4 },
    { id: "Databases", label: "SQL & Databases", icon: Database, count: 3 },
    { id: "Machine Learning", label: "Machine Learning & AI", icon: Sparkles, count: 5 },
    { id: "Generative AI", label: "Generative AI & LLMs", icon: Layers, count: 4 },
    { id: "Cloud & DevOps", label: "Cloud & DevOps", icon: Server, count: 5 },
    { id: "Cybersecurity", label: "Cybersecurity", icon: Shield, count: 3 },
    { id: "UI/UX Design", label: "UI/UX Design", icon: Palette, count: 2 },
  ];

  const handleSelectCategory = (categoryId: string) => {
    setExplorerCategory(categoryId);
    handleTabChange("explore");
  };

  return (
    <div className="space-y-6">
      {/* ── 1. GLOBAL SEARCH & ASK AI HEADER BAR ── */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <LearningSearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectSkill={(sk) => openSkillModal(sk)}
            onSelectPath={(pathId) => {
              setActivePathId(pathId);
              handleTabChange("paths");
            }}
            onSelectResource={(resId) => {
              const res = CURATED_FREE_RESOURCES.find((r) => r.id === resId);
              if (res) openResourceModal(res);
            }}
            onSelectProject={(projId) => {
              const proj = PROJECT_CATALOG.find((p) => p.id === projId);
              if (proj) openProjectModal(proj);
            }}
          />
        </div>

        <button
          onClick={() => setAIAssistantOpen(true)}
          className="px-4 py-3 rounded-2xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition shadow-xs flex items-center justify-center gap-2 cursor-pointer shrink-0 border-none"
        >
          <Sparkles size={13} />
          <span>Ask Hirevix. / Study Plan</span>
        </button>
      </div>

      {/* ── 2. WORKSPACE NAVIGATION TABS ── */}
      <div className="flex items-center gap-1 border-b border-[#E6E1EC] overflow-x-auto pb-0 scrollbar-none text-xs font-semibold">
        {[
          { id: "overview", label: "Overview", icon: Compass },
          { id: "explore", label: `Explore Resources (${CURATED_FREE_RESOURCES.length})`, icon: BookOpen },
          { id: "paths", label: `Learning Paths (${CAREER_LEARNING_PATHS.length})`, icon: GraduationCap },
          { id: "projects", label: `Projects & Practice (${PROJECT_CATALOG.length})`, icon: FolderGit2 },
          { id: "mylearning", label: "My Learning", icon: Layers },
          { id: "saved", label: `Saved (${savedResourceIds.length})`, icon: Bookmark },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              onClick={() => handleTabChange(tab.id as LearningTab)}
              className={`pb-3 px-3.5 transition-all whitespace-nowrap cursor-pointer border-b-2 flex items-center gap-1.5 bg-transparent ${
                isActive
                  ? "border-[#000000] text-[#28252D] font-bold"
                  : "border-transparent text-[#575163] hover:text-[#28252D]"
              }`}
            >
              <Icon size={14} className={isActive ? "text-[#28252D]" : "text-[#575163]"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── 3. OVERVIEW TAB ── */}
      {activeTab === "overview" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Hero Header */}
          <LearningHero
            onStartLearning={() => {
              handleTabChange("paths");
            }}
            onExplorePaths={() => {
              setExplorerCategory("all");
              handleTabChange("explore");
            }}
            totalPathsCount={CAREER_LEARNING_PATHS.length}
            totalFreeResourcesCount={CURATED_FREE_RESOURCES.length}
            onSelectCourse={(query) => {
              setSearchQuery(query);
              handleTabChange("explore");
            }}
          />

          {/* Personalized Learning Bar */}
          <PersonalizedLearningBar
            userName={userName}
            targetRole={targetRole}
            progressPercent={progressPercent}
            currentSkillFocus={nextSkillInfo.skill}
            onContinueLearning={() => {
              handleTabChange("paths");
              openSkillModal(nextSkillInfo.skill);
            }}
            onChooseCareerGoal={() => handleTabChange("paths")}
            hasProfileData={Boolean(profile.targetRole)}
          />

          {/* Contextual Career Intelligence: Proof & Missions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs flex flex-col justify-between group hover:border-[#E6E1EC] transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E8F6EF] text-[#10B981] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#E8F6EF] text-[#10B981]">
                    Passport
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#28252D] group-hover:text-[#28252D] transition-colors m-0">
                  Turn learning into proof
                </h4>
                <p className="text-xs text-[#575163] mt-1 leading-relaxed m-0">
                  Record completed learning and connect practical project outcomes directly to your skills.
                </p>
              </div>
              <Link
                href="/career-intelligence/passport"
                className="mt-4 pt-3 border-t border-[#F7F5F2] text-xs font-semibold text-[#28252D] flex items-center justify-between no-underline"
              >
                <span>Update Skill Passport</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs flex flex-col justify-between group hover:border-[#E6E1EC] transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#E8EEFF] text-[#2F5BFF] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#E8EEFF] text-[#2F5BFF]">
                    Adaptive
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#28252D] group-hover:text-[#28252D] transition-colors m-0">
                  Learn with a clear goal
                </h4>
                <p className="text-xs text-[#575163] mt-1 leading-relaxed m-0">
                  Find targeted learning activities and project sprints connected to your active Career Missions.
                </p>
              </div>
              <Link
                href="/career-intelligence/missions"
                className="mt-4 pt-3 border-t border-[#F7F5F2] text-xs font-semibold text-[#28252D] flex items-center justify-between no-underline"
              >
                <span>View Career Missions</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Explore By Subject Category */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#28252D] tracking-tight m-0">
                  Explore by Subject Category
                </h2>
                <p className="text-xs text-[#575163] mt-0.5 m-0">
                  Browse authentic, free educational resources curated from trusted global institutions.
                </p>
              </div>

              <button
                onClick={() => {
                  setExplorerCategory("all");
                  handleTabChange("explore");
                }}
                className="text-xs font-semibold text-[#28252D] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              >
                <span>View all catalog ({CURATED_FREE_RESOURCES.length})</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {CATEGORIES.map((cat) => {
                const IconComp = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className="p-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] hover:bg-[#F7F5F2] transition-all text-left flex flex-col justify-between group cursor-pointer shadow-2xs"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#F7F5F2] group-hover:bg-[#49376F] text-[#28252D] group-hover:text-white flex items-center justify-center transition-colors mb-2.5">
                      <IconComp size={15} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#28252D] group-hover:text-[#28252D] m-0 leading-tight">
                        {cat.label}
                      </h4>
                      <span className="text-[10px] text-[#575163] font-mono mt-1 block">
                        {cat.count} verified resources
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Curated Free Resources Spotlight */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#28252D] tracking-tight m-0">
                  Featured Free Educational Resources
                </h2>
                <p className="text-xs text-[#575163] mt-0.5 m-0">
                  Official documentation, Harvard CS50, MIT OpenCourseWare, freeCodeCamp, and Kaggle.
                </p>
              </div>

              <button
                onClick={() => {
                  setExplorerCategory("all");
                  handleTabChange("explore");
                }}
                className="text-xs font-semibold text-[#28252D] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              >
                <span>Explore all ({CURATED_FREE_RESOURCES.length})</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CURATED_FREE_RESOURCES.slice(0, 6).map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  isSaved={isResourceSaved(res.id)}
                  onToggleSave={(e) => {
                    e.stopPropagation();
                    toggleSaveResource(res.id);
                    toast.success(isResourceSaved(res.id) ? "Removed from saved" : "Resource saved");
                  }}
                  onOpenDetail={() => openResourceModal(res)}
                />
              ))}
            </div>
          </section>

          {/* Structured Learning Paths Spotlight */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#28252D] tracking-tight m-0">
                  Structured Career Learning Paths
                </h2>
                <p className="text-xs text-[#575163] mt-0.5 m-0">
                  Step-by-step roadmaps from foundations to production-level portfolio competence.
                </p>
              </div>

              <button
                onClick={() => handleTabChange("paths")}
                className="text-xs font-semibold text-[#28252D] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              >
                <span>View all curricula ({CAREER_LEARNING_PATHS.length})</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CAREER_LEARNING_PATHS.slice(0, 3).map((path) => (
                <div
                  key={path.id}
                  onClick={() => {
                    setActivePathId(path.id);
                    handleTabChange("paths");
                  }}
                  className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold font-mono uppercase text-[#575163] block mb-1">
                      {path.category}
                    </span>
                    <h3 className="text-base font-bold text-[#28252D] m-0 mb-1.5">
                      {path.title}
                    </h3>
                    <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed m-0 mb-3">
                      {path.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {path.skillsCovered.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] text-[10px] font-medium border border-[#E6E1EC]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs text-[#575163]">
                    <span>~{path.totalEstimatedHours} hours</span>
                    <span className="font-semibold text-[#28252D] flex items-center gap-1">
                      <span>{path.steps.length} Steps</span>
                      <ArrowRight size={11} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Portfolio Projects Spotlight */}
          <section className="space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#28252D] tracking-tight m-0">
                  Portfolio Proof-of-Work Projects
                </h2>
                <p className="text-xs text-[#575163] mt-0.5 m-0">
                  Build real systems that demonstrate technical competence to engineering recruiters.
                </p>
              </div>

              <button
                onClick={() => handleTabChange("projects")}
                className="text-xs font-semibold text-[#28252D] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
              >
                <span>View all projects ({PROJECT_CATALOG.length})</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROJECT_CATALOG.slice(0, 2).map((proj) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  onOpenDetail={() => openProjectModal(proj)}
                  onAddToResume={(e) => {
                    e.stopPropagation();
                    toast.success(`"${proj.title}" added to resume draft`);
                    router.push("/resume-ai");
                  }}
                  onExploreJobs={(e) => {
                    e.stopPropagation();
                    router.push(`/jobs?keyword=${encodeURIComponent(proj.relatedJobsQuery)}`);
                  }}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ── 4. EXPLORE TAB ── */}
      {activeTab === "explore" && (
        <div className="animate-fadeIn">
          <FreeResourceExplorer
            initialCategory={explorerCategory}
            onOpenResourceDetail={(res) => openResourceModal(res)}
            isResourceSaved={isResourceSaved}
            onToggleSaveResource={(id) => {
              toggleSaveResource(id);
              toast.success(isResourceSaved(id) ? "Removed from saved" : "Resource saved");
            }}
          />
        </div>
      )}

      {/* ── 5. LEARNING PATHS TAB ── */}
      {activeTab === "paths" && (
        <div className="space-y-8 animate-fadeIn">
          <CareerPathSelector
            paths={CAREER_LEARNING_PATHS}
            activePathId={activePathId}
            onSelectPath={(id) => setActivePathId(id)}
          />

          <LearningPathProgression
            path={currentPath}
            completedModuleIds={completedModuleIds}
            onToggleCompleteModule={(modId) => {
              toggleCompleteModule(modId);
              toast.success("Progress milestone updated");
            }}
            onOpenSkillModule={(skill) => openSkillModal(skill)}
            onExploreJobsForPath={(query) => {
              router.push(`/jobs?keyword=${encodeURIComponent(query)}`);
            }}
          />
        </div>
      )}

      {/* ── 6. PROJECTS & PRACTICE TAB ── */}
      {activeTab === "projects" && (
        <div className="space-y-8 animate-fadeIn">
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-[#28252D] tracking-tight m-0">
                Portfolio Proof-of-Work Projects
              </h2>
              <p className="text-xs text-[#575163] mt-1 m-0">
                Construct enterprise capstones demonstrating architecture, code quality, and delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROJECT_CATALOG.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  onOpenDetail={() => openProjectModal(proj)}
                  onAddToResume={(e) => {
                    e.stopPropagation();
                    toast.success(`"${proj.title}" added to resume draft`);
                    router.push("/resume-ai");
                  }}
                  onExploreJobs={(e) => {
                    e.stopPropagation();
                    router.push(`/jobs?keyword=${encodeURIComponent(proj.relatedJobsQuery)}`);
                  }}
                />
              ))}
            </div>
          </section>

          <PracticeSection />
        </div>
      )}

      {/* ── 7. MY LEARNING TAB ── */}
      {activeTab === "mylearning" && (
        <div className="animate-fadeIn">
          <MyLearningDashboard
            activePath={currentPath}
            enrolledPaths={enrolledPathsList}
            completedModuleIds={completedModuleIds}
            savedResourceIds={savedResourceIds}
            userSkills={userSkills}
            onSelectPath={(id) => {
              setActivePathId(id);
              handleTabChange("paths");
            }}
            onOpenSkillModule={(skill) => openSkillModal(skill)}
            onRemoveSavedResource={(id) => {
              toggleSaveResource(id);
              toast.success("Removed from saved resources");
            }}
            onBrowseExplore={() => {
              setExplorerCategory("all");
              handleTabChange("explore");
            }}
          />
        </div>
      )}

      {/* ── 8. SAVED RESOURCES TAB ── */}
      {activeTab === "saved" && (
        <div className="space-y-4 animate-fadeIn">
          <div>
            <h2 className="text-xl font-bold text-[#28252D] tracking-tight flex items-center gap-2 m-0">
              <Bookmark size={20} className="text-[#28252D]" />
              <span>Saved Learning Resources ({savedResources.length})</span>
            </h2>
            <p className="text-xs text-[#575163] mt-1 m-0">
              Quick access to free courses, documentation, and tutorials you have bookmarked.
            </p>
          </div>

          {savedResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedResources.map((res) => (
                <ResourceCard
                  key={res.id}
                  resource={res}
                  isSaved={true}
                  onToggleSave={(e) => {
                    e.stopPropagation();
                    toggleSaveResource(res.id);
                    toast.success("Removed from saved");
                  }}
                  onOpenDetail={() => openResourceModal(res)}
                />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163] flex items-center justify-center mx-auto">
                <Bookmark size={20} />
              </div>
              <h3 className="text-sm font-bold text-[#28252D] m-0">No saved resources yet</h3>
              <p className="text-xs text-[#575163] max-w-sm mx-auto m-0">
                As you explore free courses and official guides, click the bookmark icon to save them here for quick access.
              </p>
              <button
                onClick={() => {
                  setExplorerCategory("all");
                  handleTabChange("explore");
                }}
                className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition cursor-pointer border-none"
              >
                Browse Free Resources
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── 9. MODALS SUITE ── */}
      <SkillModuleModal
        skill={activeSkillModal}
        onClose={closeSkillModal}
        isSavedResource={isResourceSaved}
        onToggleSaveResource={(id) => {
          toggleSaveResource(id);
          toast.success(isResourceSaved(id) ? "Removed from saved" : "Resource saved");
        }}
      />

      <ProjectDetailModal
        project={activeProjectModal}
        onClose={closeProjectModal}
      />

      <ResourceDetailModal
        resource={activeResourceModal}
        onClose={closeResourceModal}
        isSaved={activeResourceModal ? isResourceSaved(activeResourceModal.id) : false}
        onToggleSave={() => {
          if (activeResourceModal) {
            toggleSaveResource(activeResourceModal.id);
            toast.success(
              isResourceSaved(activeResourceModal.id) ? "Removed from saved" : "Resource saved"
            );
          }
        }}
      />

      <AILearningAssistantModal
        isOpen={isAIAssistantOpen}
        onClose={() => setAIAssistantOpen(false)}
        targetRole={targetRole}
        userSkills={userSkills}
        onApplyPlan={(plan) => saveStudyPlan(plan)}
      />
    </div>
  );
}
