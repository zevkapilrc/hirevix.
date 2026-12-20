"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  Bookmark,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  BookOpen,
  Clock,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  Loader2,
  RotateCcw,
} from "lucide-react";
import toast from "react-hot-toast";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
import { fetchOnlineInterviewQuestions } from "@/src/modules/interview/services/onlineQuestionService";
import { InterviewQuestion } from "@/src/modules/interview/types";

// Offline fallback curated questions (used only if backend returns empty)
const FALLBACK_QUESTIONS: InterviewQuestion[] = [
  ...INTERVIEW_QUESTIONS_CATALOG,
  {
    id: "q-sql-window-functions",
    title: "SQL Window Functions: ROW_NUMBER() vs RANK() vs DENSE_RANK()",
    category: "Technical",
    topic: "Databases & Analytics",
    difficulty: "Medium",
    estimatedMinutes: 20,
    companyTags: ["Meta", "Uber", "Amazon", "Snowflake"],
    roleTags: ["Data Engineer", "Backend Engineer", "Full Stack"],
    whyAsked:
      "Examines deep analytical query ability without relying on expensive self-joins and subqueries.",
    expectedSkills: ["Windowing Semantics", "Partitioning & Ordering", "Ties Handling"],
    hints: [
      "Think about how each function handles identical values in the ORDER BY clause.",
      "ROW_NUMBER assigns strictly unique incrementing integers.",
      "RANK leaves gaps after ties; DENSE_RANK does not leave gaps.",
    ],
    approach:
      "Use `OVER (PARTITION BY department_id ORDER BY salary DESC)`. Contrast: ROW_NUMBER() produces [1, 2, 3, 4], RANK() produces [1, 2, 2, 4], and DENSE_RANK() produces [1, 2, 2, 3].",
    timeComplexity: "O(n log n) sorting pass per partition",
    spaceComplexity: "O(n) buffer memory",
    codeSnippet: `SELECT employee_id, department_id, salary,
       DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) as rank
FROM employees;`,
    isSolved: false,
  },
  {
    id: "q-docker-kubernetes-pods",
    title: "Container Lifecycle & Pod Eviction Under Memory Pressure",
    category: "Technical",
    topic: "Containers & Orchestration",
    difficulty: "Hard",
    estimatedMinutes: 30,
    companyTags: ["Google", "Netflix", "Datadog", "AWS"],
    roleTags: ["DevOps Engineer", "Backend Systems Engineer", "SRE"],
    whyAsked:
      "Tests understanding of Linux cgroups, OOM killer signals (SIGKILL vs SIGTERM), and Kubernetes QoS classes.",
    expectedSkills: ["Linux cgroups", "SIGTERM / SIGKILL handling", "Kubernetes QoS Classes"],
    hints: [
      "When a container exceeds its memory limit, the Linux kernel invokes the OOM killer (Exit Code 137).",
      "Pods with Guaranteed QoS are evicted last; BestEffort pods are evicted first.",
    ],
    approach:
      "1. cgroup memory controller enforces hard limit; 2. Kernel fires SIGKILL; 3. Kubelet eviction manager ranks pods by priority and usage over request; 4. Set application heap limits below container memory limits.",
    isSolved: false,
  },
  {
    id: "q-python-gil-concurrency",
    title: "Python GIL Internals & CPU-bound vs I/O-bound Concurrency",
    category: "Programming & OOP",
    topic: "Python Internals",
    difficulty: "Medium",
    estimatedMinutes: 20,
    companyTags: ["Meta", "OpenAI", "Databricks", "Stripe"],
    roleTags: ["AI Engineer", "Backend Engineer", "Software Engineer"],
    whyAsked:
      "Tests understanding of CPython's memory management, reference counting thread-safety, and multiprocessing vs asyncio trade-offs.",
    expectedSkills: ["CPython GIL", "Multiprocessing vs Asyncio", "No-GIL PEP 703"],
    hints: [
      "CPython requires GIL because its memory manager is not thread-safe with reference counts.",
      "I/O-bound tasks release the GIL during syscalls; CPU-bound tasks need multiprocessing.",
    ],
    approach:
      "1. GIL protects PyObject reference counts; 2. I/O syscalls release the GIL; 3. CPU-bound threads hit lock contention; 4. Use ProcessPoolExecutor or free-threaded Python 3.13.",
    isSolved: false,
  },
  {
    id: "q-genai-rag-chunking-eval",
    title: "Production RAG Architecture: Chunking Strategies & Embedding Drift Mitigation",
    category: "AI & GenAI",
    topic: "Retrieval-Augmented Generation",
    difficulty: "Hard",
    estimatedMinutes: 30,
    companyTags: ["OpenAI", "Anthropic", "Google", "Scale AI"],
    roleTags: ["AI Engineer", "ML Engineer", "Data Scientist"],
    whyAsked:
      "Evaluates ability to design production-grade RAG systems beyond naive prototypes.",
    expectedSkills: ["Context-Aware Chunking", "HNSW vs IVF Indexing", "Reciprocal Rank Fusion"],
    hints: [
      "Fixed token chunking breaks sentence boundaries and semantic coherence.",
      "Parent-child hierarchical chunking preserves context while matching precise passages.",
    ],
    approach:
      "1. Document-aware parsing with overlap; 2. Hybrid search (BM25 + dense embeddings) fused via RRF; 3. Cross-encoder re-ranking; 4. Citation-grounded generation guardrails.",
    isSolved: false,
  },
  {
    id: "q-sys-design-rate-limiter",
    title: "Design a Distributed Rate Limiter Sustaining 1,000,000 QPS",
    category: "System Design",
    topic: "Distributed Systems",
    difficulty: "Hard",
    estimatedMinutes: 35,
    companyTags: ["Stripe", "Uber", "Cloudflare", "Amazon"],
    roleTags: ["Backend Engineer", "System Architect", "DevOps / Cloud"],
    whyAsked:
      "Tests distributed state management, token bucket vs sliding window logs, and low-latency caching under contention.",
    expectedSkills: ["Token Bucket", "Redis Cluster & Lua Scripts", "Edge Rate Limiting"],
    hints: [
      "Naive get-and-increment operations in Redis create race conditions.",
      "Use atomic Redis Lua scripts and edge rejection before core services.",
    ],
    approach:
      "1. Envoy edge proxy runs local token bucket for fast rejection; 2. Redis cluster stores limits with atomic Lua scripts; 3. Sliding window counters; 4. Return HTTP 429 with Retry-After.",
    isSolved: false,
  },
];

const CATEGORIES = [
  "All",
  "Coding",
  "System Design",
  "Programming & OOP",
  "AI & GenAI",
  "Databases & SQL",
  "Cloud & DevOps",
  "Behavioral",
  "HR & Culture",
];

const ROLES = [
  "All",
  "AI Engineer",
  "Software Engineer",
  "Backend Engineer",
  "Frontend Engineer",
  "Full Stack",
  "Data Scientist",
  "DevOps / Cloud",
];

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];
const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function QuestionBankWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "Software Engineer";

  // Filters (initialized from URL query params if present so Back/Refresh preserves state)
  const getInitialParam = (key: string, fallback: string) => {
    if (typeof window === "undefined") return fallback;
    try {
      return new URLSearchParams(window.location.search).get(key) || fallback;
    } catch {
      return fallback;
    }
  };

  const [searchQuery, setSearchQuery] = useState(() => getInitialParam("q", ""));
  const [selectedCategory, setSelectedCategory] = useState(() => getInitialParam("cat", "All"));
  const [selectedDifficulty, setSelectedDifficulty] = useState(() => getInitialParam("diff", "All"));
  const [selectedRole, setSelectedRole] = useState(() => getInitialParam("role", "All"));
  const [selectedStatus, setSelectedStatus] = useState<
    "All" | "Saved" | "Learned" | "Needs Revision"
  >(() => {
    const raw = getInitialParam("status", "All");
    return raw === "Saved" || raw === "Learned" || raw === "Needs Revision"
      ? raw
      : "All";
  });

  // Pagination & Load More state
  const [pageSize, setPageSize] = useState<number>(() => {
    const parsed = parseInt(getInitialParam("size", "20"), 10);
    return parsed === 10 || parsed === 20 || parsed === 50 ? parsed : 20;
  });
  const [currentPage, setCurrentPage] = useState<number>(() => {
    const parsed = parseInt(getInitialParam("page", "1"), 10);
    return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
  });
  const [loadedPagesEnd, setLoadedPagesEnd] = useState<number>(1);
  const [jumpInput, setJumpInput] = useState<string>("");

  // Persistence state
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [learnedIds, setLearnedIds] = useState<string[]>([]);
  const [revisionIds, setRevisionIds] = useState<string[]>([]);

  // Active drawer question
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  // Data fetching state
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [totalAvailableCount, setTotalAvailableCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [isFallbackMode, setIsFallbackMode] = useState<boolean>(false);

  const requestIdRef = useRef<number>(0);
  const listTopRef = useRef<HTMLDivElement | null>(null);

  const mergeUniqueQuestions = (
    existing: InterviewQuestion[],
    incoming: InterviewQuestion[]
  ): InterviewQuestion[] => {
    const seenIds = new Set<string>();
    const seenTitles = new Set<string>();
    const merged: InterviewQuestion[] = [];
    for (const q of [...existing, ...incoming]) {
      const idKey = q.id;
      const titleKey = (q.title || "").trim().toLowerCase().slice(0, 64);
      if (seenIds.has(idKey) || (titleKey && seenTitles.has(titleKey))) continue;
      seenIds.add(idKey);
      if (titleKey) seenTitles.add(titleKey);
      merged.push(q);
    }
    return merged;
  };

  const fetchQuestionsPage = useCallback(
    async ({
      pageNum,
      countNum,
      append = false,
      forceRefresh = false,
    }: {
      pageNum: number;
      countNum: number;
      append?: boolean;
      forceRefresh?: boolean;
    }) => {
      const reqId = ++requestIdRef.current;
      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      try {
        const res = await fetchOnlineInterviewQuestions({
          role: selectedRole === "All" ? targetRole : selectedRole,
          category: selectedCategory,
          difficulty: selectedDifficulty,
          query: searchQuery.trim() || undefined,
          page: pageNum,
          count: countNum,
          refresh: forceRefresh,
        });

        // Ignore stale in-flight responses
        if (reqId !== requestIdRef.current) return;

        const incoming = Array.isArray(res.questions) ? res.questions : [];
        const total = Number(res.totalAvailable || res.total || incoming.length || 0);

        if (incoming.length === 0 && !append && pageNum === 1) {
          setIsFallbackMode(true);
          setQuestions(FALLBACK_QUESTIONS);
          setTotalAvailableCount(FALLBACK_QUESTIONS.length);
        } else {
          setIsFallbackMode(false);
          if (append) {
            setQuestions((prev) => mergeUniqueQuestions(prev, incoming));
            setLoadedPagesEnd(pageNum);
          } else {
            setQuestions(mergeUniqueQuestions([], incoming));
            setLoadedPagesEnd(pageNum);
          }
          setTotalAvailableCount(total);
        }

        if (forceRefresh) {
          toast.success(
            `Synced ${(total || incoming.length).toLocaleString()} indexed questions.`
          );
        }
      } catch {
        if (reqId !== requestIdRef.current) return;
        if (!append && questions.length === 0) {
          setIsFallbackMode(true);
          setQuestions(FALLBACK_QUESTIONS);
          setTotalAvailableCount(FALLBACK_QUESTIONS.length);
        }
        if (forceRefresh) {
          toast.error("Could not refresh question bank.");
        }
      } finally {
        if (reqId === requestIdRef.current) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRole, targetRole, selectedCategory, selectedDifficulty, searchQuery]
  );

  // Persist active filters & page position in URL query params
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const params = new URLSearchParams(window.location.search);
      const setOrDelete = (k: string, v: string, def: string) => {
        if (!v || v === def) params.delete(k);
        else params.set(k, v);
      };
      setOrDelete("q", searchQuery.trim(), "");
      setOrDelete("cat", selectedCategory, "All");
      setOrDelete("diff", selectedDifficulty, "All");
      setOrDelete("role", selectedRole, "All");
      setOrDelete("status", selectedStatus, "All");
      setOrDelete("page", String(currentPage), "1");
      setOrDelete("size", String(pageSize), "20");
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
      if (nextUrl !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    } catch {}
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedRole, selectedStatus, currentPage, pageSize]);

  // Trigger fetch on filter / page / pageSize changes
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchQuestionsPage({ pageNum: currentPage, countNum: pageSize, append: false });
    }, 180);
    return () => clearTimeout(timer);
  }, [currentPage, pageSize, fetchQuestionsPage]);

  // Load saved bookmarks, learned, and revision tracking
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("hirevix_saved_interview_questions");
      if (stored) setSavedIds(JSON.parse(stored));
      const storedLearned = localStorage.getItem("hirevix_learned_questions");
      if (storedLearned) setLearnedIds(JSON.parse(storedLearned));
      const storedRevision = localStorage.getItem("hirevix_revision_questions");
      if (storedRevision) setRevisionIds(JSON.parse(storedRevision));
    } catch {}
  }, []);

  const toggleSaveQuestion = (id: string) => {
    const isAlready = savedIds.includes(id);
    const updated = isAlready ? savedIds.filter((i) => i !== id) : [...savedIds, id];
    setSavedIds(updated);
    toast.success(isAlready ? "Removed from bookmarks." : "Question bookmarked.");
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_saved_interview_questions", JSON.stringify(updated));
    }
  };

  const toggleLearnedQuestion = (id: string) => {
    const isAlready = learnedIds.includes(id);
    const updated = isAlready ? learnedIds.filter((i) => i !== id) : [...learnedIds, id];
    setLearnedIds(updated);
    if (!isAlready) {
      const updatedRev = revisionIds.filter((i) => i !== id);
      setRevisionIds(updatedRev);
      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_revision_questions", JSON.stringify(updatedRev));
      }
      toast.success("Marked as Learned.");
    } else {
      toast.success("Unmarked from learned.");
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_learned_questions", JSON.stringify(updated));
    }
  };

  const toggleRevisionQuestion = (id: string) => {
    const isAlready = revisionIds.includes(id);
    const updated = isAlready
      ? revisionIds.filter((i) => i !== id)
      : [...revisionIds, id];
    setRevisionIds(updated);
    toast.success(isAlready ? "Removed from revision queue." : "Added to Needs Revision.");
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_revision_questions", JSON.stringify(updated));
    }
  };

  // Client-side status filter (Saved / Learned / Needs Revision) applied on top of fetched questions
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedStatus === "Saved" && !savedIds.includes(q.id)) return false;
      if (selectedStatus === "Learned" && !learnedIds.includes(q.id)) return false;
      if (selectedStatus === "Needs Revision" && !revisionIds.includes(q.id)) return false;
      if (isFallbackMode) {
        if (
          selectedCategory !== "All" &&
          !q.category.toLowerCase().includes(selectedCategory.toLowerCase().split(" ")[0])
        ) {
          return false;
        }
        if (selectedDifficulty !== "All" && q.difficulty !== selectedDifficulty) {
          return false;
        }
        if (searchQuery.trim()) {
          const needle = searchQuery.toLowerCase();
          return (
            q.title.toLowerCase().includes(needle) ||
            q.topic.toLowerCase().includes(needle) ||
            q.whyAsked.toLowerCase().includes(needle)
          );
        }
      }
      return true;
    });
  }, [
    questions,
    selectedStatus,
    savedIds,
    learnedIds,
    revisionIds,
    isFallbackMode,
    selectedCategory,
    selectedDifficulty,
    searchQuery,
  ]);

  const totalPages = Math.max(1, Math.ceil((totalAvailableCount || filteredQuestions.length) / pageSize));
  const rangeStart =
    filteredQuestions.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd =
    filteredQuestions.length === 0
      ? 0
      : Math.min(
          totalAvailableCount || filteredQuestions.length,
          rangeStart + filteredQuestions.length - 1
        );
  const remainingCount = Math.max(
    0,
    (totalAvailableCount || 0) - loadedPagesEnd * pageSize
  );
  const canLoadMore =
    !isFallbackMode &&
    selectedStatus === "All" &&
    loadedPagesEnd < totalPages &&
    remainingCount > 0;

  const goToPage = (nextPage: number, shouldScroll = true) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage) return;
    setCurrentPage(clamped);
    setJumpInput("");
    if (shouldScroll && listTopRef.current) {
      listTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLoadMore = () => {
    if (isLoadingMore || isLoading || !canLoadMore) return;
    const nextPage = loadedPagesEnd + 1;
    fetchQuestionsPage({ pageNum: nextPage, countNum: pageSize, append: true });
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(jumpInput, 10);
    if (Number.isNaN(parsed) || parsed < 1 || parsed > totalPages) {
      toast.error(`Enter a page number between 1 and ${totalPages.toLocaleString()}.`);
      return;
    }
    goToPage(parsed);
  };

  const resetAllFilters = () => {
    setSelectedCategory("All");
    setSelectedDifficulty("All");
    setSelectedRole("All");
    setSelectedStatus("All");
    setSearchQuery("");
    setCurrentPage(1);
    setJumpInput("");
  };

  const activeFilterChips: Array<{ label: string; onRemove: () => void }> = [];
  if (selectedCategory !== "All") {
    activeFilterChips.push({
      label: `Category: ${selectedCategory}`,
      onRemove: () => {
        setSelectedCategory("All");
        setCurrentPage(1);
      },
    });
  }
  if (selectedRole !== "All") {
    activeFilterChips.push({
      label: `Role: ${selectedRole}`,
      onRemove: () => {
        setSelectedRole("All");
        setCurrentPage(1);
      },
    });
  }
  if (selectedDifficulty !== "All") {
    activeFilterChips.push({
      label: `Difficulty: ${selectedDifficulty}`,
      onRemove: () => {
        setSelectedDifficulty("All");
        setCurrentPage(1);
      },
    });
  }
  if (selectedStatus !== "All") {
    activeFilterChips.push({
      label: `Status: ${selectedStatus}`,
      onRemove: () => setSelectedStatus("All"),
    });
  }
  if (searchQuery.trim()) {
    activeFilterChips.push({
      label: `Search: "${searchQuery.trim()}"`,
      onRemove: () => {
        setSearchQuery("");
        setCurrentPage(1);
      },
    });
  }

  // Active drawer question & index for Prev/Next navigation
  const activeIndex = useMemo(() => {
    if (!activeQuestionId) return -1;
    return filteredQuestions.findIndex((q) => q.id === activeQuestionId);
  }, [activeQuestionId, filteredQuestions]);

  const activeQuestion =
    activeIndex >= 0 ? filteredQuestions[activeIndex] : null;

  useEffect(() => {
    if (!activeQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveQuestionId(null);
      } else if (e.key === "ArrowLeft" && activeIndex > 0) {
        setActiveQuestionId(filteredQuestions[activeIndex - 1].id);
      } else if (
        e.key === "ArrowRight" &&
        activeIndex >= 0 &&
        activeIndex < filteredQuestions.length - 1
      ) {
        setActiveQuestionId(filteredQuestions[activeIndex + 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuestion, activeIndex, filteredQuestions]);

  const CompactPagination = ({ position }: { position: "top" | "bottom" }) => {
    if (isFallbackMode || totalPages <= 1 || selectedStatus !== "All") return null;

    return (
      <div
        className={`flex flex-wrap items-center justify-between gap-3 ${
          position === "bottom"
            ? "pt-4 border-t border-[#E4E7E5]"
            : ""
        }`}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1 || isLoading}
            onClick={() => goToPage(1)}
            title="First page"
            className="p-1.5 rounded-lg border border-[#D8E0DC] bg-white text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            <ChevronsLeft size={14} />
          </button>
          <button
            type="button"
            disabled={currentPage <= 1 || isLoading}
            onClick={() => goToPage(currentPage - 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D8E0DC] bg-white text-xs font-semibold text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            <ChevronLeft size={13} />
            <span>Previous</span>
          </button>

          <span className="px-2.5 font-mono text-xs text-[#4A5550] tabular-nums">
            Page <strong className="text-[#18221E] font-semibold">{currentPage.toLocaleString()}</strong> of{" "}
            {totalPages.toLocaleString()}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages || isLoading}
            onClick={() => goToPage(currentPage + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D8E0DC] bg-white text-xs font-semibold text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            <span>Next</span>
            <ChevronRight size={13} />
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages || isLoading}
            onClick={() => goToPage(totalPages)}
            title="Last page"
            className="p-1.5 rounded-lg border border-[#D8E0DC] bg-white text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
          >
            <ChevronsRight size={14} />
          </button>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <label
              htmlFor={`per-page-${position}`}
              className="type-tech-label text-[10px] uppercase text-[#5C6B64]"
            >
              Per page
            </label>
            <select
              id={`per-page-${position}`}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2 py-1 rounded-lg border border-[#D8E0DC] bg-white text-xs font-medium text-[#18221E] cursor-pointer focus:outline-none focus:border-[#174C3C]"
            >
              {PAGE_SIZE_OPTIONS.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
            <label
              htmlFor={`jump-page-${position}`}
              className="type-tech-label text-[10px] uppercase text-[#5C6B64]"
            >
              Jump
            </label>
            <input
              id={`jump-page-${position}`}
              type="number"
              min={1}
              max={totalPages}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder={`1–${totalPages}`}
              className="w-20 px-2 py-1 rounded-lg border border-[#D8E0DC] bg-white text-xs font-mono text-[#18221E] focus:outline-none focus:border-[#174C3C]"
            />
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-[#174C3C] text-white text-xs font-semibold hover:bg-[#123D30] cursor-pointer transition"
            >
              Go
            </button>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* Sub-Navigation */}
      <InterviewHubNav activeTab="questions" targetRole={targetRole} />

      {/* ── 01. HEADER & FILTER WORKSPACE ── */}
      <section className="relative isolate overflow-hidden p-6 sm:p-8 rounded-[24px] bg-white border border-[#E4E7E5] shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E4E7E5]">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF4F0] border border-[#C9DFD2] text-[#174C3C] type-tech-label text-[11px] uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Interview Arena &bull; Question Bank</span>
              </div>

              <h1 className="type-page-heading text-2xl sm:text-3xl text-[#18221E] tracking-tight leading-tight m-0">
                Role-Based Interview Question Bank
              </h1>

              <p className="type-body text-xs sm:text-sm text-[#4A5550] leading-relaxed m-0">
                Browse technical, system design, coding, SQL, and behavioral questions with structured answer frameworks and seamless next-question navigation.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() =>
                  fetchQuestionsPage({
                    pageNum: currentPage,
                    countNum: pageSize,
                    append: false,
                    forceRefresh: true,
                  })
                }
                disabled={isLoading}
                className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-[#EAF4F0] border border-[#C9DFD2] text-[#174C3C] hover:bg-[#DCECE5] transition cursor-pointer disabled:opacity-60"
              >
                <RefreshCw size={12} className={isLoading ? "animate-spin" : ""} />
                <span>
                  {isLoading
                    ? "Syncing..."
                    : `${(totalAvailableCount || filteredQuestions.length).toLocaleString()} Questions`}
                </span>
              </button>

              {(["All", "Saved", "Learned", "Needs Revision"] as const).map((st) => {
                const isSelected = selectedStatus === st;
                const count =
                  st === "Saved"
                    ? savedIds.length
                    : st === "Learned"
                    ? learnedIds.length
                    : st === "Needs Revision"
                    ? revisionIds.length
                    : null;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStatus(st)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                      isSelected
                        ? "bg-[#174C3C] text-white border-[#174C3C]"
                        : "bg-white border-[#D8E0DC] text-[#18221E] hover:bg-[#F5F7F6]"
                    }`}
                  >
                    <span>{st}</span>
                    {count !== null && (
                      <span
                        className={`text-[10px] px-1.5 rounded-full font-mono tabular-nums ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#F0F2F1] text-[#4A5550]"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Selectors */}
          <div className="space-y-3.5">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative w-full md:max-w-sm">
                <Search
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6B64]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search topic, concept, or question..."
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-[#D8E0DC] text-xs font-normal text-[#18221E] bg-white focus:outline-none focus:ring-2 focus:ring-[#174C3C]/20 focus:border-[#174C3C]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setCurrentPage(1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5C6B64] hover:text-[#18221E] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="type-tech-label text-[10px] uppercase text-[#5C6B64] shrink-0">
                    Role
                  </span>
                  <select
                    value={selectedRole}
                    onChange={(e) => {
                      setSelectedRole(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-[#D8E0DC] text-xs font-medium text-[#18221E] bg-white cursor-pointer focus:outline-none focus:border-[#174C3C]"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="type-tech-label text-[10px] uppercase text-[#5C6B64] shrink-0">
                    Difficulty
                  </span>
                  <div className="flex items-center gap-1">
                    {DIFFICULTIES.map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => {
                          setSelectedDifficulty(diff);
                          setCurrentPage(1);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                          selectedDifficulty === diff
                            ? "bg-[#174C3C] border-[#174C3C] text-white"
                            : "bg-white border-[#D8E0DC] text-[#4A5550] hover:bg-[#F5F7F6] hover:text-[#18221E]"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0 border ${
                    selectedCategory === cat
                      ? "bg-[#174C3C] border-[#174C3C] text-white"
                      : "bg-white border-[#D8E0DC] text-[#4A5550] hover:bg-[#F5F7F6] hover:text-[#18221E]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Removable Active Filter Chips */}
            {activeFilterChips.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap pt-1">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF4F0] border border-[#C9DFD2] text-[11px] font-medium text-[#174C3C] hover:bg-[#DCECE5] cursor-pointer transition"
                  >
                    <span>{chip.label}</span>
                    <X size={11} />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#174C3C] hover:underline cursor-pointer ml-1"
                >
                  <RotateCcw size={11} />
                  <span>Reset Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 02. RESULTS SUMMARY + COMPACT TOP PAGINATION ── */}
      <section ref={listTopRef} className="space-y-4 scroll-mt-20">
        <div className="p-4 rounded-2xl bg-white border border-[#E4E7E5] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5550]">
            <span className="font-mono tabular-nums">
              {selectedStatus === "All" ? (
                <>
                  Showing{" "}
                  <strong className="text-[#18221E] font-semibold">
                    {rangeStart.toLocaleString()}–{rangeEnd.toLocaleString()}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-[#18221E] font-semibold">
                    {(totalAvailableCount || filteredQuestions.length).toLocaleString()}
                  </strong>{" "}
                  questions
                </>
              ) : (
                <>
                  Showing{" "}
                  <strong className="text-[#18221E] font-semibold">
                    {filteredQuestions.length}
                  </strong>{" "}
                  {selectedStatus.toLowerCase()} question
                  {filteredQuestions.length === 1 ? "" : "s"} in loaded results
                </>
              )}
              {isFallbackMode && (
                <span className="ml-2 text-[#9A6700]">(Offline fallback)</span>
              )}
            </span>

            {isLoading && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#174C3C] font-medium">
                <Loader2 size={12} className="animate-spin" />
                <span>Loading questions...</span>
              </span>
            )}
          </div>

          <CompactPagination position="top" />
        </div>

        {/* ── QUESTION CARDS GRID ── */}
        {isLoading && questions.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="p-6 rounded-[20px] bg-white border border-[#E4E7E5] animate-pulse space-y-3"
              >
                <div className="h-4 w-32 rounded bg-[#EEF1EF]" />
                <div className="h-5 w-4/5 rounded bg-[#EEF1EF]" />
                <div className="h-3 w-full rounded bg-[#EEF1EF]" />
                <div className="h-3 w-2/3 rounded bg-[#EEF1EF]" />
              </div>
            ))}
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-[24px] border border-[#E4E7E5] space-y-3">
            <BookOpen className="w-10 h-10 text-[#174C3C] mx-auto opacity-40" />
            <h4 className="type-section-heading text-base text-[#18221E] m-0">
              No questions matched your filters
            </h4>
            <p className="type-body text-xs text-[#4A5550] max-w-sm mx-auto leading-relaxed m-0">
              Try adjusting your category, role, difficulty, or search keywords to browse all available questions.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="type-button inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#174C3C] text-white text-xs hover:bg-[#123D30] transition cursor-pointer mt-2"
            >
              <RotateCcw size={13} />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity ${
              isLoading ? "opacity-60" : "opacity-100"
            }`}
          >
            {filteredQuestions.map((q) => {
              const isSaved = savedIds.includes(q.id);
              const isLearned = learnedIds.includes(q.id);

              return (
                <article
                  key={q.id}
                  className="p-5 rounded-[20px] bg-white border border-[#E4E7E5] hover:border-[#174C3C]/40 hover:shadow-sm transition flex flex-col justify-between space-y-3.5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="type-tech-label text-[10px] px-2 py-0.5 rounded-md bg-[#EAF4F0] text-[#174C3C] border border-[#C9DFD2]">
                          {q.category}
                        </span>
                        <span
                          className={`type-tech-label text-[10px] px-2 py-0.5 rounded-md border ${
                            q.difficulty === "Easy"
                              ? "bg-[#ECF5F0] text-[#1E6B47] border-[#CBE3D6]"
                              : q.difficulty === "Medium"
                              ? "bg-[#FFF8E6] text-[#8A6100] border-[#F0D999]"
                              : "bg-[#FDF0F0] text-[#A83838] border-[#F0CECE]"
                          }`}
                        >
                          {q.difficulty}
                        </span>
                        {isLearned && (
                          <span className="type-tech-label text-[10px] px-2 py-0.5 rounded-md bg-[#EAF4F0] text-[#174C3C] inline-flex items-center gap-1">
                            <CheckCircle2 size={10} />
                            Learned
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-[#5C6B64] flex items-center gap-1">
                          <Clock size={11} />
                          <span>~{q.estimatedMinutes}m</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveQuestion(q.id)}
                        className="p-1.5 rounded-lg text-[#5C6B64] hover:text-[#174C3C] hover:bg-[#F5F7F6] transition cursor-pointer shrink-0"
                        title={isSaved ? "Remove bookmark" : "Save question"}
                      >
                        <Bookmark
                          size={15}
                          className={isSaved ? "fill-[#174C3C] text-[#174C3C]" : ""}
                        />
                      </button>
                    </div>

                    <h3 className="text-[15px] font-semibold text-[#18221E] m-0 leading-snug">
                      {q.title}
                    </h3>

                    <p className="type-body text-xs text-[#4A5550] leading-relaxed line-clamp-2 m-0">
                      {q.whyAsked}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EFF2F0] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveQuestionId(q.id)}
                      className="text-xs font-semibold text-[#174C3C] hover:underline cursor-pointer"
                    >
                      View Answer Framework &rarr;
                    </button>

                    <Link
                      href="/interview/prep"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#D8E0DC] hover:bg-[#F5F7F6] text-xs font-semibold text-[#18221E] transition no-underline"
                    >
                      <span>Practice</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ── LOAD MORE + BOTTOM COMPACT PAGINATION ── */}
        {filteredQuestions.length > 0 && (
          <div className="p-5 rounded-2xl bg-white border border-[#E4E7E5] space-y-4">
            {canLoadMore && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore || isLoading}
                  className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174C3C] text-white text-xs hover:bg-[#123D30] transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-xs"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Loading more questions...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        Load {Math.min(pageSize, remainingCount)} More Questions
                      </span>
                      <span className="font-mono text-[11px] text-white/80 tabular-nums">
                        ({remainingCount.toLocaleString()} remaining)
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}

            <CompactPagination position="bottom" />
          </div>
        )}
      </section>

      {/* ── 03. QUESTION DETAIL DRAWER WITH PREV / NEXT NAVIGATION ── */}
      {activeQuestion && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={() => setActiveQuestionId(null)}
          />

          <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col z-10 border-l border-[#E4E7E5] overflow-y-auto">
            {/* Header */}
            <div className="p-6 border-b border-[#E4E7E5] bg-white sticky top-0 z-10 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="type-tech-label text-[10px] px-2 py-0.5 rounded-md bg-[#EAF4F0] text-[#174C3C] border border-[#C9DFD2]">
                      {activeQuestion.category}
                    </span>
                    <span className="type-tech-label text-[10px] px-2 py-0.5 rounded-md bg-[#F7F8F7] border border-[#E4E7E5] text-[#4A5550]">
                      {activeQuestion.provenanceLabel ||
                        (activeQuestion.sourceType === "curated"
                          ? "Original Hirevix Question"
                          : "Publicly Sourced Question")}
                    </span>
                    <span className="text-xs font-mono text-[#5C6B64]">
                      {activeQuestion.difficulty} &bull; ~{activeQuestion.estimatedMinutes}m
                    </span>
                    {activeQuestion.sourceUrl && (
                      <a
                        href={activeQuestion.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-[#174C3C] hover:underline inline-flex items-center gap-1"
                      >
                        Source <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                  <h3 className="type-section-heading text-lg text-[#18221E] m-0 leading-snug">
                    {activeQuestion.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveQuestionId(null)}
                  className="p-2 rounded-xl hover:bg-[#F5F7F6] text-[#5C6B64] hover:text-[#18221E] transition cursor-pointer shrink-0"
                  aria-label="Close question detail"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Seamless Previous / Next Question Controls */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFF2F0]">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() =>
                    setActiveQuestionId(filteredQuestions[activeIndex - 1].id)
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D8E0DC] bg-white text-xs font-semibold text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
                >
                  <ChevronLeft size={13} />
                  <span>Previous Question</span>
                </button>

                <span className="font-mono text-[11px] text-[#5C6B64] tabular-nums">
                  {activeIndex + 1} of {filteredQuestions.length} loaded
                </span>

                <button
                  type="button"
                  disabled={activeIndex >= filteredQuestions.length - 1}
                  onClick={() =>
                    setActiveQuestionId(filteredQuestions[activeIndex + 1].id)
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D8E0DC] bg-white text-xs font-semibold text-[#174C3C] hover:bg-[#EAF4F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
                >
                  <span>Next Question</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6 flex-1">
              <div className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E4E7E5] space-y-1.5">
                <span className="type-tech-label text-[10px] text-[#174C3C] uppercase tracking-wider block">
                  Why Interviewers Ask This
                </span>
                <p className="type-body text-xs text-[#18221E] leading-relaxed m-0">
                  {activeQuestion.whyAsked}
                </p>
              </div>

              {activeQuestion.expectedSkills && activeQuestion.expectedSkills.length > 0 && (
                <div className="space-y-2">
                  <span className="type-tech-label text-[10px] uppercase text-[#5C6B64] tracking-wider block">
                    Expected Core Concepts
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {activeQuestion.expectedSkills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#D8E0DC] text-xs font-medium text-[#18221E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeQuestion.hints && activeQuestion.hints.length > 0 && (
                <div className="space-y-2">
                  <span className="type-tech-label text-[10px] uppercase text-[#5C6B64] tracking-wider block">
                    Structured Hints &amp; Clues
                  </span>
                  <ul className="type-body text-xs text-[#18221E] space-y-1.5 pl-4 list-disc m-0">
                    {activeQuestion.hints.map((hint, hIdx) => (
                      <li key={hIdx} className="leading-relaxed">
                        {hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <span className="type-tech-label text-[10px] uppercase text-[#174C3C] tracking-wider block">
                  Optimal Solution Approach
                </span>
                <p className="type-body text-xs text-[#18221E] leading-relaxed m-0 p-4 rounded-xl bg-[#EAF4F0]/60 border border-[#C9DFD2]">
                  {activeQuestion.approach}
                </p>
              </div>

              {activeQuestion.codeSnippet && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#5C6B64]">
                    <span>Model Implementation</span>
                    {activeQuestion.timeComplexity && (
                      <span>Time: {activeQuestion.timeComplexity}</span>
                    )}
                  </div>
                  <pre className="p-4 rounded-2xl bg-[#112A22] text-[#E6F4EE] text-xs font-mono overflow-x-auto leading-relaxed border border-[#174C3C]">
                    <code>{activeQuestion.codeSnippet}</code>
                  </pre>
                  {activeQuestion.spaceComplexity && (
                    <span className="text-[10px] font-mono text-[#5C6B64] block">
                      Space Complexity: {activeQuestion.spaceComplexity}
                    </span>
                  )}
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-4 border-t border-[#E4E7E5] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => toggleSaveQuestion(activeQuestion.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0DC] text-xs font-semibold text-[#18221E] hover:bg-[#F5F7F6] bg-white cursor-pointer"
                  >
                    <Bookmark
                      size={14}
                      className={
                        savedIds.includes(activeQuestion.id)
                          ? "fill-[#174C3C] text-[#174C3C]"
                          : ""
                      }
                    />
                    <span>
                      {savedIds.includes(activeQuestion.id) ? "Saved" : "Bookmark"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLearnedQuestion(activeQuestion.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                      learnedIds.includes(activeQuestion.id)
                        ? "bg-[#EAF4F0] text-[#174C3C] border-[#C9DFD2]"
                        : "bg-white border-[#D8E0DC] text-[#4A5550] hover:text-[#18221E]"
                    }`}
                  >
                    <CheckCircle2 size={14} />
                    <span>
                      {learnedIds.includes(activeQuestion.id) ? "Learned" : "Mark Learned"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleRevisionQuestion(activeQuestion.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                      revisionIds.includes(activeQuestion.id)
                        ? "bg-[#FFF8E6] text-[#8A6100] border-[#F0D999]"
                        : "bg-white border-[#D8E0DC] text-[#4A5550] hover:text-[#18221E]"
                    }`}
                  >
                    <Clock size={14} />
                    <span>
                      {revisionIds.includes(activeQuestion.id)
                        ? "Needs Revision"
                        : "Review Later"}
                    </span>
                  </button>
                </div>

                <Link
                  href="/interview/prep"
                  className="type-button inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#174C3C] text-white text-xs hover:bg-[#123D30] transition no-underline"
                >
                  <span>Practice in Prep Plan</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionBankWorkspace;
