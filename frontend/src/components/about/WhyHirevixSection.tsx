"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Target,
  FileCheck,
  TrendingUp,
  Cpu,
  BrainCircuit,
  Compass,
} from "lucide-react";

const SYSTEM_SIGNALS = [
  { label: "Verified Skills", desc: "Demonstrated technologies backed by real projects and production experience." },
  { label: "Proven Experience", desc: "Quantified business impact and structural responsibility progression." },
  { label: "Target Ambitions", desc: "Long-term trajectory goals across seniority tiers and specialized domains." },
  { label: "Keystone Projects", desc: "Architectural artifacts demonstrating problem-solving depth and execution." },
  { label: "Identified Gaps", desc: "Concrete missing requirements preventing shortlisted candidate status." },
  { label: "Market Opportunities", desc: "Live industry roles with quantified semantic fit probabilities." },
  { label: "Measurable Progress", desc: "Continuous learning milestones and interview practice improvements." },
  { label: "Strategic Decisions", desc: "Simulated career branch evaluations and compensation benchmarks." },
];

export default function WhyHirevixSection() {
  return (
    <section className="py-24 sm:py-36 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Background ambient subtle warm lighting */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[300px] bg-[#FDF0F0] rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Editorial Eyebrow & Lead */}
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider"
          >
            <Sparkles size={13} className="text-[#28252D]" />
            <span>OUR CORE PHILOSOPHY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl text-[#7E778B] font-medium"
          >
            We built Hirevix. around one simple idea.
          </motion.h2>

          {/* Large Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#28252D] tracking-tight leading-[1.08] font-display"
          >
            Your career is a system{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              - not a collection of documents.
            </span>
          </motion.div>
        </div>

        {/* Storytelling Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 pt-12 border-t border-[#E6E1EC] items-start">
          
          <div className="lg:col-span-5 space-y-6 text-[#7E778B] text-base sm:text-lg leading-relaxed font-normal">
            <p>
              A resume is simply one snapshot in time - a flat two-page PDF that rarely captures your true potential, your evolving technical depth, or where you want to be five years from now.
            </p>
            <p className="text-[#7E778B] text-base">
              A real career is a living, continuous network of signals. Hirevix. connects all eight vital career signals into a unified Career Intelligence layer so you always know where you stand, what you need to improve, and which doors to knock on next.
            </p>
          </div>

          {/* 8 Connected Signals Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SYSTEM_SIGNALS.map((signal, idx) => (
              <motion.div
                key={signal.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-slate-200/80 hover:border-[#F2D2D2]/50 hover:bg-rose-50/40 transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#28252D] uppercase tracking-wider">
                    {signal.label}
                  </span>
                  <span className="text-[10px] font-mono text-[#7E778B] font-semibold">
                    SIGNAL {idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
                  {signal.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
