"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  Wrench,
  ArrowRight,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface Capability {
  id: string;
  number: string;
  title: string;
  description: string;
  badge: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  tagColor: string;
  metric: string;
}

const CAPABILITIES: Capability[] = [
  {
    id: "resume-intel",
    number: "01",
    title: "Resume Intelligence",
    description:
      "Deterministic 28-point ATS screening, real-time parser diagnostics, and evidence-grounded STAR bullet drafting without hallucinations.",
    badge: "ATS Scored",
    href: "/resume",
    icon: FileText,
    accentColor: "group-hover:border-violet-500 group-hover:bg-violet-50/30 dark:group-hover:bg-violet-950/20",
    tagColor: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
    metric: "28 Screening Checks",
  },
  {
    id: "career-intel",
    number: "02",
    title: "Career Intelligence",
    description:
      "Explore role trajectories, benchmark your skills against industry standards, and construct an adaptive milestone roadmap toward your target position.",
    badge: "Milestones",
    href: "/career",
    icon: Compass,
    accentColor: "group-hover:border-indigo-500 group-hover:bg-indigo-50/30 dark:group-hover:bg-indigo-950/20",
    tagColor: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
    metric: "Twin Gap Analysis",
  },
  {
    id: "interview-prep",
    number: "03",
    title: "Interview Preparation",
    description:
      "Practice technical and behavioral interview questions tailored to your target company with structured response formulation and scoring.",
    badge: "Simulation",
    href: "/interview",
    icon: Mic,
    accentColor: "group-hover:border-amber-500 group-hover:bg-amber-50/30 dark:group-hover:bg-amber-950/20",
    tagColor: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    metric: "Role-Specific Banks",
  },
  {
    id: "job-opportunities",
    number: "04",
    title: "Job Opportunities",
    description:
      "Discover match-calibrated job requisitions, evaluate fit percentages, save roles, and track applications across every hiring phase.",
    badge: "Pipeline",
    href: "/jobs",
    icon: Briefcase,
    accentColor: "group-hover:border-teal-500 group-hover:bg-teal-50/30 dark:group-hover:bg-teal-950/20",
    tagColor: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800",
    metric: "Application Kanban",
  },
  {
    id: "learning-skills",
    number: "05",
    title: "Learning and Skills",
    description:
      "Close identified skill gaps with targeted curriculum pathways, curated engineering courses, and verifiable competency benchmarks.",
    badge: "Curriculum",
    href: "/learning",
    icon: GraduationCap,
    accentColor: "group-hover:border-sky-500 group-hover:bg-sky-50/30 dark:group-hover:bg-sky-950/20",
    tagColor: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
    metric: "Competency Paths",
  },
  {
    id: "career-tools",
    number: "06",
    title: "Career Tools",
    description:
      "Rapid standalone workflows including STAR Bullet Rewriter, Job Description Keyword Analyzer, and instant ATS Parseability Checker.",
    badge: "Utilities",
    href: "/tools",
    icon: Wrench,
    accentColor: "group-hover:border-purple-500 group-hover:bg-purple-50/30 dark:group-hover:bg-purple-950/20",
    tagColor: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800",
    metric: "Instant Execution",
  },
];

export function HomeCapabilities() {
  return (
    <section
      id="capabilities"
      className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Unified Platform Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Everything your career needs.{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
              Connected.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Six cohesive product domains designed to eliminate disconnected spreadsheets, fragmented tools, and generic chatbot prompts.
          </p>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <Link
                key={cap.id}
                href={cap.href}
                className={`group p-6 sm:p-7 rounded-2xl bg-white dark:bg-ink-900/80 border border-border-light dark:border-border-dark shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between no-underline cursor-pointer ${cap.accentColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-lavender-50 dark:bg-ink-950 border border-border-light dark:border-border-dark flex items-center justify-center text-ink-950 dark:text-white group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${cap.tagColor}`}
                    >
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink-950 dark:text-white mb-2 leading-snug group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {cap.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed font-medium mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs font-semibold">
                  <span className="font-mono text-[11px] text-ink-400">{cap.metric}</span>
                  <span className="text-violet-600 dark:text-violet-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Explore module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HomeCapabilities;
