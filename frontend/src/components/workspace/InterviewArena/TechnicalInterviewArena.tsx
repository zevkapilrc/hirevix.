"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Send,
  CheckCircle2,
  Terminal
} from "lucide-react";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface Props {
  targetRole?: string;
}

export function TechnicalInterviewArena({ targetRole = "Software Engineer" }: Props) {
  const DOMAINS = [
    "Python", "SQL", "JavaScript", "TypeScript", "Data Structures",
    "Algorithms", "Machine Learning", "Deep Learning", "Statistics",
    "Data Science", "MLOps", "Cloud (AWS)", "Databases", "System Design"
  ];

  const DIFFICULTIES = ["Fundamental", "Intermediate", "Advanced", "Expert"];

  const [selectedDomain, setSelectedDomain] = useState("Python");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Intermediate");
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerEvaluationResult | null>(null);

  // Technical Questions Deck by Domain
  const SAMPLE_QUESTIONS: Record<string, { q: string; exp: string[] }> = {
    "Python": {
      q: "Explain the Global Interpreter Lock (GIL) in CPython. How does it impact CPU-bound multithreading versus I/O-bound asyncio, and what are the standard workarounds?",
      exp: ["GIL mutex mechanism", "CPU-bound vs I/O bound", "Multiprocessing vs Threading", "Asyncio event loop", "Subinterpreters / PEP 684"]
    },
    "SQL": {
      q: "Explain database indexing internals using B+ Trees. Why are B+ Trees preferred over binary search trees for disk storage, and what causes index fragmentation?",
      exp: ["B+ tree fanout", "Disk page I/O", "Leaf node linked list", "Range scans", "Page splits & fragmentation"]
    },
    "JavaScript": {
      q: "Explain the JavaScript Event Loop, microtask queue (Promises) versus macrotask queue (setTimeout), and how requestAnimationFrame fits into the browser rendering pipeline.",
      exp: ["Call stack", "Microtask vs macrotask", "Event loop tick", "Promise resolution", "Rendering cycle"]
    },
    "System Design": {
      q: "How would you design a distributed rate limiter that handles 100,000 requests per second across a cluster of API Gateways without introducing centralized database bottlenecks?",
      exp: ["Token Bucket / Leaky Bucket", "Redis sliding window", "Lua script atomicity", "Local in-memory caching", "Eventual consistency"]
    },
    "Machine Learning": {
      q: "Explain the Bias-Variance tradeoff. How do L1 (Lasso) and L2 (Ridge) regularization mathematically penalize model complexity to prevent overfitting?",
      exp: ["Bias definition", "Variance definition", "L1 L1-norm sparsity", "L2 weight decay", "Cross-validation"]
    }
  };

  const currentQ = SAMPLE_QUESTIONS[selectedDomain] || {
    q: `For ${selectedDomain} in production, describe the diagnostic process you use to locate memory leaks, slow queries, or latency spikes.`,
    exp: ["Profiling tools", "Root cause identification", "Benchmarking", "Permanent mitigation"]
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim() || isEvaluating) return;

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
          question: currentQ.q,
          candidate_answer: userAnswer.trim(),
          user_answer: userAnswer.trim(),
          category: "technical",
          difficulty: selectedDifficulty.toLowerCase(),
          expected_concepts: currentQ.exp
        })
      });

      if (res.ok) {
        const json = await res.json();
        setEvaluation(json.evaluation || json);
      }
    } catch (e) {
      console.error("Technical eval error:", e);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#172B45]">
      {/* Domain & Difficulty Selection Bar */}
      <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-black text-[#172B45]">Technical Interview Drills</h2>
            <p className="text-[12px] text-[#536174]">Targeted technical evaluations scored against technical rubrics.</p>
          </div>
          <div className="flex items-center gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                onClick={() => {
                  setSelectedDifficulty(d);
                  setEvaluation(null);
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all cursor-pointer ${
                  selectedDifficulty === d
                    ? "bg-[#6941F5] text-white border-[#6941F5]"
                    : "bg-[#F4F6F9] text-[#536174] border-[#E5EAF1] hover:text-[#172B45]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Domains Filter Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              onClick={() => {
                setSelectedDomain(domain);
                setEvaluation(null);
                setUserAnswer("");
              }}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedDomain === domain
                  ? "bg-[#6941F5]/10 text-[#17143F] border border-[#6941F5]/30"
                  : "bg-[#F4F6F9] text-[#536174] border border-[#E5EAF1] hover:bg-[#FAF8FF]"
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#6941F5]/10 text-[#17143F] px-2.5 py-0.5 rounded-md">
            {selectedDomain} · {selectedDifficulty}
          </span>
          <span className="text-[12px] text-[#536174] font-medium">
            Rubric: Correctness (30%) · Depth (20%) · Reasoning (20%)
          </span>
        </div>

        <h3 className="text-[17px] font-extrabold text-[#172B45] leading-relaxed">
          {currentQ.q}
        </h3>
      </div>

      {/* Answer Area or Evaluation View */}
      {evaluation ? (
        <AnswerAnalysisModal
          evaluation={evaluation}
          questionText={currentQ.q}
          userAnswerText={userAnswer}
          onContinue={() => {
            setEvaluation(null);
            setUserAnswer("");
          }}
          onRetry={() => setEvaluation(null)}
        />
      ) : (
        <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E5EAF1] shadow-sm flex flex-col gap-4">
          <label className="text-[12px] font-bold uppercase tracking-wider text-[#536174]">
            Your Technical Explanation
          </label>

          <textarea
            rows={6}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Explain the internal mechanics, algorithmic bounds, performance characteristics, and practical trade-offs..."
            className="w-full p-4 rounded-xl bg-[#F4F6F9] border border-[#E5EAF1] text-[13px] text-[#172B45] focus:outline-none focus:border-[#6941F5] leading-relaxed resize-none font-mono"
          />

          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] text-[#536174]">
              Semantic concept matching enabled. Partial credit awarded for partial concept coverage.
            </span>

            <button
              onClick={handleSubmitAnswer}
              disabled={!userAnswer.trim() || isEvaluating}
              className="px-6 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] disabled:opacity-50 text-white text-[13px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {isEvaluating ? (
                <span>Evaluating Technical Rubric...</span>
              ) : (
                <>
                  <span>Submit Technical Answer</span>
                  <Send size={13} />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
