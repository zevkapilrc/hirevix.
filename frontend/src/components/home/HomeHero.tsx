"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, FileText, CheckCircle2, ShieldCheck, Zap, Terminal } from "lucide-react";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { motion } from "framer-motion";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 text-left select-none">
      {/* ── Layered Ambient Atmospheric Background ── */}
      <div className="bg-aurora-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none -z-10" aria-hidden="true" />
      
      {/* Soft Luminous Glow Orbs */}
      <div
        className="absolute top-[-100px] left-[-60px] w-[620px] h-[620px] bg-violet-600/12 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-[80px] right-[-80px] w-[680px] h-[680px] bg-peach/15 rounded-full blur-[150px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Value Proposition, Headline, Dual CTAs ── */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Live Interactive Telemetry Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-violet-200/80 dark:border-violet-800/60 shadow-xs hover:border-violet-400 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-violet-700 dark:text-violet-300">
                HIREVIX AI 3.2 · DETERMINISTIC ATS CORE
              </span>
              <span className="text-ink-300 dark:text-ink-600">|</span>
              <span className="text-[11px] font-semibold text-ink-600 dark:text-ink-300 hidden sm:inline">
                Workday &amp; Greenhouse Compliant
              </span>
            </div>

            {/* Headline with Satoshi 800 + Editorial Italic Accent */}
            <h1 className="text-4xl sm:text-6xl lg:text-[72px] xl:text-[80px] font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.05] font-display m-0">
              Land the job you{" "}
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-600 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
                actually
              </span>{" "}
              want.
            </h1>

            {/* Subtitle with High-Legibility Typography */}
            <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300 leading-relaxed max-w-xl m-0 font-medium">
              Deterministic 28-point ATS screening, evidence-grounded STAR bullet drafting, and milestone career navigation. Know where you stand. Know what to do next.
            </p>

            {/* Dual CTAs with High-End Lighting */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
              <Link
                href="/resume/analyzer"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide no-underline text-center cursor-pointer group"
              >
                <span>Analyze my resume, free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/resume/builder"
                className="glass-cockpit inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-ink-950 dark:text-white font-bold text-sm transition-all hover:bg-lavender-100/60 dark:hover:bg-ink-800 active:scale-[0.98] no-underline text-center cursor-pointer"
              >
                <span>Build a resume</span>
              </Link>
            </div>

            {/* Quick Sample Profile Trigger */}
            <div className="flex items-center gap-2 pt-1 text-xs text-ink-500">
              <span className="font-mono text-[11px] text-ink-400">No resume file ready yet?</span>
              <Link
                href="/resume/analyze?sample=true"
                className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 underline underline-offset-4 flex items-center gap-1.5 transition-colors no-underline cursor-pointer group"
              >
                <Sparkles className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 group-hover:rotate-12 transition-transform" />
                <span>Test live with sample profile &rarr;</span>
              </Link>
            </div>

            {/* Factual Trust Row (Real Numbers & Micro-Badges) */}
            <div className="pt-5 border-t border-border-light/80 dark:border-border-dark">
              <div className="grid grid-cols-2 gap-3.5 text-xs text-ink-600 dark:text-ink-400 font-semibold">
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>28-Point Deterministic Audit</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>15 Production ATS Templates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>0.8s Real-Time Vector Stream</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>Zero Hallucinated Metrics</span>
                </div>
              </div>
            </div>

          </div>

          {/* ── RIGHT: Sleek Engineering Cockpit & Live ATS Scanner Preview ── */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-8 lg:pt-0">
            
            {/* Ambient Multi-Layer Glow Backing */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/25 via-indigo-400/20 to-peach/25 rounded-3xl -z-10 blur-3xl opacity-80" />

            {/* Engineering Cockpit Container */}
            <div className="w-full max-w-lg relative">
              
              {/* Window Frame Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 rounded-t-2xl bg-ink-950/90 text-white/80 border-t border-x border-white/10 backdrop-blur-md text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                  </div>
                  <span className="text-[11px] text-ink-400 pl-2">ats_diagnostic_stream.ts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">ONLINE · WORKDAY v41</span>
                </div>
              </div>

              {/* Main Cockpit Body with ResumeSheet */}
              <div className="p-4 sm:p-6 rounded-b-2xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-2xl relative overflow-hidden backdrop-blur-xl">
                
                {/* 3 Floating Glass Telemetry Chips */}
                {/* Chip 1: Top-Left (Keywords +12) */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-7 left-3 sm:left-6 z-30"
                >
                  <Link
                    href="/resume/analyzer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-ink-950/95 backdrop-blur-md border border-violet-200 dark:border-violet-800 shadow-md text-xs hover:border-violet-500 hover:shadow-lg transition-all no-underline cursor-pointer group"
                  >
                    <div className="w-2 h-2 rounded-full bg-violet-600 group-hover:scale-125 transition-transform" />
                    <span className="font-bold text-ink-950 dark:text-white">Keywords:</span>
                    <span className="font-mono font-bold text-violet-600 dark:text-violet-400">+14 Verified</span>
                  </Link>
                </motion.div>

                {/* Chip 2: Top-Right (Recruiter Verdict Ring) */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="absolute top-10 right-3 sm:right-6 z-30"
                >
                  <Link
                    href="/resume/analyzer"
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-ink-950/95 backdrop-blur-md border border-emerald-200 dark:border-emerald-800 shadow-md text-xs hover:border-emerald-400 hover:shadow-lg transition-all no-underline cursor-pointer group"
                  >
                    <ScoreRing score={94} size="sm" showBandLabel={false} />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-ink-400">Recruiter Verdict</div>
                      <div className="font-bold text-emerald-600 dark:text-emerald-400 text-[11px] group-hover:underline">
                        Strong Match · 94%
                      </div>
                    </div>
                  </Link>
                </motion.div>

                {/* Chip 3: Bottom-Right (Next Best Action) */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
                  className="absolute bottom-5 right-3 sm:right-6 z-30"
                >
                  <Link
                    href="/resume/analyzer"
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-ink-950/95 backdrop-blur-md border border-violet-300 dark:border-violet-700 shadow-lg text-xs hover:border-violet-500 hover:shadow-xl transition-all no-underline cursor-pointer group"
                  >
                    <div className="w-6 h-6 rounded-lg bg-violet-100 dark:bg-violet-950/80 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                        Next Best Action
                      </div>
                      <div className="text-xs font-bold text-ink-950 dark:text-white group-hover:text-violet-600 transition-colors">
                        Quantify latency on line 14 &rarr;
                      </div>
                    </div>
                  </Link>
                </motion.div>

                {/* Main Interactive ResumeSheet Preview with Laser Scan Beam */}
                <Link
                  href="/resume/analyzer"
                  className="block transform rotate-1 hover:rotate-0 transition-transform duration-300 max-w-sm sm:max-w-md mx-auto no-underline cursor-pointer group"
                >
                  <ResumeSheet
                    name="Alex Chen"
                    role="Staff Systems Engineer"
                    score={94}
                    isScanning={true}
                    className="shadow-xl group-hover:shadow-2xl transition-shadow"
                  />
                </Link>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default HomeHero;
