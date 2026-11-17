"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  X,
  Sparkles,
  ChevronRight,
  BookOpen
} from "lucide-react";

export interface QuestionItem {
  id: string;
  category: string;
  role: string;
  experienceLevel: string;
  difficulty: string;
  questionType: string;
  question: string;
  whyInterviewersAsk: string;
  whatStrongAnswerCovers: string[];
  commonMistakes: string[];
  keyConcepts: string[];
  sampleAnswerStructure: string[];
  expectedConcepts: string[];
  idealAnswer: string;
}

interface Props {
  targetRole?: string;
  onPracticeQuestion?: (q: QuestionItem) => void;
}

export function QuestionBankExplorer({
  targetRole = "Machine Learning / AI Engineer",
  onPracticeQuestion,
}: Props) {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<QuestionItem | null>(null);
  const [showFramework, setShowFramework] = useState(false);

  const TOPICS = [
    "All",
    "Machine Learning",
    "Python",
    "System Design",
    "Behavioral",
    "SQL",
    "Data Structures",
    "Cloud & MLOps",
  ];

  const DIFFICULTIES = ["All", "Fundamental", "Intermediate", "Advanced"];
  const TYPES = ["All", "Technical", "Behavioral", "System Design", "HR"];

  // Fetch or populate questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const queryParams = new URLSearchParams();
        if (searchQuery) queryParams.set("query", searchQuery);
        if (selectedTopic !== "All") queryParams.set("category", selectedTopic);
        if (selectedDifficulty !== "All") queryParams.set("difficulty", selectedDifficulty);

        const res = await fetch(`http://localhost:8000/interview/question-bank?${queryParams.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (json.questions && json.questions.length > 0) {
            setQuestions(json.questions);
            return;
          }
        }
      } catch (e) {
        // Fallback to rich role-aware seed questions
      }

      // Default curated questions if backend search returns empty
      setQuestions([
        {
          id: "ml-1",
          category: "Machine Learning",
          role: "Machine Learning / AI Engineer",
          experienceLevel: "Mid-Senior",
          difficulty: "Intermediate",
          questionType: "Technical",
          question: "Explain gradient descent and how learning rate affects convergence and optimization dynamics.",
          whyInterviewersAsk: "Evaluates foundational understanding of first-order optimization, saddle points, and oscillation behavior in deep architectures.",
          whatStrongAnswerCovers: [
            "Mathematical formulation of loss gradient updates",
            "Effects of too small vs too large learning rates (divergence vs stalling)",
            "Momentum and adaptive learning rate algorithms (Adam, RMSprop, Cosine Annealing)",
          ],
          commonMistakes: [
            "Failing to mention momentum or gradient clipping",
            "Confusing batch gradient descent with stochastic mini-batch gradient descent",
          ],
          keyConcepts: ["Learning Rate", "Convergence", "Loss Landscape", "Momentum", "Adam"],
          sampleAnswerStructure: [
            "Define objective function and gradient update rule: θ = θ - η∇L(θ)",
            "Explain the three convergence regimes: high η (oscillations/divergence), low η (slow crawl/local minima trapping), and optimal η",
            "Discuss learning rate schedules (warmup + decay) and adaptive optimizers",
          ],
          expectedConcepts: ["Gradient", "Learning Rate", "Convergence", "Loss Surface"],
          idealAnswer: "Gradient descent updates parameters iteratively in the negative gradient direction of the loss function. The learning rate η controls the step size: if too small, convergence is prohibitively slow and prone to getting stuck in plateaus; if too large, parameter updates can overshoot minima and diverge...",
        },
        {
          id: "sys-1",
          category: "System Design",
          role: "Machine Learning / AI Engineer",
          experienceLevel: "Senior",
          difficulty: "Intermediate",
          questionType: "System Design",
          question: "How would you design a scalable real-time recommendation system handling 100M daily active users?",
          whyInterviewersAsk: "Tests your ability to architect end-to-end ML inference pipelines under strict latency (<100ms) and throughput constraints.",
          whatStrongAnswerCovers: [
            "Two-stage pipeline: Candidate Retrieval (ANN vector search) + Neural Ranking",
            "Low-latency feature store architecture (Redis/Feast)",
            "Real-time event streaming via Kafka for user context updates",
            "Fallback heuristics when models time out",
          ],
          commonMistakes: [
            "Attempting to evaluate complex neural rankers across the entire catalog of millions of items directly",
            "Ignoring cold-start problems and data drift",
          ],
          keyConcepts: ["Vector Search", "ANN", "Feature Store", "Two-Stage Ranking", "Caching"],
          sampleAnswerStructure: [
            "Clarify functional requirements (latency SLOs, item catalog size, update frequency)",
            "High-level architecture: Retrieval service -> Feature fetcher -> Ranking service -> Re-ranking/diversity filter",
            "Deep dive into candidate generation with embeddings and HNSW index",
          ],
          expectedConcepts: ["Candidate Generation", "Ranking", "Feature Store", "Low Latency"],
          idealAnswer: "A production recommendation system decomposes into candidate retrieval and heavy ranking...",
        },
        {
          id: "py-1",
          category: "Python",
          role: "Machine Learning / AI Engineer",
          experienceLevel: "Mid",
          difficulty: "Fundamental",
          questionType: "Technical",
          question: "How does Python's Global Interpreter Lock (GIL) affect multithreading vs multiprocessing in CPU-bound tasks?",
          whyInterviewersAsk: "Verifies whether the candidate understands Python memory management, concurrency models, and when to spawn worker processes.",
          whatStrongAnswerCovers: [
            "GIL prevents simultaneous execution of multiple native bytecode threads in CPython",
            "I/O-bound operations release the GIL, making threads suitable for network/disk operations",
            "CPU-bound tasks require multiprocessing to utilize multiple physical CPU cores",
          ],
          commonMistakes: [
            "Claiming threads in Python can speed up matrix multiplication or heavy math without C extensions",
          ],
          keyConcepts: ["GIL", "CPython", "Multithreading", "Multiprocessing", "Concurrency"],
          sampleAnswerStructure: [
            "Define GIL purpose: memory management safety with reference counting",
            "Contrast I/O bound vs CPU bound behavior",
            "Provide multiprocessing.Pool or C-extension (NumPy/PyTorch) workarounds",
          ],
          expectedConcepts: ["GIL", "Reference Counting", "CPU-bound", "Multiprocessing"],
          idealAnswer: "CPython's GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes concurrently...",
        },
        {
          id: "beh-1",
          category: "Behavioral",
          role: "Machine Learning / AI Engineer",
          experienceLevel: "All",
          difficulty: "Intermediate",
          questionType: "Behavioral",
          question: "Tell me about a time an ML model failed to deliver expected offline metrics in production, and how you resolved it.",
          whyInterviewersAsk: "Assesses debugging skills, humility, data integrity awareness, and training/serving skew detection.",
          whatStrongAnswerCovers: [
            "STAR structure: Clear business stakes and baseline expectation",
            "Root cause analysis: Train/serve feature distribution skew or label leakage",
            "Corrective action: Monitoring alerts, shadow deployments, and post-mortem learnings",
          ],
          commonMistakes: [
            "Blaming the data engineers or stakeholders instead of owning the failure",
            "Vague outcome without quantifiable metrics",
          ],
          keyConcepts: ["STAR Framework", "Train-Serve Skew", "Model Monitoring", "Ownership"],
          sampleAnswerStructure: [
            "Situation & Task: High AUC offline but high drop-off in production",
            "Action: Investigated feature pipelines, discovered time-travel leakage in timestamp features",
            "Result: Retrained on strict point-in-time joins, restored conversion by 14%",
          ],
          expectedConcepts: ["Data Leakage", "Train-Serve Skew", "Root Cause", "Action"],
          idealAnswer: "In a previous fraud detection pipeline, our model achieved a 0.94 ROC-AUC in cross-validation but spiked false positives in production...",
        },
      ]);
    };

    fetchQuestions();
  }, [searchQuery, selectedTopic, selectedDifficulty]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter((item) => item !== id));
    } else {
      setSavedIds([...savedIds, id]);
    }
  };

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch =
      !searchQuery ||
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic =
      selectedTopic === "All" || q.category.toLowerCase() === selectedTopic.toLowerCase();
    const matchesDifficulty =
      selectedDifficulty === "All" || q.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    const matchesType =
      selectedType === "All" || q.questionType.toLowerCase() === selectedType.toLowerCase();

    return matchesSearch && matchesTopic && matchesDifficulty && matchesType;
  });

  return (
    <div className="w-full flex flex-col gap-6 max-w-5xl mx-auto text-[#111827] dark:text-white">
      {/* Top Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#111827] dark:text-white leading-tight m-0">
          Question bank
        </h1>
        <p className="text-[14px] text-[#6B7280] dark:text-neutral-400 font-normal m-0">
          Practice the questions most relevant to{" "}
          <span className="text-[#111827] dark:text-white font-medium">{targetRole}</span>.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-3.5">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-3 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by concept, topic, or keyword..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E5E7EB] dark:border-neutral-700 bg-white dark:bg-neutral-900 text-[#111827] dark:text-white text-[13px] focus:outline-none focus:ring-1 focus:ring-[#6941F5]/20"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[12px]">
          <span className="text-[#6B7280] dark:text-neutral-400 mr-1 font-medium">Topic:</span>
          {TOPICS.slice(0, 6).map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer border ${
                selectedTopic === topic
                  ? "bg-[#111827] dark:bg-white text-white dark:text-black border-transparent font-medium"
                  : "bg-[#F4F6F9] dark:bg-neutral-800 text-[#4B5563] dark:text-neutral-300 border-[#E5E7EB] dark:border-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Question List (Not Giant Cards) */}
      <div className="bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="px-5 py-3 border-b border-[#E5E7EB] dark:border-neutral-800 flex items-center justify-between text-[12px] font-medium text-[#6B7280] dark:text-neutral-400">
          <span>{filteredQuestions.length} Questions</span>
          <span>Sorted by role relevance</span>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-neutral-800">
          {filteredQuestions.map((q) => (
            <div
              key={q.id}
              onClick={() => {
                setSelectedQuestion(q);
                setShowFramework(false);
              }}
              className="p-4 sm:p-5 hover:bg-[#FAF9F7] dark:hover:bg-neutral-850/60 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-medium text-[#17143F] dark:text-[#E7E3F5] bg-[#6941F5]/10 dark:bg-[#6941F5]/20 px-2 py-0.5 rounded">
                    {q.category}
                  </span>
                  <span className="text-[11px] font-medium text-[#4B5563] dark:text-neutral-400 bg-[#F3F4F6] dark:bg-neutral-800 px-2 py-0.5 rounded">
                    {q.difficulty}
                  </span>
                  <span className="text-[11px] text-[#9CA3AF] dark:text-neutral-500">
                    · {q.questionType}
                  </span>
                </div>

                <h3 className="text-[14px] sm:text-[15px] font-medium text-[#111827] dark:text-white group-hover:text-[#6941F5] dark:group-hover:text-[#E7E3F5] transition-colors leading-snug m-0">
                  {q.question}
                </h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onPracticeQuestion) onPracticeQuestion(q);
                    else {
                      setSelectedQuestion(q);
                      setShowFramework(false);
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-[12px] font-medium transition-colors cursor-pointer border-none shadow-2xs"
                >
                  Practice
                </button>

                <button
                  type="button"
                  onClick={(e) => toggleSave(q.id, e)}
                  className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white transition-colors bg-transparent border-none cursor-pointer"
                >
                  {savedIds.includes(q.id) ? (
                    <BookmarkCheck size={16} className="text-[#17143F] dark:text-[#E7E3F5]" />
                  ) : (
                    <Bookmark size={16} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── QUESTION DETAILS MODAL / DRAWER ─────────────────────── */}
      {selectedQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#18181B] rounded-2xl border border-[#E5E7EB] dark:border-neutral-800 shadow-2xl p-6 sm:p-7 space-y-5 text-[#111827] dark:text-white">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB] dark:border-neutral-800">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-[#17143F] dark:text-[#E7E3F5] bg-[#6941F5]/10 px-2 py-0.5 rounded">
                    {selectedQuestion.category}
                  </span>
                  <span className="text-[11px] font-medium text-[#4B5563] dark:text-neutral-400 bg-[#F3F4F6] dark:bg-neutral-800 px-2 py-0.5 rounded">
                    {selectedQuestion.difficulty}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#111827] dark:text-white leading-snug m-0">
                  {selectedQuestion.question}
                </h3>
              </div>

              <button
                onClick={() => setSelectedQuestion(null)}
                className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors border-none bg-transparent cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Why It Matters */}
            <div className="p-4 rounded-lg bg-[#FAF9F7] dark:bg-neutral-850 border border-[#E5E2DC] dark:border-neutral-750">
              <div className="text-[11px] font-semibold text-[#17143F] dark:text-[#E7E3F5] mb-1">
                Why interviewers ask this:
              </div>
              <p className="text-[13px] text-[#4B5563] dark:text-neutral-300 leading-relaxed m-0">
                {selectedQuestion.whyInterviewersAsk}
              </p>
            </div>

            {/* Framework / Structure */}
            {showFramework && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="text-[12px] font-semibold text-[#111827] dark:text-white">
                  Sample Answer Structure:
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-[13px] text-[#4B5563] dark:text-neutral-300">
                  {selectedQuestion.sampleAnswerStructure.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB] dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setShowFramework(!showFramework)}
                className="text-[13px] font-medium text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent border-none p-0 cursor-pointer"
              >
                {showFramework ? "Hide framework" : "View framework"}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedQuestion(null)}
                  className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4B5563] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent border-none cursor-pointer"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const q = selectedQuestion;
                    setSelectedQuestion(null);
                    if (onPracticeQuestion) onPracticeQuestion(q);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-[13px] font-medium transition-colors shadow-xs cursor-pointer border-none"
                >
                  <span>Practice this question</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
