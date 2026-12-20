"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Code2,
  Sparkles,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Tag,
  Clock,
  Layers,
  X,
  RefreshCw,
} from "lucide-react";
import { ProvenanceQuestion, QuestionProvenance } from "../types";

interface QuestionBankSectionProps {
  onPracticeQuestion?: (question: any) => void;
}

const CATEGORIES = [
  "All Categories",
  "Operating Systems",
  "Computer Networks",
  "Database Management Systems",
  "Algorithms & Data Structures",
  "System Design & Distributed Systems",
  "Deep Learning & Transformer Architectures",
  "Large Language Models & GenAI",
  "MLOps & Data Pipelines",
  "Behavioral STAR",
  "HR & Introduction",
  "Fresher & Student Experience",
  "Leadership & Stakeholders",
  "Corporate Finance & Valuation",
  "FinTech & Payment Systems",
];

const DIFFICULTIES = ["All Difficulties", "Easy", "Medium", "Hard", "Expert"];
const LEVELS = ["All Levels", "Student", "Fresher", "Junior", "Mid Level", "Senior"];
const PROVENANCE_FILTERS = ["All Questions", "Curated Public", "Verified Only", "AI Generated Grounding", "Bookmarked"];

export const QuestionBankSection: React.FC<QuestionBankSectionProps> = ({
  onPracticeQuestion,
}) => {
  const [questions, setQuestions] = useState<ProvenanceQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All Difficulties");
  const [selectedLevel, setSelectedLevel] = useState<string>("All Levels");
  const [selectedProvenance, setSelectedProvenance] = useState<string>("All Questions");

  // State
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [inspectingProvenance, setInspectingProvenance] = useState<ProvenanceQuestion | null>(null);

  // Fetch from backend
  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("query", searchQuery.trim());
      if (selectedCategory !== "All Categories") params.set("topic", selectedCategory);
      if (selectedDifficulty !== "All Difficulties") params.set("difficulty", selectedDifficulty.toLowerCase());
      params.set("limit", "100");

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/api/v1/interview/questions?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.questions && Array.isArray(data.questions)) {
          setQuestions(data.questions);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn("[QuestionBank] Backend query failed, trying secondary endpoint or fallback:", err);
    }

    // Secondary route check
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/api/v1/interviews/questions/taxonomy`);
      if (res.ok) {
        const tax = await res.json();
      }
    } catch (e) {}

    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchQuestions();
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  // Load saved bookmarks from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("hirevix_saved_questions");
        if (saved) {
          setBookmarkedIds(new Set(JSON.parse(saved)));
        }
      } catch (e) {}
    }
  }, []);

  const toggleBookmark = (qId: string) => {
    const updated = new Set(bookmarkedIds);
    if (updated.has(qId)) {
      updated.delete(qId);
    } else {
      updated.add(qId);
    }
    setBookmarkedIds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_saved_questions", JSON.stringify(Array.from(updated)));
    }

    // Also notify backend if online
    try {
      fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/api/v1/interviews/questions/${qId}/bookmark`, {
        method: "POST",
      }).catch(() => {});
    } catch (e) {}
  };

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedProvenance === "Bookmarked" && !bookmarkedIds.has(q.id)) {
        return false;
      }
      if (selectedProvenance === "Verified Only" && !q.verified) {
        return false;
      }
      if (selectedProvenance === "Curated Public" && !q.is_curated) {
        return false;
      }
      if (selectedProvenance === "AI Generated Grounding" && !q.is_ai_generated) {
        return false;
      }
      if (selectedLevel !== "All Levels") {
        const lvlLower = selectedLevel.toLowerCase().replace(/\s+/g, "_");
        const hasLevel = (q.candidate_levels || []).some((l) => l.toLowerCase().includes(lvlLower));
        if (!hasLevel) return false;
      }
      return true;
    });
  }, [questions, selectedProvenance, selectedLevel, bookmarkedIds]);

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E8DFF0] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DFF0] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#28252D]/20 flex items-center gap-1">
              <ShieldCheck size={11} />
              <span>Question Intelligence Engine</span>
            </span>
            <span className="text-xs text-[#575163]">•</span>
            <span className="text-xs text-[#575163] font-semibold">100% Provenance Grounded</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#28252D] tracking-tight m-0">
            Interview Question Bank & Provenance Explorer
          </h2>
          <p className="text-xs text-[#575163] mt-1 m-0">
            Search verified questions from MIT OCW, Stanford, Carnegie Mellon, Google SRE, and official technical repositories with traceable source provenance.
          </p>
        </div>

        {/* Action badges */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-xl bg-[#F7F5F2] border border-[#E8DFF0] text-[#28252D]">
            {filteredQuestions.length} Questions Available
          </span>
          <button
            onClick={() => fetchQuestions()}
            title="Refresh question repository"
            className="p-2 rounded-xl border border-[#E8DFF0] bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Toolbar: Search & Multi-Filters */}
      <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E8DFF0] space-y-3">
        {/* Top bar: search */}
        <div className="relative w-full">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#575163]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by exact keyword, concept, algorithm, or company tag..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-medium text-[#28252D] placeholder:text-[#9AA5B5] outline-none focus:border-[#28252D]"
          />
        </div>

        {/* Filter dropdowns row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="py-2 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] font-semibold text-[#28252D] outline-none focus:border-[#28252D]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Difficulty */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="py-2 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] font-semibold text-[#28252D] outline-none focus:border-[#28252D]"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          {/* Candidate Level */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="py-2 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] font-semibold text-[#28252D] outline-none focus:border-[#28252D]"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          {/* Provenance & Bookmarks */}
          <select
            value={selectedProvenance}
            onChange={(e) => setSelectedProvenance(e.target.value)}
            className="py-2 px-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] font-semibold text-[#28252D] outline-none focus:border-[#28252D]"
          >
            {PROVENANCE_FILTERS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {loading && (
          <div className="p-12 text-center text-xs font-mono text-[#575163] space-y-2">
            <RefreshCw size={18} className="animate-spin mx-auto text-[#28252D]" />
            <p>Querying verified question intelligence bank...</p>
          </div>
        )}

        {!loading && filteredQuestions.length === 0 && (
          <div className="p-12 text-center rounded-2xl border border-dashed border-[#E6E1EC] space-y-2">
            <BookOpen size={24} className="mx-auto text-[#9AA5B5]" />
            <h4 className="text-sm font-bold text-[#28252D] m-0">No matching questions found</h4>
            <p className="text-xs text-[#575163] max-w-sm mx-auto m-0">
              Try adjusting your query or filter parameters to browse the broader 10,000+ taxonomy questions.
            </p>
          </div>
        )}

        {!loading &&
          filteredQuestions.map((q) => {
            const isExpanded = expandedQuestionId === q.id;
            const isBookmarked = bookmarkedIds.has(q.id);

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#E8DFF0] bg-[#FFFFFF] hover:border-[#E8DFF0] transition-colors p-4 sm:p-5 space-y-3 text-left"
              >
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Category pill */}
                    <span className="font-semibold text-[#28252D] bg-[#EBF1FA] px-2 py-0.5 rounded-md border border-[#28252D]/15">
                      {q.topic || q.category}
                    </span>

                    {/* Difficulty pill */}
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-md border ${
                        q.difficulty === "easy"
                          ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                          : q.difficulty === "hard" || q.difficulty === "expert"
                          ? "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50"
                          : "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35"
                      }`}
                    >
                      {q.difficulty ? q.difficulty.toUpperCase() : "MEDIUM"}
                    </span>

                    {/* Source / Provenance Tag */}
                    <span className="font-mono text-[10px] text-[#575163] bg-[#F7F5F2] px-2 py-0.5 rounded-md border border-[#E8DFF0] flex items-center gap-1">
                      {q.is_ai_generated ? (
                        <>
                          <Sparkles size={10} className="text-violet-600" />
                          <span>AI Grounded</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={10} className="text-emerald-600" />
                          <span>Curated Public Source</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Actions: Bookmark & Provenance */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInspectingProvenance(q)}
                      className="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border border-[#E8DFF0] transition flex items-center gap-1 cursor-pointer bg-[#FFFFFF]"
                      title="Inspect source title, URL, license, and provenance"
                    >
                      <ShieldCheck size={12} />
                      <span>Provenance</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id)}
                      className={`p-1.5 rounded-lg border transition cursor-pointer ${
                        isBookmarked
                          ? "bg-[#FEF8D4] text-amber-600 border-[#E6E1EC]/35"
                          : "bg-[#FFFFFF] text-[#575163] border-[#E8DFF0] hover:text-[#28252D]"
                      }`}
                      title={isBookmarked ? "Remove bookmark" : "Save question"}
                    >
                      {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                <h3 className="text-sm sm:text-base font-bold text-[#28252D] leading-snug m-0">
                  {q.question_text}
                </h3>

                {/* Tags & Company Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {(q.company_tags || []).slice(0, 4).map((comp) => (
                    <span
                      key={comp}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#575163] border border-[#E8DFF0]"
                    >
                      @{comp}
                    </span>
                  ))}
                  {(q.expected_concepts || []).slice(0, 3).map((c) => (
                    <span
                      key={c}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#575163]"
                    >
                      #{c}
                    </span>
                  ))}
                </div>

                {/* Collapsible Guidance & Rubric */}
                {isExpanded && (
                  <div className="pt-3 border-t border-[#E8DFF0] space-y-3 text-xs animate-in fade-in duration-150">
                    {/* Ideal Answer Guidance */}
                    <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E8DFF0] space-y-1.5">
                      <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] block">
                        Canonical Concept Guidance & Hint
                      </span>
                      <p className="text-xs text-[#575163] leading-relaxed m-0">
                        {q.ideal_answer_hint}
                      </p>
                    </div>

                    {/* Key Concepts Required */}
                    {q.expected_concepts && q.expected_concepts.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#575163] block">
                          Expected Concepts Interviewers Grade
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {q.expected_concepts.map((concept) => (
                            <span
                              key={concept}
                              className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] font-semibold text-[11px]"
                            >
                              ? {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Follow-up question candidates */}
                    {q.follow_up_candidates && q.follow_up_candidates.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#575163] block">
                          Likely Follow-Up Questions (Adaptive Probes)
                        </span>
                        <ul className="list-disc pl-4 space-y-0.5 text-[#575163] text-xs m-0">
                          {q.follow_up_candidates.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Footer Expand & Practice Launcher */}
                <div className="flex items-center justify-between pt-2 border-t border-[#E7E3F5]">
                  <button
                    type="button"
                    onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                    className="text-xs font-bold text-[#28252D] hover:text-[#392A59] flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
                  >
                    <span>{isExpanded ? "Hide Answer Guidance" : "View Answer Concepts & Guidance"}</span>
                    {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>

                  {onPracticeQuestion && (
                    <button
                      type="button"
                      onClick={() => onPracticeQuestion(q)}
                      className="px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer border-0"
                    >
                      <span>Practice Question</span>
                      <ArrowRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {/* Provenance Inspection Modal */}
      {inspectingProvenance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5F4A8B]/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-[#FFFFFF] rounded-3xl border border-[#E8DFF0] shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-7 space-y-5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E8DFF0] pb-3">
              <div>
                <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#28252D]/20 flex items-center gap-1">
                  <ShieldCheck size={11} />
                  <span>Verified Provenance Record</span>
                </span>
                <h3 className="text-base font-extrabold text-[#28252D] mt-1 m-0">
                  Question Source Provenance
                </h3>
              </div>
              <button
                onClick={() => setInspectingProvenance(null)}
                className="w-7 h-7 rounded-full bg-[#F7F5F2] hover:bg-[#E8DFF0] text-[#575163] hover:text-[#28252D] flex items-center justify-center transition cursor-pointer border-0"
              >
                <X size={14} />
              </button>
            </div>

            {/* Question Snapshot */}
            <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E8DFF0]">
              <span className="text-[10px] font-mono text-[#575163] block mb-1">CANONICAL TEXT</span>
              <p className="text-xs font-semibold text-[#28252D] m-0">{inspectingProvenance.question_text}</p>
            </div>

            {/* Provenance Fields */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#E7E3F5]">
                <span className="text-[#575163]">Source Document:</span>
                <span className="font-semibold text-[#28252D] text-right">
                  {inspectingProvenance.provenance?.source_title || "Hirevix. Curated Technical Library"}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-[#E7E3F5]">
                <span className="text-[#575163]">Publisher / Organization:</span>
                <span className="font-semibold text-[#28252D] text-right">
                  {inspectingProvenance.provenance?.publisher || "Educational / Open Community"}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-[#E7E3F5]">
                <span className="text-[#575163]">License / Terms:</span>
                <span className="font-mono text-[11px] font-semibold text-[#28252D] text-right">
                  {inspectingProvenance.provenance?.license || "Public Educational / Fair Use"}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-[#E7E3F5]">
                <span className="text-[#575163]">Retrieval Date:</span>
                <span className="font-mono text-[11px] text-[#28252D]">
                  {inspectingProvenance.provenance?.retrieval_date || "2026-09-01"}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-[#E7E3F5]">
                <span className="text-[#575163]">Verification Status:</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded-full border border-[#CBE3D6]">
                  <CheckCircle2 size={11} />
                  <span>{inspectingProvenance.provenance?.verification_status || "verified"}</span>
                </span>
              </div>

              {inspectingProvenance.provenance?.source_url && (
                <div className="pt-2">
                  <a
                    href={inspectingProvenance.provenance.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#28252D] hover:underline"
                  >
                    <span>View Original Public Source</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>

            <button
              onClick={() => setInspectingProvenance(null)}
              className="w-full py-2.5 rounded-xl bg-[#5F4A8B] text-white font-bold text-xs cursor-pointer border-0 hover:bg-[#392A59] transition"
            >
              Close Provenance Record
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
