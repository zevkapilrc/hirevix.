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
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <Compass size={13} className="text-[#28252D]" />
            <span>OUR CULTURE & VALUES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            Things we believe.
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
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
              className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#F2D2D2]/50 hover:shadow-md transition-all space-y-4 flex flex-col justify-between group shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-[#28252D]">
                    {p.number}
                  </span>
                  <span className="text-[10px] font-mono text-[#7E778B] font-semibold uppercase tracking-wider">
                    PRINCIPLE
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs font-semibold text-[#28252D] font-mono leading-relaxed">
                  &ldquo;{p.statement}&rdquo;
                </p>

                <p className="text-xs text-[#7E778B] leading-relaxed font-normal pt-1">
                  {p.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6E1EC] text-[10px] font-mono text-[#7E778B]">
                Hirevix. Standard #{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
