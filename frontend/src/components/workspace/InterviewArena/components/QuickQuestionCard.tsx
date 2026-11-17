"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, ArrowRight, Lightbulb, SkipForward } from "lucide-react";

interface Props {
  questionNumber?: number;
  totalQuestions?: number;
  questionText?: string;
  topic?: string;
  difficulty?: string;
  hintText?: string;
  onNextQuestion?: () => void;
  onFinish?: () => void;
}

export function QuickQuestionCard({
  questionNumber = 4,
  totalQuestions = 10,
  questionText = "How would you design a scalable recommendation system?",
  topic = "System Design",
  difficulty = "Intermediate",
  hintText = "Consider two-stage architecture: candidate generation (collaborative filtering/embeddings) followed by heavy ranking (neural ranking model with feature store).",
  onNextQuestion,
  onFinish,
}: Props) {
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    score: number;
    strong: string;
    improve: string;
  } | null>(null);

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;
    setIsSubmitting(true);
    // Simulate AI evaluation with realistic rubric analysis
    setTimeout(() => {
      setFeedback({
        score: 8,
        strong: "Clear separation between candidate retrieval and ranking stages.",
        improve: "Discuss data freshness, cold-start mitigation, and online feature store latency trade-offs.",
      });
      setIsSubmitting(false);
    }, 1200);
  };

  const handleNext = () => {
    setFeedback(null);
    setAnswer("");
    setShowHint(false);
    if (onNextQuestion) onNextQuestion();
  };

  return (
    <div className="w-full bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-6 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors">
      {/* Question Header */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB] dark:border-neutral-800">
        <div className="flex items-center gap-2.5">
          <span className="text-[13px] font-semibold text-[#17143F] dark:text-[#F39EB0]">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">·</span>
          <span className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400">
            {topic}
          </span>
        </div>

        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F3F4F6] dark:bg-neutral-800 text-[#4B5563] dark:text-neutral-300 border border-[#E5E7EB] dark:border-neutral-700">
          {difficulty}
        </span>
      </div>

      {/* Question Body */}
      <div className="py-5">
        <h3 className="text-lg sm:text-xl font-medium text-[#111827] dark:text-white leading-relaxed m-0">
          &ldquo;{questionText}&rdquo;
        </h3>

        {/* Optional Hint */}
        {showHint && (
          <div className="mt-4 p-3.5 rounded-lg bg-[#FAF9F7] dark:bg-neutral-850 border border-[#E5E2DC] dark:border-neutral-750 text-[13px] text-[#4B5563] dark:text-neutral-300 flex items-start gap-2.5 animate-in fade-in duration-200">
            <Lightbulb size={16} className="text-[#B7791F] shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-[#111827] dark:text-white">Hint: </strong>
              <span>{hintText}</span>
            </div>
          </div>
        )}
      </div>

      {/* Answer Input or Feedback View */}
      {!feedback ? (
        <div className="space-y-4">
          <textarea
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your structured answer here (explain components, trade-offs, and design decisions)..."
            className="w-full p-4 rounded-lg border border-[#E5E7EB] dark:border-neutral-700 bg-white dark:bg-neutral-900 text-[#111827] dark:text-white text-[14px] leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#6941F5]/20 placeholder:text-[#9CA3AF]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent border-none p-0 cursor-pointer flex items-center gap-1"
              >
                <Lightbulb size={14} />
                <span>{showHint ? "Hide hint" : "Show hint"}</span>
              </button>

              <span className="text-neutral-300 dark:text-neutral-700">·</span>

              <button
                type="button"
                onClick={handleNext}
                className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent border-none p-0 cursor-pointer flex items-center gap-1"
              >
                <SkipForward size={14} />
                <span>Skip</span>
              </button>
            </div>

            <button
              type="button"
              disabled={!answer.trim() || isSubmitting}
              onClick={handleSubmitAnswer}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-[#6941F5] hover:bg-[#56101B] disabled:opacity-50 text-white text-[13px] font-medium transition-colors shadow-xs cursor-pointer border-none"
            >
              <span>{isSubmitting ? "Evaluating answer…" : "Submit answer"}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      ) : (
        /* After Answer: AI Feedback */
        <div className="space-y-4 pt-2 animate-in fade-in duration-300">
          <div className="p-4 sm:p-5 rounded-lg bg-[#FDF8F9] dark:bg-[#6941F5]/10 border border-[#6941F5]/20 dark:border-[#6941F5]/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#17143F] dark:text-[#F39EB0]">
                <Sparkles size={15} />
                <span>AI Feedback</span>
              </div>
              <div className="text-[14px] font-semibold text-[#111827] dark:text-white">
                Score: <span className="text-[#16805C] dark:text-emerald-400">{feedback.score} / 10</span>
              </div>
            </div>

            <div className="text-[13px] space-y-2">
              <div>
                <strong className="text-[#16805C] dark:text-emerald-400 font-semibold">Strong: </strong>
                <span className="text-[#4B5563] dark:text-neutral-300">{feedback.strong}</span>
              </div>
              <div>
                <strong className="text-[#B7791F] dark:text-amber-300 font-semibold">Improve: </strong>
                <span className="text-[#4B5563] dark:text-neutral-300">{feedback.improve}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#111827] hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black text-[13px] font-medium transition-colors cursor-pointer border-none"
            >
              <span>Next question</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
