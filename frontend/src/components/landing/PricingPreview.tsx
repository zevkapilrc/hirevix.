"use client";

import React from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";

export default function PricingPreview() {
  return (
    <section id="pricing" className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <span>Simple Transparent Pricing</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Start free, upgrade when ready.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            Transparent plans designed for students, fresh graduates, and career professionals.
          </p>
        </div>

        {/* 2 Tier Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Free Tier */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#101010] border border-white/[0.1] space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/[0.05] text-[#575163] border border-white/[0.08] uppercase">
                Free Tier
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold font-mono text-white">₹0</span>
                  <span className="text-xs text-[#7E778B] font-mono">/ forever</span>
                </div>
                <p className="text-xs text-[#B9B2B4]">Essential ATS scanning and core builder functionality.</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/[0.08] text-xs text-[#28252D]">
                {[
                  "10-Category ATS Resume Audit",
                  "Core Resume Builder & PDF Export",
                  "Selected ATS Minimal Templates",
                  "Basic Section Quality Scoring"
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/resume-ai"
                className="w-full py-3.5 px-6 rounded-full text-xs font-bold text-white bg-white/[0.08] hover:bg-white/[0.12] transition-colors no-underline flex items-center justify-center gap-2 border border-white/[0.1]"
              >
                <span>Start free</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Pro Tier (Featured) */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#5F4A8B]/40 via-[#101010] to-[#101010] border border-[#5F4A8B] space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#5F4A8B] text-white border border-rose-400/40 uppercase">
              Most Popular
            </div>

            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase">
                Pro Operating System
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold font-mono text-white">₹99</span>
                  <span className="text-xs text-[#575163] font-mono">/ month</span>
                </div>
                <p className="text-xs text-rose-200 font-sans">Full access to Hirevix. Executive AI career tools.</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/[0.1] text-xs text-[#28252D]">
                {[
                  "Unlimited STAR Bullet Point Rewrites",
                  "Job-Description Tailoring Engine",
                  "Interactive Mock Interview Arena",
                  "5-Year Career Trajectory Radar",
                  "All 6 Premium Resume Templates",
                  "Live Job Match Recommendation Feed"
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5">
                    <Check size={16} className="text-rose-400 shrink-0" />
                    <span className="font-semibold">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 space-y-2">
              <Link
                href="/resume-ai"
                className="w-full py-3.5 px-6 rounded-full text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#961D3B] transition-all no-underline flex items-center justify-center gap-2 shadow-lg shadow-[#5F4A8B]/10/40 border border-rose-400/30"
              >
                <Sparkles size={14} className="text-rose-200" />
                <span>Upgrade to Pro - ₹99</span>
              </Link>
              <div className="text-center text-[10px] font-mono text-[#7E778B]">Cancel anytime from account billing settings</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
