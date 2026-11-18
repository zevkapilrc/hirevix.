"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight, Zap, Target } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Surface } from "@/src/components/ui/Surface";
import { cn } from "@/lib/utils";

interface ActionCardData {
  id: string;
  category: "Resume" | "Interview" | "Jobs";
  title: string;
  reason: string;
  impactBadge: string;
  metric: string;
  href: string;
  actionText: string;
}

const ACTION_CARDS: ActionCardData[] = [
  {
    id: "act-1",
    category: "Resume",
    title: "Quantify latency reduction on line 14",
    reason: "Your Stripe bullet describes building a streaming pipeline but omits throughput and P99 latency impact numbers.",
    impactBadge: "+12 ATS Score",
    metric: "STAR Formula",
    href: "/resume/analyzer",
    actionText: "Fix in Builder",
  },
  {
    id: "act-2",
    category: "Interview",
    title: "Practice STAR response on cache stampedes",
    reason: "Your target role requires Distributed Systems expertise. Prepare for high write-throughput failure modes.",
    impactBadge: "88% Readiness",
    metric: "Mock Loop",
    href: "/interview/mock",
    actionText: "Launch Studio",
  },
  {
    id: "act-3",
    category: "Jobs",
    title: "Apply to 3 verified matching opportunities",
    reason: "Your tailored resume now clears the 90+ threshold for Stripe, Datadog, and Figma systems engineering roles.",
    impactBadge: "94% Match",
    metric: "Verified Postings",
    href: "/jobs",
    actionText: "View Roles",
  },
];

export function HomeNextBestActionShowcase() {
  const [activeCardId, setActiveCardId] = useState<string>("act-1");

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden select-none">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Hero Panel with Grain and Spotlight */}
        <Surface variant="dark-hero" className="p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Product Promise */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-peach text-xs font-mono font-bold tracking-wider uppercase border border-white/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Core Operating Promise</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1] m-0 font-display">
                Always know what to do{" "}
                <span className="font-editorial italic font-normal text-peach">
                  next.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-ink-300 leading-relaxed m-0">
                Most career platforms give you a static document and wish you luck. Hirevix continuously analyzes your trajectory and computes the highest-leverage step to move your career forward.
              </p>

              <div className="pt-2 flex items-center gap-3">
                <Link
                  href="/resume/analyzer"
                  className="btn-sheen inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
                >
                  <span>Compute My Next Action</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Stack of 3 Action Cards */}
            <div className="lg:col-span-7 space-y-3.5 text-left">
              {ACTION_CARDS.map((card, index) => {
                const isActive = activeCardId === card.id;

                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveCardId(card.id)}
                    className={cn(
                      "p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left relative",
                      isActive
                        ? "bg-white/10 border-violet-400/50 shadow-lg backdrop-blur-md"
                        : "bg-white/5 border-white/10 hover:bg-white/[0.08]"
                    )}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                          {card.category}
                        </span>
                        <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {card.impactBadge}
                        </span>
                      </div>

                      <span className="text-[11px] font-mono text-ink-400 hidden sm:inline">
                        Priority #{index + 1} · {card.metric}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1.5 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs text-ink-300 leading-relaxed mb-4">
                      {card.reason}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-[11px] text-ink-400 font-mono">
                        Evidence Grounded · Zero Fake Metrics
                      </span>
                      <Link
                        href={card.href}
                        onClick={(e) => e.stopPropagation()}
                        className="btn-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all no-underline cursor-pointer"
                      >
                        <span>{card.actionText}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </Surface>

      </div>
    </section>
  );
}

export default HomeNextBestActionShowcase;

