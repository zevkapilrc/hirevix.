"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Cpu,
  Terminal,
  Layers,
  Sparkles,
  Search,
  Scale,
  Brain,
  AlertCircle,
} from "lucide-react";
import { ACCOUNTABILITY_LAYERS } from "./data/about-data";

export default function AIAccountabilitySection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[350px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck size={14} />
            <span>AI SAFETY & TRUTHFULNESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            AI should help you make better decisions{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              - not invent your story.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Generic chatbots often hallucinate facts and invent experiences you never had. Hirevix. employs a dual-engine architecture that combines deterministic rule validation with bounded AI reasoning to guarantee truthful, explainable outputs.
          </p>
        </div>

        {/* 5-STAGE ARCHITECTURE PIPELINE */}
        <div className="space-y-4 mb-16">
          <div className="text-xs font-mono font-bold text-[#7E778B] uppercase tracking-wider mb-2">
            The Deterministic Evidence Pipeline
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {ACCOUNTABILITY_LAYERS.map((layer, idx) => (
              <motion.div
                key={layer.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#CBE3D6] hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#28252D]">
                      {layer.step}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7E778B]">
                      {layer.role}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#28252D]">
                    {layer.name}
                  </h3>

                  <p className="text-xs text-[#7E778B] leading-relaxed">
                    {layer.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6E1EC] text-[10px] font-mono text-[#287A55] flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="flex-shrink-0" />
                  <span className="truncate">{layer.verification}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Principles of Truthful AI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-[#287A55] flex items-center justify-center border border-emerald-100">
              <Scale size={18} />
            </div>
            <h3 className="text-base font-bold text-[#28252D]">
              Reproducible ATS Scoring
            </h3>
            <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
              Scores are calculated using mathematical algorithms based on standard ATS parser constraints. Running the same resume against the same criteria yields identical, verifiable scores.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDF0F0] text-[#28252D] flex items-center justify-center border border-rose-100">
              <Search size={18} />
            </div>
            <h3 className="text-base font-bold text-[#28252D]">
              Evidence-Grounded Rewrites
            </h3>
            <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
              When Hirevix. suggests high-impact bullet improvements in the STAR format, it relies strictly on your project context rather than generating fictitious credentials or metrics.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#575163] flex items-center justify-center border border-[#E6E1EC]">
              <Brain size={18} />
            </div>
            <h3 className="text-base font-bold text-[#28252D]">
              Explainable Decision Models
            </h3>
            <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
              Every flagged weakness, role compatibility percentage, and learning priority comes with an explicit reason explaining why it matters in modern tech hiring pipelines.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
