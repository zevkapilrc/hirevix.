"use client";

import React from "react";
import { TrendingUp, Award, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { CAREER_SIGNALS } from "../../data/mockReportData";

export function SeniorityCareerSignalsSection() {
  return (
    <section id="career" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#E6E1EC]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
            Section 06
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Seniority & Career Growth Signals</h2>
          <p className="text-xs text-[#7E778B] font-medium">
            Progression velocity, technical leadership indicators, ownership vocabulary, and systemic complexity
          </p>
        </div>
        <div className="text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2.5 py-1 rounded-full border border-[#CBE3D6] sm:text-right">
          ✓ Verified Upward Trajectory
        </div>
      </div>

      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] divide-y divide-[#E6E1EC] shadow-2xs overflow-hidden">
        {/* Career Progression */}
        <div className="p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-navy-900">Career Trajectory Velocity</h3>
            <span className="text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2.5 py-0.5 rounded-full border border-[#CBE3D6]">
              High Growth Rate
            </span>
          </div>
          <p className="text-xs text-[#7E778B] leading-relaxed font-medium">
            {CAREER_SIGNALS.progression}
          </p>
        </div>

        {/* Leadership & Ownership Signals */}
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">Leadership & Mentorship Index</span>
              <span className="font-mono font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded-md border border-[#CBE3D6]">
                {CAREER_SIGNALS.leadershipSignals.score}%
              </span>
            </div>
            <p className="text-[#7E778B] leading-relaxed font-medium">
              {CAREER_SIGNALS.leadershipSignals.note}
            </p>
          </div>

          <div className="p-4 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">High-Agency Ownership Vocabulary</span>
              <span className="font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded-md border border-[#CBE3D6]">
                Top Decile
              </span>
            </div>
            <p className="text-[#7E778B] leading-relaxed font-medium">
              {CAREER_SIGNALS.ownershipSignals.assessment}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {CAREER_SIGNALS.ownershipSignals.activeVerbs.map((v) => (
                <span key={v} className="px-2.5 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-bold text-[10.5px] shadow-2xs">
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Complexity */}
        <div className="p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[#28252D]">Demonstrated Engineering Complexity</h3>
            <span className="text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2.5 py-0.5 rounded-full border border-[#CBE3D6]">
              Distributed Systems Scale
            </span>
          </div>
          <p className="text-xs text-[#7E778B] leading-relaxed font-medium">
            {CAREER_SIGNALS.complexityLevel}
          </p>
        </div>
      </div>
    </section>
  );
}
