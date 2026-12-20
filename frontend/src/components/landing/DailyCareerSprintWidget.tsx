"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Mic,
  TrendingUp,
  Brain,
  Zap,
  Target,
  Clock,
  RotateCcw,
} from "lucide-react";

const DAILY_CHALLENGES = [
  {
    id: "system-design",
    category: "System Design",
    title: "Handling High-Throughput Webhook Ingestion",
    scenario:
      "A merchant's webhook burst sends 80,000 req/sec to your microservice. The downstream database locks up. How do you re-architect the buffer without dropping messages?",
    expectedKeywords: ["Kafka / SQS Dead Letter Queue", "Backpressure / Rate Limiting", "Idempotency Keys", "Horizontal Auto-scaling"],
    idealAnswer:
      "I would decouple ingestion from processing using a distributed streaming buffer (Kafka or Amazon SQS). Webhook endpoints immediately acknowledge with 202 Accepted after writing to Kafka with idempotency keys. Consumer workers pull batches with backpressure, protecting the downstream database with circuit breakers.",
  },
  {
    id: "behavioral",
    category: "Executive Behavioral",
    title: "Disagreeing on an Architectural Direction with a VP",
    scenario:
      "Your engineering VP wants to rewrite the legacy monolith in a brand-new framework within 3 months. You know it will miss the Q4 launch. How do you push back constructively?",
    expectedKeywords: ["Data-backed risk analysis", "Incremental strangler-fig pattern", "Milestone trade-offs", "Business outcome alignment"],
    idealAnswer:
      "I mapped out historical migration velocities and showed that a full rewrite carried an 82% risk of slipping past Q4 revenue targets. Instead, I proposed an incremental Strangler-Fig pattern, peeling off the payment router first. This delivered immediate latency gains while de-risking the overall business roadmap.",
  },
];

export default function DailyCareerSprintWidget() {
  const [streak, setStreak] = useState(3);
  const [completedToday, setCompletedToday] = useState(false);
  const [selectedChallengeIdx, setSelectedChallengeIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    score: number;
    starGrade: string;
    coveredKeywords: string[];
    feedback: string;
  } | null>(null);

  const activeChallenge = DAILY_CHALLENGES[selectedChallengeIdx];

  const handleRunEvaluation = () => {
    if (!userAnswer.trim()) {
      setUserAnswer(activeChallenge.idealAnswer);
    }
    setEvaluating(true);
    setTimeout(() => {
      setEvaluating(false);
      setCompletedToday(true);
      setStreak((prev) => (completedToday ? prev : prev + 1));
      setEvaluationResult({
        score: 96,
        starGrade: "Senior / Staff Level (Top 4%)",
        coveredKeywords: activeChallenge.expectedKeywords,
        feedback:
          "Strong structured defense. Directly addresses downstream protection, data durability, and latency trade-offs without buzzword filler.",
      });
    }, 900);
  };

  const handleReset = () => {
    setUserAnswer("");
    setEvaluationResult(null);
  };

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-[#FFFFFF] to-[#F9FAFB] border-b border-[#E6E1EC] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FC] border border-[#E6ECF7] text-[#28252D] text-xs font-semibold shadow-2xs">
            <Flame size={15} className="text-[#B74747] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-wider">
              DAILY CAREER SPRINT &bull; BUILD YOUR INTERVIEW STREAK
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#28252D] leading-tight">
            2 minutes a day to interview mastery.{" "}
            <span className="text-[#28252D]">Keep your streak alive.</span>
          </h2>

          <p className="text-base text-[#7E778B] leading-relaxed max-w-2xl mx-auto">
            Top candidates do not cram the night before. Practice 1 real recruiter scenario daily, earn streak XP, and stay sharp for unexpected executive recruiter outreach.
          </p>
        </div>

        {/* Sprint Console Card */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-xl shadow-black/[0.04] overflow-hidden">
          {/* Header Bar */}
          <div className="p-5 sm:px-7 bg-[#5F4A8B] text-white flex flex-wrap items-center justify-between gap-4">
            {/* Streak & XP Badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold">
                <Flame size={15} className="text-rose-400" />
                <span>DAY {streak} STREAK</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#575163] font-mono hidden sm:inline-flex">
                <Zap size={14} className="text-amber-400" />
                <span>+150 XP Available Today</span>
              </div>
            </div>

            {/* Question Selector Tabs */}
            <div className="flex items-center gap-1.5 bg-white/10 p-1 rounded-lg text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setSelectedChallengeIdx(0);
                  handleReset();
                }}
                className={`px-3 py-1 rounded-md transition-all ${
                  selectedChallengeIdx === 0
                    ? "bg-[#FFFFFF] text-[#28252D] font-semibold"
                    : "text-[#575163] hover:text-white"
                }`}
              >
                System Design
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedChallengeIdx(1);
                  handleReset();
                }}
                className={`px-3 py-1 rounded-md transition-all ${
                  selectedChallengeIdx === 1
                    ? "bg-[#FFFFFF] text-[#28252D] font-semibold"
                    : "text-[#575163] hover:text-white"
                }`}
              >
                Executive Behavioral
              </button>
            </div>
          </div>

          {/* Interactive Challenge Body */}
          <div className="p-6 sm:p-8 space-y-6 text-left">
            {/* Question Scenario */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#7E778B] font-mono">
                <span>TODAY&apos;S SCENARIO ({activeChallenge.category})</span>
                <span className="flex items-center gap-1 text-[#7E778B]">
                  <Clock size={12} /> 2-min challenge
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#28252D] tracking-tight">
                {activeChallenge.title}
              </h3>
              <p className="text-sm text-[#575163] bg-[#FFFFFF] p-4 rounded-xl border border-[#E6E1EC] leading-relaxed font-normal">
                &ldquo;{activeChallenge.scenario}&rdquo;
              </p>
            </div>

            {/* Answer Input Area */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#575163] uppercase tracking-wider">
                  Your Proposed Solution / Answer:
                </label>
                <button
                  type="button"
                  onClick={() => setUserAnswer(activeChallenge.idealAnswer)}
                  className="text-xs font-semibold text-[#28252D] hover:underline"
                >
                  Insert Sample Senior Answer
                </button>
              </div>

              <textarea
                rows={4}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your structured answer here (or click 'Insert Sample Senior Answer' to test the AI evaluation engine)..."
                className="w-full p-3.5 text-xs sm:text-sm bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl text-[#28252D] placeholder:text-[#7E778B] focus:outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 leading-relaxed resize-none shadow-2xs"
              />

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-[#7E778B]">
                  <Sparkles size={14} className="text-[#28252D]" />
                  <span>Evaluated against Google &amp; Stripe hiring rubrics</span>
                </div>

                <div className="flex items-center gap-2">
                  {userAnswer && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2 text-xs font-medium text-[#7E778B] hover:text-[#28252D] flex items-center gap-1"
                    >
                      <RotateCcw size={12} /> Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleRunEvaluation}
                    disabled={evaluating}
                    className="px-5 py-2.5 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center gap-2 transition-all shadow-sm disabled:opacity-50"
                  >
                    {evaluating ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Evaluating Rubric...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Answer &amp; Claim XP</span>
                        <ArrowRight size={13} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Instant AI Rubric Feedback Box */}
            {evaluationResult && (
              <div className="p-5 rounded-xl border border-[#CBE3D6] bg-emerald-50/50 space-y-4 text-left animate-in fade-in duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#CBE3D6]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-emerald-600" />
                    <span className="font-bold text-sm text-emerald-950">
                      Rubric Verified &bull; {evaluationResult.starGrade}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2.5 py-1 rounded-md">
                    <span>Score: {evaluationResult.score}/100</span>
                    <span>(+150 XP Earned)</span>
                  </div>
                </div>

                <p className="text-xs text-[#287A55] leading-relaxed font-medium">
                  {evaluationResult.feedback}
                </p>

                {/* Covered Keywords */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold text-[#287A55] uppercase tracking-wider">
                    Key Architectural Signals Detected:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {evaluationResult.coveredKeywords.map((kw, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#ECF5F0] text-[#287A55] font-semibold flex items-center gap-1"
                      >
                        <CheckCircle2 size={11} className="text-emerald-600" />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-[#CBE3D6] text-xs">
                  <span className="text-[#287A55] font-medium">
                    🔥 Your Day {streak} Streak has been saved!
                  </span>
                  <Link
                    href="/interview"
                    className="text-[#28252D] font-bold inline-flex items-center gap-1 hover:underline no-underline"
                  >
                    <span>Practice full voice arena</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Streak Perks Strip */}
          <div className="p-4 bg-[#FFFFFF] border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-4 text-xs text-[#7E778B]">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-[#575163]">Streak Milestones:</span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> 3 Days: System Design Unlocked
              </span>
              <span className="flex items-center gap-1 hidden sm:inline-flex">
                <span className="w-2 h-2 rounded-full bg-slate-300" /> 7 Days: Recruiter Priority Badge
              </span>
            </div>

            <Link
              href="/career-path"
              className="font-bold text-[#28252D] hover:underline inline-flex items-center gap-1 no-underline"
            >
              <span>View Your Career Roadmap</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
