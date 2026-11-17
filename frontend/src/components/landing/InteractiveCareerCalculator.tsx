"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Award,
  Coins,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Target,
  Sparkles,
} from "lucide-react";

interface RoleOption {
  id: string;
  name: string;
  baseSalary: number;
  seniorityLevels: {
    level: string;
    multiplier: number;
    skills: string[];
  }[];
}

const ROLES_DATABASE: RoleOption[] = [
  {
    id: "software",
    name: "Software & Cloud Systems",
    baseSalary: 145000,
    seniorityLevels: [
      {
        level: "Mid-Level (3-5 yrs)",
        multiplier: 1.0,
        skills: ["Distributed Caching (Redis)", "CI/CD Deployment Pipelines", "REST/gRPC APIs"],
      },
      {
        level: "Senior Engineer (5-8 yrs)",
        multiplier: 1.35,
        skills: ["Kafka Stream Processing", "Zero-Downtime DB Migrations", "P99 Latency Optimization"],
      },
      {
        level: "Staff / Principal (8+ yrs)",
        multiplier: 1.85,
        skills: ["Multi-Region Disaster Recovery", "eBPF Kernel Observability", "System Architecture RFCs"],
      },
    ],
  },
  {
    id: "product",
    name: "Product Management",
    baseSalary: 135000,
    seniorityLevels: [
      {
        level: "Product Manager (2-4 yrs)",
        multiplier: 1.0,
        skills: ["Feature PRDs & Specs", "User Funnel Analytics", "Sprint Grooming & OKRs"],
      },
      {
        level: "Senior Product Manager",
        multiplier: 1.4,
        skills: ["0-to-1 Product Monetization", "SQL/Product Experimentation", "Stakeholder Alignment"],
      },
      {
        level: "Director / Group PM",
        multiplier: 1.9,
        skills: ["Multi-Product Portfolio Strategy", "P&L Ownership ($20M+)", "Executive Board Roadmaps"],
      },
    ],
  },
  {
    id: "data-ai",
    name: "AI & Machine Learning",
    baseSalary: 155000,
    seniorityLevels: [
      {
        level: "ML Engineer (2-4 yrs)",
        multiplier: 1.0,
        skills: ["PyTorch / TensorFlow", "Feature Engineering Pipelines", "Model Evaluation Metrics"],
      },
      {
        level: "Senior AI / MLOps Lead",
        multiplier: 1.45,
        skills: ["vLLM Inference Optimization", "LoRA / QLoRA Fine-Tuning", "Vector DB & RAG Scale"],
      },
      {
        level: "Principal Research / Staff",
        multiplier: 2.0,
        skills: ["Distributed GPU Cluster Training", "Quantization & Tracing", "Novel Architecture Design"],
      },
    ],
  },
  {
    id: "finance",
    name: "Finance & Strategy",
    baseSalary: 130000,
    seniorityLevels: [
      {
        level: "Financial Analyst (2-4 yrs)",
        multiplier: 1.0,
        skills: ["DCF & LBO Financial Modeling", "Variance Analysis & Budgeting", "Executive Slide Decks"],
      },
      {
        level: "Senior Finance Manager",
        multiplier: 1.35,
        skills: ["Unit Economics & Runway Modeling", "M&A Due Diligence", "Capital Allocation Strategy"],
      },
      {
        level: "VP / Head of Finance",
        multiplier: 1.85,
        skills: ["Series B/C Fundraising", "Audit Committee Governance", "Global Tax & Entity Structures"],
      },
    ],
  },
];

const COMPANY_TIERS = [
  { id: "tier1", name: "Tier-1 Tech (Google, Stripe, Meta)", premium: 1.35 },
  { id: "growth", name: "High-Growth Unicorn (Databricks, OpenAI)", premium: 1.25 },
  { id: "fortune500", name: "Fortune 500 Enterprise (JPMorgan, Nike)", premium: 1.1 },
];

export default function InteractiveCareerCalculator() {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(1);
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [isOptimized, setIsOptimized] = useState(true);

  const activeRole = ROLES_DATABASE[selectedRoleIdx];
  const activeLevel = activeRole.seniorityLevels[selectedLevelIdx];
  const activeTier = COMPANY_TIERS[selectedTierIdx];

  // Calculations
  const calculatedSalary = useMemo(() => {
    const raw = activeRole.baseSalary * activeLevel.multiplier * activeTier.premium;
    return Math.round(raw / 1000) * 1000;
  }, [activeRole, activeLevel, activeTier]);

  const negotiationLift = Math.round(calculatedSalary * 0.16);
  const callbackRateRaw = isOptimized ? 74 : 14;
  const callbackUplift = isOptimized ? "5.3x" : "Baseline";

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F7FC] border border-[#E6ECF7] text-[#17143F] text-xs font-semibold shadow-2xs">
            <Coins size={14} />
            <span className="font-mono text-[11px] uppercase tracking-wider">
              INTERACTIVE ROI &bull; VALUE CALCULATOR
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Calculate your market value &amp; callback lift.
          </h2>

          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            See exactly how much an ATS-calibrated, evidence-grounded resume changes your interview callback rate and salary negotiation leverage.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="rounded-2xl border border-slate-200 bg-[#FAF8FF] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Role Domain Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select Your Career Domain:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ROLES_DATABASE.map((role, idx) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => {
                        setSelectedRoleIdx(idx);
                        setSelectedLevelIdx(1);
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                        selectedRoleIdx === idx
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {role.name.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seniority Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Target Seniority Level:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeRole.seniorityLevels.map((lvl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedLevelIdx(idx)}
                      className={`p-3 rounded-xl border text-xs text-left transition-all ${
                        selectedLevelIdx === idx
                          ? "bg-slate-900 text-white border-slate-900 shadow-2xs font-semibold"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div>{lvl.level.split("(")[0]}</div>
                      <div className={`text-[10px] mt-0.5 ${selectedLevelIdx === idx ? "text-slate-300" : "text-slate-400"}`}>
                        {lvl.level.includes("(") ? `(${lvl.level.split("(")[1]}` : ""}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Company Tier */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Target Employer Tier:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {COMPANY_TIERS.map((tier, idx) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierIdx(idx)}
                      className={`p-2.5 rounded-xl border text-xs transition-all text-left ${
                        selectedTierIdx === idx
                          ? "border-[#6941F5] bg-[#F4F7FC] text-[#17143F] font-bold"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {tier.name.split("(")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resume State Toggle */}
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    28-Point ATS &amp; Evidence Grounded Optimization
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Simulate outcome before and after deterministic calibration
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOptimized(!isOptimized)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    isOptimized
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {isOptimized ? "Optimized (ON)" : "Raw Draft (OFF)"}
                </button>
              </div>
            </div>

            {/* Right Reactive Results Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border-2 border-slate-900 bg-white p-6 sm:p-7 text-left space-y-6 shadow-xl">
                {/* Top Metrics */}
                <div className="space-y-1 pb-4 border-b border-slate-100">
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                    Estimated Target Compensation
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold font-mono text-slate-950">
                      ${calculatedSalary.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">/ year</span>
                  </div>
                  <div className="text-xs text-emerald-700 font-semibold pt-1 flex items-center gap-1">
                    <TrendingUp size={13} />
                    <span>+${negotiationLift.toLocaleString()} negotiation leverage with calibrated STAR metrics</span>
                  </div>
                </div>

                {/* Callback Probability Meter */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-800">
                    <span>Interview Callback Probability</span>
                    <span className="font-mono text-[#17143F] text-sm">{callbackRateRaw}% ({callbackUplift})</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOptimized ? "bg-[#6941F5]" : "bg-slate-400"
                      }`}
                      style={{ width: `${callbackRateRaw}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {isOptimized
                      ? "Passes 28 OCR and keyword tests across Workday, Greenhouse & Taleo."
                      : "86% risk of being filtered before human recruiter screening."}
                  </p>
                </div>

                {/* Key Missing Skills to Add */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                    High-Leverage Signals for This Tier:
                  </div>
                  <div className="space-y-1.5">
                    {activeLevel.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-slate-700 p-2 rounded-lg bg-slate-50 border border-slate-200/60"
                      >
                        <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                        <span className="font-medium text-[11.5px]">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Action */}
                <div className="pt-2">
                  <Link
                    href="/resume-ai"
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-[#6941F5] text-white text-xs font-bold inline-flex items-center justify-center gap-2 no-underline transition-all shadow-md"
                  >
                    <span>Audit My Resume for This Role</span>
                    <ArrowRight size={14} />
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
