"use client";

import React from "react";
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  DollarSign,
  ShieldCheck,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import type { JobMarketIntelligence } from "@/src/modules/jobs/services/jobIntelligenceEngine";
import Link from "next/link";

interface JobMarketDemandSectionProps {
  marketIntel: JobMarketIntelligence;
  onAddSkillToCareerPath?: (skill: string) => void;
}

export function JobMarketDemandSection({
  marketIntel,
  onAddSkillToCareerPath,
}: JobMarketDemandSectionProps) {
  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#28252D] bg-[#000000]/10 px-2.5 py-0.5 rounded-full border border-[#000000]/20">
              Live Job Market Intelligence
            </span>
            <span className="text-[11px] text-[#7E778B] font-mono">
              SAMPLE: {marketIntel.sampleSize} LISTINGS ANALYZED
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#28252D] tracking-tight">
            What Employers Are Asking For
          </h2>
          <p className="text-xs text-[#7E778B] mt-0.5">
            Aggregated from verified live job descriptions across {marketIntel.locationScope}.
          </p>
        </div>

        <Link
          href="/career-path"
          className="px-4 py-2 rounded-xl bg-[#F7F5F2]/50 border border-[#E6E1EC] hover:bg-[#F7F5F2] text-[#28252D] text-xs font-bold transition flex items-center gap-1.5 shrink-0 no-underline"
        >
          <TrendingUp size={14} />
          <span>Synchronize with Career Path</span>
        </Link>
      </div>

      {/* Grid: Skill Demand Matrix + Salary Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Skill Demand Matrix (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
            Your Skills vs Target Market Demand
          </span>

          <div className="w-full rounded-[14px] border border-[#E6E1EC] overflow-x-auto bg-[#FFFFFF]">
            <table className="w-full min-w-[540px] text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F7F5F2]/40 border-b border-[#E6E1EC] text-[10.5px] font-bold text-[#7E778B] uppercase tracking-wider">
                  <th className="py-2.5 px-4">Market Core Skill</th>
                  <th className="py-2.5 px-4">Your Profile Status</th>
                  <th className="py-2.5 px-4">Employer Demand Frequency</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1EC]">
                {marketIntel.topSkillsDemand.map((item, idx) => (
                  <tr key={idx} className="bg-[#FFFFFF] hover:bg-[#F7F5F2]/30 transition">
                    <td className="py-3 px-4 font-bold text-[#28252D]">{item.skill}</td>
                    <td className="py-3 px-4">
                      {item.userStatus === "verified" ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#16A34A]/20">
                          <CheckCircle2 size={12} /> Verified in Profile
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#D97706]/25">
                          <AlertTriangle size={12} /> Skill Gap
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#7E778B]">{item.marketFrequency}</span>
                          <span className="font-mono text-[#7E778B]">{item.percentage}%</span>
                        </div>
                        <div className="w-36 h-1.5 bg-[#F7F5F2] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              item.userStatus === "verified" ? "bg-[#16A34A]" : "bg-[#D97706]"
                            }`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {item.userStatus === "gap" ? (
                        <button
                          onClick={() => onAddSkillToCareerPath?.(item.skill)}
                          className="text-xs font-bold text-[#28252D] hover:text-[#49376F] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <PlusCircle size={12} />
                          Add to Path
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#16A34A] font-semibold">Ready</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Salary Benchmark Intelligence (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider block">
            Compensation Intelligence
          </span>

          <div className="p-5 rounded-2xl bg-[#F7F5F2]/30 border border-[#E6E1EC] space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#7E778B] block">
                Typical Compensation Range
              </span>
              <div className="text-lg font-black text-[#28252D]">
                {marketIntel.salaryBenchmark.medianRange}
              </div>
              <span className="text-[11px] text-[#7E778B] block">
                For roles matching your target profile tier
              </span>
            </div>

            <div className="pt-3 border-t border-[#E6E1EC] space-y-2 text-xs">
              <div className="flex items-start gap-2 text-[#7E778B]">
                <ShieldCheck size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
                <p className="leading-snug text-[11.5px]">
                  {marketIntel.salaryBenchmark.note}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#7E778B] leading-snug">
                <strong className="text-[#28252D] block mb-0.5">Disclosure Standard: </strong>
                Hirevix. clearly differentiates employer-disclosed salaries from market estimates. We never fabricate compensation figures.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
