"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy, ShieldCheck, Check, X, Minus,
  Sparkles, Crown, Zap, ArrowUpRight,
  Star, TrendingUp, Target, FileText,
  Cpu, BarChart3, Brain, Users
} from "lucide-react";

/* ── Comparison Data ─────────────────────────────────────────── */
const COMPARISON_METRICS = [
  { label: "10-Category ATS Audit", hirevix: 96, traditional: 62, chatgpt: 54, icon: ShieldCheck },
  { label: "Recruiter Shortlist Verdict", hirevix: 94, traditional: 48, chatgpt: 42, icon: Users },
  { label: "STAR Bullet Quantified Impact", hirevix: 98, traditional: 50, chatgpt: 65, icon: Target },
  { label: "Interview Question Bank", hirevix: 92, traditional: 10, chatgpt: 58, icon: Cpu },
];

const FEATURE_CHECKLIST = [
  { feature: "Multi-Parser ATS Simulation", hirevix: true, traditional: false, chatgpt: false },
  { feature: "Quantified STAR Rewriting", hirevix: true, traditional: false, chatgpt: "partial" as const },
  { feature: "5-Year Career Trajectory", hirevix: true, traditional: false, chatgpt: false },
  { feature: "Live Job Semantic Matching", hirevix: true, traditional: false, chatgpt: false },
  { feature: "Real-Time Interview Arena", hirevix: true, traditional: false, chatgpt: "partial" as const },
  { feature: "Skill DNA Gap Analysis", hirevix: true, traditional: false, chatgpt: "partial" as const },
  { feature: "Salary Benchmark Forecasts", hirevix: true, traditional: false, chatgpt: false },
  { feature: "Personalized Learning Paths", hirevix: true, traditional: false, chatgpt: false },
];

type TabId = "scores" | "features";

function StatusIcon({ value }: { value: boolean | "partial" }) {
  if (value === true) return <Check size={14} className="text-emerald-400" strokeWidth={3} />;
  if (value === "partial") return <Minus size={14} className="text-amber-400" strokeWidth={3} />;
  return <X size={14} className="text-[#7E778B]" strokeWidth={2.5} />;
}

function AnimatedBar({ value, gradient, delay = 0 }: { value: number; gradient: string; delay?: number }) {
  return (
    <div className="h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full"
        style={{ background: gradient }}
      />
    </div>
  );
}

export default function Comparison3() {
  const [activeTab, setActiveTab] = useState<TabId>("scores");

  return (
    <div className="w-full font-sans relative">

      {/* ── Tab Switcher ──────────────────────────────────── */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {[
          { id: "scores" as TabId, label: "Score Benchmark", icon: BarChart3 },
          { id: "features" as TabId, label: "Feature Matrix", icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative px-5 py-2.5 rounded-full text-xs font-bold font-mono uppercase tracking-wider
                transition-all duration-300 flex items-center gap-2 cursor-pointer border
                ${isActive
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-lg shadow-[#5F4A8B]/10/40"
                  : "bg-white/5 text-[#7E778B] border-white/10 hover:border-white/20 hover:text-white"
                }
              `}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* ══════════════════════════════════════════════════════
            TAB 1: SCORE BENCHMARK - ANIMATED BAR CHART CARDS
            ══════════════════════════════════════════════════════ */}
        {activeTab === "scores" && (
          <motion.div
            key="scores"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-5"
          >
            {/* ── Hirevix. AI (Hero Card) ────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative p-7 rounded-[1.75rem] border-2 border-[#5F4A8B]/60 bg-gradient-to-b from-[#5F4A8B]/20 via-[#0C0C10] to-[#0C0C10] flex flex-col gap-6 shadow-2xl group"
            >
              {/* Winner Badge */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-mono font-black bg-gradient-to-r from-[#5F4A8B] to-rose-600 text-white shadow-lg shadow-[#5F4A8B]/10/50 flex items-center gap-1.5 uppercase tracking-wider">
                <Crown size={11} />
                <span>Top Rated 2026</span>
              </div>

              {/* Logo + Info */}
              <div className="flex items-center gap-3.5 text-left pt-2">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-rose-600 text-white font-black text-lg flex items-center justify-center shadow-lg relative">
                  HV
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#050505] flex items-center justify-center">
                    <Check size={8} className="text-white" strokeWidth={4} />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold font-display text-lg text-white tracking-tight">Hirevix. AI</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-rose-400 font-mono font-bold">4.9 / 5.0</span>
                  </div>
                </div>
              </div>

              {/* Animated Score Bars */}
              <div className="space-y-4 text-left">
                {COMPARISON_METRICS.map((m, idx) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-[#28252D] font-semibold flex items-center gap-1.5">
                          <Icon size={11} className="text-rose-400" />
                          {m.label}
                        </span>
                        <span className="font-black font-mono text-emerald-400 text-xs">{m.hirevix}%</span>
                      </div>
                      <AnimatedBar
                        value={m.hirevix}
                        gradient="linear-gradient(90deg, #000000 0%, #DC2626 60%, #10B981 100%)"
                        delay={idx * 0.1}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Average Score Badge */}
              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-[#7E778B] font-mono uppercase tracking-wider">Avg Score</span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black font-mono text-rose-400">95</span>
                  <span className="text-xs text-[#7E778B] font-mono">/100</span>
                  <TrendingUp size={14} className="text-emerald-400 ml-1" />
                </div>
              </div>
            </motion.div>

            {/* ── LEGACY BUILDERS (Competitor Card) ─────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-7 rounded-[1.75rem] border border-white/10 bg-[#0C0C10] flex flex-col gap-6 text-left shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-[#7E778B] font-bold text-[10px] flex items-center justify-center tracking-wider">
                  LEGACY
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#575163]">Legacy Builders</h3>
                  <div className="text-[10px] text-[#7E778B] font-mono">Static Template Editors</div>
                </div>
              </div>

              <div className="space-y-4">
                {COMPARISON_METRICS.map((m, idx) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-[#7E778B] font-medium flex items-center gap-1.5">
                          <Icon size={11} className="text-[#7E778B]" />
                          {m.label}
                        </span>
                        <span className="font-bold font-mono text-[#7E778B]">{m.traditional}%</span>
                      </div>
                      <AnimatedBar
                        value={m.traditional}
                        gradient="linear-gradient(90deg, #28252D 0%, #28252D 100%)"
                        delay={idx * 0.1}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-[#7E778B] font-mono uppercase tracking-wider">Avg Score</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-bold font-mono text-[#7E778B]">42.5</span>
                  <span className="text-xs text-[#7E778B] font-mono">/100</span>
                </div>
              </div>
            </motion.div>

            {/* ── RAW CHATGPT (Competitor Card) ─────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-7 rounded-[1.75rem] border border-white/10 bg-[#0C0C10] flex flex-col gap-6 text-left shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-[#7E778B] font-bold text-[10px] flex items-center justify-center tracking-wider">
                  GENERIC
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#575163]">Raw ChatGPT Prompts</h3>
                  <div className="text-[10px] text-[#7E778B] font-mono">Unstructured Text Models</div>
                </div>
              </div>

              <div className="space-y-4">
                {COMPARISON_METRICS.map((m, idx) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-[#7E778B] font-medium flex items-center gap-1.5">
                          <Icon size={11} className="text-[#7E778B]" />
                          {m.label}
                        </span>
                        <span className="font-bold font-mono text-[#7E778B]">{m.chatgpt}%</span>
                      </div>
                      <AnimatedBar
                        value={m.chatgpt}
                        gradient="linear-gradient(90deg, #28252D 0%, #94A3B8 100%)"
                        delay={idx * 0.1}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-[#7E778B] font-mono uppercase tracking-wider">Avg Score</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-bold font-mono text-[#7E778B]">54.7</span>
                  <span className="text-xs text-[#7E778B] font-mono">/100</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ══════════════════════════════════════════════════════
            TAB 2: FEATURE CHECKLIST MATRIX
            ══════════════════════════════════════════════════════ */}
        {activeTab === "features" && (
          <motion.div
            key="features"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full rounded-2xl border border-white/10 overflow-x-auto bg-[#0C0C10] shadow-2xl"
          >
            <table className="w-full min-w-[560px] text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 font-mono uppercase tracking-wider text-[#7E778B] text-[10px]">
                  <th className="py-4 px-6">Core Capabilities</th>
                  <th className="py-4 px-4 text-center text-rose-400 font-bold bg-[#5F4A8B]/20">Hirevix. AI</th>
                  <th className="py-4 px-4 text-center text-[#7E778B]">Legacy Builders</th>
                  <th className="py-4 px-4 text-center text-[#7E778B]">Raw ChatGPT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {FEATURE_CHECKLIST.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-6 font-semibold text-[#28252D]">{row.feature}</td>
                    <td className="py-3.5 px-4 text-center bg-[#5F4A8B]/10">
                      <div className="flex justify-center"><StatusIcon value={row.hirevix} /></div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex justify-center"><StatusIcon value={row.traditional} /></div>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex justify-center"><StatusIcon value={row.chatgpt} /></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
