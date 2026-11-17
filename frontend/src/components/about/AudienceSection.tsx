"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Building,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { AUDIENCE_PILLARS } from "./data/about-data";

export default function AudienceSection() {
  return (
    <section className="py-24 sm:py-32 bg-white text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[350px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <Users size={13} className="text-[#120D2B]" />
            <span>WHO HIREVIX POWERS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display">
            Built for more than individuals.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Whether you are an ambitious engineer targeting a tier-1 promotion, a university scaling placement outcomes, or an enterprise mapping workforce skills.
          </p>
        </div>

        {/* 3 EDITORIAL PANELS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {AUDIENCE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isFeatured = pillar.id === "individuals";

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-8 rounded-3xl border flex flex-col justify-between space-y-8 transition-all duration-300 relative ${
                  isFeatured
                    ? "bg-gradient-to-b from-[#FAF8FF] via-white to-slate-50 border-rose-200 shadow-lg ring-1 ring-rose-200/60"
                    : "bg-slate-50 border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                <div className="space-y-6">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#120D2B] flex items-center justify-center border border-slate-200 shadow-2xs">
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
                      {pillar.subtitle}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <div className="text-xs font-mono font-bold text-[#120D2B] uppercase tracking-widest">
                      {pillar.title}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {pillar.headline}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Key Capabilities */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-200">
                    <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                      Core Platform Value
                    </div>
                    <ul className="space-y-2 list-none p-0 m-0 text-xs text-slate-700">
                      {pillar.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-[#120D2B] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-4 border-t border-slate-200">
                  <Link
                    href={pillar.ctaHref}
                    className={`no-underline w-full py-3.5 px-6 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isFeatured
                        ? "bg-[#6941F5] hover:bg-[#1B1535] text-white shadow-md"
                        : "bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs"
                    }`}
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
