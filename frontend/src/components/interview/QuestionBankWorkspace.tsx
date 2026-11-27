"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  X,
  ChevronRight,
  BookOpen,
  Code2,
  Clock,
  Layers,
  Award,
  CheckCircle2,
  ExternalLink,
  Tag,
  Building2,
  RefreshCw,
  Globe,
} from "lucide-react";
import toast from "react-hot-toast";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
import { fetchOnlineInterviewQuestions } from "@/src/modules/interview/services/onlineQuestionService";
import { InterviewQuestion } from "@/src/modules/interview/types";

// Extended Curated Questions Catalog for comprehensive domain coverage
const EXTENDED_QUESTIONS: InterviewQuestion[] = [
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
    whyAsked: "Examines deep analytical query ability without relying on expensive self-joins and subqueries.",
    expectedSkills: ["Windowing Semantics", "Partitioning & Ordering", "Ties Handling"],
    hints: [
      "Think about how each function handles identical values in the ORDER BY clause.",
      "ROW_NUMBER assigns strictly unique incrementing integers.",
      "RANK leaves gaps after ties; DENSE_RANK does not leave gaps.",
    ],
    approach: "Use `OVER (PARTITION BY department_id ORDER BY salary DESC)`. Contrast: ROW_NUMBER() produces [1, 2, 3, 4], RANK() produces [1, 2, 2, 4], and DENSE_RANK() produces [1, 2, 2, 3].",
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
    whyAsked: "Tests understanding of Linux cgroups, OOM killer signals (SIGKILL vs SIGTERM), and Kubernetes QoS classes (Guaranteed, Burstable, BestEffort).",
    expectedSkills: ["Linux cgroups", "SIGTERM / SIGKILL handling", "Kubernetes QoS Classes", "Resource Limits"],
    hints: [
      "When a container exceeds its memory limit, the Linux kernel invokes the OOM killer immediately (Exit Code 137).",
      "Pods with Guaranteed QoS are evicted last; BestEffort pods are evicted first.",
    ],
    approach: "Explain: 1. cgroup memory controller enforces hard limit; 2. Kernel fires SIGKILL (immediate kill, no graceful cleanup); 3. Kubelet eviction manager ranks pods based on priority and memory usage over request; 4. Graceful handling requires application heap limits set below container memory limit.",
    isSolved: false,
  },
  {
    id: "q-hr-career-goals",
    title: "Where do you see yourself in 3 to 5 years, and why is this role the right stepping stone?",
    category: "Behavioral",
    topic: "Career Growth & Self-Awareness",
    difficulty: "Easy",
    estimatedMinutes: 15,
    companyTags: ["All Companies"],
    roleTags: ["All Roles"],
    whyAsked: "Tests retention probability, alignment with team trajectory, ambition, and realism.",
    expectedSkills: ["Long-term Vision", "Self-Awareness", "Alignment with Company Mission"],
    hints: [
      "Focus on skill mastery, systems responsibility, and mentorship rather than just management titles.",
      "Connect your growth directly to how this specific position enables that trajectory.",
    ],
    approach: "Outline: 1. Deepen technical domain mastery in scalable systems (Years 1-2); 2. Lead complex architectural initiatives and mentor junior engineers (Years 3-4); 3. Influence engineering standards and roadmap execution (Year 5).",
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
    whyAsked: "Tests understanding of CPython's memory management, reference counting thread-safety, and multiprocessing vs asyncio trade-offs.",
    expectedSkills: ["CPython GIL", "Thread Switching / Syscheck", "Multiprocessing vs Asyncio", "No-GIL PEP 703"],
    hints: [
      "CPython requires GIL because its memory manager is not thread-safe with reference counts.",
      "I/O-bound tasks release the GIL during syscalls, making threading or asyncio effective.",
      "CPU-bound tasks require multiple OS processes via multiprocessing or native C-extensions.",
    ],
    approach: "Explain: 1. GIL is a mutex preventing race conditions in PyObject reference counts; 2. Threads release GIL on I/O blocking syscalls; 3. For CPU tasks, threading creates lock contention (convoy effect); 4. Modern alternatives include multiprocessing, concurrent.futures.ProcessPoolExecutor, and free-threaded Python 3.13.",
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
    whyAsked: "Evaluates ability to design production-grade RAG systems beyond naive LangChain tutorials.",
    expectedSkills: ["Context-Aware Chunking", "HNSW vs IVF Vector Indexing", "Reciprocal Rank Fusion", "Embedding Drift"],
    hints: [
      "Fixed token chunking breaks sentence boundaries and semantic coherence.",
      "Hierarchical chunking (parent-child documents) preserves full context for LLM generation while matching precise chunks for retrieval.",
      "Re-ranking models (Cohere/BGE) filter out irrelevant retrieved passages before context window packing.",
    ],
    approach: "Detail: 1. Ingestion: Document-aware parsing (Markdown/PDF hierarchy) with sliding windows and overlap; 2. Retrieval: Hybrid search (BM25 sparse + dense vector embeddings) fused with RRF; 3. Post-retrieval: Cross-encoder re-ranking; 4. Generation: Guardrails against hallucination with citation verification.",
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
    whyAsked: "Tests knowledge of distributed state management, token bucket vs sliding window logs, and low-latency caching under high contention.",
    expectedSkills: ["Token Bucket Algorithm", "Redis Cluster & Lua Scripts", "Race Condition Prevention", "Edge Rate Limiting"],
    hints: [
      "Naive get-and-increment operations in Redis create race conditions under high concurrency.",
      "Atomic execution via Redis Lua scripts or sliding window counters in memory avoids lock overhead.",
      "Consider edge rate limiting (Cloudflare Workers/Envoy) to drop malicious spikes before reaching core services.",
    ],
    approach: "Architect: 1. Envoy proxy tier executes local in-memory token bucket for fast-rejection; 2. Centralized Redis cluster stores rate limits per user/IP using Lua atomic eval; 3. Sliding window counter with 1-second buckets; 4. Return HTTP 429 Too Many Requests with Retry-After header.",
    isSolved: false,
  },
  {
    id: "q-behavioral-conflict-direction",
    title: "Navigating a Fundamental Architectural Disagreement with a Senior Peer (STAR)",
    category: "Behavioral",
    topic: "Leadership & Conflict Resolution",
    difficulty: "Medium",
    estimatedMinutes: 20,
    companyTags: ["Google", "Amazon", "Microsoft", "Netflix"],
    roleTags: ["All Roles"],
    whyAsked: "Assesses technical humility, evidence-driven persuasion, disagree-and-commit maturity, and stakeholder empathy.",
    expectedSkills: ["STAR Methodology", "Evidence-Based Decision Making", "Disagree & Commit", "Psychological Safety"],
    hints: [
      "Focus on the shared goal (latency SLA, developer velocity, system reliability) rather than personal egos.",
      "Explain how you ran an objective spike/benchmark or prototype to let empirical data decide the path.",
      "Conclude with how both engineers supported the final direction without residual friction.",
    ],
    approach: "Use STAR: Situation: Disagreement on Kafka vs SQS for event streaming; Task: Align on architecture before Q3 code freeze; Action: Built a 3-day load-test benchmark measuring p99 latency and operational overhead; Result: Selected SQS based on team size, saving 40 hours/mo maintenance.",
    isSolved: false,
  },
];

export function QuestionBankWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | "Saved" | "Learned" | "Needs Revision">("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [learnedIds, setLearnedIds] = useState<string[]>([]);
  const [revisionIds, setRevisionIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<InterviewQuestion | null>(null);
  const [onlineQuestions, setOnlineQuestions] = useState<InterviewQuestion[]>([]);
  const [isSyncingOnline, setIsSyncingOnline] = useState(false);

  const syncOnlineQuestions = async (forceRefresh = false) => {
    setIsSyncingOnline(true);
    try {
      const res = await fetchOnlineInterviewQuestions({
        role: selectedRole === "All" ? targetRole : selectedRole,
        category: selectedCategory,
        difficulty: selectedDifficulty,
        count: 24,
        refresh: forceRefresh,
      });
      if (Array.isArray(res.questions) && res.questions.length > 0) {
        setOnlineQuestions(res.questions.filter((q) => q.sourceType !== "curated"));
        if (forceRefresh) {
          toast.success(`Synced ${res.questions.length} online questions!`);
        }
      }
    } catch {
      if (forceRefresh) toast.error("Could not refresh online feed.");
    } finally {
      setIsSyncingOnline(false);
    }
  };

  useEffect(() => {
    syncOnlineQuestions(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load saved bookmarks, learned, and revision tracking
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_saved_interview_questions");
        if (stored) setSavedIds(JSON.parse(stored));

        const storedLearned = localStorage.getItem("hirevix_learned_questions");
        if (storedLearned) setLearnedIds(JSON.parse(storedLearned));

        const storedRevision = localStorage.getItem("hirevix_revision_questions");
        if (storedRevision) setRevisionIds(JSON.parse(storedRevision));
      } catch {}
    }
  }, []);

  // Toggle bookmark persistence
  const toggleSaveQuestion = (id: string) => {
    let updated: string[];
    if (savedIds.includes(id)) {
      updated = savedIds.filter((item) => item !== id);
      toast.success("Question removed from bookmarks.");
    } else {
      updated = [...savedIds, id];
      toast.success("Question bookmarked!");
    }
    setSavedIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_saved_interview_questions", JSON.stringify(updated));
    }
  };

  // Toggle learned status
  const toggleLearnedQuestion = (id: string) => {
    let updated: string[];
    if (learnedIds.includes(id)) {
      updated = learnedIds.filter((item) => item !== id);
      toast.success("Unmarked from learned.");
    } else {
      updated = [...learnedIds, id];
      // remove from revision if learned
      const updatedRev = revisionIds.filter((item) => item !== id);
      setRevisionIds(updatedRev);
      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_revision_questions", JSON.stringify(updatedRev));
      }
      toast.success("Marked as Learned!");
    }
    setLearnedIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_learned_questions", JSON.stringify(updated));
    }
  };

  // Toggle revision status
  const toggleRevisionQuestion = (id: string) => {
    let updated: string[];
    if (revisionIds.includes(id)) {
      updated = revisionIds.filter((item) => item !== id);
      toast.success("Removed from revision queue.");
    } else {
      updated = [...revisionIds, id];
      toast.success("Added to Needs Revision!");
    }
    setRevisionIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_revision_questions", JSON.stringify(updated));
    }
  };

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

  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // Filter combined online + extended questions
  const combinedQuestions = useMemo(() => {
    const seen = new Set<string>();
    const merged: InterviewQuestion[] = [];
    for (const q of [...onlineQuestions, ...EXTENDED_QUESTIONS]) {
      const key = q.title.toLowerCase().slice(0, 48);
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(q);
    }
    return merged;
  }, [onlineQuestions]);

  const filteredQuestions = useMemo(() => {
    return combinedQuestions.filter((q) => {
      // Category match
      if (selectedCategory !== "All" && q.category !== selectedCategory) {
        // loose match on sub-category
        if (!q.category.toLowerCase().includes(selectedCategory.toLowerCase().split(" ")[0])) {
          return false;
        }
      }
      // Difficulty match
      if (selectedDifficulty !== "All" && q.difficulty !== selectedDifficulty) {
        return false;
      }
      // Role match
      if (selectedRole !== "All") {
        const matchesRole = q.roleTags?.some((r) =>
          r.toLowerCase().includes(selectedRole.toLowerCase()) || r.toLowerCase() === "all roles"
        );
        if (!matchesRole) return false;
      }
      // Status match
      if (selectedStatus === "Saved" && !savedIds.includes(q.id)) {
        return false;
      }
      if (selectedStatus === "Learned" && !learnedIds.includes(q.id)) {
        return false;
      }
      if (selectedStatus === "Needs Revision" && !revisionIds.includes(q.id)) {
        return false;
      }
      // Search query match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          q.title.toLowerCase().includes(query) ||
          q.category.toLowerCase().includes(query) ||
          q.topic.toLowerCase().includes(query) ||
          q.whyAsked.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [combinedQuestions, selectedCategory, selectedDifficulty, selectedRole, selectedStatus, savedIds, learnedIds, revisionIds, searchQuery]);

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── Sub-Navigation ── */}
      <InterviewHubNav activeTab="questions" targetRole={targetRole} />

      {/* ── 01. HEADER & DISCOVERY HERO ── */}
      <section className="relative isolate overflow-hidden p-6 sm:p-8 rounded-[28px] bg-white border border-[#E9E2FF] shadow-xs">
        <HomeHeroBackdrop />
        <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interview Arena &bull; Curated Question Bank</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] tracking-tight leading-tight m-0">
              Curated Interview Question Library
            </h1>

            <p className="font-['General_Sans',sans-serif] text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
              Inspect real technical, architectural, and behavioral questions asked by top tech employers, complete with structured frameworks and time-space analysis.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => syncOnlineQuestions(true)}
              disabled={isSyncingOnline}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#F0ECFF] border border-[#D8CEFF] text-[#6941F5] hover:bg-[#E4DCFF] transition cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={12} className={isSyncingOnline ? "animate-spin" : ""} />
              <span>{isSyncingOnline ? "Syncing..." : `Online Sync (${onlineQuestions.length})`}</span>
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
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    isSelected
                      ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                      : "bg-white border-[#E9E2FF] text-[#1B1535] hover:bg-[#FAF8FF]"
                  }`}
                >
                  <span>{st}</span>
                  {count !== null && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isSelected ? "bg-white/20" : "bg-[#FAF8FF] text-[#51607A]"}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Filters & Real-Time Search Bar ── */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topic, concept, or problem..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-medium text-[#1B1535] bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20"
              />
            </div>

            {/* Role Filter & Difficulty Filter */}
            <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-mono font-bold text-[#51607A] uppercase shrink-0">
                  Role:
                </span>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg border border-[#E9E2FF] text-xs font-medium text-[#1B1535] bg-white cursor-pointer"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-mono font-bold text-[#51607A] uppercase shrink-0">
                  Difficulty:
                </span>
                <div className="flex items-center gap-1">
                  {DIFFICULTIES.map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer border ${
                        selectedDifficulty === diff
                          ? "bg-[#6941F5] border-[#6941F5] text-white"
                          : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#1B1535]"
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
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 border ${
                  selectedCategory === cat
                    ? "bg-[#17143F] border-[#17143F] text-white"
                    : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ── 02. QUESTION CARDS GRID ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#51607A]">
          <span className="font-mono font-semibold">
            Showing {filteredQuestions.length} Question{filteredQuestions.length !== 1 ? "s" : ""}
          </span>
          {(selectedCategory !== "All" ||
            selectedDifficulty !== "All" ||
            selectedRole !== "All" ||
            selectedStatus !== "All" ||
            searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedDifficulty("All");
                setSelectedRole("All");
                setSelectedStatus("All");
                setSearchQuery("");
              }}
              className="text-[#6941F5] font-bold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-[28px] border border-[#E9E2FF] shadow-xs space-y-3">
            <BookOpen className="w-10 h-10 text-[#6941F5] mx-auto opacity-40" />
            <h4 className="text-sm font-extrabold text-[#17143F] m-0">
              No questions matched your filters
            </h4>
            <p className="text-xs text-[#51607A] max-w-sm mx-auto leading-relaxed m-0">
              Try adjusting your category selection or search keywords to explore our question catalog.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuestions.map((q) => {
              const isSaved = savedIds.includes(q.id);

              return (
                <div
                  key={q.id}
                  className="p-6 rounded-[24px] bg-white border border-[#E9E2FF] shadow-2xs hover:border-[#6941F5]/40 transition flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#F0ECFF] text-[#6941F5]">
                          {q.category}
                        </span>
                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            q.difficulty === "Easy"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : q.difficulty === "Medium"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-rose-50 text-rose-700 border border-rose-200"
                          }`}
                        >
                          {q.difficulty}
                        </span>
                        <span className="text-[11px] font-mono text-[#51607A] flex items-center gap-1">
                          <Clock size={11} />
                          <span>~{q.estimatedMinutes}m</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveQuestion(q.id)}
                        className="p-1.5 rounded-lg text-[#51607A] hover:text-[#6941F5] hover:bg-[#FAF8FF] transition cursor-pointer"
                        title={isSaved ? "Remove bookmark" : "Save question"}
                      >
                        <Bookmark
                          size={15}
                          className={isSaved ? "fill-[#6941F5] text-[#6941F5]" : ""}
                        />
                      </button>
                    </div>

                    <h4 className="text-base font-bold text-[#17143F] m-0 leading-snug">
                      {q.title}
                    </h4>

                    <p className="text-xs text-[#51607A] leading-relaxed line-clamp-2 m-0">
                      {q.whyAsked}
                    </p>

                    {/* Company tags */}
                    {q.companyTags && q.companyTags.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="text-[10px] font-mono text-[#51607A]">
                          Asked at:
                        </span>
                        {q.companyTags.slice(0, 3).map((comp, cIdx) => (
                          <span
                            key={cIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F]"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveQuestion(q)}
                      className="text-xs font-bold text-[#6941F5] hover:underline cursor-pointer"
                    >
                      View Answer Framework &rarr;
                    </button>

                    <Link
                      href="/interview/prep"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:bg-white text-xs font-bold text-[#17143F] transition no-underline"
                    >
                      <span>Practice Drill</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── 03. QUESTION DETAIL MODAL ── */}
      {activeQuestion && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#17143F]/40 backdrop-blur-xs transition-opacity"
            onClick={() => setActiveQuestion(null)}
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col z-10 border-l border-[#E9E2FF] overflow-y-auto">
            {/* Header */}
            <div className="p-6 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#F0ECFF] text-[#6941F5]">
                    {activeQuestion.category}
                  </span>
                  <span className="text-xs font-mono text-[#51607A]">
                    {activeQuestion.difficulty} &bull; ~{activeQuestion.estimatedMinutes} Mins
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#17143F] m-0">
                  {activeQuestion.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveQuestion(null)}
                className="p-2 rounded-xl hover:bg-white text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6 flex-1">
              {/* Why Interviewers Ask This */}
              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                  Why Interviewers Ask This
                </span>
                <p className="text-xs text-[#17143F] leading-relaxed m-0 font-medium">
                  {activeQuestion.whyAsked}
                </p>
              </div>

              {/* Expected Skills & Concepts */}
              {activeQuestion.expectedSkills && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] tracking-wider block">
                    Expected Core Concepts:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {activeQuestion.expectedSkills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-medium text-[#17143F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Hints */}
              {activeQuestion.hints && activeQuestion.hints.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] tracking-wider block">
                    Structured Hints & Clues:
                  </span>
                  <ul className="text-xs text-[#17143F] space-y-1.5 pl-4 list-disc m-0">
                    {activeQuestion.hints.map((hint, hIdx) => (
                      <li key={hIdx} className="leading-relaxed">
                        {hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommended Approach / Answer Structure */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase text-[#10B981] tracking-wider block">
                  Optimal Solution Approach & Architecture:
                </span>
                <p className="text-xs text-[#17143F] leading-relaxed m-0 p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
                  {activeQuestion.approach}
                </p>
              </div>

              {/* Code Snippet (if available) */}
              {activeQuestion.codeSnippet && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#51607A]">
                    <span className="font-bold">Model Implementation:</span>
                    {activeQuestion.timeComplexity && (
                      <span>Time: {activeQuestion.timeComplexity}</span>
                    )}
                  </div>
                  <pre className="p-4 rounded-2xl bg-[#17143F] text-white text-xs font-mono overflow-x-auto leading-relaxed border border-[#17143F]">
                    <code>{activeQuestion.codeSnippet}</code>
                  </pre>
                  {activeQuestion.spaceComplexity && (
                    <span className="text-[10px] font-mono text-[#51607A] block">
                      Space Complexity: {activeQuestion.spaceComplexity}
                    </span>
                  )}
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-4 border-t border-[#E9E2FF] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSaveQuestion(activeQuestion.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E9E2FF] text-xs font-bold text-[#51607A] hover:text-[#17143F] bg-white cursor-pointer"
                  >
                    <Bookmark
                      size={14}
                      className={
                        savedIds.includes(activeQuestion.id)
                          ? "fill-[#6941F5] text-[#6941F5]"
                          : ""
                      }
                    />
                    <span>
                      {savedIds.includes(activeQuestion.id)
                        ? "Saved"
                        : "Bookmark"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLearnedQuestion(activeQuestion.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                      learnedIds.includes(activeQuestion.id)
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                        : "bg-white border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                    }`}
                  >
                    <CheckCircle2 size={14} className={learnedIds.includes(activeQuestion.id) ? "text-emerald-600" : ""} />
                    <span>{learnedIds.includes(activeQuestion.id) ? "Learned" : "Mark Learned"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleRevisionQuestion(activeQuestion.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                      revisionIds.includes(activeQuestion.id)
                        ? "bg-amber-50 text-amber-700 border-amber-300"
                        : "bg-white border-[#E9E2FF] text-[#51607A] hover:text-[#17143F]"
                    }`}
                  >
                    <Clock size={14} className={revisionIds.includes(activeQuestion.id) ? "text-amber-600" : ""} />
                    <span>{revisionIds.includes(activeQuestion.id) ? "Needs Revision" : "Review Later"}</span>
                  </button>
                </div>

                <Link
                  href="/interview/prep"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition no-underline shadow-xs"
                >
                  <span>Practice in Prep Workspace</span>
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
