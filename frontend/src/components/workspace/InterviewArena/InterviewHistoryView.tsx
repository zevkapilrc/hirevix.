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
    <div className="w-full flex flex-col gap-6 max-w-5xl mx-auto text-[#28252D]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#28252D] leading-tight m-0">
            Interview History
          </h1>
          <p className="text-[14px] text-[#7E778B] font-normal mt-0.5 m-0">
            Review past assessment reports, progress trends, and targeted feedback.
          </p>
        </div>

        {onRetryWeak && (
          <button
            onClick={() => onRetryWeak(["Circuit Breaker Fallback Thresholds", "Distributed Tracing Observability"])}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-[13px] font-medium border border-[#E6E1EC] transition-colors shadow-2xs cursor-pointer shrink-0"
          >
            <RotateCcw size={14} className="text-[#28252D]" />
            <span>Practice weak areas</span>
          </button>
        )}
      </div>

      {/* Progress Strip */}
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="text-[12px] font-medium text-[#7E778B] mb-3">
          Your progress this month
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PROGRESS_SUMMARY.map((item) => (
            <div key={item.name} className="flex flex-col">
              <span className="text-[13px] text-[#4B5563]">
                {item.name}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xl font-semibold text-[#28252D]">
                  {item.current}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#18794E]">
                  <TrendingUp size={11} />
                  <span>+{item.delta}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Session Logs List (Clean Rows) */}
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="px-5 py-3 border-b border-[#E6E1EC] flex items-center justify-between text-[12px] font-medium text-[#7E778B]">
          <span>Recent Sessions</span>
          <span>{HISTORY.length} completed</span>
        </div>

        <div className="divide-y divide-[#E5E7EB]">
          {HISTORY.map((ses) => {
            const delta = ses.score - ses.previousScore;
            return (
              <div
                key={ses.id}
                onClick={() => setSelectedSession(ses)}
                className="p-4 sm:p-5 hover:bg-[#FFFFFF] transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  {/* Score badge */}
                  <div className="w-11 h-11 rounded-lg bg-[#FFFFFF] border border-[#E5E2DC] flex flex-col items-center justify-center shrink-0">
                    <span className="text-[15px] font-semibold text-[#28252D] leading-none">
                      {ses.score}
                    </span>
                    <span className="text-[9px] text-[#9CA3AF] leading-none mt-0.5">
                      /100
                    </span>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-[#28252D] group-hover:text-[#5F4A8B] transition-colors truncate">
                        {ses.type}
                      </span>
                      <span className="text-[11px] text-[#7E778B]">
                        · {ses.role}
                      </span>
                    </div>

                    <div className="text-[12px] text-[#7E778B] flex items-center gap-2 mt-0.5">
                      <span>{ses.date}</span>
                      <span>·</span>
                      <span>{ses.duration}</span>
                      <span>·</span>
                      <span className="text-[#18794E] font-medium">
                        {ses.previousScore} → {ses.score} (+{delta})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[12px] font-medium text-[#7E778B] group-hover:text-[#5F4A8B] transition-colors flex items-center gap-1">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40  animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl p-6 space-y-5 text-[#28252D]">
            <div className="flex items-start justify-between pb-4 border-b border-[#E6E1EC]">
              <div>
                <h3 className="text-lg font-bold text-[#28252D] m-0">
                  {selectedSession.type} Feedback
                </h3>
                <p className="text-[12px] text-[#7E778B] mt-0.5 m-0">
                  {selectedSession.date} · {selectedSession.duration}
                </p>
              </div>

              <button
                onClick={() => setSelectedSession(null)}
                className="p-1 rounded-lg text-[#9CA3AF] hover:text-[#28252D] transition-colors border-none bg-transparent cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Score Delta */}
            <div className="flex items-center justify-between p-3.5 rounded-lg bg-[#FFFFFF] border border-[#E5E2DC]">
              <span className="text-[13px] font-medium text-[#4B5563]">
                Evaluation Score
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[#28252D]">
                  {selectedSession.score} / 100
                </span>
                <span className="text-[12px] font-medium text-[#18794E]">
                  (+{selectedSession.score - selectedSession.previousScore} pts)
                </span>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="space-y-3 text-[13px]">
              <div>
                <span className="font-semibold text-[#18794E] block mb-1">
                  What went well:
                </span>
                <p className="text-[#4B5563] m-0 leading-relaxed">
                  {selectedSession.strongestArea}
                </p>
              </div>

              <div>
                <span className="font-semibold text-[#B7791F] block mb-1">
                  What to improve:
                </span>
                <p className="text-[#4B5563] m-0 leading-relaxed">
                  {selectedSession.weakestArea}
                </p>
              </div>

              {selectedSession.feedbackSummary && (
                <div>
                  <span className="font-semibold text-[#28252D] block mb-1">
                    Coach Recommendation:
                  </span>
                  <p className="text-[#7E778B] m-0 leading-relaxed italic">
                    &ldquo;{selectedSession.feedbackSummary}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E6E1EC]">
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4B5563] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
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
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[13px] font-medium transition-colors shadow-xs cursor-pointer border-none"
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
