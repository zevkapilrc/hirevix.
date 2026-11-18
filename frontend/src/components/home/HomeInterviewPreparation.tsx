"use client";

import React from "react";
import Link from "next/link";
import {
  Mic,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Play,
  RotateCcw,
  Volume2,
  ShieldCheck,
  Check,
} from "lucide-react";

export function HomeInterviewPreparation() {
  return (
    <section
      id="interview-prep"
      className="py-20 sm:py-28 bg-lavender-50/40 dark:bg-ink-900/30 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Mic className="w-3.5 h-3.5" />
            <span>Section 05 · Interview Preparation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Prepare with purpose.{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-violet-600 to-amber-500 dark:from-amber-400 dark:via-lavender-200 dark:to-amber-300">
              Interview with confidence.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Practice interview questions, prepare for opportunities and improve your interview readiness.
          </p>
        </div>

        {/* 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Content & Capabilities ── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              
              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Role-Calibrated Question Banks
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Practice with questions modeled after real hiring loops at Stripe, Google, and Amazon, covering system design, live coding, and behavioral leadership.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Structured STAR Formulator
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Draft and structure answers under simulated pressure with real-time feedback on situation setup, individual contribution, and quantifiable results.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0">
                    Instant Conceptual Readiness Scoring
                  </h4>
                  <p className="text-xs text-ink-600 dark:text-ink-300 m-0 pt-0.5 leading-relaxed font-medium">
                    Evaluate key architectural concepts hit in your answers — such as distributed consensus, idempotency, and fault isolation — before you speak with recruiters.
                  </p>
                </div>
              </div>

            </div>

            <div className="pt-2">
              <Link
                href="/interview"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-sm"
              >
                <span>Explore Interview Preparation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Realistic Interview Workspace ── */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark p-6 sm:p-7 shadow-xl space-y-5">
              
              {/* Workspace Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-ink-950 dark:text-white uppercase">
                    Session 03 · Question 2 of 5
                  </span>
                </div>
                <span className="text-[11px] font-mono text-ink-400 bg-lavender-50 dark:bg-ink-900 px-2.5 py-1 rounded-full border border-border-light dark:border-border-dark">
                  Staff Backend Track · 12:45 Elapsed
                </span>
              </div>

              {/* Question Card */}
              <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <div className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-300 mb-1">
                  System Design &amp; Scalability Scenario
                </div>
                <h4 className="text-sm font-bold text-ink-950 dark:text-white m-0 leading-snug">
                  &quot;How would you design an idempotent payment processing webhook pipeline handling 50,000 events/sec with zero duplicate executions?&quot;
                </h4>
              </div>

              {/* Answer Formulation Area */}
              <div className="p-4 rounded-2xl bg-lavender-50/50 dark:bg-ink-900/60 border border-border-light dark:border-border-dark space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-ink-400">
                  <span>Candidate Response Draft (STAR Structured)</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">Concept Coverage: 88%</span>
                </div>
                <p className="text-xs text-ink-800 dark:text-ink-200 font-mono leading-relaxed m-0 bg-white dark:bg-ink-950 p-3 rounded-xl border border-border-light dark:border-border-dark">
                  &quot;I isolate duplicate requests at the gateway using an Idempotency-Key header checked against a distributed Redis cluster with atomic SETNX locks. In-flight requests buffer into Kafka partitions partitioned by merchant ID, and downstream consumers process state transitions inside PostgreSQL serializable transactions...&quot;
                </p>
              </div>

              {/* Real-Time Feedback Cockpit */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-950 dark:text-emerald-200">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Real-Time Heuristic Feedback</span>
                  </div>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">Ready for Staff Loop</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-mono font-bold">
                    ✓ Idempotency Key Mentioned
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-mono font-bold">
                    ✓ Redis Distributed Locks
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-mono font-bold">
                    ✓ Partition Ordering Guaranteed
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-[10px] font-mono font-bold">
                    ! Mention HMAC Signature Validation
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeInterviewPreparation;
