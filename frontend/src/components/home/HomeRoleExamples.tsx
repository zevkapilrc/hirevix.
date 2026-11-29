"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Briefcase,
  BarChart3,
  Palette,
  Landmark,
  CheckCircle2,
} from "lucide-react";

const ROLE_EXAMPLES = [
  {
    id: "swe",
    label: "Software Engineer",
    icon: Code2,
    headline: "Distributed Systems & Full-Stack Product Engineering",
    atsScore: 96,
    summary:
      "Senior Software Engineer with 5+ years scaling Node.js, TypeScript, and Postgres pipelines for high-volume B2B SaaS.",
    bullets: [
      "Reduced PostgreSQL checkout read latency by 44% using materialized indexes and connection pooling.",
      "Shipped zero-downtime webhook dispatcher handling 12M monthly partner events with 99.98% delivery SLA.",
    ],
    skills: ["TypeScript", "React", "Next.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "pm",
    label: "Product Manager",
    icon: Briefcase,
    headline: "B2B Growth, Pricing Architecture & Activation Strategy",
    atsScore: 94,
    summary:
      "Product Manager skilled in experimentation, funnel diagnostics, and launching self-serve enterprise onboarding flows.",
    bullets: [
      "Rebuilt self-serve trial onboarding across 4 personas, lifting 14-day team conversion from 18% to 29%.",
      "Partnered with engineering and revenue operations to roll out tiered usage billing across 1,400 accounts.",
    ],
    skills: ["Product Strategy", "SQL & Mixpanel", "A/B Testing", "Pricing Tiers", "Roadmapping"],
  },
  {
    id: "data",
    label: "Data Analyst",
    icon: BarChart3,
    headline: "Revenue Attribution, dbt Modeling & Cohort Forecasting",
    atsScore: 95,
    summary:
      "Quantitative Data Analyst turning messy product telemetry into trusted executive forecasting dashboards.",
    bullets: [
      "Standardized 32 fragmented SQL pipelines into tested dbt models, cutting executive report lag from 3 days to 20 minutes.",
      "Built churn risk propensity cohorts identifying early expansion opportunities worth $420K ARR.",
    ],
    skills: ["SQL", "Python", "dbt Core", "Looker", "Cohort Analysis", "Statistics"],
  },
  {
    id: "design",
    label: "Product Designer",
    icon: Palette,
    headline: "Design Systems, Responsive UX Architecture & Research",
    atsScore: 93,
    summary:
      "Product Designer specializing in crisp multi-surface SaaS workflows, accessibility systems, and developer tools.",
    bullets: [
      "Unified 48 inconsistent legacy components into a tokenized React & Figma library used by 26 engineers.",
      "Conducted 22 contextual usability sessions simplifying tax filing completion time by 35%.",
    ],
    skills: ["Figma", "Design Tokens", "Prototyping", "WCAG AA", "User Research"],
  },
  {
    id: "finance",
    label: "Finance & Operations",
    icon: Landmark,
    headline: "FP&A Modeling, Unit Economics & Audit Readiness",
    atsScore: 95,
    summary:
      "Finance & Strategy specialist aligning department hiring plans, SaaS gross margin modeling, and board reporting.",
    bullets: [
      "Built rolling 18-month cloud unit-economics model saving $190K annually in idle compute commitments.",
      "Automated monthly close reconciliations across 3 regional entities with zero audit adjustments.",
    ],
    skills: ["Financial Modeling", "SaaS Metrics", "Variance Analysis", "Excel / Python", "ERP"],
  },
];

/**
 * HomeRoleExamples — Role Benchmark Selector over Soft Royal Lavender Backdrop
 */
export function HomeRoleExamples() {
  const [selectedRole, setSelectedRole] = useState("swe");
  const current = ROLE_EXAMPLES.find((r) => r.id === selectedRole) || ROLE_EXAMPLES[0];

  return (
    <section
      id="role-examples"
      className="bg-hirevix-dotted py-16 sm:py-24 border-t border-[#EFEBF9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[36px] leading-[1.15] text-[#17132B]">
                Benchmarks calibrated to your target role and track
              </h2>
              <p className="text-[15px] text-[#4B4666] leading-[1.6] m-0">
                Inspect high-signal summaries, STAR bullets, and keyword sets vetted for real screening pipelines.
              </p>
              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#6C4EC7] hover:text-[#583DB2] no-underline transition-colors"
              >
                <span>Browse Template Library</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-1.5">
              {ROLE_EXAMPLES.map((role) => {
                const Icon = role.icon;
                const active = role.id === current.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left text-[14px] font-bold transition-all cursor-pointer border ${
                      active
                        ? "bg-[#8064D8] text-white border-[#8064D8] shadow-[0_8px_22px_rgba(128,100,216,0.30)]"
                        : "bg-white hover:bg-[#F4F1FC] text-[#17132B] border-[#E6E1F5]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#8064D8]"}`} />
                      <span>{role.label}</span>
                    </span>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                        active ? "bg-white/20 text-white" : "bg-[#F4F1FC] text-[#583DB2]"
                      }`}
                    >
                      {role.atsScore}% ATS
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="rounded-[22px] p-5 sm:p-8 shadow-[0_24px_60px_-16px_rgba(128,100,216,0.18)] border border-[#DDD5F7]"
              style={{
                background:
                  "linear-gradient(145deg, #F4F1FC 0%, #EAE3FB 52%, #EEF2FF 100%)",
              }}
            >
              <div className="rounded-[16px] bg-white border border-[#E6E1F5] p-6 sm:p-7 shadow-[0_20px_50px_-14px_rgba(23,19,43,0.16)] text-left space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFEBF9] pb-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#8064D8]">
                      {current.label} Benchmark
                    </div>
                    <h3 className="font-display font-bold text-[19px] sm:text-[21px] text-[#17132B] mt-1 m-0">
                      {current.headline}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{current.atsScore}% Fit</span>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D678A]">
                    Executive Summary
                  </div>
                  <p className="text-[13.5px] text-[#17132B] leading-relaxed m-0">
                    {current.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D678A]">
                    STAR-Calibrated Impact Bullets
                  </div>
                  <ul className="space-y-2 p-0 m-0 list-none">
                    {current.bullets.map((b) => (
                      <li
                        key={b}
                        className="p-3 rounded-xl bg-[#FAF9FE] border border-[#E6E1F5] text-[13px] text-[#4B4666] leading-relaxed flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#8064D8] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EFEBF9]">
                  <div className="flex flex-wrap gap-1.5">
                    {current.skills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-1 rounded-md bg-[#F4F1FC] text-[#17132B] text-xs font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[9px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold shrink-0 no-underline transition-colors"
                  >
                    <span>Draft This Track</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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

export default HomeRoleExamples;
