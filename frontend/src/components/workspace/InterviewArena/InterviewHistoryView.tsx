"use client";

import React, { useState } from "react";
import {
  History,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Eye,
  X,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp
} from "lucide-react";

interface SessionLog {
  id: string;
  role: string;
  type: string;
  date: string;
  previousScore: number;
  score: number;
  duration: string;
  strongestArea: string;
  weakestArea: string;
  feedbackSummary?: string;
}

interface Props {
  onRetryWeak?: (weakTopics: string[]) => void;
  onLaunchMode?: (mode: string) => void;
}

export function InterviewHistoryView({ onRetryWeak, onLaunchMode }: Props) {
  const [selectedSession, setSelectedSession] = useState<SessionLog | null>(null);

  const PROGRESS_SUMMARY = [
    { name: "Technical", delta: 8, current: 84 },
    { name: "Behavioral", delta: 4, current: 72 },
    { name: "System design", delta: 2, current: 68 },
    { name: "Communication", delta: 6, current: 81 },
  ];

  const HISTORY: SessionLog[] = [
    {
      id: "ses-101",
      role: "Machine Learning / AI Engineer",
      type: "AI Interview",
      date: "Today, 2:15 PM",
      previousScore: 76,
      score: 84,
      duration: "15 min",
      strongestArea: "Kafka Event Streaming & Model Serving",
      weakestArea: "Circuit Breaker Fallback Thresholds",
      feedbackSummary: "Strong breakdown of inference decoupling. Next, focus on handling upstream latency spikes gracefully.",
    },
    {
      id: "ses-102",
      role: "Machine Learning / AI Engineer",
      type: "Mock Interview (5 Rounds)",
      date: "Yesterday",
      previousScore: 74,
      score: 81,
      duration: "30 min",
      strongestArea: "System Architecture & Retrieval Models",
      weakestArea: "Quantified Metrics in STAR Answers",
      feedbackSummary: "Excellent architectural choices. In behavioral questions, ensure every action is tied to measurable impact.",
    },
    {
      id: "ses-103",
      role: "Machine Learning / AI Engineer",
      type: "Resume Audit",
      date: "3 days ago",
      previousScore: 82,
      score: 88,
      duration: "12 min",
      strongestArea: "Feature Store Deep Dive",
      weakestArea: "Distributed Tracing Observability",
      feedbackSummary: "Deep provenanced answers on resume projects. Clarified Feast and Redis caching trade-offs cleanly.",
    },
    {
      id: "ses-104",
      role: "Machine Learning / AI Engineer",
      type: "Interview Quiz",
      date: "5 days ago",
      previousScore: 85,
      score: 90,
      duration: "5 min",
      strongestArea: "Precision vs Recall & PR-AUC",
      weakestArea: "SQL Window Functions",
      feedbackSummary: "Rapid and precise conceptual answers across statistical metrics and loss formulations.",
    },
  ];

  return (
    <div className="w-full flex flex-col gap-6 max-w-5xl mx-auto text-[#111827] dark:text-white">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#111827] dark:text-white leading-tight m-0">
            Interview History
          </h1>
          <p className="text-[14px] text-[#6B7280] dark:text-neutral-400 font-normal mt-0.5 m-0">
            Review past assessment reports, progress trends, and targeted feedback.
          </p>
        </div>

        {onRetryWeak && (
          <button
            onClick={() => onRetryWeak(["Circuit Breaker Fallback Thresholds", "Distributed Tracing Observability"])}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-750 text-[#111827] dark:text-white text-[13px] font-medium border border-[#E5E7EB] dark:border-neutral-700 transition-colors shadow-2xs cursor-pointer shrink-0"
          >
            <RotateCcw size={14} className="text-[#17143F] dark:text-[#E7E3F5]" />
            <span>Practice weak areas</span>
          </button>
        )}
      </div>

      {/* Progress Strip */}
      <div className="bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 mb-3">
          Your progress this month
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PROGRESS_SUMMARY.map((item) => (
            <div key={item.name} className="flex flex-col">
              <span className="text-[13px] text-[#4B5563] dark:text-neutral-300">
                {item.name}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xl font-semibold text-[#111827] dark:text-white">
                  {item.current}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#18794E] dark:text-emerald-400">
                  <TrendingUp size={11} />
                  <span>+{item.delta}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Session Logs List (Clean Rows) */}
      <div className="bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="px-5 py-3 border-b border-[#E5E7EB] dark:border-neutral-800 flex items-center justify-between text-[12px] font-medium text-[#6B7280] dark:text-neutral-400">
          <span>Recent Sessions</span>
          <span>{HISTORY.length} completed</span>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-neutral-800">
          {HISTORY.map((ses) => {
            const delta = ses.score - ses.previousScore;
            return (
              <div
                key={ses.id}
                onClick={() => setSelectedSession(ses)}
                className="p-4 sm:p-5 hover:bg-[#FAF9F7] dark:hover:bg-neutral-850/60 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  {/* Score badge */}
                  <div className="w-11 h-11 rounded-lg bg-[#FAF9F7] dark:bg-neutral-800 border border-[#E5E2DC] dark:border-neutral-700 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[15px] font-semibold text-[#111827] dark:text-white leading-none">
                      {ses.score}
                    </span>
                    <span className="text-[9px] text-[#9CA3AF] leading-none mt-0.5">
                      /100
                    </span>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-[#111827] dark:text-white group-hover:text-[#6941F5] dark:group-hover:text-[#E7E3F5] transition-colors truncate">
                        {ses.type}
                      </span>
                      <span className="text-[11px] text-[#6B7280] dark:text-neutral-400">
                        · {ses.role}
                      </span>
                    </div>

                    <div className="text-[12px] text-[#6B7280] dark:text-neutral-400 flex items-center gap-2 mt-0.5">
                      <span>{ses.date}</span>
                      <span>·</span>
                      <span>{ses.duration}</span>
                      <span>·</span>
                      <span className="text-[#18794E] dark:text-emerald-400 font-medium">
                        {ses.previousScore} → {ses.score} (+{delta})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[12px] font-medium text-[#6B7280] group-hover:text-[#6941F5] dark:group-hover:text-[#E7E3F5] transition-colors flex items-center gap-1">
                    <span>View feedback</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── SESSION FEEDBACK MODAL ───────────────────────────────── */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white dark:bg-[#18181B] rounded-2xl border border-[#E5E7EB] dark:border-neutral-800 shadow-2xl p-6 space-y-5 text-[#111827] dark:text-white">
            <div className="flex items-start justify-between pb-4 border-b border-[#E5E7EB] dark:border-neutral-800">
              <div>
                <h3 className="text-lg font-semibold text-[#111827] dark:text-white m-0">
                  {selectedSession.type} Feedback
                </h3>
                <p className="text-[12px] text-[#6B7280] dark:text-neutral-400 mt-0.5 m-0">
                  {selectedSession.date} · {selectedSession.duration}
                </p>
              </div>

              <button
                onClick={() => setSelectedSession(null)}
                className="p-1 rounded-lg text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white transition-colors border-none bg-transparent cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Score Delta */}
            <div className="flex items-center justify-between p-3.5 rounded-lg bg-[#FAF9F7] dark:bg-neutral-850 border border-[#E5E2DC] dark:border-neutral-750">
              <span className="text-[13px] font-medium text-[#4B5563] dark:text-neutral-300">
                Evaluation Score
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[#111827] dark:text-white">
                  {selectedSession.score} / 100
                </span>
                <span className="text-[12px] font-medium text-[#18794E] dark:text-emerald-400">
                  (+{selectedSession.score - selectedSession.previousScore} pts)
                </span>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="space-y-3 text-[13px]">
              <div>
                <span className="font-semibold text-[#18794E] dark:text-emerald-400 block mb-1">
                  What went well:
                </span>
                <p className="text-[#4B5563] dark:text-neutral-300 m-0 leading-relaxed">
                  {selectedSession.strongestArea}
                </p>
              </div>

              <div>
                <span className="font-semibold text-[#B7791F] dark:text-amber-300 block mb-1">
                  What to improve:
                </span>
                <p className="text-[#4B5563] dark:text-neutral-300 m-0 leading-relaxed">
                  {selectedSession.weakestArea}
                </p>
              </div>

              {selectedSession.feedbackSummary && (
                <div>
                  <span className="font-semibold text-[#111827] dark:text-white block mb-1">
                    Coach Recommendation:
                  </span>
                  <p className="text-[#6B7280] dark:text-neutral-400 m-0 leading-relaxed italic">
                    &ldquo;{selectedSession.feedbackSummary}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E5E7EB] dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4B5563] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent border-none cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const weak = selectedSession.weakestArea;
                  setSelectedSession(null);
                  if (onRetryWeak) onRetryWeak([weak]);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-[13px] font-medium transition-colors shadow-xs cursor-pointer border-none"
              >
                <span>Practice this area</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
