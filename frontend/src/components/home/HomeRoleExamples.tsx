"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Code2,
  Briefcase,
  BarChart3,
  Palette,
  Landmark,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ScrollReveal } from "@/src/components/effects";
import { ScoreRing } from "@/src/components/ui/ScoreRing";

interface RoleBenchmark {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  track: string;
  accentColor: string;
  pillBg: string;
  barColor: string;
  headline: string;
  atsScore: number;
  summary: string;
  bullets: Array<{
    text: string;
    metric: string;
    dimension: string;
  }>;
  metrics: Array<{
    label: string;
    value: number;
  }>;
  skills: string[];
  recruiterNote: string;
}

const ROLE_EXAMPLES: RoleBenchmark[] = [
  {
    id: "swe",
    label: "Software Engineer",
    shortLabel: "Engineering",
    icon: Code2,
    track: "L5 Senior · Distributed Systems",
    accentColor: "text-[#2563EB]",
    pillBg: "bg-[#E8DFF0] border-[#E6E1EC] text-[#5F4A8B]",
    barColor: "bg-gradient-to-r from-[#2563EB] to-[#60A5FA]",
    headline: "Distributed Systems & Full-Stack Product Engineering",
    atsScore: 96,
    summary:
      "Senior Software Engineer with 5+ years scaling Node.js, TypeScript, and PostgreSQL pipelines for high-volume B2B SaaS.",
    bullets: [
      {
        text: "Reduced PostgreSQL checkout read latency by 44% using materialized indexes and connection pooling.",
        metric: "-44% p95 latency",
        dimension: "Performance",
      },
      {
        text: "Shipped zero-downtime webhook dispatcher handling 12M monthly partner events with 99.98% delivery SLA.",
        metric: "12M events / mo",
        dimension: "Reliability",
      },
    ],
    metrics: [
      { label: "Impact Density", value: 96 },
      { label: "Keyword Match", value: 94 },
      { label: "Reading Order", value: 100 },
    ],
    skills: ["TypeScript", "React", "Next.js", "PostgreSQL", "Docker", "AWS"],
    recruiterNote: "Strong ownership signals: pairs architecture choices directly with latency and uptime SLAs.",
  },
  {
    id: "pm",
    label: "Product Manager",
    shortLabel: "Product",
    icon: Briefcase,
    track: "Senior PM · Growth & Pricing",
    accentColor: "text-[#287A55]",
    pillBg: "bg-[#ECF5F0] border-[#CBE3D6] text-[#287A55]",
    barColor: "bg-gradient-to-r from-[#059669] to-[#34D399]",
    headline: "B2B Growth, Pricing Architecture & Activation Strategy",
    atsScore: 94,
    summary:
      "Product Manager skilled in funnel experimentation, lifecycle diagnostics, and launching self-serve enterprise onboarding.",
    bullets: [
      {
        text: "Rebuilt self-serve trial onboarding across 4 personas, lifting 14-day team conversion from 18% to 29%.",
        metric: "+11 pts conversion",
        dimension: "Activation",
      },
      {
        text: "Partnered with engineering and rev-ops to roll out tiered usage billing across 1,400 enterprise accounts.",
        metric: "1,400 accounts",
        dimension: "Monetization",
      },
    ],
    metrics: [
      { label: "Impact Density", value: 95 },
      { label: "Keyword Match", value: 92 },
      { label: "Reading Order", value: 98 },
    ],
    skills: ["Product Strategy", "SQL & Mixpanel", "A/B Testing", "Pricing Tiers", "Roadmapping"],
    recruiterNote: "Balances user discovery metrics with commercial revenue execution.",
  },
  {
    id: "data",
    label: "Data Analyst",
    shortLabel: "Analytics",
    icon: BarChart3,
    track: "Lead Analyst · BI & Attribution",
    accentColor: "text-[#5F4A8B]",
    pillBg: "bg-[#E8DFF0] border-[#E6E1EC] text-[#3730A3]",
    barColor: "bg-gradient-to-r from-[#4338CA] to-[#818CF8]",
    headline: "Revenue Attribution, dbt Modeling & Cohort Forecasting",
    atsScore: 95,
    summary:
      "Quantitative Data Analyst turning messy product telemetry into trusted executive forecasting dashboards.",
    bullets: [
      {
        text: "Standardized 32 fragmented SQL pipelines into tested dbt models, cutting executive report lag from 3 days to 20 min.",
        metric: "3d → 20m SLA",
        dimension: "Data Ops",
      },
      {
        text: "Built churn propensity cohorts identifying early expansion opportunities worth $420K ARR.",
        metric: "$420K ARR",
        dimension: "Forecasting",
      },
    ],
    metrics: [
      { label: "Impact Density", value: 96 },
      { label: "Keyword Match", value: 93 },
      { label: "Reading Order", value: 99 },
    ],
    skills: ["SQL", "Python", "dbt Core", "Looker", "Cohort Analysis", "Statistics"],
    recruiterNote: "Clear chain from raw SQL modeling to executive ARR impact.",
  },
  {
    id: "design",
    label: "Product Designer",
    shortLabel: "Design",
    icon: Palette,
    track: "Staff Designer · Systems & UX",
    accentColor: "text-[#B74747]",
    pillBg: "bg-[#FDF0F0] border-[#F2D2D2]/60 text-[#9F1239]",
    barColor: "bg-gradient-to-r from-[#5F4A8B] to-[#FB7185]",
    headline: "Design Systems, Responsive UX Architecture & Research",
    atsScore: 93,
    summary:
      "Product Designer specializing in crisp multi-surface SaaS workflows, WCAG accessibility, and developer tooling.",
    bullets: [
      {
        text: "Unified 48 inconsistent legacy components into a tokenized React & Figma library adopted by 26 engineers.",
        metric: "48 components",
        dimension: "Systems",
      },
      {
        text: "Conducted 22 contextual usability sessions simplifying tax filing completion time by 35%.",
        metric: "-35% task time",
        dimension: "UX Research",
      },
    ],
    metrics: [
      { label: "Impact Density", value: 92 },
      { label: "Keyword Match", value: 91 },
      { label: "Reading Order", value: 98 },
    ],
    skills: ["Figma", "Design Tokens", "Prototyping", "WCAG AA", "User Research"],
    recruiterNote: "Quantifies design system adoption and measurable task-speed gains.",
  },
  {
    id: "finance",
    label: "Finance & Operations",
    shortLabel: "Finance",
    icon: Landmark,
    track: "FP&A Lead · Unit Economics",
    accentColor: "text-[#5F4A8B]",
    pillBg: "bg-[#E8DFF0] border-[#E6E1EC]/35 text-[#5F4A8B]",
    barColor: "bg-gradient-to-r from-[#D97706] to-[#FBBF24]",
    headline: "FP&A Modeling, Unit Economics & Audit Readiness",
    atsScore: 95,
    summary:
      "Finance & Strategy specialist aligning department hiring plans, SaaS gross margin modeling, and board reporting.",
    bullets: [
      {
        text: "Built rolling 18-month cloud unit-economics model saving $190K annually in idle compute commitments.",
        metric: "$190K saved/yr",
        dimension: "Cost Ops",
      },
      {
        text: "Automated monthly close reconciliations across 3 regional entities with zero audit adjustments.",
        metric: "0 audit flags",
        dimension: "Compliance",
      },
    ],
    metrics: [
      { label: "Impact Density", value: 95 },
      { label: "Keyword Match", value: 94 },
      { label: "Reading Order", value: 99 },
    ],
    skills: ["Financial Modeling", "SaaS Metrics", "Variance Analysis", "Excel / Python", "ERP"],
    recruiterNote: "High audit precision paired with concrete annual cost savings.",
  },
];

/**
 * HomeRoleExamples — Role Intelligence Dossier + Dark-Dotted Screening Lens
 */
export function HomeRoleExamples() {
  const [selectedRole, setSelectedRole] = useState("swe");
  const reduceMotion = useReducedMotion();
  const current = ROLE_EXAMPLES.find((r) => r.id === selectedRole) || ROLE_EXAMPLES[0];

  return (
    <section
      id="role-examples"
      className="bg-subtle py-16 sm:py-20 border-b border-line relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Header + Full-Width Sliding Pill Dock */}
        <ScrollReveal className="text-center mb-10 space-y-5">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
              <span>Role Intelligence · 5 Career Tracks</span>
            </div>
            <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.12] text-ink-950 m-0">
              Benchmarks calibrated to your target role
            </h2>
            <p className="text-base text-ink-700 leading-[1.55] m-0">
              Compare vetted STAR impact phrasing, keyword signals, and recruiter score breakdowns across 5 career tracks.
            </p>
          </div>

          {/* Horizontal Animated Role Pill Dock */}
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="Target role benchmarks"
              className="inline-flex items-center gap-1 p-1.5 rounded-[14px] bg-surface border border-line shadow-level-1 overflow-x-auto no-scrollbar max-w-full"
            >
              {ROLE_EXAMPLES.map((role) => {
                const Icon = role.icon;
                const active = role.id === current.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedRole(role.id)}
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-[10px] text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-none bg-transparent ${
                      active ? "text-white" : "text-ink-700 hover:text-ink-950"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="role-dock-active"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[10px] bg-ink-950 shadow-level-1"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          active ? "text-primary-300" : role.accentColor
                        }`}
                        strokeWidth={1.5}
                      />
                      <span className="hidden sm:inline">{role.label}</span>
                      <span className="sm:hidden">{role.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Dual-Surface Interactive Dossier + Dark-Dotted Screening Lens */}
        <motion.div
          key={current.id}
          initial={reduceMotion ? false : { opacity: 0.85, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
            {/* LEFT 7 COLS: Clean Role Dossier Sheet */}
            <div className="lg:col-span-7 rounded-[24px] bg-surface border border-line shadow-level-2 p-6 sm:p-8 flex flex-col justify-between text-left">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-border-subtle">
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${current.pillBg}`}
                      >
                        {current.label}
                      </span>
                      <span className="text-xs font-mono text-ink-500">
                        {current.track}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-ink-950 m-0 leading-snug">
                      {current.headline}
                    </h3>
                  </div>

                  <div className="shrink-0">
                    <ScoreRing score={current.atsScore} size="sm" showBandLabel={false} />
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-ink-500">
                    Executive Summary
                  </div>
                  <p className="text-sm sm:text-[15px] text-ink-950 leading-relaxed m-0">
                    {current.summary}
                  </p>
                </div>

                {/* STAR Impact Bullets with Metric Chips */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-ink-500">
                    STAR-Calibrated Impact Bullets
                  </div>
                  <div className="space-y-3">
                    {current.bullets.map((b) => (
                      <div
                        key={b.text}
                        className="p-4 rounded-[14px] bg-subtle border border-line space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-500">
                            {b.dimension}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-semibold ${current.pillBg}`}
                          >
                            {b.metric}
                          </span>
                        </div>
                        <p className="text-sm text-ink-950 leading-relaxed m-0 flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#287A55] shrink-0 mt-0.5"
                            strokeWidth={1.65}
                          />
                          <span>{b.text}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Skills + Action */}
              <div className="pt-5 mt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {current.skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-[8px] bg-subtle border border-line text-xs font-medium text-ink-950"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/resume/builder?role=${current.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 no-underline shrink-0"
                >
                  <span>Use track</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            {/* RIGHT 5 COLS: Velvet Aubergine Recruiter Screening Lens */}
            <div className="lg:col-span-5 rounded-[20px] bg-gradient-to-br from-[#2D2147] via-[#5F4A8B] to-[#452332] border border-[#7966A0] shadow-[0_20px_50px_-16px_rgba(49, 71, 58,0.42)] p-6 sm:p-8 flex flex-col justify-between text-left text-white">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-[#CFC7DC] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#CFC7DC]" strokeWidth={1.5} />
                    Sample Screening Lens
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ECF7F1] text-[#16794C] text-xs font-mono font-bold tabular-nums shadow-2xs">
                    {current.atsScore}% Match
                  </span>
                </div>

                {/* Animated Signal Bars */}
                <div className="space-y-4">
                  {current.metrics.map((m, idx) => {
                    const barGradients = [
                      "bg-gradient-to-r from-[#E8DFF0] to-[#34D399]",
                      "bg-gradient-to-r from-[#FCD34D] to-[#CFC7DC]",
                      "bg-gradient-to-r from-[#93C5FD] to-[#60A5FA]",
                      "bg-gradient-to-r from-[#F9A8D4] to-[#E879F9]",
                    ];
                    return (
                      <div key={m.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#E6E1EC] font-medium">{m.label}</span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {m.value}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                          <motion.div
                            initial={reduceMotion ? false : { width: 0 }}
                            animate={{ width: `${m.value}%` }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className={`h-full rounded-full ${barGradients[idx % barGradients.length]}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Screening Verdict Box */}
                <div className="p-4 rounded-[14px] bg-white/10 border border-white/15 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#CFC7DC]">
                    <TrendingUp className="w-4 h-4 text-[#CFC7DC]" strokeWidth={1.5} />
                    <span>Why recruiters shortlist this profile</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#E6E1EC] leading-relaxed m-0">
                    {current.recruiterNote}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/resume/builder"
                  className="flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#2D2147] text-sm font-semibold no-underline transition-colors shadow-xs"
                >
                  <span>Build for this role</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/templates"
                  className="h-11 px-4 inline-flex items-center justify-center rounded-[12px] bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold no-underline transition-colors"
                >
                  Templates
                </Link>
              </div>
            </div>
          </motion.div>
      </div>
    </section>
  );
}

export default HomeRoleExamples;
