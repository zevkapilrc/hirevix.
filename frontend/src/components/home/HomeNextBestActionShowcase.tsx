"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight, Zap, Target, FileText, Mic, Briefcase, Activity, Check } from "lucide-react";
import { Surface } from "@/src/components/ui/Surface";
import { cn } from "@/lib/utils";

interface ActionCardData {
  id: string;
  category: "Resume" | "Interview" | "Jobs";
  icon: typeof FileText;
  title: string;
  reason: string;
  impactBadge: string;
  metric: string;
  href: string;
  actionText: string;
  diffBefore?: string;
  diffAfter?: string;
  meta: { label: string; value: string }[];
}

const ACTION_CARDS: ActionCardData[] = [
  {
    id: "act-1",
    category: "Resume",
    icon: FileText,
    title: "Quantify latency reduction on line 14",
    reason: "Your bullet describes building a streaming pipeline but omits throughput and P99 latency impact numbers.",
    impactBadge: "+12 ATS Score",
    metric: "STAR Formula",
    href: "/resume/analyzer",
    actionText: "Fix in Builder",
    diffBefore: "Built real-time streaming pipeline using Go and Kafka to process events.",
    diffAfter: "Architected Kafka stream pipeline reducing P99 latency by 38% across 140k req/s.",
    meta: [
      { label: "Target Engine", value: "Workday v41" },
      { label: "Scan Score", value: "82 → 94 / 100" },
      { label: "Confidence", value: "99.4% Deterministic" },
    ],
  },
  {
    id: "act-2",
    category: "Interview",
    icon: Mic,
    title: "Practice STAR response on cache stampedes",
    reason: "Your target role requires Distributed Systems expertise. Prepare for high write-throughput failure modes.",
    impactBadge: "88% Readiness",
    metric: "Mock Loop",
    href: "/interview/mock",
    actionText: "Launch Studio",
    diffBefore: "We just added more Redis replicas and hoped the traffic spike subsided.",
    diffAfter: "Implemented probabilistic early expiration (XFetch) and singleflight mutexes, dropping cache misses by 94%.",
    meta: [
      { label: "Question Tier", value: "Staff Architecture" },
      { label: "Audio Rubric", value: "STAR Structure" },
      { label: "Benchmark", value: "Top 5% Candidates" },
    ],
  },
  {
    id: "act-3",
    category: "Jobs",
    icon: Briefcase,
    title: "Apply to 3 verified matching opportunities",
    reason: "Your tailored resume now clears the 90+ threshold for Stripe, Datadog, and Figma systems engineering roles.",
    impactBadge: "94% Match",
    metric: "Verified Postings",
    href: "/jobs",
    actionText: "View Matching Roles",
    diffBefore: "Applying with generic full-stack resume across 50 random postings.",
    diffAfter: "Targeted 3 high-probability postings with 94%+ verified skill receipts and referral paths.",
    meta: [
      { label: "Active Postings", value: "3 Verified Roles" },
      { label: "Salary Median", value: "₹28.5L — ₹34.0L LPA" },
      { label: "Interview Odds", value: "4.2x Above Average" },
    ],
  },
];

export function HomeNextBestActionShowcase() {
  const [activeCardId, setActiveCardId] = useState<string>("act-1");
  const activeCard = ACTION_CARDS.find((c) => c.id === activeCardId) || ACTION_CARDS[0];

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Cockpit Panel with Atmospheric Lighting */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#110B29] to-[#0A061A] border border-white/10 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
          
          {/* Hairline Top Edge Shimmer */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-400/80 to-peach/70 pointer-events-none" />

          {/* Ambient Spotlight & Grid */}
          <div className="absolute top-0 right-0 w-[600px] h-[500px] bg-violet-600/15 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute inset-0 bg-cyber-grid-dark opacity-60 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            
            {/* Left Column: Product Promise & Card Selector */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-peach text-xs font-mono font-bold tracking-wider uppercase border border-white/10 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-peach" />
                <span>The Core Operating Promise</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08] m-0 font-display">
                Always know what to do{" "}
                <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-peach via-lavender-200 to-white">
                  next.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-ink-300 leading-relaxed m-0 font-medium">
                Most career platforms give you a static document and wish you luck. Hyrevix continuously analyzes your trajectory and computes the highest-leverage step to move your career forward.
              </p>

              {/* Selector Pills */}
              <div className="space-y-3 pt-2">
                {ACTION_CARDS.map((card, idx) => {
                  const isSelected = activeCardId === card.id;
                  const Icon = card.icon;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveCardId(card.id)}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group",
                        isSelected
                          ? "bg-white/15 border-violet-400/60 shadow-lg backdrop-blur-md"
                          : "bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                            isSelected
                              ? "bg-violet-600 text-white shadow-xs"
                              : "bg-white/10 text-ink-300 group-hover:text-white"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase font-bold text-ink-400">
                              Priority #{idx + 1} · {card.category}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-emerald-400">
                              {card.impactBadge}
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            {card.title}
                          </div>
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          "w-4 h-4 shrink-0 transition-transform",
                          isSelected ? "text-violet-400 translate-x-1" : "text-ink-400 group-hover:translate-x-0.5"
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center gap-3">
                <Link
                  href="/resume/analyzer"
                  className="btn-glow-primary btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-xs font-bold shadow-md transition-all no-underline"
                >
                  <span>Compute My Next Action</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Live Telemetry & Diff Console */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-ink-950/80 border border-white/15 backdrop-blur-xl p-5 sm:p-7 space-y-5 shadow-2xl relative">
                
                {/* Console Header */}
                <div className="flex items-center justify-between pb-3.5 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="font-mono text-[11px] text-ink-300">
                      hirevix-engine / telemetry / {activeCard.category.toLowerCase()}_decision.ts
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Live Telemetry
                  </span>
                </div>

                {/* Telemetry Metric Ribbons */}
                <div className="grid grid-cols-3 gap-2 text-left">
                  {activeCard.meta.map((m, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-left">
                      <div className="text-[10px] font-mono text-ink-400 uppercase">{m.label}</div>
                      <div className="text-xs sm:text-sm font-bold text-white font-mono">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Diff Viewer Card */}
                <div className="space-y-2 text-left">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-400 font-bold flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-violet-400" />
                    <span>Real-Time Optimization Diff</span>
                  </div>

                  {/* Before Box */}
                  <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs text-rose-300 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase text-rose-400 font-bold">
                      <span>Before Optimization · Flagged</span>
                      <span>Missing Metrics</span>
                    </div>
                    <div className="font-mono text-[11px] line-through opacity-85">
                      {activeCard.diffBefore}
                    </div>
                  </div>

                  {/* After Box */}
                  <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-xs text-emerald-300 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase text-emerald-400 font-bold">
                      <span>After Deterministic Rewrite · Grounded</span>
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Check className="w-3 h-3 stroke-[3]" />
                        {activeCard.impactBadge}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] font-semibold text-emerald-200">
                      &rarr; {activeCard.diffAfter}
                    </div>
                  </div>
                </div>

                {/* Diagnostic Reason */}
                <p className="text-xs text-ink-300 leading-relaxed font-medium text-left m-0">
                  <span className="text-white font-bold">Analysis: </span>
                  {activeCard.reason}
                </p>

                {/* Footer Action */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-[11px] font-mono text-ink-400">
                    Deterministic 28-Point Rules Engine
                  </span>
                  <Link
                    href={activeCard.href}
                    className="btn-glow-primary btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold transition-all no-underline cursor-pointer group"
                  >
                    <span>{activeCard.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default HomeNextBestActionShowcase;
