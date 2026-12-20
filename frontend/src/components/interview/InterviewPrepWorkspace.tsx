"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Code2,
  Server,
  Layers,
  UserCheck,
  Award,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Send,
  HelpCircle,
  Lightbulb,
  Mic,
  MicOff,
  RotateCcw,
} from "lucide-react";
import toast from "react-hot-toast";
import { InterviewHubNav } from "./InterviewHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import { generatePersonalizedPreparationPlan } from "@/src/modules/interview/services/interviewIntelligenceEngine";
import { PreparationPlanDay } from "@/src/modules/interview/types";

export interface PracticeDrill {
  id: string;
  category: "Coding" | "System Design" | "Technical" | "Behavioral";
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedMinutes: number;
  prompt: string;
  hints: string[];
  expectedConcepts: string[];
  approach: string;
}

const PRACTICE_DRILLS: PracticeDrill[] = [
  {
    id: "drill-sys-1",
    category: "System Design",
    title: "Design a High-Throughput Notification Service (100k events/sec)",
    difficulty: "Medium",
    estimatedMinutes: 30,
    prompt:
      "Architect a multi-channel notification engine capable of sustaining 100,000 incoming push notifications and emails per second with deduplication and user preference rate-limiting.",
    hints: [
      "Use distributed message brokers (Kafka or RabbitMQ) partitioned by user_id to preserve ordering.",
      "Implement a Redis-based token bucket rate limiter to prevent spamming users.",
      "Use idempotent message IDs with a Redis TTL set to filter duplicate webhooks.",
    ],
    expectedConcepts: [
      "Kafka / Message Queue Partitioning",
      "Rate Limiting (Token Bucket)",
      "Idempotency & Deduplication",
      "Worker Pool & Circuit Breakers",
    ],
    approach:
      "Ingest API -> Enqueue to Kafka topic partitioned by recipient_id -> Rate Limiter checks Redis token bucket -> Worker consumer group executes delivery -> Status callback recorded in PostgreSQL.",
  },
  {
    id: "drill-tech-1",
    category: "Technical",
    title: "PostgreSQL B-Tree Indexing vs Hash Indexing Trade-offs",
    difficulty: "Medium",
    estimatedMinutes: 20,
    prompt:
      "Explain when to use B-Tree indexes versus Hash indexes in PostgreSQL. How does composite column ordering affect query planner index scans?",
    hints: [
      "B-Tree indexes support equality (=), range queries (<, >, BETWEEN), and sorting (ORDER BY).",
      "Hash indexes only support strict equality (=) comparisons.",
      "In composite indexes (A, B), queries filtering on B alone cannot utilize the index due to left-prefix matching rules.",
    ],
    expectedConcepts: [
      "Left-Prefix Matching Rule",
      "Equality vs Range Scan Support",
      "EXPLAIN ANALYZE Verification",
      "Index Maintenance Overhead",
    ],
    approach:
      "B-Tree is the default general-purpose structure maintaining sorted pointers. Hash indexes store 32-bit hashes useful for high-cardinality equality lookups but cannot do range scans. For composite index (A, B), index order must match query selectivity.",
  },
  {
    id: "drill-beh-1",
    category: "Behavioral",
    title: "Describe a Time You Resolved a Critical Production Incident (STAR)",
    difficulty: "Medium",
    estimatedMinutes: 20,
    prompt:
      "Walk through a high-severity production outage or latency regression you resolved. How did you coordinate triage, communicate with stakeholders, and implement permanent preventive measures?",
    hints: [
      "Situation: State the user impact and metric regression (e.g. p99 latency spiked to 4.2s).",
      "Task: Your explicit technical ownership in isolating the root cause.",
      "Action: Systematic troubleshooting using distributed traces, rollback, or hotfix deployment.",
      "Result: Recovery time (MTTR), post-mortem root cause analysis, and permanent regression alerts.",
    ],
    expectedConcepts: [
      "STAR Framework Structure",
      "Quantifiable Metric Impact",
      "Post-Mortem & Blameless RCA",
      "Automated Alerting Improvements",
    ],
    approach:
      "Frame with STAR: Detail the high stakes, explain the telemetry triage (OpenTelemetry/Prometheus), explain the immediate mitigation vs long-term fix, and quantify the reliability improvement.",
  },
  {
    id: "drill-code-1",
    category: "Coding",
    title: "LRU Cache Implementation with O(1) Get and Put",
    difficulty: "Hard",
    estimatedMinutes: 30,
    prompt:
      "Design a Least Recently Used (LRU) Cache sustaining O(1) time complexity for both get(key) and put(key, value) operations under capacity limits.",
    hints: [
      "A hash table enables O(1) key lookups.",
      "A doubly linked list enables O(1) node removal and head insertion.",
      "Combine both: the hash table stores pointers to doubly linked list nodes.",
    ],
    expectedConcepts: [
      "Doubly Linked List Composition",
      "Hash Map Node Pointers",
      "Sentinel Head and Tail Nodes",
      "O(1) Eviction Mechanics",
    ],
    approach:
      "Maintain dummy head and tail sentinel nodes. On get, unlink the target node and re-insert behind head. On put, insert at head; if capacity exceeded, unchain tail.prev and purge from hash map.",
  },
];

export function InterviewPrepWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const { resumeData } = useResume();

  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // 21-Day Plan state
  const [completedDays, setCompletedDays] = useState<string[]>([]);
  const [planDays, setPlanDays] = useState<PreparationPlanDay[]>([]);
  const [selectedWeek, setSelectedWeek] = useState<number>(1);

  // Active Practice Drill state
  const [activeDrill, setActiveDrill] = useState<PracticeDrill>(PRACTICE_DRILLS[0]);
  const [userAnswer, setUserAnswer] = useState<string>("");
  const [showHints, setShowHints] = useState<boolean>(false);
  const [showEvaluation, setShowEvaluation] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // Load completed days from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_interview_prep_completed_days");
        if (stored) {
          setCompletedDays(JSON.parse(stored));
        } else {
          setCompletedDays([]);
        }
      } catch {}
    }

    const candidateSkills = [
      ...(profile.skills || []),
      ...(profile.technicalSkills?.map((s) => s.name) || []),
      ...(Array.isArray(resumeData?.skills) ? resumeData.skills : []),
    ];
    setPlanDays(generatePersonalizedPreparationPlan(targetRole, candidateSkills));
  }, [targetRole, profile, resumeData]);

  // Toggle milestone completion
  const handleToggleDay = (dayId: string) => {
    let updated: string[];
    if (completedDays.includes(dayId)) {
      updated = completedDays.filter((id) => id !== dayId);
    } else {
      updated = [...completedDays, dayId];
      toast.success("Milestone marked complete!");
    }
    setCompletedDays(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "hirevix_interview_prep_completed_days",
        JSON.stringify(updated)
      );
    }
  };

  // Switch active practice drill
  const handleSelectDrill = (drill: PracticeDrill) => {
    setActiveDrill(drill);
    setUserAnswer("");
    setShowHints(false);
    setShowEvaluation(false);
  };

  // Evaluate candidate's written response against expected concepts
  const conceptMatches = useMemo(() => {
    if (!userAnswer.trim()) return [];
    const textLower = userAnswer.toLowerCase();
    return activeDrill.expectedConcepts.map((concept) => {
      const keywords = concept.toLowerCase().split(/[\s/()]+/);
      const isCovered = keywords.some((kw) => kw.length > 3 && textLower.includes(kw));
      return { concept, isCovered };
    });
  }, [userAnswer, activeDrill]);

  // Speech Recognition integration (browser native with graceful fallback)
  const handleToggleSpeech = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    if (
      typeof window !== "undefined" &&
      ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)
    ) {
      try {
        const SpeechRecognition =
          (window as any).SpeechRecognition ||
          (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsRecording(true);
          toast("Listening... Speak your response clearly.");
        };

        recognition.onresult = (event: any) => {
          let transcript = "";
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            transcript += event.results[i][0].transcript;
          }
          if (transcript) {
            setUserAnswer((prev) => (prev ? `${prev} ${transcript}` : transcript));
          }
        };

        recognition.onerror = () => {
          setIsRecording(false);
          toast.error("Microphone input stopped. You can continue typing.");
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognition.start();
      } catch {
        toast.error("Audio recording not supported in this browser. Please type your response.");
      }
    } else {
      toast("Voice transcription not supported on this browser. Type your answer directly.");
    }
  };

  // Filter plan days by week
  const filteredPlanDays = useMemo(() => {
    return planDays.filter((d) => d.weekNumber === selectedWeek);
  }, [planDays, selectedWeek]);

  const completionRate = useMemo(() => {
    return Math.round((completedDays.length / Math.max(1, planDays.length)) * 100);
  }, [completedDays, planDays]);

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── Sub-Navigation ── */}
      <InterviewHubNav activeTab="prep" targetRole={targetRole} />

      {/* ── 01. EDITORIAL HEADER & PREPARATION STUDIO ── */}
      <section className="relative isolate overflow-hidden p-6 sm:p-8 rounded-[24px] bg-surface border border-line shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-line">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Interview Arena &bull; Personal Practice Workspace</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-ink-950 tracking-tight leading-tight m-0">
              Structured Interview Preparation Plan
            </h1>

            <p className="font-sans text-xs sm:text-sm text-ink-600 leading-relaxed mt-2 m-0 text-balance">
              Progress through a structured 21-day curriculum tailored for {targetRole} and rehearse high-yield technical, architectural, and behavioral challenges with live concept analysis.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-dark-dotted text-white border border-white/15 shadow-level-2 min-w-[260px] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-[#575163]">Plan Progress</span>
              <span className="text-primary-300 tabular-nums">{completedDays.length} of 21 Days ({completionRate}%)</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${completionRate}%`,
                  background: "linear-gradient(90deg, #5F4A8B 0%, #34D399 100%)",
                }}
              />
            </div>
            <span className="text-[10px] text-[#7E778B] block font-mono">
              Persisted across your preparation sessions
            </span>
          </div>
        </div>

        {/* ── Week Switcher Tabs ── */}
        <div className="pt-6 flex items-center gap-3 flex-wrap">
          <span className="text-xs font-mono font-bold text-ink-500 uppercase tracking-wider">
            Curriculum Stages:
          </span>
          {[
            { week: 1, label: "Week 1: Algorithmic Foundations & Core DSA" },
            { week: 2, label: "Week 2: Distributed Systems & Backend Architecture" },
            { week: 3, label: "Week 3: Behavioral STAR & Project Audits" },
          ].map((item) => (
            <button
              key={item.week}
              type="button"
              onClick={() => setSelectedWeek(item.week)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                selectedWeek === item.week
                  ? "bg-primary-600 border-primary-600 text-white shadow-xs"
                  : "bg-surface border-line text-ink-600 hover:bg-subtle hover:text-ink-950"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        </div>
      </section>

      {/* ── 02. INTERACTIVE 21-DAY ROADMAP CHECKLIST ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div>
            <h3 className="text-lg font-black text-[#28252D] m-0">
              Week {selectedWeek} Milestone Milestones
            </h3>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Check off daily preparation topics as you master the underlying patterns.
            </p>
          </div>
          <span className="text-xs font-mono text-[#575163]">
            {filteredPlanDays.filter((d) => completedDays.includes(d.id)).length} of {filteredPlanDays.length} Completed
          </span>
        </div>

        <div className="divide-y divide-[#E6E1EC]">
          {filteredPlanDays.map((day) => {
            const isDone = completedDays.includes(day.id);

            return (
              <div
                key={day.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F7F5F2] transition rounded-xl px-2"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleDay(day.id)}
                    className="mt-0.5 p-1 rounded-lg border border-[#E6E1EC] text-[#5F4A8B] hover:bg-[#F7F5F2] transition cursor-pointer"
                  >
                    <CheckCircle2
                      size={18}
                      className={isDone ? "fill-[#10B981] text-white" : "text-[#575163]"}
                    />
                  </button>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]">
                        Day {day.dayNumber}
                      </span>
                      <h4
                        className={`text-sm font-bold m-0 ${
                          isDone ? "line-through text-[#575163]" : "text-[#28252D]"
                        }`}
                      >
                        {day.title}
                      </h4>
                      <span className="text-[10px] font-mono text-[#575163]">
                        {day.focusArea} &bull; ~{day.estimatedMinutes}m
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      {day.topics.map((top, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono text-[#575163] bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-0.5 rounded-md"
                        >
                          {top}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {day.recommendedResourceUrl && (
                  <a
                    href={day.recommendedResourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline shrink-0"
                  >
                    <span>Handbook Guide</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 03. FOCUSED PRACTICE WORKSPACE ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-mono text-[10px] font-bold uppercase mb-1">
              <Code2 size={11} />
              <span>Interactive Practice Drill</span>
            </div>
            <h3 className="text-xl font-black text-[#28252D] m-0">
              Answer Formulation & Concept Verification
            </h3>
            <p className="text-xs text-[#575163] mt-0.5 m-0">
              Write or dictate your answer to verify core concepts against recruiter expectations.
            </p>
          </div>

          {/* Practice Drill Switcher */}
          <div className="flex items-center gap-2 flex-wrap">
            {PRACTICE_DRILLS.map((drill) => (
              <button
                key={drill.id}
                type="button"
                onClick={() => handleSelectDrill(drill)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  activeDrill.id === drill.id
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                {drill.category}
              </button>
            ))}
          </div>
        </div>

        {/* Question Prompt Card */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
              {activeDrill.category} &bull; {activeDrill.difficulty} &bull; ~{activeDrill.estimatedMinutes}m
            </span>
            <button
              type="button"
              onClick={() => setShowHints(!showHints)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline cursor-pointer"
            >
              <Lightbulb size={13} />
              <span>{showHints ? "Hide Hints" : "Show Structured Hints"}</span>
            </button>
          </div>

          <h4 className="text-base sm:text-lg font-bold text-[#28252D] m-0 leading-snug">
            {activeDrill.prompt}
          </h4>

          {/* Sequential Hints */}
          {showHints && (
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 mt-2">
              <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] tracking-wider block">
                Recommended Thinking Path:
              </span>
              <ul className="text-xs text-[#28252D] space-y-1.5 pl-4 list-disc m-0">
                {activeDrill.hints.map((hint, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {hint}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Answer Drafting Workspace */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
              Your Response Drafting Workspace:
            </label>
            <div className="flex items-center gap-3 text-xs text-[#575163]">
              <span className="font-mono">
                {userAnswer.trim().split(/\s+/).filter(Boolean).length} Words
              </span>
              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer border ${
                  isRecording
                    ? "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50 animate-pulse"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:text-[#28252D]"
                }`}
              >
                {isRecording ? <MicOff size={12} /> : <Mic size={12} />}
                <span>{isRecording ? "Listening..." : "Dictate"}</span>
              </button>
            </div>
          </div>

          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            rows={7}
            placeholder="Structure your answer clearly. For Technical questions, explain principles and edge cases. For System Design, decompose requirements and data models. For Behavioral, apply the STAR framework..."
            className="w-full p-4 rounded-2xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20 leading-relaxed"
          />

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setUserAnswer("");
                setShowEvaluation(false);
              }}
              className="text-xs font-bold text-[#575163] hover:text-[#B74747] transition"
            >
              Clear Workspace
            </button>

            <button
              type="button"
              onClick={() => {
                if (!userAnswer.trim()) {
                  toast.error("Please draft an answer first.");
                  return;
                }
                setShowEvaluation(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-xs cursor-pointer"
            >
              <CheckCircle2 size={13} />
              <span>Verify Core Concepts</span>
            </button>
          </div>
        </div>

        {/* Concept Verification & Rubric Guide */}
        {showEvaluation && (
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] tracking-wider block">
                Core Concept Coverage Audit
              </span>
              <span className="text-xs font-mono font-bold text-[#28252D]">
                {conceptMatches.filter((c) => c.isCovered).length} of {activeDrill.expectedConcepts.length} Concepts Detected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {conceptMatches.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    item.isCovered
                      ? "bg-[#ECF5F0] border-[#CBE3D6] text-emerald-950"
                      : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163]"
                  }`}
                >
                  <span className="text-xs font-medium">{item.concept}</span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      item.isCovered
                        ? "bg-[#ECF5F0] text-[#287A55]"
                        : "bg-[#FFFFFF] text-[#7E778B]"
                    }`}
                  >
                    {item.isCovered ? "Addressed" : "Missing"}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <span className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider block">
                Model Architecture & Solution Approach:
              </span>
              <p className="text-xs text-[#28252D] leading-relaxed m-0">
                {activeDrill.approach}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default InterviewPrepWorkspace;
