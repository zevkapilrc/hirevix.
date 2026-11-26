"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  Scale,
  Brain,
  Zap,
  Target,
  Compass,
  Heart,
} from "lucide-react";
import { CORE_PRINCIPLES } from "./data/about-data";

export default function PrinciplesSection() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <Compass size={13} className="text-[#120D2B]" />
            <span>OUR CULTURE & VALUES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            Things we believe.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            The foundational engineering ethics and human-centered principles that guide every algorithm, user experience, and roadmap we design.
          </p>
        </div>

        {/* 6 PRINCIPLES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_PRINCIPLES.map((p, idx) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-rose-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between group shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-[#120D2B]">
                    {p.number}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase tracking-wider">
                    PRINCIPLE
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#6941F5] transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs font-semibold text-[#120D2B] font-mono leading-relaxed">
                  &ldquo;{p.statement}&rdquo;
                </p>

                <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1">
                  {p.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
                Hyrevix Standard #{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
