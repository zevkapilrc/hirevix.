"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  MapPin,
  Zap,
  Target,
  Info,
  BarChart3,
  Star,
  Sparkles,
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import {
  VisualizationCard,
  ChartHeader,
  PremiumLineChart,
  PremiumBarChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

const PROJECTION_DATA = [
  { year: "Now", base: 95, optimized: 108 },
  { year: "Year 1", base: 108, optimized: 128 },
  { year: "Year 2", base: 118, optimized: 148 },
  { year: "Year 3", base: 132, optimized: 168 },
  { year: "Year 4", base: 148, optimized: 192 },
  { year: "Year 5", base: 165, optimized: 220 },
];

const SKILL_PREMIUM = [
  { skill: "Leadership & Ownership", premium: 40, color: HIREVIX_VIZ_PALETTE.primary },
  { skill: "AI / ML Systems", premium: 35, color: HIREVIX_VIZ_PALETTE.cobalt },
  { skill: "System Design", premium: 28, color: HIREVIX_VIZ_PALETTE.teal },
  { skill: "Cloud Architecture", premium: 22, color: HIREVIX_VIZ_PALETTE.emeraldMint },
  { skill: "Kubernetes & Infra", premium: 18, color: HIREVIX_VIZ_PALETTE.amberSoft },
  { skill: "TypeScript Full-Stack", premium: 12, color: HIREVIX_VIZ_PALETTE.inkMuted },
];

const LOCATION_DATA = [
  { city: "San Francisco, CA", multiplier: 1.45, salary: 165 },
  { city: "New York, NY", multiplier: 1.35, salary: 153 },
  { city: "Seattle, WA", multiplier: 1.28, salary: 145 },
  { city: "Remote (US)", multiplier: 1.15, salary: 130 },
  { city: "Austin, TX", multiplier: 1.1, salary: 125 },
  { city: "London, UK", multiplier: 1.08, salary: 122 },
  { city: "Bengaluru, IN", multiplier: 0.35, salary: 40 },
];

export function SalaryIntelligenceShell() {
  const { resumeData } = useResume();
  const [activeTab, setActiveTab] = useState<"projection" | "skills" | "location" | "tips">(
    "projection"
  );

  const TABS = [
    { id: "projection", label: "5-Year Projection", icon: TrendingUp },
    { id: "skills", label: "Skill Premiums", icon: Zap },
    { id: "location", label: "Location Index", icon: MapPin },
    { id: "tips", label: "Negotiation Guide", icon: Target },
  ] as const;

  const targetTitle = resumeData?.personalInfo?.title || "Software Engineer";

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto flex flex-col gap-6 overflow-x-hidden text-[#28252D]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
        <div>
          <span className="type-tech-label font-mono text-[11px] uppercase tracking-[0.12em] text-[#5F4A8B]">
            COMPENSATION REFERENCE BENCHMARKS
          </span>
          <h1
            data-typography-role="page-heading"
            className="type-page-heading font-heading text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight mt-1 m-0"
          >
            Salary Intelligence
          </h1>
          <p className="type-body text-xs sm:text-sm text-[#7E778B] mt-1 m-0">
            Reference market benchmarks, skill premium models, and regional adjustment baselines for{" "}
            <span className="font-medium text-[#28252D]">{targetTitle}</span>.
          </p>
        </div>
      </div>

      {/* Reference Benchmark Notice */}
      <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl border border-[#F3D9B1] bg-[#FEF7EC] text-xs text-[#575163]">
        <Info size={15} className="shrink-0 text-[#B45309] mt-0.5" />
        <span>
          <strong className="font-semibold text-[#28252D]">Reference Benchmark Dataset:</strong>{" "}
          Compensation figures shown below represent indicative baseline models for planning. Actual offers vary by company band, equity structure, interview tier, and local market.
        </span>
      </div>

      {/* Benchmark KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <VisualizationCard className="space-y-1.5">
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
            Baseline Benchmark
          </span>
          <div
            data-numeric="true"
            className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#28252D]"
          >
            $108K
          </div>
          <p className="text-xs text-[#7E778B] m-0">Year 1 median baseline</p>
        </VisualizationCard>

        <VisualizationCard className="space-y-1.5">
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
            Market Midpoint Model
          </span>
          <div
            data-numeric="true"
            className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#2B5B84]"
          >
            $128K
          </div>
          <p className="text-xs text-[#7E778B] m-0">Standard Senior IC benchmark</p>
        </VisualizationCard>

        <VisualizationCard className="space-y-1.5 border-[#C5DBD2] bg-[#ECF4F1]/40">
          <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#5F4A8B]">
            High-Demand Specialization
          </span>
          <div
            data-numeric="true"
            className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#5F4A8B]"
          >
            $148K
          </div>
          <p className="text-xs text-[#5F4A8B] m-0">+$20K modeled skill premium</p>
        </VisualizationCard>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7FAF9] rounded-2xl border border-[#E6E1EC] self-start">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                isActive
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                  : "border-transparent text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF]"
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "projection" && (
        <VisualizationCard ariaLabel="5-Year Compensation Trajectory">
          <ChartHeader
            eyebrow="REFERENCE CURVE ($K)"
            title="5-Year Compensation Trajectory"
            subtitle="Baseline market progression compared against specialized skill premium trajectory."
          />
          <PremiumLineChart
            data={PROJECTION_DATA.map((pt) => ({
              label: pt.year,
              value: pt.optimized,
              secondary: pt.base,
            }))}
            primaryLabel="With Specialization"
            secondaryLabel="Baseline Market"
            valuePrefix="$"
            valueSuffix="K"
            height={250}
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            secondaryColor={HIREVIX_VIZ_PALETTE.cobalt}
          />
        </VisualizationCard>
      )}

      {activeTab === "skills" && (
        <VisualizationCard ariaLabel="Skill Compensation Premiums">
          <ChartHeader
            eyebrow="CAPABILITY LEVERAGE"
            title="Indicative Skill Salary Premiums"
            subtitle="Published compensation delta associated with verified technical specialties."
          />
          <PremiumBarChart
            data={SKILL_PREMIUM.map((s) => ({
              label: s.skill,
              value: s.premium,
              color: s.color,
            }))}
            layout="horizontal"
            primaryLabel="Premium"
            valuePrefix="+$"
            valueSuffix="K"
            maxValue={45}
            height={220}
          />
        </VisualizationCard>
      )}

      {activeTab === "location" && (
        <VisualizationCard ariaLabel="Regional Market Multipliers">
          <ChartHeader
            eyebrow="GEOGRAPHIC BENCHMARKS"
            title="Location Salary Index"
            subtitle={`Indicative annual USD-equivalent reference benchmarks for ${targetTitle}.`}
          />
          <PremiumBarChart
            data={LOCATION_DATA.map((loc) => ({
              label: loc.city,
              value: loc.salary,
              hint: `${loc.multiplier}× regional index`,
              color:
                loc.multiplier >= 1.25
                  ? HIREVIX_VIZ_PALETTE.primary
                  : loc.multiplier >= 1.0
                  ? HIREVIX_VIZ_PALETTE.cobalt
                  : HIREVIX_VIZ_PALETTE.inkMuted,
            }))}
            layout="horizontal"
            primaryLabel="Reference Base"
            valuePrefix="$"
            valueSuffix="K"
            maxValue={180}
            height={240}
          />
        </VisualizationCard>
      )}

      {activeTab === "tips" && (
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: "Anchor with Data",
              desc: "Anchor around verifiable role bands using public level data before discussing base numbers.",
              icon: Target,
            },
            {
              title: "Quantify Production Impact",
              desc: "Bring 3 concrete outcomes — latency reduced, revenue influenced, reliability improved — grounded in your resume.",
              icon: BarChart3,
            },
            {
              title: "Evaluate Total Compensation",
              desc: "Compare base pay, equity vesting schedule, sign-on bonus, and annual performance targets together.",
              icon: Sparkles,
            },
            {
              title: "Request Written Offer Details",
              desc: "Always review complete written offer terms, relocation support, and review timelines before accepting.",
              icon: Info,
            },
          ].map((tip) => {
            const Icon = tip.icon;
            return (
              <VisualizationCard key={tip.title} className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#ECF4F1] border border-[#C5DBD2] flex items-center justify-center text-[#5F4A8B]">
                  <Icon size={16} />
                </div>
                <h3 className="type-section-heading font-heading text-sm font-semibold text-[#28252D] m-0">
                  {tip.title}
                </h3>
                <p className="text-xs text-[#7E778B] leading-relaxed m-0">{tip.desc}</p>
              </VisualizationCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
