"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles, FileText, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { motion } from "framer-motion";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 text-left select-none">
      {/* Background radial spotlight & ambient blur blobs */}
      <div
        className="absolute top-0 -left-20 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-20 right-0 w-[550px] h-[550px] bg-peach/20 rounded-full blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Value Proposition, Headline, Dual CTAs ── */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block">
              <Eyebrow>AI Career Operating System</Eyebrow>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[72px] xl:text-[80px] font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.06] font-display m-0">
              Land the job you{" "}
              <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
                actually
              </span>{" "}
              want.
            </h1>

            <p className="text-base sm:text-lg text-ink-500 dark:text-ink-300 leading-relaxed max-w-xl m-0 font-medium">
              Deterministic 28-point ATS screening, evidence-grounded STAR bullet drafting, and milestone career navigation. Know where you stand. Know what to do next.
            </p>

            {/* Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5">
              <Link
                href="/resume/analyzer"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white font-semibold text-sm transition-all shadow-md shadow-violet-600/20 no-underline text-center cursor-pointer"
              >
                <span>Analyze my resume, free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-ink-900 hover:bg-lavender-50 dark:hover:bg-ink-800 text-ink-950 dark:text-white border border-border-light dark:border-border-dark font-semibold text-sm transition-all shadow-xs active:scale-[0.98] no-underline text-center cursor-pointer"
              >
                <span>Build a resume</span>
              </Link>
            </div>

            {/* Quick Sample Profile Trigger */}
            <div className="flex items-center gap-2 pt-1 text-xs text-ink-500">
              <span className="font-mono text-[11px] text-ink-400">No resume file yet?</span>
              <Link
                href="/resume/analyze?sample=true"
                className="font-semibold text-violet-600 hover:text-violet-700 underline underline-offset-2 flex items-center gap-1 transition-colors no-underline cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                <span>Test live with sample profile &rarr;</span>
              </Link>
            </div>

            {/* Factual Trust Row (Real Numbers Only) */}
            <div className="pt-4 border-t border-border-light dark:border-border-dark">
              <div className="grid grid-cols-2 gap-3 text-xs text-ink-500 dark:text-ink-400 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>28-Point Deterministic Audit</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>15 Production ATS Templates</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>Multi-Track STAR Prompts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>Zero Hallucinated Metrics</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Tilted Code-Rendered ResumeSheet with Scan & 3 Floating Chips ── */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-6 lg:pt-0">
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-lavender-200/50 via-white to-lavender-100/30 rounded-3xl -z-10 blur-2xl opacity-70" />

            {/* 3 Floating Glass Chips */}
            {/* Chip 1: Top-Left (Keywords +12) */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3 left-0 sm:left-4 z-30"
            >
              <Link
                href="/resume/analyzer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-ink-900/95 backdrop-blur-md border border-border-light dark:border-border-dark shadow-md text-xs hover:border-violet-400 hover:shadow-lg transition-all no-underline cursor-pointer group"
              >
                <div className="w-2 h-2 rounded-full bg-violet-600 group-hover:scale-125 transition-transform" />
                <span className="font-semibold text-ink-950 dark:text-white">Keywords:</span>
                <span className="font-mono font-bold text-violet-600">+12 Verified</span>
              </Link>
            </motion.div>

            {/* Chip 2: Top-Right (Recruiter Verdict Ring) */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-6 -right-2 sm:right-2 z-30"
            >
              <Link
                href="/resume/analyzer"
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-ink-900/95 backdrop-blur-md border border-border-light dark:border-border-dark shadow-md text-xs hover:border-emerald-400 hover:shadow-lg transition-all no-underline cursor-pointer group"
              >
                <ScoreRing score={94} size="sm" showBandLabel={false} />
                <div>
                  <div className="text-[10px] uppercase font-bold text-ink-400">Recruiter Verdict</div>
                  <div className="font-bold text-emerald-600 text-[11px] group-hover:underline">Strong Match · 94%</div>
                </div>
              </Link>
            </motion.div>

            {/* Chip 3: Bottom-Right (Next Best Action) */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-4 right-0 sm:right-6 z-30"
            >
              <Link
                href="/resume/analyzer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/95 dark:bg-ink-900/95 backdrop-blur-md border border-violet-200 dark:border-violet-800 shadow-lg text-xs hover:border-violet-500 hover:shadow-xl transition-all no-underline cursor-pointer group"
              >
                <div className="w-6 h-6 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-wider text-violet-600">Next Best Action</div>
                  <div className="text-xs font-semibold text-ink-950 dark:text-white group-hover:text-violet-600 transition-colors">Quantify latency on line 14 &rarr;</div>
                </div>
              </Link>
            </motion.div>

            {/* Main Tilted ResumeSheet */}
            <Link
              href="/resume/analyzer"
              className="block transform rotate-1 hover:rotate-0 transition-transform duration-300 max-w-sm sm:max-w-md w-full no-underline cursor-pointer group"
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
    </section>
  );
}

export default HomeHero;

