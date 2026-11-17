"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Sparkles, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft,
  Mic, MicOff, MessageSquare, RefreshCw, HelpCircle
} from "lucide-react";
import { InterviewQuestion } from "@/src/lib/utils/interviewQuestionGenerator";

interface Props {
  questions: InterviewQuestion[];
  formatTitle: string;
  targetRole: string;
  onExit: () => void;
  onComplete?: (results: any) => void;
}

export function InteractiveQASession({
  questions,
  formatTitle,
  targetRole,
  onExit,
  onComplete,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showBenchmark, setShowBenchmark] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<{
    score: number;
    starAnalysis: { situation: boolean; task: boolean; action: boolean; result: boolean };
    feedback: string;
    strengths: string[];
    improvement: string;
  } | null>(null);

  const [answersMap, setAnswersMap] = useState<Record<number, string>>({});
  const [isMicActive, setIsMicActive] = useState(false);

  const currentQ = questions[currentIndex] || {
    id: "q1",
    question: "Tell me about a challenging technical project you delivered under tight deadlines.",
    category: "Technical & Behavioral",
    difficulty: "Medium",
    idealAnswerHint: "Use the STAR method: Describe the tight deadline (Situation), your ownership (Task), tech stack choices (Action), and measurable metrics achieved (Result).",
    sourceContext: "Resume Analysis",
  };

  const handleEvaluate = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await fetch(`${API_BASE}/interview/evaluate-advanced`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          question: currentQ.question,
          candidate_answer: userAnswer,
          ideal_answer: currentQ.idealAnswerHint,
          category: currentQ.category || "Technical",
          difficulty: currentQ.difficulty || "medium",
          role: targetRole,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const ev = data.evaluation || data;
        const evalScore = typeof ev.score === "number" ? ev.score : 82;
        setEvaluation({
          score: evalScore,
          starAnalysis: ev.starAnalysis || {
            situation: Boolean(ev.situation_present ?? true),
            task: Boolean(ev.task_present ?? true),
            action: Boolean(ev.action_present ?? true),
            result: Boolean(ev.result_present ?? true),
          },
          feedback: ev.feedback || (evalScore >= 80 ? "Strong response with clear structure." : "Good answer with room for additional technical depth."),
          strengths: Array.isArray(ev.strengths) && ev.strengths.length > 0 ? ev.strengths : ["Clear articulation of technical concepts"],
          improvement: ev.improvement || (Array.isArray(ev.improvements) ? ev.improvements[0] : "Elaborate further on quantifiable outcomes and architectural trade-offs."),
        });
        return;
      }
    } catch {
      // Fallback below
    } finally {
      setIsEvaluating(false);
    }

    // Heuristic fallback if server unreachable
    const wordCount = userAnswer.trim().split(/\s+/).length;
    const hasNumbers = /\d+/.test(userAnswer);
    const hasStarKeywords = /result|impact|achieved|reduced|increased|built|managed/i.test(userAnswer);

    let score = 75;
    if (wordCount > 30) score += 10;
    if (hasNumbers) score += 8;
    if (hasStarKeywords) score += 7;
    score = Math.min(score, 98);

    setEvaluation({
      score,
      starAnalysis: {
        situation: wordCount > 15,
        task: true,
        action: wordCount > 25,
        result: hasNumbers || hasStarKeywords,
      },
      feedback:
        score >= 88
          ? "Excellent response! Strong STAR structure with clear quantified results."
          : "Good answer. Consider adding specific metrics or technical details for higher impact.",
      strengths: [
        "Clear explanation of technical approach",
        hasNumbers ? "Includes quantitative outcome metrics" : "Structured narrative flow",
      ],
      improvement: hasNumbers
        ? "Elaborate further on trade-offs considered during architectural design."
        : "Add specific percentages, speedups, or latency numbers to prove impact.",
    });
  };

  const handleNext = () => {
    setAnswersMap((prev) => ({ ...prev, [currentIndex]: userAnswer }));
    setEvaluation(null);
    setUserAnswer("");
    setShowBenchmark(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (onComplete) {
      onComplete({ answersCount: questions.length, formatTitle });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setEvaluation(null);
      setCurrentIndex((prev) => prev - 1);
      setUserAnswer(answersMap[currentIndex - 1] || "");
      setShowBenchmark(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F0B0C] text-[#FFFCF7] flex flex-col overflow-hidden font-sans">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <div className="h-16 px-6 border-b border-white/10 bg-[#0F0B0C]/95 backdrop-blur-md flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-[8px] bg-[#291B23] border border-[#6941F5] flex items-center justify-center text-xs font-mono font-bold text-[#FFFCF7] shadow-[0_0_12px_rgba(53,37,47,0.4)]">
            ✦ Q&amp;A
          </span>
          <div>
            <div className="text-xs font-bold text-[#FFFCF7] flex items-center gap-2">
              <span className="font-heading">{formatTitle}</span>
              <span className="text-[10px] font-mono text-[#E7E3F5] bg-[#6941F5]/20 border border-[#6941F5]/40 px-2 py-0.5 rounded-full">
                {targetRole}
              </span>
            </div>
            <div className="text-[11px] text-[#E7E3F5] font-mono">
              Question {currentIndex + 1} of {questions.length}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Progress bar */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-[#E7E3F5]">
            <div className="w-32 h-2 rounded-full bg-[#1B1535] border border-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#291B23] to-[#5B3FD9] transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
            <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
          </div>

          <button
            onClick={onExit}
            className="w-8 h-8 rounded-[8px] bg-[#1B1535] hover:bg-[#291B23] border border-white/10 flex items-center justify-center text-[#E7E3F5] hover:text-[#FFFCF7] transition-all cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* ── MAIN WORKSPACE ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-6">
        {/* QUESTION CARD */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6 sm:p-8 rounded-[16px] bg-[#1B1535]/80 border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.4)] space-y-4 relative overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#291B23] text-[#FFFCF7] border border-[#6941F5]">
                {currentQ.category}
              </span>
              {currentQ.sourceContext && (
                <span className="text-[11px] font-mono text-[#E7E3F5] bg-[#0F0B0C] px-2.5 py-0.5 rounded-full border border-white/10">
                  {currentQ.sourceContext}
                </span>
              )}
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#0F0B0C] text-[#E7E3F5] border border-white/10">
              Difficulty: {currentQ.difficulty}
            </span>
          </div>

          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#FFFCF7] leading-snug">
            &ldquo;{currentQ.question}&rdquo;
          </h2>

          {/* Benchmark Hint Toggle */}
          <div className="pt-2">
            <button
              onClick={() => setShowBenchmark((p) => !p)}
              className="flex items-center gap-2 text-xs font-mono text-[#E7E3F5] hover:text-white transition-colors cursor-pointer border-none bg-transparent"
            >
              <HelpCircle size={14} />
              <span>{showBenchmark ? "Hide Ideal Answer Benchmark" : "View Ideal Answer Benchmark & STAR Tips"}</span>
            </button>

            <AnimatePresence>
              {showBenchmark && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mt-3"
                >
                  <div className="p-4 rounded-[12px] bg-[#0F0B0C] border border-white/10 text-xs text-[#FFFCF7]/80 space-y-2 font-sans">
                    <span className="font-bold text-[#E7E3F5] block font-mono text-[10px] uppercase">
                      Recruiter Benchmark Criteria:
                    </span>
                    <p className="leading-relaxed">{currentQ.idealAnswerHint}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* CANDIDATE RESPONSE INPUT */}
        <div className="p-6 sm:p-8 rounded-[16px] bg-[#1B1535]/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold font-mono text-[#FFFCF7] uppercase tracking-wider flex items-center gap-2">
              <MessageSquare size={14} className="text-[#E7E3F5]" />
              Your Response Workspace
            </label>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMicActive((p) => !p)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                  isMicActive
                    ? "bg-[#291B23] text-white border-[#6941F5] shadow-[0_0_15px_rgba(53,37,47,0.4)]"
                    : "bg-[#0F0B0C] text-[#E7E3F5] border-white/10 hover:text-[#FFFCF7]"
                }`}
              >
                {isMicActive ? <Mic size={13} className="animate-pulse text-[#B42318]" /> : <MicOff size={13} />}
                <span>{isMicActive ? "Dictating..." : "Voice Input"}</span>
              </button>
              <span className="text-[11px] font-mono text-[#E7E3F5]/70">
                {userAnswer.trim() ? userAnswer.trim().split(/\s+/).length : 0} words
              </span>
            </div>
          </div>

          <textarea
            rows={5}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your response using the STAR method (Situation, Task, Action, Result) or click Voice Input to dictate..."
            className="w-full p-4 rounded-[12px] bg-[#0F0B0C] border border-white/10 text-xs sm:text-sm text-[#FFFCF7] placeholder:text-[#E7E3F5]/50 focus:outline-none focus:border-[#6941F5] transition-all resize-none font-sans leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-[#E7E3F5]/70 font-mono">
              Press Evaluate to score your STAR framework quality.
            </span>

            <button
              onClick={handleEvaluate}
              disabled={!userAnswer.trim() || isEvaluating}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs text-white transition-all shadow-md shadow-[#0F0B0C]/80 flex items-center gap-2 cursor-pointer border border-white/15 ${
                !userAnswer.trim() || isEvaluating
                  ? "opacity-50 cursor-not-allowed bg-[#291B23]"
                  : "hover:brightness-110 active:scale-[0.98]"
              }`}
              style={{
                background: "linear-gradient(135deg, #291B23 0%, #102844 100%)",
              }}
            >
              {isEvaluating ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Evaluating STAR Logic...</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  <span>Evaluate Response with AI</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* AI EVALUATION DISPLAY */}
        <AnimatePresence>
          {evaluation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              className="p-6 sm:p-8 rounded-[16px] bg-[#1B1535] border border-[#6941F5]/40 shadow-[0_0_30px_rgba(53,37,47,0.35)] space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-[12px] text-white flex items-center justify-center font-heading font-extrabold text-lg shadow-lg border border-white/15"
                    style={{
                      background: "linear-gradient(135deg, #291B23 0%, #102844 100%)",
                    }}
                  >
                    {evaluation.score}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#FFFCF7]">AI Evaluation Score</h3>
                    <p className="text-xs text-[#E7E3F5]">{evaluation.feedback}</p>
                  </div>
                </div>

                {/* STAR Breakdown Pills */}
                <div className="flex items-center gap-1.5 font-mono text-[10px]">
                  {(["situation", "task", "action", "result"] as const).map((step) => (
                    <span
                      key={step}
                      className={`px-2.5 py-1 rounded-full font-bold uppercase ${
                        evaluation.starAnalysis[step]
                          ? "bg-[#2F6B57]/20 text-[#2F6B57] border border-[#2F6B57]/40"
                          : "bg-[#0F0B0C] text-[#E7E3F5]/60 border border-white/10"
                      }`}
                    >
                      {step[0].toUpperCase()}: {evaluation.starAnalysis[step] ? "✓" : "-"}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-[12px] bg-[#0F0B0C] border border-[#2F6B57]/30 space-y-2">
                  <span className="font-bold text-[#2F6B57] flex items-center gap-1.5 font-mono uppercase text-[10px]">
                    <CheckCircle2 size={13} /> Key Strengths
                  </span>
                  <ul className="space-y-1 text-[#FFFCF7] list-disc list-inside">
                    {evaluation.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-[12px] bg-[#0F0B0C] border border-[#B7791F]/30 space-y-2">
                  <span className="font-bold text-[#B7791F] flex items-center gap-1.5 font-mono uppercase text-[10px]">
                    <AlertCircle size={13} /> Recommended Improvement
                  </span>
                  <p className="text-[#FFFCF7]/80 leading-relaxed">{evaluation.improvement}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER NAVIGATION */}
        <div className="flex items-center justify-between pt-4 pb-8 border-t border-white/10">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-4 py-2 rounded-xl text-xs font-semibold bg-[#1B1535] border border-white/10 text-[#E7E3F5] hover:text-[#FFFCF7] hover:border-white/25 flex items-center gap-1.5 transition-all ${
              currentIndex === 0 ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            <ArrowLeft size={14} />
            <span>Previous Question</span>
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white transition-all shadow-md shadow-[#0F0B0C]/80 hover:brightness-110 flex items-center gap-1.5 cursor-pointer border border-white/15"
            style={{
              background: "linear-gradient(135deg, #291B23 0%, #102844 100%)",
            }}
          >
            <span>{currentIndex === questions.length - 1 ? "Finish Practice" : "Next Question"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
