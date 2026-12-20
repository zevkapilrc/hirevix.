"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calculator,
  Layers,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Search,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface OfferSpec {
  company: string;
  base: number;
  bonusPct: number;
  equityTotal4Yr: number;
  signOn: number;
  remoteDays: number;
}

export function JobToolsWorkspace() {
  const [offerA, setOfferA] = useState<OfferSpec>({
    company: "Platform Core (Offer A)",
    base: 155000,
    bonusPct: 10,
    equityTotal4Yr: 160000,
    signOn: 15000,
    remoteDays: 3,
  });

  const [offerB, setOfferB] = useState<OfferSpec>({
    company: "Nexus Cloud (Offer B)",
    base: 170000,
    bonusPct: 15,
    equityTotal4Yr: 120000,
    signOn: 10000,
    remoteDays: 5,
  });

  const calc = useMemo(() => {
    const compA = {
      bonus: Math.round(offerA.base * (offerA.bonusPct / 100)),
      annualEquity: Math.round(offerA.equityTotal4Yr / 4),
    };
    const year1A = offerA.base + compA.bonus + compA.annualEquity + offerA.signOn;
    const recurringA = offerA.base + compA.bonus + compA.annualEquity;

    const compB = {
      bonus: Math.round(offerB.base * (offerB.bonusPct / 100)),
      annualEquity: Math.round(offerB.equityTotal4Yr / 4),
    };
    const year1B = offerB.base + compB.bonus + compB.annualEquity + offerB.signOn;
    const recurringB = offerB.base + compB.bonus + compB.annualEquity;

    const diffYear1 = year1B - year1A;
    const diffRecurring = recurringB - recurringA;

    return {
      compA,
      year1A,
      recurringA,
      compB,
      year1B,
      recurringB,
      diffYear1,
      diffRecurring,
    };
  }, [offerA, offerB]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);

  return (
    <div className="min-h-screen bg-page text-ink-950 flex flex-col font-sans selection:bg-primary-50 selection:text-primary-700">
      <ToolsHubNav activeTab="all" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-surface border border-line p-6 sm:p-8 shadow-level-1 mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC]/35 text-[#5F4A8B] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-primary-600" />
                <span>Job Search &amp; Compensation Utilities</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Offer Comparison &amp; Total Compensation Matrix
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed m-0">
                Compare competing job offers across base salary, target bonus, 4-year equity vesting schedules, and recurring annualized compensation.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Browse Matched Jobs</span>
              </Link>
              <Link
                href="/jobs/tracker"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-subtle text-ink-950 hover:text-primary-600 border border-line text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <Layers className="w-3.5 h-3.5 text-primary-600" />
                <span>Application Tracker</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Comparison Summary Banner */}
        <div className="p-6 rounded-[20px] bg-dark-dotted text-white border border-white/15 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left shadow-level-2">
          <div>
            <span className="text-[11px] font-mono font-bold text-primary-300 uppercase tracking-wider block">
              {offerA.company} Year 1
            </span>
            <div className="text-2xl font-bold text-white font-mono mt-0.5 tabular-nums">
              {formatCurrency(calc.year1A)}
            </div>
            <span className="text-xs text-[#575163] tabular-nums">
              Recurring (Yr 2+): {formatCurrency(calc.recurringA)} / yr
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
              {offerB.company} Year 1
            </span>
            <div className="text-2xl font-bold text-[#28252D] font-mono mt-0.5">
              {formatCurrency(calc.year1B)}
            </div>
            <span className="text-xs text-[#575163]">
              Recurring (Yr 2+): {formatCurrency(calc.recurringB)} / yr
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-center">
            <span className="text-[10px] font-mono font-bold text-[#575163] uppercase block">
              Net Financial Delta
            </span>
            <div className="text-sm font-bold text-[#28252D] mt-0.5">
              {calc.diffYear1 >= 0
                ? `${offerB.company} leads by +${formatCurrency(calc.diffYear1)} in Year 1`
                : `${offerA.company} leads by +${formatCurrency(Math.abs(calc.diffYear1))} in Year 1`}
            </div>
            <span className="text-[11px] text-[#10B981] font-semibold mt-0.5">
              Recurring gap: {calc.diffRecurring >= 0 ? "+" : ""}
              {formatCurrency(calc.diffRecurring)} / year
            </span>
          </div>
        </div>

        {/* Side-by-Side Offer Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
          {/* Offer A Card */}
          <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-[#28252D] m-0 pb-3 border-b border-[#E8DFF0]">
              Configure Offer A Parameters
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#28252D] mb-1">
                Company / Role Label:
              </label>
              <input
                type="text"
                value={offerA.company}
                onChange={(e) => setOfferA({ ...offerA, company: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Annual Base Salary ($):
                </label>
                <input
                  type="number"
                  value={offerA.base}
                  onChange={(e) => setOfferA({ ...offerA, base: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Target Annual Bonus (%):
                </label>
                <input
                  type="number"
                  value={offerA.bonusPct}
                  onChange={(e) => setOfferA({ ...offerA, bonusPct: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  4-Year Total Equity Grant ($):
                </label>
                <input
                  type="number"
                  value={offerA.equityTotal4Yr}
                  onChange={(e) => setOfferA({ ...offerA, equityTotal4Yr: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Year 1 Sign-On Bonus ($):
                </label>
                <input
                  type="number"
                  value={offerA.signOn}
                  onChange={(e) => setOfferA({ ...offerA, signOn: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] space-y-1">
              <div className="flex justify-between">
                <span>Annual Cash Bonus:</span>
                <strong className="text-[#28252D]">{formatCurrency(calc.compA.bonus)}</strong>
              </div>
              <div className="flex justify-between">
                <span>Annualized Equity (25%/yr):</span>
                <strong className="text-[#28252D]">{formatCurrency(calc.compA.annualEquity)}</strong>
              </div>
            </div>
          </div>

          {/* Offer B Card */}
          <div className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
            <h2 className="text-base font-bold text-[#28252D] m-0 pb-3 border-b border-[#E8DFF0]">
              Configure Offer B Parameters
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#28252D] mb-1">
                Company / Role Label:
              </label>
              <input
                type="text"
                value={offerB.company}
                onChange={(e) => setOfferB({ ...offerB, company: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Annual Base Salary ($):
                </label>
                <input
                  type="number"
                  value={offerB.base}
                  onChange={(e) => setOfferB({ ...offerB, base: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Target Annual Bonus (%):
                </label>
                <input
                  type="number"
                  value={offerB.bonusPct}
                  onChange={(e) => setOfferB({ ...offerB, bonusPct: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  4-Year Total Equity Grant ($):
                </label>
                <input
                  type="number"
                  value={offerB.equityTotal4Yr}
                  onChange={(e) => setOfferB({ ...offerB, equityTotal4Yr: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#28252D] mb-1">
                  Year 1 Sign-On Bonus ($):
                </label>
                <input
                  type="number"
                  value={offerB.signOn}
                  onChange={(e) => setOfferB({ ...offerB, signOn: Number(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#575163] space-y-1">
              <div className="flex justify-between">
                <span>Annual Cash Bonus:</span>
                <strong className="text-[#28252D]">{formatCurrency(calc.compB.bonus)}</strong>
              </div>
              <div className="flex justify-between">
                <span>Annualized Equity (25%/yr):</span>
                <strong className="text-[#28252D]">{formatCurrency(calc.compB.annualEquity)}</strong>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default JobToolsWorkspace;

