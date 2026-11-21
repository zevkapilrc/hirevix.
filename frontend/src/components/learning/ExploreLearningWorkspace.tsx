"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  Sparkles,
  Award,
  Zap,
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
import { CoursePlayerModal } from "./CoursePlayerModal";
import { AssessmentQuizModal } from "./AssessmentQuizModal";
import { ProjectSubmissionModal } from "./ProjectSubmissionModal";

const PRIMARY_DOMAINS = [
  {
    name: "Programming & Software Engineering",
    icon: Terminal,
    desc: "Python, Java, C++, Go, Rust & System Design",
    count: 18,
    href: "/learning/courses?category=Programming%20%26%20Software%20Engineering",
  },
  {
    name: "Artificial Intelligence & Machine Learning",
    icon: Cpu,
    desc: "Neural Networks, GenAI, LLMs, RAG & Agents",
    count: 18,
    href: "/learning/courses?category=Artificial%20Intelligence%20%26%20Machine%20Learning",
  },
  {
    name: "Data Science & Analytics",
    icon: Database,
    desc: "PostgreSQL, Pandas, Power BI & Data Engineering",
    count: 17,
    href: "/learning/courses?category=Data%20Science%20%26%20Analytics",
  },
  {
    name: "Web & Mobile Development",
    icon: Code2,
    desc: "React, Next.js, TypeScript, Flutter & Node.js",
    count: 17,
    href: "/learning/courses?category=Web%20%26%20Mobile%20Development",
  },
  {
    name: "Cloud Computing & DevOps",
    icon: Server,
    desc: "AWS, Azure, Docker, Kubernetes & Terraform",
    count: 15,
    href: "/learning/courses?category=Cloud%20Computing%20%26%20DevOps",
  },
  {
    name: "Cybersecurity & Networks",
    icon: Shield,
    desc: "OWASP Top 10, AppSec, Wireshark & PenTesting",
    count: 15,
    href: "/learning/courses?category=Cybersecurity%20%26%20Networks",
  },
  {
    name: "UI/UX Design & Product",
    icon: Compass,
    desc: "Figma Auto Layout, Design Systems & Usability",
    count: 11,
    href: "/learning/courses?category=UI%2FUX%20Design%20%26%20Product",
  },
  {
    name: "Business, Management & Professional Skills",
    icon: GraduationCap,
    desc: "Agile, Scrum, Tech Writing & Negotiations",
    count: 14,
    href: "/learning/courses?category=Business%2C%20Management%20%26%20Professional%20Skills",
  },
];

export function ExploreLearningWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  const {
    activePathId,
    setActivePathId,
    enrolledPathIds,
    completedModuleIds,
    completedLessonIds,
    savedResourceIds,
    toggleSaveResource,
    isResourceSaved,
  } = useLearningStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState<LearningResource[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);

  // Active Modals
  const [selectedCourseModal, setSelectedCourseModal] =
    useState<LearningResource | null>(null);
  const [playerCourse, setPlayerCourse] = useState<LearningResource | null>(
    null
  );
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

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

  // Use API courses or fallback
  const courseCatalog = useMemo(() => {
    return courses.length > 0 ? courses : CURATED_FREE_RESOURCES;
  }, [courses]);

  // Active Enrolled Path
  const activePath = useMemo(() => {
    return (
      CAREER_LEARNING_PATHS.find((p) => p.id === activePathId) ||
      CAREER_LEARNING_PATHS[0]
    );
  }, [activePathId]);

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
          r.skills.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [searchQuery, courseCatalog]);

  // Featured World-Class Free Courses
  const featuredFreeCourses = useMemo(() => {
    return courseCatalog
      .filter(
        (c) =>
          (c.access_type || c.accessType || "").toLowerCase().includes("free") &&
          !(c.access_type || c.accessType || "").toLowerCase().includes("audit")
      )
      .slice(0, 6);
  }, [courseCatalog]);

  // Featured Capstone Projects
  const featuredProjects = useMemo(() => {
    return PROJECT_CATALOG.slice(0, 3);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. NAVIGATION HUB ── */}
      <LearningHubNav activeTab="explore" targetRole={targetRole} />

      {/* ── 02. LEARNING DISCOVERY HERO ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs space-y-6 relative overflow-hidden">
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF] inline-block">
              Verified Technical Education & Career Paths
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0">
              Learn Skills. Build Expertise. Move Forward.
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-[#51607A] leading-relaxed m-0">
              Explore 125+ authentic courses across 8 domains from Harvard, MIT, Google, Microsoft, and DeepLearning.AI. Structured roadmaps, distraction-free player, and verified skill proofs.
            </p>
          </div>

          {/* Global Search Bar */}
          <div className="relative max-w-2xl">
            <div className="relative">
              <Search className="w-4 h-4 text-[#51607A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search across 125+ courses, skills, or certifications (e.g. PyTorch, Next.js, Docker, Harvard)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl text-[#1B1535] placeholder-[#51607A]/60 focus:outline-none focus:bg-white focus:border-[#6941F5] transition"
              />
            </div>

            {/* Instant Search Dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E9E2FF] shadow-xl p-2 z-30 space-y-1">
                {searchResults.map((res) => (
                  <button
                    key={res.id}
                    onClick={() => {
                      setSelectedCourseModal(res);
                      setSearchQuery("");
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[#FAF8FF] flex items-center justify-between text-left transition"
                  >
                    <div className="min-w-0 pr-2">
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
              </div>
            )}
          </div>

          {/* Quick Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-[#51607A] font-semibold text-[11px]">Popular:</span>
            <Link
              href="/learning/courses?category=Artificial%20Intelligence%20%26%20Machine%20Learning"
              className="px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs"
            >
              Generative AI & LLMs
            </Link>
            <Link
              href="/learning/courses?category=Web%20%26%20Mobile%20Development"
              className="px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs"
            >
              Next.js & React 18
            </Link>
            <Link
              href="/learning/courses?category=Cloud%20Computing%20%26%20DevOps"
              className="px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#1B1535] hover:border-[#6941F5] hover:text-[#6941F5] transition no-underline font-medium text-xs"
            >
              Docker & Kubernetes
            </Link>
            <Link
              href="/learning/courses?access_type=free"
              className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition no-underline font-bold text-xs"
            >
              100% Free Courses
            </Link>
          </div>
        </div>
      </div>

      {/* ── 03. CONTINUE LEARNING SPOTLIGHT BAR ── */}
      {continueLearningCourse && (
        <div className="bg-[#FAF8FF] rounded-[24px] border border-[#E9E2FF] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6941F5] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Play className="w-5 h-5 fill-white" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider bg-white px-2 py-0.5 rounded border border-[#E9E2FF]">
                  In Progress
                </span>
                <span className="text-xs text-[#51607A]">
                  {continueLearningCourse.provider}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold font-['Satoshi'] text-[#1B1535] m-0">
                {continueLearningCourse.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setPlayerCourse(continueLearningCourse)}
              className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Resume Lesson
            </button>
          </div>
        </div>
      )}

      {/* ── 04. 8 PRIMARY DOMAIN CATEGORIES GRID ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0">
              Explore by Discipline
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] m-0 mt-0.5">
              Browse structured courses across 8 core engineering & leadership domains.
            </p>
          </div>
          <Link
            href="/learning/categories"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
          >
            All Disciplines <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRIMARY_DOMAINS.map((dom, idx) => {
            const Icon = dom.icon;
            return (
              <Link
                key={idx}
                href={dom.href}
                className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#6941F5] hover:shadow-sm transition-all group flex flex-col justify-between space-y-3 no-underline"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#6941F5] bg-[#6941F5]/10 px-2 py-0.5 rounded-md">
                      {dom.count} Courses
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1B1535] group-hover:text-[#6941F5] transition m-0">
                    {dom.name}
                  </h3>
                  <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed m-0">
                    {dom.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-[#6941F5] pt-1">
                  <span>Explore Courses</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── 05. WORLD-CLASS 100% FREE LEARNING SHELF ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>100% Free World-Class Education</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] tracking-tight m-0 mt-0.5">
              Premier University & Open-Access Programs
            </h2>
          </div>
          <Link
            href="/learning/courses?access_type=free"
            className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
          >
            View All Free Courses <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredFreeCourses.map((course) => {
            const isSaved = isResourceSaved(course.id);

            return (
              <div
                key={course.id}
                className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#6941F5] bg-[#6941F5]/10 px-2.5 py-0.5 rounded-full truncate">
                      {course.provider}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      100% Free
                    </span>
                  </div>

                  <h3
                    onClick={() => setSelectedCourseModal(course)}
                    className="text-base font-bold font-['Satoshi'] text-[#1B1535] group-hover:text-[#6941F5] transition cursor-pointer line-clamp-2"
                  >
                    {course.title}
                  </h3>

                  <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-[#51607A] pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#6941F5]" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                      {course.rating || 4.9}
                    </span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCourseModal(course)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#1B1535] hover:text-[#6941F5] bg-[#FAF8FF] border border-[#E9E2FF] transition flex-1 text-center"
                  >
                    View Syllabus
                  </button>

                  {course.has_first_party_player ? (
                    <button
                      onClick={() => setPlayerCourse(course)}
                      className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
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
                    onClick={() => {
                      toggleSaveResource(course.id);
                      toast.success(
                        isSaved ? "Removed from saved" : "Saved to My Learning!"
                      );
                    }}
                    className={`p-2 rounded-xl border transition ${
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
      </div>

      {/* ── 06. SKILL ASSESSMENTS & CAPSTONES SHELF ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded border border-[#E9E2FF]">
              Deterministic Proof-of-Skill
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] mt-1">
              Verify Competencies with Assessments & Projects
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A]">
              Passing assessments (70%+) or submitting capstone repos directly logs verified evidence into your Career DNA passport.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider">
                Interactive Quiz • 20 Mins
              </span>
              <h3 className="text-sm font-bold text-[#1B1535]">
                Python Core & OOP Architecture
              </h3>
              <p className="text-xs text-[#51607A]">
                Test your mastery of generators, context managers, and memory decorators.
              </p>
            </div>
            <button
              onClick={() => setActiveQuizId("quiz-python-core")}
              className="w-full py-2 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5" /> Take Assessment
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider">
                Interactive Quiz • 20 Mins
              </span>
              <h3 className="text-sm font-bold text-[#1B1535]">
                React 18 & Next.js App Router
              </h3>
              <p className="text-xs text-[#51607A]">
                Validate Server Components, Server Actions, and rendering optimization.
              </p>
            </div>
            <button
              onClick={() => setActiveQuizId("quiz-react-nextjs")}
              className="w-full py-2 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5" /> Take Assessment
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider">
                Capstone Project • Portfolio
              </span>
              <h3 className="text-sm font-bold text-[#1B1535]">
                Enterprise Multimodal RAG Agent
              </h3>
              <p className="text-xs text-[#51607A]">
                Build a production RAG system with ChromaDB, hybrid search, and citation rubrics.
              </p>
            </div>
            <button
              onClick={() =>
                setSelectedProject({
                  id: "proj-rag-multimodal-agent",
                  title: "Enterprise Multimodal RAG & Knowledge Agent",
                  brief:
                    "Design and build an enterprise document retrieval-augmented generation (RAG) assistant that indexes complex technical PDFs, extracts architectural diagrams, stores chunk embeddings in ChromaDB, and performs conversational QA with source attribution.",
                  deliverables: [
                    "FastAPI backend with /ingest and /query endpoints",
                    "Semantic chunking strategy with metadata preservation",
                    "Hybrid retrieval combining dense vector search and BM25",
                  ],
                })
              }
              className="w-full py-2 rounded-xl bg-[#1B1535] hover:bg-black text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <FolderGit2 className="w-3.5 h-3.5" /> Submit Project
            </button>
          </div>
        </div>
      </div>

      {/* ── 07. COURSE DETAIL MODAL ── */}
      {selectedCourseModal && (
        <div className="fixed inset-0 z-50 bg-[#120D2B]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-[28px] border border-[#E9E2FF] max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar font-sans">
            <div className="flex items-start justify-between pb-4 border-b border-[#E9E2FF] gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#6941F5] uppercase tracking-wider bg-[#6941F5]/10 px-2.5 py-0.5 rounded-full">
                  {selectedCourseModal.provider}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-['Satoshi'] text-[#1B1535] mt-1.5">
                  {selectedCourseModal.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#51607A] mt-1">
                  <span className="flex items-center gap-1 font-semibold text-[#1B1535]">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{" "}
                    {selectedCourseModal.rating || 4.9}
                  </span>
                  <span>•</span>
                  <span>{selectedCourseModal.duration}</span>
                  <span>•</span>
                  <span className="capitalize">{selectedCourseModal.difficulty}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCourseModal(null)}
                className="p-2 rounded-xl border border-[#E9E2FF] text-[#51607A] hover:text-[#1B1535] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#51607A] leading-relaxed">
              <div>
                <strong className="text-[#1B1535] font-bold block mb-1">
                  Overview:
                </strong>
                <p>{selectedCourseModal.description}</p>
              </div>

              {selectedCourseModal.objectives && (
                <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2">
                  <strong className="text-[#6941F5] font-bold block">
                    What You'll Learn:
                  </strong>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#51607A]">
                    {selectedCourseModal.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  toggleSaveResource(selectedCourseModal.id);
                  toast.success(
                    isResourceSaved(selectedCourseModal.id)
                      ? "Removed from saved"
                      : "Saved to My Learning!"
                  );
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:border-[#6941F5] transition flex items-center gap-1.5"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isResourceSaved(selectedCourseModal.id)
                      ? "fill-[#6941F5] text-[#6941F5]"
                      : ""
                  }`}
                />
                <span>
                  {isResourceSaved(selectedCourseModal.id) ? "Saved" : "Save Course"}
                </span>
              </button>

              <div className="flex items-center gap-2">
                {selectedCourseModal.has_first_party_player && (
                  <button
                    onClick={() => {
                      setPlayerCourse(selectedCourseModal);
                      setSelectedCourseModal(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5835D4] text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5"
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
