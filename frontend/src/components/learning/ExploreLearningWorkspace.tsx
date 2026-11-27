"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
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
  Play,
  Star,
  Award,
  Zap,
  X,
  Check,
  Route,
} from "lucide-react";
import toast from "react-hot-toast";

import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { PROJECT_CATALOG } from "@/src/modules/learning/data/projectCatalog";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { LearningResource } from "@/src/modules/learning/types";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";
import { LearningHubNav } from "./LearningHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { CoursePlayerModal } from "./CoursePlayerModal";
import { AssessmentQuizModal } from "./AssessmentQuizModal";
import { ProjectSubmissionModal } from "./ProjectSubmissionModal";

const PRIMARY_DOMAINS = [
  {
    name: "Programming & Software Engineering",
    shortName: "Core Engineering",
    icon: Terminal,
    desc: "Python, Java, C++, Go, Rust & System Design",
    count: 18,
    stack: ["Python", "Go", "DSA"],
    href: "/learning/courses?category=Programming%20%26%20Software%20Engineering",
  },
  {
    name: "Artificial Intelligence & Machine Learning",
    shortName: "AI & ML Systems",
    icon: Cpu,
    desc: "Neural Networks, GenAI, LLMs, RAG & Agents",
    count: 18,
    stack: ["PyTorch", "LLMs", "RAG"],
    href: "/learning/courses?category=Artificial%20Intelligence%20%26%20Machine%20Learning",
  },
  {
    name: "Data Science & Analytics",
    shortName: "Data & Analytics",
    icon: Database,
    desc: "PostgreSQL, Pandas, Power BI & Data Engineering",
    count: 17,
    stack: ["SQL", "Pandas", "BI"],
    href: "/learning/courses?category=Data%20Science%20%26%20Analytics",
  },
  {
    name: "Web & Mobile Development",
    shortName: "Full-Stack & Mobile",
    icon: Code2,
    desc: "React, Next.js, TypeScript, Flutter & Node.js",
    count: 17,
    stack: ["Next.js", "React", "TypeScript"],
    href: "/learning/courses?category=Web%20%26%20Mobile%20Development",
  },
  {
    name: "Cloud Computing & DevOps",
    shortName: "Cloud & Infra",
    icon: Server,
    desc: "AWS, Azure, Docker, Kubernetes & Terraform",
    count: 15,
    stack: ["AWS", "Docker", "K8s"],
    href: "/learning/courses?category=Cloud%20Computing%20%26%20DevOps",
  },
  {
    name: "Cybersecurity & Networks",
    shortName: "Security & NetOps",
    icon: Shield,
    desc: "OWASP Top 10, AppSec, Wireshark & PenTesting",
    count: 15,
    stack: ["AppSec", "OWASP", "Zero-Trust"],
    href: "/learning/courses?category=Cybersecurity%20%26%20Networks",
  },
  {
    name: "UI/UX Design & Product",
    shortName: "Design & Product",
    icon: Compass,
    desc: "Figma Auto Layout, Design Systems & Usability",
    count: 11,
    stack: ["Figma", "Systems", "UX"],
    href: "/learning/courses?category=UI%2FUX%20Design%20%26%20Product",
  },
  {
    name: "Business, Management & Professional Skills",
    shortName: "Leadership & Craft",
    icon: GraduationCap,
    desc: "Agile, Scrum, Tech Writing & Negotiations",
    count: 14,
    stack: ["Agile", "Comms", "Strategy"],
    href: "/learning/courses?category=Business%2C%20Management%20%26%20Professional%20Skills",
  },
];

type ShelfFilter = "all" | "free" | "ai" | "web" | "cloud";

const SHELF_FILTERS: { id: ShelfFilter; label: string }[] = [
  { id: "all", label: "All Featured" },
  { id: "free", label: "100% Free" },
  { id: "ai", label: "AI & ML" },
  { id: "web", label: "Full-Stack & Web" },
  { id: "cloud", label: "Cloud & Data" },
];

export function ExploreLearningWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const rawRole = profile.targetRoles?.[0] || profile.currentRole;
  const targetRole =
    rawRole && rawRole !== "Candidate" ? rawRole : "AI Systems Engineer";

  const {
    activePathId,
    setActivePathId,
    enrolledPathIds,
    completedModuleIds,
    toggleCompleteModule,
    completedLessonIds,
    completedProjectIds,
    savedResourceIds,
    toggleSaveResource,
    isResourceSaved,
  } = useLearningStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [shelfFilter, setShelfFilter] = useState<ShelfFilter>("all");
  const [courses, setCourses] = useState<LearningResource[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Active Modals
  const [selectedCourseModal, setSelectedCourseModal] =
    useState<LearningResource | null>(null);
  const [playerCourse, setPlayerCourse] = useState<LearningResource | null>(
    null
  );
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  useModalScrollLock(
    Boolean(selectedCourseModal || playerCourse || activeQuizId || selectedProject)
  );

  // Close search dropdown on outside click or Escape
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSelectedCourseModal(null);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Fetch courses from live API
  useEffect(() => {
    let mounted = true;
    fetch("/api/learning/courses?limit=100")
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.success && data.courses) {
          setCourses(data.courses);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoadingCourses(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // Use API courses or curated fallback
  const courseCatalog = useMemo(() => {
    return courses.length > 0 ? courses : CURATED_FREE_RESOURCES;
  }, [courses]);

  // Active Enrolled Path & Progress Metrics
  const activePath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === activePathId) ||
      CAREER_LEARNING_PATHS[0]
    );
  }, [activePathId]);

  const activePathCompletedCount = useMemo(() => {
    return activePath.steps.filter((step) =>
      completedModuleIds.includes(step.moduleId)
    ).length;
  }, [activePath, completedModuleIds]);

  const activePathPercent = useMemo(() => {
    if (activePath.steps.length === 0) return 0;
    return Math.round((activePathCompletedCount / activePath.steps.length) * 100);
  }, [activePathCompletedCount, activePath.steps.length]);

  const previewSteps = useMemo(() => {
    return activePath.steps.slice(0, 4);
  }, [activePath]);

  // Quick switchable career paths (top 4)
  const quickSwitchPaths = useMemo(() => {
    return CAREER_LEARNING_PATHS.slice(0, 4);
  }, []);

  // Continue Learning Active Course
  const continueLearningCourse = useMemo(() => {
    return (
      courseCatalog.find((c) => c.has_first_party_player) || courseCatalog[0]
    );
  }, [courseCatalog]);

  // Search Results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return courseCatalog
      .filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.provider.toLowerCase().includes(q) ||
          r.skills.some((s) => s.toLowerCase().includes(q)) ||
          (r.category || "").toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, courseCatalog]);

  // Filterable Featured Courses Shelf
  const featuredCourses = useMemo(() => {
    const filtered = courseCatalog.filter((c) => {
      const access = (c.access_type || c.accessType || "").toLowerCase();
      const cat = (c.category || "").toLowerCase();
      const skillsText = (c.skills || []).join(" ").toLowerCase();

      if (shelfFilter === "free") {
        return access.includes("free") && !access.includes("audit");
      }
      if (shelfFilter === "ai") {
        return (
          cat.includes("ai") ||
          cat.includes("intelligence") ||
          skillsText.includes("python") ||
          skillsText.includes("machine learning") ||
          skillsText.includes("pytorch")
        );
      }
      if (shelfFilter === "web") {
        return (
          cat.includes("web") ||
          skillsText.includes("react") ||
          skillsText.includes("next") ||
          skillsText.includes("typescript")
        );
      }
      if (shelfFilter === "cloud") {
        return (
          cat.includes("cloud") ||
          cat.includes("data") ||
          skillsText.includes("sql") ||
          skillsText.includes("docker") ||
          skillsText.includes("aws")
        );
      }
      return true;
    });

    return filtered.slice(0, 6);
  }, [courseCatalog, shelfFilter]);

  // Featured Capstone Projects mapped cleanly for ProjectSubmissionModal
  const featuredProjects = useMemo(() => {
    return PROJECT_CATALOG.slice(0, 3);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans text-left">
      {/* ── 01. NAVIGATION HUB ── */}
      <LearningHubNav activeTab="explore" targetRole={targetRole} />

      {/* ── 02. EDITORIAL LEARNING HERO & PERSONAL COCKPIT ── */}
      <section className="relative isolate z-20 bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs">
        <HomeHeroBackdrop className="rounded-[28px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline, Search & Quick Domain Tags */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#E9E2FF] text-[#6941F5] text-[11px] font-mono font-bold uppercase tracking-wider shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Verified Technical Education &bull; {courseCatalog.length}+ Curated Courses
              </span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-['Satoshi'] text-[#1B1535] tracking-tight leading-[1.1] m-0">
                Learn Skills. Build Expertise. Move Forward.
              </h1>
              <p className="text-xs sm:text-sm lg:text-base text-[#51607A] leading-relaxed m-0 max-w-2xl">
                Curated coursework from Harvard, MIT, Google, and DeepLearning.AI — paired with sequential role roadmaps, skill quizzes, and portfolio capstones for{" "}
                <strong className="text-[#1B1535] font-semibold">{targetRole}</strong>.
              </p>
            </div>

            {/* Search Bar with Instant Autocomplete */}
            <div ref={searchContainerRef} className="relative max-w-2xl">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#6941F5] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search courses, frameworks, or providers (e.g. PyTorch, Next.js, SQL, Harvard)..."
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  className="w-full pl-11 pr-10 py-3.5 text-xs sm:text-sm bg-white border border-[#E9E2FF] rounded-2xl text-[#1B1535] placeholder-[#51607A]/65 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 shadow-xs transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    aria-label="Clear course search"
                    className="absolute right-3 p-1 rounded-lg text-[#51607A] hover:text-[#1B1535] hover:bg-[#FAF8FF] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Search Dropdown */}
              {searchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E9E2FF] shadow-xl p-2 z-30 space-y-1">
                  {searchResults.length > 0 ? (
                    <>
                      {searchResults.map((res) => (
                        <button
                          key={res.id}
                          type="button"
                          onClick={() => {
                            setSelectedCourseModal(res);
                            setSearchOpen(false);
                          }}
                          className="w-full p-2.5 rounded-xl hover:bg-[#FAF8FF] flex items-center justify-between text-left transition cursor-pointer"
                        >
                          <div className="min-w-0 pr-3">
                            <span className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider block">
                              {res.provider}
                            </span>
                            <p className="text-xs font-bold text-[#1B1535] truncate m-0">
                              {res.title}
                            </p>
                          </div>
                          <span className="text-[10px] font-mono text-[#51607A] shrink-0">
                            {res.duration}
                          </span>
                        </button>
                      ))}
                      <div className="pt-1 mt-1 border-t border-[#E9E2FF]">
                        <Link
                          href={`/learning/courses?search=${encodeURIComponent(
                            searchQuery.trim()
                          )}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-[#6941F5] hover:bg-[#FAF8FF] no-underline"
                        >
                          <span>
                            View all matches for &ldquo;{searchQuery.trim()}&rdquo;
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center text-xs text-[#51607A]">
                      No instant matches found.{" "}
                      <Link
                        href={`/learning/courses?search=${encodeURIComponent(
                          searchQuery.trim()
                        )}`}
                        className="text-[#6941F5] font-bold hover:underline"
                      >
                        Search full catalog &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Popular Quick Links */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#51607A] font-semibold text-[11px]">
                Popular:
              </span>
              <Link
                href="/learning/courses?category=Artificial%20Intelligence%20%26%20Machine%20Learning"
                className="px-3 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs shadow-2xs"
              >
                Generative AI &amp; LLMs
              </Link>
              <Link
                href="/learning/courses?category=Web%20%26%20Mobile%20Development"
                className="px-3 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs shadow-2xs"
              >
                Next.js &amp; React 18
              </Link>
              <Link
                href="/learning/courses?category=Cloud%20Computing%20%26%20DevOps"
                className="px-3 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs shadow-2xs"
              >
                Docker &amp; Kubernetes
              </Link>
              <Link
                href="/learning/courses?access_type=free"
                className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition no-underline font-bold text-xs"
              >
                100% Free Courses
              </Link>
            </div>
          </div>

          {/* Right Column: Personal Learning Pulse Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-xs rounded-2xl border border-[#E9E2FF] p-5 sm:p-6 shadow-[0_12px_36px_rgba(23,20,63,0.06)] space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] block">
                    Your Learning Pulse
                  </span>
                  <h2 className="text-base sm:text-lg font-bold font-['Satoshi'] text-[#1B1535] mt-0.5 m-0">
                    {activePath.title}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] font-mono text-xs font-bold shrink-0">
                  {activePathPercent}%
                </span>
              </div>

              {/* Milestone Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#51607A] font-medium">
                    Path Milestones ({activePathCompletedCount} of {activePath.steps.length})
                  </span>
                  <span className="font-mono font-semibold text-[#1B1535]">
                    {activePath.totalEstimatedHours}h Track
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#6941F5] to-[#8C62FF] rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(4, activePathPercent)}%` }}
                  />
                </div>
              </div>

              {/* Compact Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-[10px] font-mono uppercase text-[#51607A] block">
                    Tracks
                  </span>
                  <span className="text-lg font-bold font-['Satoshi'] text-[#1B1535]">
                    {enrolledPathIds.length}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-[10px] font-mono uppercase text-[#51607A] block">
                    Lessons
                  </span>
                  <span className="text-lg font-bold font-['Satoshi'] text-[#6941F5]">
                    {completedLessonIds.length}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-[10px] font-mono uppercase text-[#51607A] block">
                    Saved
                  </span>
                  <span className="text-lg font-bold font-['Satoshi'] text-[#10B981]">
                    {savedResourceIds.length}
                  </span>
                </div>
              </div>

              {/* Quick Resume / Library Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                {continueLearningCourse && (
                  <button
                    type="button"
                    onClick={() => setPlayerCourse(continueLearningCourse)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Resume Lesson</span>
                  </button>
                )}
                <Link
                  href="/learning/my-learning"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:text-[#6941F5] transition no-underline"
                >
                  <span>My Library</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03. ACTIVE PATH ROADMAP & CONTINUE LEARNING BENTO ROW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Active Path Stepper */}
        <section className="lg:col-span-7 bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                  <Route className="w-3.5 h-3.5" />
                  <span>Interactive Career Track</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold font-['Satoshi'] text-[#1B1535] mt-0.5 m-0">
                  {activePath.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {quickSwitchPaths.map((path) => {
                  const isCurrent = path.id === activePath.id;
                  return (
                    <button
                      key={path.id}
                      type="button"
                      onClick={() => setActivePathId(path.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                        isCurrent
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                          : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:text-[#1B1535]"
                      }`}
                    >
                      {path.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {previewSteps.map((step) => {
                const isDone = completedModuleIds.includes(step.moduleId);
                return (
                  <button
                    key={step.moduleId}
                    type="button"
                    onClick={() => {
                      toggleCompleteModule(step.moduleId);
                      toast.success(
                        isDone
                          ? `Marked "${step.title}" as in progress`
                          : `Completed "${step.title}"!`
                      );
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      isDone
                        ? "bg-emerald-50/50 border-emerald-200 hover:border-emerald-300"
                        : "bg-[#FAF8FF]/80 border-[#E9E2FF] hover:border-[#6941F5]/50 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition ${
                        isDone
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-white border-[#E9E2FF] text-[#6941F5]"
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : (
                        <span className="text-[10px] font-mono font-bold">
                          0{step.stepNumber}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                          {step.skill}
                        </span>
                        <span className="text-[10px] font-mono text-[#51607A]">
                          • {step.estimatedHours}h
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1B1535] leading-snug m-0">
                        {step.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-3 text-xs">
            <span className="text-[#51607A] truncate">
              Click any module step to log progress &bull; {activePath.steps.length} stages total
            </span>
            <Link
              href={`/learning/paths?path=${encodeURIComponent(activePath.id)}`}
              className="font-bold text-[#6941F5] hover:underline flex items-center gap-1 shrink-0 no-underline"
            >
              <span>Full Path Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Right: Continue Learning Active Course Spotlight */}
        {continueLearningCourse && (
          <section className="lg:col-span-5 bg-[#FAF8FF] rounded-[28px] border border-[#E9E2FF] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider bg-white px-2.5 py-1 rounded-full border border-[#E9E2FF]">
                  <Play className="w-3 h-3 fill-[#6941F5]" />
                  <span>Continue Learning</span>
                </span>
                <span className="text-[11px] font-medium text-[#51607A] truncate">
                  {continueLearningCourse.provider}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-['Satoshi'] text-[#1B1535] leading-snug m-0">
                {continueLearningCourse.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed line-clamp-3 m-0">
                {continueLearningCourse.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E9E2FF] text-[11px] font-mono text-[#1B1535] inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#6941F5]" />
                  {continueLearningCourse.duration}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E9E2FF] text-[11px] font-semibold capitalize text-[#51607A]">
                  {continueLearningCourse.difficulty}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                  Interactive Player
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E9E2FF] flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlayerCourse(continueLearningCourse)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Launch Player</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedCourseModal(continueLearningCourse)}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F0ECFF]/60 border border-[#E9E2FF] text-xs font-bold text-[#1B1535] transition cursor-pointer"
              >
                Syllabus
              </button>
            </div>
          </section>
        )}
      </div>

      {/* ── 04. 8 PRIMARY DOMAIN CATEGORIES GRID ── */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0">
              Explore by Discipline
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] m-0 mt-0.5">
              Browse structured coursework across 8 core engineering &amp; leadership domains.
            </p>
          </div>
          <Link
            href="/learning/categories"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline shrink-0"
          >
            All 8 Disciplines <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRIMARY_DOMAINS.map((dom) => {
            const Icon = dom.icon;
            return (
              <Link
                key={dom.name}
                href={dom.href}
                className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#6941F5] hover:shadow-sm transition-all group flex flex-col justify-between space-y-4 no-underline"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] group-hover:bg-[#6941F5] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#6941F5] bg-[#FAF8FF] border border-[#E9E2FF] px-2.5 py-0.5 rounded-full">
                      {dom.count} Courses
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#1B1535] group-hover:text-[#6941F5] transition m-0">
                      {dom.name}
                    </h3>
                    <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed m-0 mt-1">
                      {dom.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {dom.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-[#51607A] bg-[#FAF8FF] px-2 py-0.5 rounded-md border border-[#E9E2FF]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#6941F5] pt-2 border-t border-[#E9E2FF]/60">
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 05. PREMIER COURSES SHELF WITH INSTANT FILTERING ── */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>100% Free University &amp; Open-Access Programs</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0 mt-0.5">
              Premier Curated Coursework
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SHELF_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setShelfFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  shelfFilter === f.id
                    ? "bg-[#6941F5] border-[#6941F5] text-white shadow-2xs"
                    : "bg-white border-[#E9E2FF] text-[#51607A] hover:border-[#6941F5]/40 hover:text-[#1B1535]"
                }`}
              >
                {f.label}
              </button>
            ))}

            <Link
              href="/learning/courses"
              className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline ml-2"
            >
              All Courses <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => {
              const isSaved = isResourceSaved(course.id);
              const accessLabel = (course.access_type || course.accessType || "free").toLowerCase();
              const isFreeAccess = accessLabel.includes("free") && !accessLabel.includes("audit");

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 hover:border-[#6941F5]/40 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#6941F5] bg-[#F0ECFF] px-2.5 py-0.5 rounded-full truncate">
                        {course.provider}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border shrink-0 ${
                          isFreeAccess
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-[#FAF8FF] text-[#6941F5] border-[#E9E2FF]"
                        }`}
                      >
                        {isFreeAccess ? "100% Free" : "Open Access"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCourseModal(course)}
                      className="text-left w-full bg-transparent border-none p-0 cursor-pointer"
                    >
                      <h3 className="text-base font-bold font-['Satoshi'] text-[#1B1535] group-hover:text-[#6941F5] transition line-clamp-2 m-0">
                        {course.title}
                      </h3>
                    </button>

                    <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed m-0">
                      {course.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#51607A] pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#6941F5]" />{" "}
                        {course.duration}
                      </span>
                      <span className="text-[#CBD5E1]">•</span>
                      <span className="capitalize font-medium text-[#1B1535]">
                        {course.difficulty}
                      </span>
                      {typeof course.rating === "number" && (
                        <>
                          <span className="text-[#CBD5E1]">•</span>
                          <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            {course.rating}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourseModal(course)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#1B1535] hover:text-[#6941F5] bg-[#FAF8FF] border border-[#E9E2FF] transition flex-1 text-center cursor-pointer"
                    >
                      View Syllabus
                    </button>

                    {course.has_first_party_player ? (
                      <button
                        type="button"
                        onClick={() => setPlayerCourse(course)}
                        className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" /> Learn
                      </button>
                    ) : (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 no-underline"
                      >
                        <ExternalLink className="w-3 h-3" /> Enroll
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        toggleSaveResource(course.id);
                        toast.success(
                          isSaved ? "Removed from saved" : "Saved to My Learning!"
                        );
                      }}
                      aria-label={isSaved ? "Remove bookmark" : "Bookmark course"}
                      className={`p-2 rounded-xl border transition cursor-pointer ${
                        isSaved
                          ? "bg-[#6941F5]/10 border-[#6941F5] text-[#6941F5]"
                          : "border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535]"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-[#6941F5]" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
      </section>

      {/* ── 06. SKILL ASSESSMENTS & PORTFOLIO CAPSTONES ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E2FF]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-1 rounded-full border border-[#E9E2FF]">
              Deterministic Proof-of-Skill
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] mt-2 m-0">
              Verify Competencies with Assessments &amp; Capstones
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] mt-1 m-0">
              Scoring 70%+ on skill quizzes or submitting production capstone repositories records verifiable proof directly into your Career DNA passport.
            </p>
          </div>
          <Link
            href="/career/skill-passport"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-bold text-[#6941F5] transition no-underline shrink-0"
          >
            <span>Open Skill Passport</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Topic Quizzes Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider">
                Interactive Quiz &bull; 20 Mins
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#1B1535] m-0">
                Python Core &amp; OOP Architecture
              </h3>
              <p className="text-xs text-[#51607A] m-0">
                Test mastery of generators, context managers, decorators, and typing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveQuizId("quiz-python-core")}
              className="px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Take Assessment</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider">
                Interactive Quiz &bull; 20 Mins
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#1B1535] m-0">
                React 18 &amp; Next.js App Router
              </h3>
              <p className="text-xs text-[#51607A] m-0">
                Validate Server Components, streaming SSR, hooks, and render performance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveQuizId("quiz-react-nextjs")}
              className="px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Take Assessment</span>
            </button>
          </div>
        </div>

        {/* Portfolio Capstones from PROJECT_CATALOG */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProjects.map((proj) => {
            const isSubmitted = completedProjectIds.includes(proj.id);
            return (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 transition space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider">
                      Capstone &bull; {proj.estimatedHours}h
                    </span>
                    {isSubmitted ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Submitted
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold capitalize text-[#51607A] bg-[#FAF8FF] border border-[#E9E2FF] px-2 py-0.5 rounded-full">
                        {proj.difficulty}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-[#1B1535] m-0">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed m-0">
                    {proj.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {proj.skills.slice(0, 3).map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF] px-2 py-0.5 rounded-md"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedProject({
                      id: proj.id,
                      title: proj.title,
                      difficulty: proj.difficulty,
                      estimated_hours: proj.estimatedHours,
                      skills: proj.skills,
                      brief: proj.objective,
                      deliverables: proj.requirements,
                    })
                  }
                  className="w-full py-2.5 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>{isSubmitted ? "Update Submission" : "Submit Project"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 07. COURSE DETAIL MODAL ── */}
      {selectedCourseModal && (
        <div
          data-lenis-prevent="true"
          onClick={() => setSelectedCourseModal(null)}
          className="fixed inset-0 z-50 bg-[#120D2B]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 overscroll-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar font-sans"
          >
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF] gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#6941F5] uppercase tracking-wider bg-[#F0ECFF] px-2.5 py-0.5 rounded-full">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] mt-1.5">
                  {selectedCourseModal.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#51607A] mt-1">
                  {typeof selectedCourseModal.rating === "number" && (
                    <>
                      <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                        {selectedCourseModal.rating}
                      </span>
                      <span>•</span>
                    </>
                  )}
                  <span>{selectedCourseModal.duration}</span>
                  <span>•</span>
                  <span className="capitalize">
                    {selectedCourseModal.difficulty}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseModal(null)}
                aria-label="Close course syllabus"
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#1B1535] font-bold block mb-1">
                  Overview:
                </strong>
                <p className="m-0">{selectedCourseModal.description}</p>
              </div>

              {selectedCourseModal.objectives && (
                <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2">
                  <strong className="text-[#6941F5] font-bold block">
                    What You&apos;ll Learn:
                  </strong>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#51607A] m-0">
                    {selectedCourseModal.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:border-[#6941F5] transition flex items-center gap-1.5 cursor-pointer"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6941F5] text-[#6941F5]"
                      : ""
                  }`}
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id)
                    ? "Saved"
                    : "Save Course"}
                </span>
              </button>

              <div className="flex items-center gap-2">
                {selectedCourseModal.has_first_party_player && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerCourse(selectedCourseModal);
                      setSelectedCourseModal(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Launch Player
                  </button>
                )}

                <a
                  href={selectedCourseModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 no-underline"
                >
                  <span>Open on Provider Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 08. MODALS INTEGRATION ── */}
      {playerCourse && (
        <CoursePlayerModal
          course={playerCourse}
          onClose={() => setPlayerCourse(null)}
        />
      )}

      {activeQuizId && (
        <AssessmentQuizModal
          quizId={activeQuizId}
          onClose={() => setActiveQuizId(null)}
        />
      )}

      {selectedProject && (
        <ProjectSubmissionModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default ExploreLearningWorkspace;
