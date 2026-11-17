"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowUpRight,
  Workflow,
  Radio,
  FileText,
  Target,
  Globe,
  GraduationCap,
  Brain,
} from "lucide-react";
import { SYSTEM_MODULES, SystemModule } from "./data/about-data";

export default function CareerSystemDiagramSection() {
  const [selectedId, setSelectedId] = useState<string>("resume");
  const activeModule: SystemModule =
    SYSTEM_MODULES.find((m) => m.id === selectedId) || SYSTEM_MODULES[0];

  return (
    <section
      id="career-system"
      className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200"
    >
      {/* Soft warm ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-rose-100/30 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <Workflow size={14} className="text-[#120D2B]" />
            <span>INTERACTIVE SYSTEM ARCHITECTURE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display">
            The Hirevix Career Ecosystem
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Six interconnected intelligence engines continuously exchanging signals to power every stage of your career growth. Click any module below to inspect its data contract.
          </p>
        </div>

        {/* INTERACTIVE SYSTEM DIAGRAM & DETAILS PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: 6 INTERACTIVE MODULE SELECTOR TILES */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {SYSTEM_MODULES.map((module) => {
              const Icon = module.icon;
              const isSelected = module.id === selectedId;

              return (
                <button
                  key={module.id}
                  onClick={() => setSelectedId(module.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-rose-50/80 border-[#6941F5]/50 shadow-md ring-1 ring-[#6941F5]/30"
                      : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      <Icon size={18} />
                    </div>

                    <div>
                      <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <span>{module.name}</span>
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] animate-ping" />
                        )}
                      </div>
                      <div className="text-xs text-slate-500 font-mono">
                        {module.badge}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                        isSelected
                          ? "bg-[#6941F5]/10 text-[#120D2B] border-[#6941F5]/20"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}
                    >
                      {isSelected ? "ACTIVE" : "INSPECT"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: DEEP-DIVE INSPECTION SCREEN */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-rose-50 rounded-full blur-3xl pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#6941F5] text-white flex items-center justify-center border border-[#6941F5] shadow-xs">
                        {React.createElement(activeModule.icon, { size: 22 })}
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#120D2B]">
                          {activeModule.badge}
                        </span>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                          {activeModule.name}
                        </h3>
                      </div>
                    </div>

                    <Link
                      href={activeModule.href}
                      className="no-underline px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-mono text-slate-800 flex items-center gap-1.5 transition-all shadow-2xs"
                    >
                      <span>Open Engine</span>
                      <ArrowUpRight size={14} className="text-[#120D2B]" />
                    </Link>
                  </div>

                  {/* Summary */}
                  <p className="text-base text-slate-600 font-normal leading-relaxed">
                    {activeModule.description}
                  </p>

                  {/* IO Pipeline Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* INPUTS */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                      <div className="text-[11px] font-mono font-bold uppercase text-slate-600 flex items-center gap-1.5">
                        <Radio size={12} className="text-amber-600" />
                        <span>Verified Inputs</span>
                      </div>
                      <ul className="space-y-1.5 list-none p-0 m-0 text-xs text-slate-700">
                        {activeModule.input.map((inp) => (
                          <li key={inp} className="flex items-start gap-2">
                            <span className="text-amber-600 font-mono">•</span>
                            <span>{inp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* OUTPUTS */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                      <div className="text-[11px] font-mono font-bold uppercase text-slate-600 flex items-center gap-1.5">
                        <Cpu size={12} className="text-emerald-700" />
                        <span>Generated Outputs</span>
                      </div>
                      <ul className="space-y-1.5 list-none p-0 m-0 text-xs text-slate-700">
                        {activeModule.output.map((out) => (
                          <li key={out} className="flex items-start gap-2">
                            <CheckCircle2 size={12} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Cross-System Connection */}
                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                    <div className="text-[11px] font-mono font-bold text-[#120D2B] uppercase tracking-wider flex items-center gap-1.5">
                      <Layers size={13} />
                      <span>Ecosystem Integration</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-normal">
                      {activeModule.ecosystemImpact}
                    </p>
                  </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Protocol: Live Synchronized Data Contract</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    Verified Output
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
