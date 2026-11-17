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
} from "lucide-react";
import toast from "react-hot-toast";
import { InterviewHubNav } from "./InterviewHubNav";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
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
];

export function QuestionBankWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<InterviewQuestion | null>(null);

  // Load saved question bookmarks
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_saved_interview_questions");
        if (stored) setSavedIds(JSON.parse(stored));
      } catch {}
    }
  }, []);

  // Toggle bookmark persistence
  const toggleSaveQuestion = (id: string) => {
    let updated: string[];
    if (savedIds.includes(id)) {
      updated = savedIds.filter((item) => item !== id);
      toast.success("Question removed from saved bookmarks.");
    } else {
      updated = [...savedIds, id];
      toast.success("Question bookmarked in Question Bank!");
    }
    setSavedIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_saved_interview_questions", JSON.stringify(updated));
    }
  };

  const CATEGORIES = [
    "All",
    "Coding",
    "System Design",
    "AI Engineering",
    "Behavioral",
    "SQL",
    "Cloud & DevOps",
    "HR & Culture",
  ];

  const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return EXTENDED_QUESTIONS.filter((q) => {
      // Category match
      if (selectedCategory !== "All" && q.category !== selectedCategory) {
        return false;
      }
      // Difficulty match
      if (selectedDifficulty !== "All" && q.difficulty !== selectedDifficulty) {
        return false;
      }
      // Saved only match
      if (showSavedOnly && !savedIds.includes(q.id)) {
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
  }, [selectedCategory, selectedDifficulty, showSavedOnly, savedIds, searchQuery]);

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── Sub-Navigation ── */}
      <InterviewHubNav activeTab="questions" targetRole={targetRole} />

      {/* ── 01. HEADER & DISCOVERY HERO ── */}
      <section className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-r from-[#FAF8FF] via-[#F8F7FF] to-white border border-[#E9E2FF] shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interview Arena &bull; Curated Question Bank</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#17143F] tracking-tight leading-tight m-0">
              Searchable Interview Question Library
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
              Inspect real technical, architectural, and behavioral questions asked by top tech employers, complete with structured frameworks and time-space analysis.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowSavedOnly(!showSavedOnly)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                showSavedOnly
                  ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                  : "bg-white border-[#E9E2FF] text-[#17143F] hover:bg-[#FAF8FF]"
              }`}
            >
              <Bookmark size={14} className={showSavedOnly ? "fill-white" : ""} />
              <span>Saved Questions ({savedIds.length})</span>
            </button>
          </div>
        </div>

        {/* ── Filters & Real-Time Search Bar ── */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-96">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, keyword, or problem name..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-medium text-[#17143F] bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20"
              />
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-[11px] font-mono font-bold text-[#51607A] uppercase shrink-0">
                Difficulty:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {DIFFICULTIES.map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer border ${
                      selectedDifficulty === diff
                        ? "bg-[#6941F5] border-[#6941F5] text-white"
                        : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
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
      </section>

      {/* ── 02. QUESTION CARDS GRID ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#51607A]">
          <span className="font-mono font-semibold">
            Showing {filteredQuestions.length} Question{filteredQuestions.length !== 1 ? "s" : ""}
          </span>
          {(selectedCategory !== "All" ||
            selectedDifficulty !== "All" ||
            showSavedOnly ||
            searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedDifficulty("All");
                setShowSavedOnly(false);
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

              {/* Actions */}
              <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleSaveQuestion(activeQuestion.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#51607A] hover:text-[#17143F] cursor-pointer"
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
                      ? "Saved in Bookmarks"
                      : "Save to Bookmarks"}
                  </span>
                </button>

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
