"use client";

import React from "react";
import { ShieldCheck, FileCheck, Target, Lock, Download, Award, TrendingUp, CheckCircle2 } from "lucide-react";

const COMPANY_LOGOS = [
  { name: "Google", badge: "Offer Landed" },
  { name: "Amazon", badge: "Interview Ready" },
  { name: "Microsoft", badge: "ATS 98%" },
  { name: "Flipkart", badge: "Offer Landed" },
  { name: "Swiggy", badge: "Shortlisted" },
  { name: "TCS", badge: "Executive Tier" },
  { name: "Deloitte", badge: "Interview Ready" },
];

const METRICS = [
  { label: "Resumes Optimized", value: "14,200+", sub: "Across 45+ industries" },
  { label: "ATS Parser Pass Rate", value: "98.4%", sub: "Taleo & Workday verified" },
  { label: "Avg. Callback Boost", value: "3.2x", sub: "Within 14 days of update" },
  { label: "Interview Simulations", value: "85,000+", sub: "Voice & AI Feedback" },
];

export default function TrustStrip() {
  return (
    <section className="py-14 bg-[#08080C] border-y border-white/[0.08] font-sans relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
        
        {/* Company Logos Header */}
        <div className="space-y-4 text-center">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.15em] text-[#7E778B]">
            Candidates built with Hirevix. have landed interviews at leading companies
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2">
            {COMPANY_LOGOS.map((comp) => (
              <div
                key={comp.name}
                className="px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-rose-500/30 transition-all flex items-center gap-2.5 shadow-md"
              >
                <span className="font-extrabold text-sm text-white tracking-wide font-display">{comp.name}</span>
                <span className="text-[9px] font-mono font-bold text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                  {comp.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4 border-t border-white/[0.08]">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center space-y-1 hover:bg-white/[0.04] transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-black font-mono bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(225,29,72,0.3)]">
                {m.value}
              </div>
              <div className="text-xs font-bold text-white font-sans">{m.label}</div>
              <div className="text-[11px] text-[#7E778B] font-mono">{m.sub}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
