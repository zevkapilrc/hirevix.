"use client";

import React from "react";
import { TrendingUp, Award, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { CAREER_SIGNALS } from "../../data/mockReportData";

export function SeniorityCareerSignalsSection() {
  return (
    <section id="career" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 06
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Seniority & Career Growth Signals</h2>
          <p className="text-xs text-[#6B6585] font-medium">
            Progression velocity, technical leadership indicators, ownership vocabulary, and systemic complexity
          </p>
        </div>
        <div className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 sm:text-right">
          ✓ Verified Upward Trajectory
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-2xs overflow-hidden">
        {/* Career Progression */}
        <div className="p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-navy-900">Career Trajectory Velocity</h3>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              High Growth Rate
            </span>
          </div>
          <p className="text-xs text-[#6B6585] leading-relaxed font-medium">
            {CAREER_SIGNALS.progression}
          </p>
        </div>

        {/* Leadership & Ownership Signals */}
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#FAF8FF] rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">Leadership & Mentorship Index</span>
              <span className="font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                {CAREER_SIGNALS.leadershipSignals.score}%
              </span>
            </div>
            <p className="text-[#6B6585] leading-relaxed font-medium">
              {CAREER_SIGNALS.leadershipSignals.note}
            </p>
          </div>

          <div className="p-4 bg-[#FAF8FF] rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-navy-900">High-Agency Ownership Vocabulary</span>
              <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Top Decile
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed font-medium">
              {CAREER_SIGNALS.ownershipSignals.assessment}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {CAREER_SIGNALS.ownershipSignals.activeVerbs.map((v) => (
                <span key={v} className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-900 font-bold text-[10.5px] shadow-2xs">
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Complexity */}
        <div className="p-5 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-slate-900">Demonstrated Engineering Complexity</h3>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Distributed Systems Scale
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            {CAREER_SIGNALS.complexityLevel}
          </p>
        </div>
      </div>
    </section>
  );
}
