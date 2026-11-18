"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, ShieldCheck, Check, Sparkles, Target, Zap, Activity } from "lucide-react";

export function HomeCareerTwinShowcase() {
  return (
    <section className="py-20 sm:py-28 bg-[#0D0822] text-white relative overflow-hidden select-none text-left">
      {/* Background ambient spotlight & Cyber Grid */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[600px] bg-violet-600/18 blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-cyber-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />

      {/* Hairline Top Edge Shimmer */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Concept Explanation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-peach text-xs font-mono font-bold tracking-wider uppercase border border-white/10 shadow-xs">
              <BrainCircuit className="w-3.5 h-3.5 text-peach" />
              <span>Grounded Career Intelligence</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08] m-0 font-display">
              Your Career Twin &amp; Skill{" "}
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-peach via-lavender-200 to-white">
                Passport.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-300 leading-relaxed m-0 font-medium">
              Not a chatbot hallucinating buzzwords. Your Career Twin models your verified engineering competencies and projects your optimal trajectory toward Senior and Staff levels.
            </p>

            <div className="space-y-3.5 pt-2 text-xs text-ink-300 font-medium">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center font-bold text-[10px] shrink-0 border border-violet-500/30">
                  ✓
                </div>
                <span>Verifiable skill receipts backed by GitHub &amp; project proofs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center font-bold text-[10px] shrink-0 border border-violet-500/30">
                  ✓
                </div>
                <span>Continuous gap calculation against 14,000+ benchmark job requisitions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center font-bold text-[10px] shrink-0 border border-violet-500/30">
                  ✓
                </div>
                <span>Zero hallucinated capabilities or unearned endorsements</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/career/twin"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-xs font-bold shadow-md transition-all no-underline cursor-pointer group"
              >
                <span>Explore Career Twin</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/career/skill-passport"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-ink-300 hover:text-white transition-colors no-underline cursor-pointer"
              >
                <span>Proof of Skill Passport &rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right: Code-Rendered SVG Node Graph */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-xl relative shadow-2xl overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-white tracking-wide">Career Twin Topology</span>
                </div>
                <span className="text-[11px] font-mono text-ink-400">Grounded v2.4 · Real Telemetry</span>
              </div>

              {/* Node Graph Container */}
              <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                {/* SVG Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  {/* Verified links (solid) */}
                  <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.7" />
                  <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.7" />
                  <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.7" />
                  
                  {/* Target gap links (dashed) */}
                  <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="#7355EA" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.8" />
                  <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="#7355EA" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.8" />
                  <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="#FFB88A" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.9" />
                </svg>

                {/* Central Candidate Node */}
                <Link
                  href="/career/twin"
                  className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-violet-700 border-2 border-white/40 flex flex-col items-center justify-center shadow-2xl text-center p-2 hover:scale-105 hover:border-white transition-all cursor-pointer no-underline group"
                  title="Click to explore your interactive Career Twin"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-violet-200">You Today</span>
                  <span className="text-xs font-bold text-white leading-tight mt-0.5 group-hover:underline">Systems Eng II</span>
                  <span className="text-[9px] font-mono text-emerald-300 font-bold">Level 4</span>
                </Link>

                {/* Orbiting Verified Nodes (Left) */}
                <Link
                  href="/career/skill-passport"
                  className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-[10px] font-mono text-emerald-300 flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-emerald-400 transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Verified skill: Go Engine (View in Skill Passport)"
                >
                  <span>Go Engine</span>
                  <span className="text-white font-bold">✓</span>
                </Link>
                <Link
                  href="/career/skill-passport"
                  className="absolute top-1 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-[10px] font-mono text-emerald-300 flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-emerald-400 transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Verified skill: Kafka 140k req/s (View in Skill Passport)"
                >
                  <span>Kafka 140k req/s</span>
                  <span className="text-white font-bold">✓</span>
                </Link>
                <Link
                  href="/career/skill-passport"
                  className="absolute bottom-6 left-6 z-10 px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-[10px] font-mono text-emerald-300 flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-emerald-400 transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Verified skill: P99 Latency Tuning (View in Skill Passport)"
                >
                  <span>P99 Latency Tuning</span>
                  <span className="text-white font-bold">✓</span>
                </Link>

                {/* Orbiting Target Competency Nodes (Right) */}
                <Link
                  href="/career/skill-gap"
                  className="absolute top-6 right-4 z-10 px-3 py-1.5 rounded-xl bg-violet-950/90 border border-violet-500/50 text-[10px] font-mono text-violet-300 flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-violet-400 transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Target gap: Multi-Region Raft (+15% score)"
                >
                  <span>Multi-Region Raft</span>
                  <span className="text-peach font-bold">+15%</span>
                </Link>
                <Link
                  href="/career/roadmap"
                  className="absolute top-1/2 -translate-y-1/2 right-2 z-10 px-3 py-1.5 rounded-xl bg-peach/20 border border-peach/50 text-[10px] font-mono text-peach flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-peach transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Target milestone: Staff Architecture Goal"
                >
                  <span>Staff Architecture</span>
                  <span className="text-white font-bold">&rarr; Goal</span>
                </Link>
                <Link
                  href="/career/skill-gap"
                  className="absolute bottom-6 right-6 z-10 px-3 py-1.5 rounded-xl bg-violet-950/90 border border-violet-500/50 text-[10px] font-mono text-violet-300 flex items-center gap-1.5 shadow-md hover:scale-105 hover:border-violet-400 transition-all cursor-pointer no-underline backdrop-blur-md"
                  title="Target gap: Org Mentorship (+10% score)"
                >
                  <span>Org Mentorship</span>
                  <span className="text-peach font-bold">+10%</span>
                </Link>
              </div>

              {/* Status Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-ink-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>3 Verified Receipts</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-peach" />
                  <span>3 Target Milestones to Staff</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HomeCareerTwinShowcase;
