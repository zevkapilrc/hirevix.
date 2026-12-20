"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Sparkles, CheckCircle2, AlertCircle, ArrowUpRight, Zap, Target, FileText } from "lucide-react";
import { HERO_DEMO_STATES } from "./data/landingData";
import { Hero3DOrbVisual } from "@/src/components/visuals/3d/ThreeVisualCards";

export default function HeroWorkspacePreview() {
  const [activeStateIdx, setActiveStateIdx] = useState(0);
  const currentState = HERO_DEMO_STATES[activeStateIdx];

  return (
    <div className="relative rounded-3xl bg-[#101010] border border-white/[0.12] p-5 sm:p-7 shadow-[0_30px_100px_rgba(16, 40, 68,0.25)] space-y-6 overflow-hidden text-left font-sans">
      
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="text-xs font-mono text-[#7E778B] font-bold ml-2">Hirevix. Workspace Preview</span>
        </div>

        {/* State Switcher */}
        <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08]">
          {HERO_DEMO_STATES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => setActiveStateIdx(idx)}
              className={`px-3 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer border ${
                activeStateIdx === idx
                  ? "bg-[#5F4A8B] text-white border-rose-400/40 shadow-sm"
                  : "text-[#7E778B] hover:text-white border-transparent"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layered Product Scene */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 relative">
        
        {/* Left Column: Realistic Resume Preview Document (7 Cols) */}
        <div className="md:col-span-7 bg-[#161313] border border-white/[0.08] rounded-2xl p-5 space-y-4 shadow-inner text-[#28252D]">
          <div className="border-b border-white/[0.08] pb-3 space-y-1">
            <h4 className="font-extrabold text-white text-base">Aarav Menon</h4>
            <p className="text-xs text-rose-400 font-mono font-semibold">Junior Data Analyst · Data Engineering Focus</p>
            <p className="text-[11px] text-[#7E778B] font-mono">aarav.menon@example.com · github.com/aaravmenon · Bengaluru, IN</p>
          </div>

          {/* Education */}
          <div className="space-y-1 text-xs">
            <span className="text-[10px] font-mono font-bold text-[#7E778B] uppercase tracking-wider">Education</span>
            <div className="font-bold text-white">B.Tech Artificial Intelligence & Data Science</div>
            <div className="text-[11px] text-[#7E778B]">CGPA: 8.9/10.0 · 2020 - 2024</div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-2 text-xs">
            <span className="text-[10px] font-mono font-bold text-[#7E778B] uppercase tracking-wider">Key Projects</span>
            
            <div className={`p-3 rounded-xl border transition-all ${activeStateIdx === 1 ? "bg-[#5F4A8B]/20 border-rose-500/50" : "bg-white/[0.03] border-white/[0.06]"}`}>
              <div className="flex items-center justify-between font-bold text-white text-xs">
                <span>Retail Sales Insight Dashboard</span>
                <span className="text-[10px] font-mono text-emerald-400">61/100 Audit</span>
              </div>
              <p className="text-[11px] text-[#575163] mt-1 leading-relaxed">
                Constructed PostgreSQL data pipeline and Streamlit dashboard processing 120,000 monthly transactions, reducing report generation time by 45%.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-1.5 text-xs">
            <span className="text-[10px] font-mono font-bold text-[#7E778B] uppercase tracking-wider">Technical Skills</span>
            <div className="flex flex-wrap gap-1.5">
              {["Python", "SQL", "Power BI", "Pandas", "PostgreSQL", "FastAPI", "Docker"].map((sk) => (
                <span key={sk} className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[10px] font-mono text-[#575163]">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Analysis Panel & Floating Badges (5 Cols) */}
        <div className="md:col-span-5 space-y-4 flex flex-col justify-between">
          
          {/* ATS Score Card with 3D Cyber Orb Accent */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#5F4A8B]/40 via-[#101010] to-[#101010] border border-[#5F4A8B]/60 shadow-xl space-y-2 relative overflow-hidden group">
            {/* 3D Background Orb Canvas */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 pointer-events-none opacity-80 group-hover:scale-110 transition-transform">
              <Hero3DOrbVisual className="w-full h-full" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-mono text-rose-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" />
                ATS Health Score
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                {currentState.status}
              </span>
            </div>
            <div className="relative z-10 flex items-baseline gap-2">
              <span className="text-4xl font-black font-mono text-white">{currentState.score}</span>
              <span className="text-xs text-[#7E778B] font-mono">/ 100</span>
            </div>
            <p className="relative z-10 text-[11px] text-[#575163] font-mono">{currentState.scoreLabel}</p>
          </div>

          {/* AI Floating Suggestion Card */}
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.1] space-y-2 relative shadow-lg">
            <div className="flex items-center justify-between text-xs text-rose-300 font-bold font-mono">
              <span className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-rose-400" />
                {currentState.suggestionTitle}
              </span>
            </div>
            <p className="text-xs text-[#575163] leading-relaxed font-sans">
              {currentState.suggestionText}
            </p>
          </div>

          {/* Role Match Indicator */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs font-mono">
            <span className="text-[#7E778B]">Target Role Match:</span>
            <span className="text-rose-300 font-bold">96% High Fit</span>
          </div>

        </div>

      </div>

    </div>
  );
}
