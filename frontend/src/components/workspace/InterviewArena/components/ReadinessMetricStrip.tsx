"use client";

import React from "react";
import { TrendingUp } from "lucide-react";

interface Props {
  score: number;
  monthlyDelta?: number;
  breakdown?: {
    technical: number;
    behavioral: number;
    systemDesign: number;
    communication: number;
  };
}

export function ReadinessMetricStrip({
  score = 45,
  monthlyDelta = 6,
  breakdown = {
    technical: 84,
    behavioral: 72,
    systemDesign: 68,
    communication: 81,
  },
}: Props) {
  const getStatusLabel = (val: number) => {
    if (val >= 80) return { text: "Strong", color: "text-[#16805C] bg-[#16805C]/10 border-[#16805C]/20" };
    if (val >= 60) return { text: "Improving", color: "text-[#B7791F] bg-[#B7791F]/10 border-[#B7791F]/20" };
    return { text: "Needs work", color: "text-[#911D3E] bg-[#911D3E]/10 border-[#911D3E]/20" };
  };

  const status = getStatusLabel(score);

  return (
    <div className="w-full bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-5 sm:p-6 transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left: Overall Readiness Score */}
        <div className="flex items-center gap-5 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[13px] font-medium text-[#6B7280] dark:text-neutral-400">
                Interview readiness
              </span>
              <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${status.color}`}>
                {status.text}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#111827] dark:text-white">
                {score}
              </span>
              <span className="text-base text-[#9CA3AF] dark:text-neutral-500 font-normal">
                / 100
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1.5 text-[12px] font-medium text-[#16805C] dark:text-emerald-400">
              <TrendingUp size={13} strokeWidth={2.2} />
              <span>↑ {monthlyDelta} points this month</span>
            </div>
          </div>
        </div>

        {/* Subtle Vertical Divider */}
        <div className="hidden md:block w-px h-16 bg-[#E5E7EB] dark:bg-neutral-800 shrink-0" />

        {/* Right: Compact Metric Strip (4 Pillars) */}
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex flex-col">
            <span className="text-[12px] text-[#6B7280] dark:text-neutral-400">
              Technical
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-semibold text-[#111827] dark:text-white">
                {breakdown.technical}
              </span>
              <span className="text-[11px] text-[#9CA3AF]">/100</span>
            </div>
            <div className="w-full bg-[#F3F4F6] dark:bg-neutral-800 h-1 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#111827] dark:bg-neutral-300 h-full rounded-full transition-all duration-500"
                style={{ width: `${breakdown.technical}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[12px] text-[#6B7280] dark:text-neutral-400">
              Behavioral
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-semibold text-[#111827] dark:text-white">
                {breakdown.behavioral}
              </span>
              <span className="text-[11px] text-[#9CA3AF]">/100</span>
            </div>
            <div className="w-full bg-[#F3F4F6] dark:bg-neutral-800 h-1 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#111827] dark:bg-neutral-300 h-full rounded-full transition-all duration-500"
                style={{ width: `${breakdown.behavioral}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[12px] text-[#6B7280] dark:text-neutral-400">
              System design
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-semibold text-[#17143F] dark:text-[#E07A8B]">
                {breakdown.systemDesign}
              </span>
              <span className="text-[11px] text-[#9CA3AF]">/100</span>
            </div>
            <div className="w-full bg-[#F3F4F6] dark:bg-neutral-800 h-1 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#6941F5] dark:bg-[#C4435F] h-full rounded-full transition-all duration-500"
                style={{ width: `${breakdown.systemDesign}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[12px] text-[#6B7280] dark:text-neutral-400">
              Communication
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-xl font-semibold text-[#111827] dark:text-white">
                {breakdown.communication}
              </span>
              <span className="text-[11px] text-[#9CA3AF]">/100</span>
            </div>
            <div className="w-full bg-[#F3F4F6] dark:bg-neutral-800 h-1 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#111827] dark:bg-neutral-300 h-full rounded-full transition-all duration-500"
                style={{ width: `${breakdown.communication}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
