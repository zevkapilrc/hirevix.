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
    <section className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[350px] bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck size={14} />
            <span>AI SAFETY & TRUTHFULNESS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            AI should help you make better decisions{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              - not invent your story.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Generic chatbots often hallucinate facts and invent experiences you never had. Hyrevix employs a dual-engine architecture that combines deterministic rule validation with bounded AI reasoning to guarantee truthful, explainable outputs.
          </p>
        </div>

        {/* 5-STAGE ARCHITECTURE PIPELINE */}
        <div className="space-y-4 mb-16">
          <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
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
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#120D2B]">
                      {layer.step}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {layer.role}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {layer.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {layer.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="flex-shrink-0" />
                  <span className="truncate">{layer.verification}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Principles of Truthful AI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
              <Scale size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Reproducible ATS Scoring
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Scores are calculated using mathematical algorithms based on standard ATS parser constraints. Running the same resume against the same criteria yields identical, verifiable scores.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#120D2B] flex items-center justify-center border border-rose-100">
              <Search size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Evidence-Grounded Rewrites
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              When Hyrevix suggests high-impact bullet improvements in the STAR format, it relies strictly on your project context rather than generating fictitious credentials or metrics.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200">
              <Brain size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Explainable Decision Models
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Every flagged weakness, role compatibility percentage, and learning priority comes with an explicit reason explaining why it matters in modern tech hiring pipelines.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
