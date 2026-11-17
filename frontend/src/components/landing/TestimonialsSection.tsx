"use client";

import React from "react";
import { ShieldCheck, TrendingUp, CheckCircle2, Star } from "lucide-react";
import { OUTCOMES_DATA } from "./data/landingData";

export default function TestimonialsSection() {
  return (
    <section className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <TrendingUp size={13} className="text-rose-400" />
            <span>Verified User Outcomes</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Real candidate progress across tech and business roles.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            See how structured ATS formatting and STAR bullet point evidence helped candidates move from initial draft to interview shortlist.
          </p>
        </div>

        {/* 3 Outcome Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OUTCOMES_DATA.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-[#101010] border border-white/[0.1] hover:border-rose-500/40 transition-all duration-300 space-y-6 flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    ATS Audit: {item.atsScoreJump}
                  </span>
                  {item.verified && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400 font-bold">
                      <ShieldCheck size={12} className="text-emerald-400" /> Verified Outcome
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#B9B2B4] leading-relaxed italic font-sans">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-1">
                <div className="font-extrabold text-white text-base font-sans">{item.name}</div>
                <div className="text-xs font-mono text-rose-400">{item.role}</div>
                <div className="text-[11px] font-mono text-slate-400">{item.company}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
