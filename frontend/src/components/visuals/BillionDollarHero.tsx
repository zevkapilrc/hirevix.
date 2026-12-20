"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ArrowRight, Play, CheckCircle2, ShieldCheck,
  Star, Award, TrendingUp, DollarSign, Target, Cpu, Check,
  Zap, ChevronRight, Layers, UserCheck, Activity
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export default function BillionDollarHero() {
  const [activeTab, setActiveTab] = useState<"ats" | "recruiter" | "salary">("ats");
  const [demoPlaying, setDemoPlaying] = useState(false);

  // Floating ambient widgets data
  const FLOATING_WIDGETS = [
    { label: "ATS Score: 96%", top: "8%", left: "-6%", delay: 0 },
    { label: "Hirevix. Neural Engine", top: "22%", right: "-8%", delay: 0.5 },
    { label: "Interview: 92%", top: "68%", left: "-8%", delay: 1 },
    { label: "Salary: $140K/yr", top: "78%", right: "-6%", delay: 1.5 },
    { label: "Offer Ready ★", top: "45%", right: "-12%", delay: 2 },
  ];

  return (
    <section className="relative pt-36 pb-20 px-6 overflow-hidden" style={{ background: "#F7F5F2" }}>
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* ── SOFT RADIAL BURGUNDY GRADIENTS (NO VISUAL NOISE) ── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(circle at 50% 20%, rgba(16, 40, 68, 0.15) 0%, rgba(168, 77, 104, 0.05) 50%, transparent 80%)",
        }}
      />

      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* ════ LEFT COLUMN: TYPOGRAPHY & CTAS (7 COLUMNS) ════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start gap-6"
        >
          {/* Eyebrow Badge */}
          <div className="px-4 py-1.5 rounded-full bg-[#FFF3F7] border border-[#D89AAA]/40 text-[#28252D] text-xs font-bold font-sans tracking-wide inline-flex items-center gap-2 shadow-sm">
            <Sparkles size={14} className="text-[#5F4A8B]" />
            <span>Hirevix. AI Career Intelligence</span>
          </div>

          {/* 72px Large Hero Title */}
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[68px] tracking-tight leading-[1.05] text-[#28252D]">
            Land Your Dream{" "}
            <span className="text-[#28252D] relative inline-block">
              Career
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#5F4A8B]/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span>{" "}
            with AI-Powered Resume Intelligence
          </h1>

          {/* 2-Line High Clarity Description */}
          <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl leading-relaxed font-sans font-normal">
            One upload unlocks a 10-category ATS scan, STAR impact bullet rewrites, 60-question role-tailored interview practice, and predicted salary benchmarks.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/resume-ai"
              className="py-4 px-8 rounded-[14px] text-sm font-bold text-white transition-all no-underline shadow-lg hover:shadow-xl flex items-center gap-2.5 cursor-pointer group"
              style={{ background: "linear-gradient(135deg, #000000 0%, #5F4A8B 100%)" }}
            >
              <span>Analyze Resume</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={() => setDemoPlaying(!demoPlaying)}
              className="py-4 px-7 rounded-[14px] text-sm font-bold text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#FFF3F7] hover:border-[#5F4A8B] hover:text-[#5F4A8B] transition-all cursor-pointer flex items-center gap-2 shadow-sm"
            >
              <Play size={15} className="fill-current" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Trusted By Strip */}
          <div className="flex items-center gap-6 pt-4 border-t border-[#E6E1EC] w-full max-w-lg text-xs text-[#7E778B]">
            <span className="font-semibold text-[#28252D]">Trusted By:</span>
            <div className="flex items-center gap-4 font-mono font-medium">
              <span>Students</span> • <span>Recruiters</span> • <span>Universities</span>
            </div>
          </div>

          {/* Animated Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 w-full border-t border-[#E6E1EC]">
            <div>
              <div className="font-display font-bold text-2xl text-[#28252D]">250K+</div>
              <div className="text-xs text-[#7E778B] font-medium mt-0.5">Resumes Optimized</div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[#28252D]">92%</div>
              <div className="text-xs text-[#7E778B] font-medium mt-0.5">Interview Success</div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[#28252D]">4.9★</div>
              <div className="text-xs text-[#7E778B] font-medium mt-0.5">User Rating</div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl text-[#16A34A]">87%</div>
              <div className="text-xs text-[#7E778B] font-medium mt-0.5">Avg ATS Lift</div>
            </div>
          </div>

        </motion.div>

        {/* ════ RIGHT COLUMN: FLOATING REAL SOFTWARE AI DASHBOARD (5 COLUMNS) ════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >

          {/* Floating Ambient Badges */}
          {FLOATING_WIDGETS.map((w, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 0 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: w.delay, ease: "easeInOut" }}
              className="absolute z-20 hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF]/90  border border-[#ECECEC] shadow-md text-[11px] font-bold font-mono text-[#28252D] pointer-events-none"
              style={{ top: w.top, left: w.left, right: w.right }}
            >
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
              {w.label}
            </motion.div>
          ))}

          {/* Main Floating Dashboard Frame */}
          <div
            className="p-6 rounded-[22px] bg-[#FFFFFF] border border-[#ECECEC] shadow-2xl flex flex-col gap-5 relative overflow-hidden"
            style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.08)" }}
          >
            {/* Window Chrome Bar */}
            <div className="flex items-center justify-between border-b border-[#ECECEC] pb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="font-mono text-[11px] font-bold text-[#28252D] ml-2">Hirevix_AI_Studio_v3.2</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FFF3F7] text-[#28252D] border border-[#D89AAA]/40">
                LIVE ENGINE
              </span>
            </div>

            {/* Top Score Circular Gauge Block */}
            <div className="flex items-center gap-5 p-4 rounded-xl bg-[#FCFCFD] border border-[#ECECEC]">
              <div className="w-20 h-20 rounded-full border-4 border-[#5F4A8B] border-t-[#5F4A8B] flex items-center justify-center shrink-0 shadow-inner">
                <span className="text-xl font-bold font-mono text-[#28252D]">94%</span>
              </div>
              <div>
                <div className="text-xs font-bold text-[#28252D]">ATS & Recruiter Alignment</div>
                <div className="text-[11px] text-[#7E778B] mt-1 leading-snug">
                  Evaluated across 1,840 tokens. High probability for Senior AI Engineer loop.
                </div>
              </div>
            </div>

            {/* Interactive Tab Controls inside Dashboard */}
            <div className="flex gap-2 p-1 rounded-xl bg-[#F5F5F7]">
              {(["ats", "recruiter", "salary"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border-none cursor-pointer ${
                    activeTab === t
                      ? "bg-[#FFFFFF] text-[#28252D] shadow-sm"
                      : "bg-transparent text-[#7E778B]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Tab Dynamic Content */}
            <AnimatePresence mode="wait">
              {activeTab === "ats" && (
                <motion.div
                  key="ats"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="space-y-3 text-xs"
                >
                  <div>
                    <div className="flex justify-between text-[11px] font-bold mb-1">
                      <span>Structure & Parsing Compliance</span>
                      <span className="font-mono text-[#16A34A]">96%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                      <div className="h-full rounded-full bg-[#16A34A]" style={{ width: "96%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-bold mb-1">
                      <span>Keyword Match (Python, PyTorch, AWS)</span>
                      <span className="font-mono text-[#28252D]">91%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                      <div className="h-full rounded-full bg-[#5F4A8B]" style={{ width: "91%" }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "recruiter" && (
                <motion.div
                  key="recruiter"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-3.5 rounded-xl bg-[#FCFCFD] border border-[#ECECEC] text-xs space-y-1.5"
                >
                  <div className="font-bold text-[#28252D] flex justify-between">
                    <span>Recruiter Impression Verdict</span>
                    <span className="text-[#16A34A] font-mono">WOULD INTERVIEW</span>
                  </div>
                  <p className="text-[11px] text-[#7E778B]">
                    Quantified metrics present across 85% of experience bullet points.
                  </p>
                </motion.div>
              )}

              {activeTab === "salary" && (
                <motion.div
                  key="salary"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-3.5 rounded-xl bg-[#FFF3F7] border border-[#D89AAA]/40 text-xs font-mono"
                >
                  <div className="text-[10px] text-[#7E778B] uppercase">Predicted Salary Range</div>
                  <div className="font-bold text-[#28252D] text-sm mt-0.5">₹25 - 35 LPA (India) / $140K - $175K (US)</div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
