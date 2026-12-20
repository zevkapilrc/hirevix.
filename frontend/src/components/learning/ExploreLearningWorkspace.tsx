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
import { useCareerOSStore } from "@/src/store/useCareerOSStore";
import { LearningResource } from "@/src/modules/learning/types";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";
import { LearningHubNav } from "./LearningHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { EcosystemConnectStrip } from "@/src/components/shared/EcosystemConnectStrip";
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
  const careerOSContext = useCareerOSStore((s) => s.context);
  const refreshCareerOS = useCareerOSStore((s) => s.refreshContext);

  const rawRole =
    careerOSContext?.identity?.target_role ||
    profile.targetRoles?.[0] ||
    profile.currentRole;
  const targetRole =
    rawRole && rawRole !== "Candidate" ? rawRole : "AI Systems Engineer";

  const {
    activePathId,
    roadmapStatus,
    setActivePathId,
    setRoadmapStatus,
    loggedHours,
    logLearningHours,
    hydrateFromBackend,
    enrolledPathIds,
    completedModuleIds,
    toggleCompleteModule,
    completedLessonIds,
    completedProjectIds,
    savedResourceIds,
    toggleSaveResource,
    isResourceSaved,
  } = useLearningStore();

  useEffect(() => {
    refreshCareerOS().then((ctx) => {
      if (ctx?.learning_summary) {
        hydrateFromBackend(ctx.learning_summary);
      }
    });
  }, [refreshCareerOS, hydrateFromBackend]);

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
    fetch("/api/learning/courses?limit=200")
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

  // Quick switchable career paths prioritizing user's CareerOS recommended path first
  const quickSwitchPaths = useMemo(() => {
    const recId = careerOSContext?.cross_page_loop?.recommended_learning_path_id;
    if (!recId) return CAREER_LEARNING_PATHS.slice(0, 4);
    const prioritized = [...CAREER_LEARNING_PATHS].sort((a, b) =>
      a.id === recId ? -1 : b.id === recId ? 1 : 0
    );
    return prioritized.slice(0, 4);
  }, [careerOSContext?.cross_page_loop?.recommended_learning_path_id]);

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

      {/* ── 02. COMPACT LEARNING HEADER & PERSONAL PROGRESS ── */}
      <section className="relative isolate z-20 overflow-hidden bg-surface rounded-[24px] border border-line p-6 sm:p-8 shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Headline, Search & Quick Domain Tags */}
          <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-[11px] font-mono font-semibold uppercase tracking-wider">
                <span>
                  Verified Curriculum · {courseCatalog.length}+ Curated Resources
                </span>
              </div>

              {(careerOSContext?.cross_page_loop?.priority_learning_skills?.length || 0) > 0 && (
                <div className="rounded-xl bg-[#FEF8D4]/70 border border-[#E6E1EC] p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono font-bold text-[#49376F] uppercase">
                    <span>Closed-Loop Skill Priorities (From Career Gaps &amp; Interview Weaknesses)</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const next = roadmapStatus === "paused" ? "active" : "paused";
                          setRoadmapStatus(next);
                          toast.success(next === "paused" ? "Roadmap paused" : "Roadmap resumed");
                        }}
                        className="px-2 py-0.5 rounded bg-white border border-[#E6E1EC] text-[#28252D] cursor-pointer"
                      >
                        {roadmapStatus === "paused" ? "Resume Roadmap" : "Pause Roadmap"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          logLearningHours(1);
                          toast.success(`Logged +1h study time (${loggedHours + 1}h total)`);
                        }}
                        className="px-2 py-0.5 rounded bg-[#5F4A8B] text-white cursor-pointer"
                      >
                        +1h Studied ({loggedHours}h)
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {careerOSContext!.cross_page_loop.priority_learning_skills.map((sk) => (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => {
                          setSearchQuery(sk);
                          setSearchOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#28252D] cursor-pointer"
                      >
                        Close Gap: {sk} →
                      </button>
                    ))}
                  </div>
                </div>
              )}

            <div className="space-y-2">
              <h1 className="type-page-heading text-2xl sm:text-3xl font-bold font-heading text-ink-950 tracking-tight leading-[1.12] m-0">
                Learn Skills. Build Expertise. Move Forward.
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0 max-w-2xl">
                Curated coursework from Harvard, MIT, Google, and DeepLearning.AI, paired with sequential role roadmaps, skill quizzes, and portfolio capstones for{" "}
                <strong className="text-ink-950 font-semibold">{targetRole}</strong>.
              </p>
            </div>

            {/* Search Bar with Instant Autocomplete */}
            <div ref={searchContainerRef} className="relative max-w-2xl">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-ink-400 absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search courses, frameworks, or providers (e.g. PyTorch, Next.js, SQL, Harvard)..."
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  className="w-full pl-11 pr-10 py-3.5 text-xs sm:text-sm bg-surface border border-line rounded-xl text-ink-950 placeholder-ink-400 focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15 shadow-2xs transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    aria-label="Clear course search"
                    className="absolute right-3 p-1 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Search Dropdown */}
              {searchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-xl p-2 z-30 space-y-1">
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
                          className="w-full p-2.5 rounded-xl hover:bg-[#F7F5F2] flex items-center justify-between text-left transition cursor-pointer"
                        >
                          <div className="min-w-0 pr-3">
                            <span className="text-[10px] font-bold text-[#5F4A8B] uppercase tracking-wider block">
                              {res.provider}
                            </span>
                            <p className="text-xs font-bold text-[#28252D] truncate m-0">
                              {res.title}
                            </p>
                          </div>
                          <span className="text-[10px] font-mono text-[#575163] shrink-0">
                            {res.duration}
                          </span>
                        </button>
                      ))}
                      <div className="pt-1 mt-1 border-t border-[#E6E1EC]">
                        <Link
                          href={`/learning/courses?search=${encodeURIComponent(
                            searchQuery.trim()
                          )}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-[#5F4A8B] hover:bg-[#F7F5F2] no-underline"
                        >
                          <span>
                            View all matches for &ldquo;{searchQuery.trim()}&rdquo;
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center text-xs text-[#575163]">
                      No instant matches found.{" "}
                      <Link
                        href={`/learning/courses?search=${encodeURIComponent(
                          searchQuery.trim()
                        )}`}
                        className="text-[#5F4A8B] font-bold hover:underline"
                      >
                        Search full catalog &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Popular Quick Links (Multicolor Domain Chips) */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#575163] font-semibold text-[11px]">
                Popular:
              </span>
              <Link
                href="/learning/courses?category=Artificial%20Intelligence%20%26%20Machine%20Learning"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white transition no-underline font-semibold text-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                Generative AI &amp; LLMs
              </Link>
              <Link
                href="/learning/courses?category=Web%20%26%20Mobile%20Development"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition no-underline font-semibold text-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                Next.js &amp; React 18
              </Link>
              <Link
                href="/learning/courses?category=Cloud%20Computing%20%26%20DevOps"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] hover:bg-[#D97706] hover:text-white transition no-underline font-semibold text-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                Docker &amp; Kubernetes
              </Link>
              <Link
                href="/learning/courses?access_type=free"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F5F2] border border-[#D9CEE6] text-[#5F4A8B] hover:bg-[#5F4A8B] hover:text-white transition no-underline font-bold text-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                100% Free Courses
              </Link>
            </div>
          </div>

          {/* Right Column: Personal Learning Pulse Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF]/95  rounded-2xl border border-[#E6E1EC] p-5 sm:p-6 shadow-[0_12px_36px_rgba(23,20,63,0.06)] space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] block">
                    Your Learning Pulse
                  </span>
                  <h2 className="text-base sm:text-lg font-bold font-display text-[#28252D] mt-0.5 m-0">
                    {activePath.title}
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-mono text-xs font-bold shrink-0">
                  {activePathPercent}%
                </span>
              </div>

              {/* Milestone Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#575163] font-medium">
                    Path Milestones ({activePathCompletedCount} of {activePath.steps.length})
                  </span>
                  <span className="font-mono font-semibold text-[#28252D]">
                    {activePath.totalEstimatedHours}h Track
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden">
                  <div
                    className="h-full bg-[#5F4A8B] rounded-full transition-all duration-500"
                    style={{ width: `${activePathPercent > 0 ? Math.max(4, activePathPercent) : 0}%` }}
                  />
                </div>
              </div>

              {/* Compact Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE]">
                  <span className="text-[10px] font-mono uppercase text-[#4F46E5] block">
                    Tracks
                  </span>
                  <span className="type-dashboard-number text-lg font-bold text-[#28252D]">
                    {enrolledPathIds.length}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#F7F5F2] border border-[#D9CEE6]">
                  <span className="text-[10px] font-mono uppercase text-[#5F4A8B] block">
                    Lessons
                  </span>
                  <span className="type-dashboard-number text-lg font-bold text-[#5F4A8B]">
                    {completedLessonIds.length}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A]">
                  <span className="text-[10px] font-mono uppercase text-[#D97706] block">
                    Saved
                  </span>
                  <span className="type-dashboard-number text-lg font-bold text-[#D97706]">
                    {savedResourceIds.length}
                  </span>
                </div>
              </div>

              {/* Quick Start / Library Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                {continueLearningCourse && (
                  <button
                    type="button"
                    onClick={() => setPlayerCourse(continueLearningCourse)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-semibold transition cursor-pointer border-none shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>{completedLessonIds.length > 0 ? "Resume Lesson" : "Start Learning"}</span>
                  </button>
                )}
                <Link
                  href="/learning/my-learning"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-bold text-[#28252D] hover:text-[#5F4A8B] transition no-underline"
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
        <section className="lg:col-span-7 bg-hirevix-dotted-soft rounded-[28px] border border-[#E6E1EC] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                  <Route className="w-3.5 h-3.5" />
                  <span>Interactive Career Track</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold font-display text-[#28252D] mt-0.5 m-0">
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
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-2xs"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:text-[#28252D]"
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
                        ? "bg-emerald-50/50 border-[#CBE3D6] hover:border-[#CBE3D6]"
                        : "bg-[#FFFFFF]/80 border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:bg-[#F7F5F2]"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition ${
                        isDone
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-[#FFFFFF] border-[#E6E1EC] text-[#5F4A8B]"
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
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                          {step.skill}
                        </span>
                        <span className="text-[10px] font-mono text-[#575163]">
                          • {step.estimatedHours}h
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#28252D] leading-snug m-0">
                        {step.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-3 text-xs">
            <span className="text-[#575163] truncate">
              Click any module step to log progress &bull; {activePath.steps.length} stages total
            </span>
            <Link
              href={`/learning/paths?path=${encodeURIComponent(activePath.id)}`}
              className="font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 shrink-0 no-underline"
            >
              <span>Full Path Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Right: Continue Learning Active Course Spotlight */}
        {continueLearningCourse && (
          <section className="lg:col-span-5 bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#E6E1EC]">
                  <Play className="w-3 h-3 fill-[#5F4A8B]" />
                  <span>Continue Learning</span>
                </span>
                <span className="text-[11px] font-medium text-[#575163] truncate">
                  {continueLearningCourse.provider}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-display text-[#28252D] leading-snug m-0">
                {continueLearningCourse.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#575163] leading-relaxed line-clamp-3 m-0">
                {continueLearningCourse.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-mono text-[#28252D] inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#5F4A8B]" />
                  {continueLearningCourse.duration}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-semibold capitalize text-[#575163]">
                  {continueLearningCourse.difficulty}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#ECF5F0] border border-[#CBE3D6] text-[11px] font-bold text-[#287A55]">
                  Interactive Player
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E1EC] flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlayerCourse(continueLearningCourse)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Launch Player</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedCourseModal(continueLearningCourse)}
                className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0]/60 border border-[#E6E1EC] text-xs font-bold text-[#28252D] transition cursor-pointer"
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
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] tracking-tight m-0">
              Explore by Discipline
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] m-0 mt-0.5">
              Browse structured coursework across 8 core engineering &amp; leadership domains.
            </p>
          </div>
          <Link
            href="/learning/categories"
            className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 no-underline shrink-0"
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
                className="p-5 rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] hover:shadow-sm transition-all group flex flex-col justify-between space-y-4 no-underline"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#5F4A8B] group-hover:bg-[#392A59] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#5F4A8B] bg-[#FFFFFF] border border-[#E6E1EC] px-2.5 py-0.5 rounded-full">
                      {dom.count} Courses
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition m-0">
                      {dom.name}
                    </h3>
                    <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed m-0 mt-1">
                      {dom.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {dom.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-[#575163] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#E6E1EC]/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#5F4A8B] pt-2 border-t border-[#E6E1EC]/60">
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
            <div className="flex items-center gap-2 text-xs font-semibold text-[#287A55]">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>100% Free University &amp; Open-Access Programs</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] tracking-tight m-0 mt-0.5">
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
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white shadow-2xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#4B4666] hover:border-[#5F4A8B]/45 hover:text-[#28252D]"
                }`}
              >
                {f.label}
              </button>
            ))}

            <Link
              href="/learning/courses"
              className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1 no-underline ml-2"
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
                  className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] p-6 hover:border-[#5F4A8B]/40 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full truncate">
                        {course.provider}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border shrink-0 ${
                          isFreeAccess
                            ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                            : "bg-[#FFFFFF] text-[#5F4A8B] border-[#E6E1EC]"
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
                      <h3 className="text-base font-bold font-display text-[#28252D] group-hover:text-[#5F4A8B] transition line-clamp-2 m-0">
                        {course.title}
                      </h3>
                    </button>

                    <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed m-0">
                      {course.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#575163] pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#5F4A8B]" />{" "}
                        {course.duration}
                      </span>
                      <span className="text-[#CBD5E1]">•</span>
                      <span className="capitalize font-medium text-[#28252D]">
                        {course.difficulty}
                      </span>
                      {typeof course.rating === "number" && (
                        <>
                          <span className="text-[#CBD5E1]">•</span>
                          <span className="flex items-center gap-1 font-semibold text-[#28252D]">
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            {course.rating}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourseModal(course)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#28252D] hover:text-[#5F4A8B] bg-[#FFFFFF] border border-[#E6E1EC] transition flex-1 text-center cursor-pointer"
                    >
                      View Syllabus
                    </button>

                    {course.has_first_party_player ? (
                      <button
                        type="button"
                        onClick={() => setPlayerCourse(course)}
                        className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" /> Learn
                      </button>
                    ) : (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 no-underline"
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
                          ? "bg-[#5F4A8B]/10 border-[#5F4A8B] text-[#5F4A8B]"
                          : "border-[#E6E1EC] text-[#575163] hover:text-[#28252D]"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-[#5F4A8B]" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
      </section>

      {/* ── 06. SKILL ASSESSMENTS & PORTFOLIO CAPSTONES ── */}
      <section className="bg-hirevix-dotted rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] px-2.5 py-1 rounded-full border border-[#E6E1EC]">
              Deterministic Proof-of-Skill
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] mt-2 m-0">
              Verify Competencies with Assessments &amp; Capstones
            </h2>
            <p className="text-xs sm:text-sm text-[#575163] mt-1 m-0">
              Scoring 70%+ on skill quizzes or submitting production capstone repositories records verifiable proof directly into your Career DNA passport.
            </p>
          </div>
          <Link
            href="/career/skill-passport"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-bold text-[#5F4A8B] transition no-underline shrink-0"
          >
            <span>Open Skill Passport</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Topic Quizzes Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider">
                Interactive Quiz &bull; 20 Mins
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#28252D] m-0">
                Python Core &amp; OOP Architecture
              </h3>
              <p className="text-xs text-[#575163] m-0">
                Test mastery of generators, context managers, decorators, and typing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveQuizId("quiz-python-core")}
              className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Take Assessment</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider">
                Interactive Quiz &bull; 20 Mins
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#28252D] m-0">
                React 18 &amp; Next.js App Router
              </h3>
              <p className="text-xs text-[#575163] m-0">
                Validate Server Components, streaming SSR, hooks, and render performance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveQuizId("quiz-react-nextjs")}
              className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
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
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 transition space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider">
                      Capstone &bull; {proj.estimatedHours}h
                    </span>
                    {isSubmitted ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#287A55] bg-[#ECF5F0] border border-[#CBE3D6] px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Submitted
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold capitalize text-[#575163] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded-full">
                        {proj.difficulty}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-[#28252D] m-0">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed m-0">
                    {proj.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {proj.skills.slice(0, 3).map((sk) => (
                      <span
                        key={sk}
                        className="text-[10px] font-mono bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] px-2 py-0.5 rounded-md"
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
                  className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#000000]/80  flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 overscroll-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar font-sans"
          >
            <div className="flex items-start justify-between pb-4 border-b border-[#E6E1EC] gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider bg-[#E8DFF0] px-2.5 py-0.5 rounded-full">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-[#28252D] mt-1.5">
                  {selectedCourseModal.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#575163] mt-1">
                  {typeof selectedCourseModal.rating === "number" && (
                    <>
                      <span className="flex items-center gap-1 font-semibold text-[#28252D]">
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
                  <span>•</span>
                  <span className="px-2 py-0.5 rounded bg-[#FEF8D4] text-[#49376F] font-semibold">
                    {selectedCourseModal.has_first_party_player
                      ? "Built-in Study Guide"
                      : `External Provider · ${selectedCourseModal.accessType || selectedCourseModal.access_type || "Free Resource"}`}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseModal(null)}
                aria-label="Close course syllabus"
                className="p-2 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#575163] leading-relaxed">
              <div>
                <strong className="text-[#28252D] font-bold block mb-1">
                  Overview:
                </strong>
                <p className="m-0">{selectedCourseModal.description}</p>
              </div>

              {selectedCourseModal.objectives && (
                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <strong className="text-[#5F4A8B] font-bold block">
                    What You&apos;ll Learn:
                  </strong>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#575163] m-0">
                    {selectedCourseModal.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-3">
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
                className="px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#28252D] hover:border-[#5F4A8B] transition flex items-center gap-1.5 cursor-pointer"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#5F4A8B] text-[#5F4A8B]"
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
                    className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" /> Launch Player
                  </button>
                )}

                <a
                  href={selectedCourseModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5 no-underline"
                >
                  <span>Open on Provider Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connected Career Ecosystem */}
      <EcosystemConnectStrip current="learning" targetRole={activePath.title} />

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
