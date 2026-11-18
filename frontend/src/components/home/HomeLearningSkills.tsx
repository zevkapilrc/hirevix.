"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Award,
  CheckCircle2,
  Play,
  Layers,
  Sparkles,
  Check,
} from "lucide-react";

interface CourseCategory {
  title: string;
  count: string;
  level: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORIES: CourseCategory[] = [
  {
    title: "Distributed Systems & Consensus",
    count: "8 Modules",
    level: "Advanced",
    icon: Layers,
  },
  {
    title: "Cloud Infrastructure & eBPF",
    count: "12 Modules",
    level: "Staff Level",
    icon: BookOpen,
  },
  {
    title: "High-Throughput Go & Rust",
    count: "10 Modules",
    level: "Intermediate",
    icon: Award,
  },
  {
    title: "System Design for Architecture Loops",
    count: "14 Modules",
    level: "Executive Track",
    icon: GraduationCap,
  },
];

export function HomeLearningSkills() {
  return (
    <section
      id="learning-skills"
      className="py-20 sm:py-28 bg-lavender-50/40 dark:bg-ink-900/30 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Section 07 · Learning &amp; Skill Development</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Keep growing beyond the{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-violet-600 to-sky-500 dark:from-sky-400 dark:via-lavender-200 dark:to-sky-300">
              classroom.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Discover learning resources, explore courses and follow structured paths to develop the skills your career demands.
          </p>
        </div>

        {/* 2-Column Split: Active Learning Path & Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Content & Course Categories ── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3.5">
              {CATEGORIES.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark flex items-center justify-between shadow-2xs hover:border-violet-300 dark:hover:border-violet-700 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-ink-950 dark:text-white">{cat.title}</div>
                        <div className="text-[11px] text-ink-500 font-medium">{cat.count}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-lavender-50 dark:bg-ink-900 text-ink-600 dark:text-ink-300 border border-border-light dark:border-border-dark">
                      {cat.level}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/learning"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline cursor-pointer group shadow-sm"
              >
                <span>Explore Learning</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Active Learning Path Cockpit ── */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark p-6 sm:p-7 shadow-xl space-y-5">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
                <div>
                  <div className="text-[10px] font-mono uppercase text-ink-400 font-bold">Enrolled Track</div>
                  <div className="text-sm font-bold text-ink-950 dark:text-white pt-0.5">
                    Staff Platform Engineering Mastery
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/80 px-2.5 py-1 rounded-full border border-sky-200 dark:border-sky-800">
                  64% Overall Progress
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-ink-600 dark:text-ink-300">
                  <span>16 of 25 Competencies Verified</span>
                  <span className="font-mono text-ink-400">9 Modules Remaining</span>
                </div>
                <div className="h-2 bg-lavender-100 dark:bg-ink-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-violet-600 rounded-full w-[64%]" />
                </div>
              </div>

              {/* Current Active Course Card */}
              <div className="p-4 rounded-2xl bg-lavender-50/60 dark:bg-ink-900/60 border border-border-light dark:border-border-dark space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-ink-950 dark:text-white">
                      Current Module: Distributed Consensus (Raft in Go)
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    85% Completed
                  </span>
                </div>

                <p className="text-xs text-ink-600 dark:text-ink-300 m-0 leading-relaxed font-medium">
                  Building leader election, log replication, and cluster membership reconfiguration against network partitions.
                </p>

                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-ink-500 font-mono">Estimated Time: 45 min left</span>
                  <Link
                    href="/learning"
                    className="font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1 no-underline"
                  >
                    <span>Resume Module</span>
                    <Play className="w-3 h-3 fill-current" />
                  </Link>
                </div>
              </div>

              {/* Verified Credential Badge */}
              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-bold text-emerald-950 dark:text-emerald-200">
                    Earned Skill Passport Token:
                  </span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">High-Concurrency Tuning</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-600">VERIFIED</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HomeLearningSkills;
