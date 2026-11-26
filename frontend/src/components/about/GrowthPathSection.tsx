"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Code2,
  Cpu,
  TrendingUp,
  Target,
  Sparkles,
} from "lucide-react";

const GROWTH_STAGES = [
  { step: "01", label: "CURRENT STATE", sub: "Verified Skills & Gaps", icon: Target },
  { step: "02", label: "SKILL GAP", sub: "Isolate Blocking Deficits", icon: Sparkles },
  { step: "03", label: "CURATED LEARNING", sub: "Targeted High-ROI Modules", icon: BookOpen },
  { step: "04", label: "KEYSTONE PROJECT", sub: "Deploy Production Artifact", icon: Code2 },
  { step: "05", label: "SIMULATION PRACTICE", sub: "Stress-Test in Mock Arena", icon: Cpu },
  { step: "06", label: "INTERVIEW SCREEN", sub: "Clear Technical Rounds", icon: CheckCircle2 },
  { step: "07", label: "OPPORTUNITY UNLOCKED", sub: "Senior Pay Band Offer", icon: TrendingUp },
];

export default function GrowthPathSection() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap size={13} className="text-[#120D2B]" />
            <span>CORE MODULE 04 • GROWTH PATH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            Turn career gaps{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              into an actionable plan.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Telling a candidate what they lack without showing them how to fix it causes anxiety. Hyrevix turns every identified deficiency into a step-by-step upskilling roadmap with keystone projects.
          </p>
        </div>

        {/* HORIZONTAL STEP-BY-STEP PROGRESSION VISUAL */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-10">
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {GROWTH_STAGES.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/40 transition-all flex flex-col justify-between space-y-4 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#120D2B]">
                      STEP {st.step}
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-white text-slate-600 flex items-center justify-center border border-slate-200 group-hover:border-rose-300 shadow-2xs">
                      <Icon size={14} />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-900 tracking-tight uppercase">
                      {st.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-mono mt-1 leading-tight">
                      {st.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Roadmap Action Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
            <div className="text-slate-600">
              Personalized for your exact target role: <strong className="text-slate-900">Staff / Lead / AI Architect</strong>
            </div>
            <Link
              href="/learning-roadmap"
              className="no-underline text-[#120D2B] hover:text-[#1B1535] flex items-center gap-1.5 font-bold"
            >
              <span>Explore Learning Roadmaps</span>
              <ArrowRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
