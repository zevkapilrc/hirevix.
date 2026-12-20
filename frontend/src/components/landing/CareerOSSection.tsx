"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { CAREER_OS_MODULES, CareerModuleItem } from "./data/landingData";
import { CareerCube3DCard } from "@/src/components/visuals/3d/ThreeVisualCards";

export default function CareerOSSection() {
  const [activeModuleId, setActiveModuleId] = useState(CAREER_OS_MODULES[0].id);
  const activeModule = CAREER_OS_MODULES.find((m) => m.id === activeModuleId) || CAREER_OS_MODULES[0];

  return (
    <section className="py-28 sm:py-36 bg-[#050505] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <Layers size={13} className="text-rose-400" />
            <span>Career Operating System</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            More than a resume builder.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            One upload connects your resume to 7 integrated career workspaces designed to guide your entire professional journey.
          </p>
        </div>

        {/* Connected Ecosystem Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Module Selection Selector (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {CAREER_OS_MODULES.map((module) => {
              const Icon = module.icon;
              const isActive = activeModuleId === module.id;

              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModuleId(module.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all cursor-pointer border flex items-center justify-between gap-3 ${
                    isActive
                      ? "bg-[#5F4A8B]/30 border-[#5F4A8B] text-white shadow-xl shadow-[#5F4A8B]/10/20"
                      : "bg-[#101010] border-white/[0.08] text-[#B9B2B4] hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${isActive ? "bg-[#5F4A8B] text-white border-rose-400/40" : "bg-white/[0.05] text-[#7E778B] border-white/[0.08]"}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-white font-sans">{module.title}</div>
                      <div className="text-[11px] text-[#7E778B] font-mono">{module.tagline}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-rose-300">
                    {module.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Module Preview Card with 3D Cyber Cube (7 Cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-8 sm:p-10 rounded-3xl bg-[#101010] border border-white/[0.12] shadow-2xl space-y-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden group"
              >
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                      Module Details · {activeModule.title}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      Operational
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-white tracking-tight">{activeModule.title}</h3>
                  <p className="text-sm text-[#B9B2B4] leading-relaxed font-sans max-w-md">{activeModule.description}</p>
                </div>

                {/* Interactive 3D Cyber Cube Visual Scene */}
                <div className="my-2 bg-[#161313]/90 border border-white/[0.08] rounded-2xl overflow-hidden relative shadow-inner">
                  <CareerCube3DCard className="w-full h-[180px]" />
                  <div className="absolute bottom-2 left-3 text-[10px] font-mono text-rose-300 bg-black/60 px-2 py-0.5 rounded border border-rose-500/20">
                    Interactive 3D Engine Active
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#161313] border border-white/[0.08] space-y-3 font-mono text-xs text-[#575163] relative z-10">
                  <div className="text-[10px] text-rose-400 font-bold uppercase">System Integration</div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Real-time Executive AI pipeline sync</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between relative z-10">
                  <Link
                    href={activeModule.href}
                    className="py-3 px-6 rounded-full text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#961D3B] no-underline inline-flex items-center gap-2"
                  >
                    <span>Launch {activeModule.title}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
