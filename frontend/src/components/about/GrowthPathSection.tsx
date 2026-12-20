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
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap size={13} className="text-[#28252D]" />
            <span>CORE MODULE 04 • GROWTH PATH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            Turn career gaps{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              into an actionable plan.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Telling a candidate what they lack without showing them how to fix it causes anxiety. Hirevix. turns every identified deficiency into a step-by-step upskilling roadmap with keystone projects.
          </p>
        </div>

        {/* HORIZONTAL STEP-BY-STEP PROGRESSION VISUAL */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xl space-y-10">
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {GROWTH_STAGES.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="p-4 rounded-2xl bg-[#FFFFFF] border border-slate-200/80 hover:border-[#F2D2D2]/50 hover:bg-rose-50/40 transition-all flex flex-col justify-between space-y-4 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#28252D]">
                      STEP {st.step}
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] text-[#7E778B] flex items-center justify-center border border-[#E6E1EC] group-hover:border-[#F2D2D2]/50 shadow-2xs">
                      <Icon size={14} />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-[#28252D] tracking-tight uppercase">
                      {st.label}
                    </h4>
                    <p className="text-[11px] text-[#7E778B] font-mono mt-1 leading-tight">
                      {st.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Roadmap Action Bar */}
          <div className="pt-6 border-t border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
            <div className="text-[#7E778B]">
              Personalized for your exact target role: <strong className="text-[#28252D]">Staff / Lead / AI Architect</strong>
            </div>
            <Link
              href="/learning-roadmap"
              className="no-underline text-[#28252D] hover:text-[#28252D] flex items-center gap-1.5 font-bold"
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
