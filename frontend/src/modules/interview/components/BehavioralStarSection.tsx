"use client";

import React, { useState } from "react";
import { MessageSquare, Sparkles, CheckCircle2, ChevronRight, HelpCircle, Save, Check } from "lucide-react";

export const BehavioralStarSection: React.FC = () => {
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);

  const questions = [
    {
      id: "b-1",
      question: "Tell me about a time you had a technical disagreement with a team member. How did you resolve it?",
      competency: "Conflict Resolution & Humility",
      whyAsked: "Gauges whether you prioritize empirical evidence and business goals over personal ego, and whether you practice Disagree and Commit.",
      starter: {
        s: "During our high-throughput Q4 launch, our model inference latency spiked from 45ms to 620ms under unexpected 5,000 QPS load.",
        t: "As lead pipeline engineer, I had to diagnose the bottleneck and restore sub-50ms p99 SLA without dropping requests.",
        a: "I isolated the issue using flame graphs, set up an objective load benchmark comparing gRPC vs REST, and shared the data transparently with the team.",
        r: "p99 latency dropped to 38ms, GPU utilization improved by 65%, and the service sustained the traffic surge with 99.99% availability.",
      },
      followUps: [
        "What would you have done if the team member still refused to accept the benchmark results?",
        "How did you prevent similar architectural friction in future sprints?",
      ],
    },
    {
      id: "b-2",
      question: "Describe a project that failed or missed its delivery deadline. What did you learn?",
      competency: "Failure, Ownership & Resilience",
      whyAsked: "Tests self-awareness and accountability. Weak candidates blame colleagues; strong candidates own root causes and institute preventive systems.",
      starter: {
        s: "Our team set an aggressive 3-week milestone to migrate our monolithic PostgreSQL database to a sharded CockroachDB cluster.",
        t: "I was responsible for schema migration and foreign key compatibility tests across 40 relational tables.",
        a: "We encountered unsupported distributed locks mid-migration. Instead of hiding the delay, I called an emergency sync, documented the blocker, and implemented an asynchronous dual-write phase.",
        r: "We delayed deployment by 5 days, but executed zero-downtime cutover without losing a single financial transaction. I wrote our runbook for future migrations.",
      },
      followUps: [
        "What signals did you miss early on that could have forecasted the lock contention?",
      ],
    },
  ];

  const currentQ = questions[selectedQuestionIdx];

  const [starAnswer, setStarAnswer] = useState(currentQ.starter);
  const [feedback, setFeedback] = useState<{
    score: number;
    verdict: string;
    strengths: string[];
    improvements: string[];
  } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSelectQuestion = (idx: number) => {
    setSelectedQuestionIdx(idx);
    setStarAnswer(questions[idx].starter);
    setFeedback(null);
    setIsSaved(false);
  };

  const handleEvaluateAnswer = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      setIsEvaluating(false);
      setFeedback({
        score: 88,
        verdict: "Strong, metrics-grounded STAR response with clear individual ownership.",
        strengths: [
          "Concrete numerical metrics (38ms latency, 65% GPU utilization).",
          "Balanced 'I' technical contributions with team transparency.",
          "Clear cause-and-effect relationship between Action and Result.",
        ],
        improvements: [
          "Could briefly elaborate on what the colleague's perspective was to showcase empathy before presenting benchmarks.",
        ],
      });
    }, 600);
  };

  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/8 px-2 py-0.5 rounded-full border border-[#120D2B]/20">
              Behavioral Mastery
            </span>
            <span className="text-xs text-[#6B6585]">•</span>
            <span className="text-xs text-[#6B6585] font-semibold">STAR Method Story Builder</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            Behavioral Interview & Leadership Story Builder
          </h2>
          <p className="text-xs text-[#6B6585] mt-0.5">
            Structure your engineering experience using Situation, Task, Action, and Result to articulate high-impact business outcomes.
          </p>
        </div>
      </div>

      {/* Question Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            onClick={() => handleSelectQuestion(idx)}
            className={`p-3 rounded-2xl text-left border transition cursor-pointer min-w-[280px] flex-1 ${
              selectedQuestionIdx === idx
                ? "bg-[#EEE9E0]/50 border-[#120D2B] shadow-2xs ring-1 ring-[#120D2B]/20"
                : "bg-[#FFFCF7] border-[#E7E3F5] hover:bg-[#EEE9E0]/30"
            }`}
          >
            <span className={`text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${
              selectedQuestionIdx === idx ? "text-[#120D2B]" : "text-[#6B6585]"
            }`}>
              {q.competency}
            </span>
            <h4 className="text-xs font-extrabold text-[#1B1535] truncate">{q.question}</h4>
          </button>
        ))}
      </div>

      {/* Main STAR Form */}
      <div className="bg-[#EEE9E0]/40 rounded-2xl border border-[#E7E3F5] p-6 space-y-6">
        
        {/* Why Interviewers Ask */}
        <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-1 text-xs">
          <div className="flex items-center gap-1.5 text-[#1B1535] font-extrabold">
            <HelpCircle size={13} className="text-[#120D2B]" />
            <span>Why Interviewers Ask This:</span>
          </div>
          <p className="text-[#6B6585] leading-relaxed">{currentQ.whyAsked}</p>
        </div>

        {/* 4 STAR Textareas */}
        <div className="space-y-4 text-xs">
          
          {/* Situation */}
          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-extrabold text-[#1B1535] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#1B1535] text-[#FFFCF7] font-mono text-[10px] flex items-center justify-center font-bold">S</span>
                <span>Situation — Context & Scale</span>
              </label>
              <span className="text-[10px] text-[#6B6585]">Set the scene and technical stakes</span>
            </div>
            <textarea
              value={starAnswer.s}
              onChange={(e) => setStarAnswer({ ...starAnswer, s: e.target.value })}
              rows={2}
              className="w-full bg-[#EEE9E0]/30 p-2.5 rounded-lg border border-[#E7E3F5] text-xs font-medium text-[#1B1535] outline-none focus:border-[#120D2B]"
            />
          </div>

          {/* Task */}
          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-extrabold text-[#1B1535] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#1B1535] text-[#FFFCF7] font-mono text-[10px] flex items-center justify-center font-bold">T</span>
                <span>Task — Your Specific Responsibility</span>
              </label>
              <span className="text-[10px] text-[#6B6585]">What were YOU specifically accountable for?</span>
            </div>
            <textarea
              value={starAnswer.t}
              onChange={(e) => setStarAnswer({ ...starAnswer, t: e.target.value })}
              rows={2}
              className="w-full bg-[#EEE9E0]/30 p-2.5 rounded-lg border border-[#E7E3F5] text-xs font-medium text-[#1B1535] outline-none focus:border-[#120D2B]"
            />
          </div>

          {/* Action */}
          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-extrabold text-[#1B1535] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#120D2B] text-[#FFFCF7] font-mono text-[10px] flex items-center justify-center font-bold">A</span>
                <span>Action — Concrete Steps & Decisions</span>
              </label>
              <span className="text-[10px] text-[#6B6585]">Highlight your technical rationale</span>
            </div>
            <textarea
              value={starAnswer.a}
              onChange={(e) => setStarAnswer({ ...starAnswer, a: e.target.value })}
              rows={3}
              className="w-full bg-[#EEE9E0]/30 p-2.5 rounded-lg border border-[#E7E3F5] text-xs font-medium text-[#1B1535] outline-none focus:border-[#120D2B]"
            />
          </div>

          {/* Result */}
          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-extrabold text-[#1B1535] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white font-mono text-[10px] flex items-center justify-center font-bold">R</span>
                <span>Result — Quantifiable Impact & Learnings</span>
              </label>
              <span className="text-[10px] text-[#6B6585]">Metrics, latency reductions, business impact</span>
            </div>
            <textarea
              value={starAnswer.r}
              onChange={(e) => setStarAnswer({ ...starAnswer, r: e.target.value })}
              rows={2}
              className="w-full bg-[#EEE9E0]/30 p-2.5 rounded-lg border border-[#E7E3F5] text-xs font-medium text-[#1B1535] outline-none focus:border-[#120D2B]"
            />
          </div>

        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E7E3F5]">
          <button
            onClick={() => {
              setIsSaved(true);
              setTimeout(() => setIsSaved(false), 2000);
            }}
            className="px-4 py-2 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] font-bold text-xs border border-[#E7E3F5] transition flex items-center gap-1.5 cursor-pointer"
          >
            {isSaved ? <Check size={13} className="text-[#16A34A]" /> : <Save size={13} />}
            <span>{isSaved ? "Saved to Story Bank" : "Save to Story Bank"}</span>
          </button>

          <button
            onClick={handleEvaluateAnswer}
            disabled={isEvaluating}
            className="px-5 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow-xs disabled:opacity-50"
          >
            {isEvaluating ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing STAR Structure...</span>
              </>
            ) : (
              <>
                <Sparkles size={13} />
                <span>Evaluate Answer with AI</span>
              </>
            )}
          </button>
        </div>

        {/* AI Evaluation Output */}
        {feedback && (
          <div className="bg-[#FFFCF7] rounded-2xl p-5 border border-[#16A34A]/30 shadow-xs space-y-4 animate-in fade-in text-xs">
            <div className="flex items-center justify-between border-b border-[#E7E3F5] pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#16A34A]" />
                <span className="font-extrabold text-[#1B1535] text-sm">STAR Evaluation: {feedback.score}/100</span>
              </div>
              <span className="text-[11px] font-bold text-[#16A34A] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#16A34A]/30">
                Interview Ready
              </span>
            </div>

            <p className="text-[#1B1535] font-medium">{feedback.verdict}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-[#FAF8FF]/60 p-3 rounded-xl border border-[#16A34A]/20 space-y-1">
                <span className="font-bold text-[#16A34A] block">Key Strengths:</span>
                <ul className="list-disc pl-4 space-y-0.5 text-[#16A34A] text-[11px]">
                  {feedback.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAF8FF]/60 p-3 rounded-xl border border-[#D97706]/20 space-y-1">
                <span className="font-bold text-[#D97706] block">Suggested Polish:</span>
                <ul className="list-disc pl-4 space-y-0.5 text-[#D97706] text-[11px]">
                  {feedback.improvements.map((imp, i) => (
                    <li key={i}>{imp}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Potential Follow-ups */}
            <div className="pt-2 border-t border-[#E7E3F5] space-y-1.5">
              <span className="font-bold text-[#1B1535] block">Anticipate These Follow-Up Questions:</span>
              <ul className="list-disc pl-4 space-y-1 text-[#6B6585] text-[11px]">
                {currentQ.followUps.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

      </div>

    </section>
  );
};
