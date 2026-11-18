"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, FileText, UserCheck } from "lucide-react";
import HeroWorkspacePreview from "./HeroWorkspacePreview";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export default function HeroSection() {
  const { user } = useFirebaseAuth();

  return (
    <section className="relative pt-36 sm:pt-44 pb-24 sm:pb-32 overflow-hidden bg-[#050505] text-[#F7F4F4]">
      {/* Calibrated 18% Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* Subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.14] pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} aria-hidden="true" />

      {/* Controlled burgundy radial glow (no visual noise) */}
      <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-gradient-to-b from-[#6941F5]/30 via-[#3B0713]/15 to-transparent blur-[160px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Main Grid: Left Copy & Right Interactive Product Scene */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline, Copy, CTAs (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start gap-6 text-left"
          >
            {/* Small Product Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6941F5]/20 border border-[#3D66A8]/40 text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300 shadow-[0_0_25px_rgba(178,31,69,0.25)] backdrop-blur-md">
              <Sparkles size={14} className="text-amber-300 animate-pulse" />
              <span>Resume Builder + AI Career Intelligence 4.0</span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-extrabold tracking-tight font-display leading-[1.02] text-white">
              Build a resume that proves you are{" "}
              <span className="bg-gradient-to-r from-white via-rose-300 to-[#3D66A8] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(178,31,69,0.45)] font-black">
                ready.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-300/90 font-normal leading-relaxed max-w-xl">
              Create an ATS-friendly resume, analyse every section with AI, prepare for interviews with 3D audio arena, discover skill gaps, and match with global job feeds-all from one intelligent career operating system.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/resume-ai"
                className="py-4 px-8 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] shadow-[0_0_35px_rgba(178,31,69,0.45)] border border-rose-400/40 transition-all duration-300 no-underline flex items-center gap-2.5 group hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(178,31,69,0.65)]"
              >
                <Sparkles size={16} className="text-amber-300 group-hover:rotate-12 transition-transform" />
                <span>{user ? "Go to AI Resume Workspace →" : "Build My Resume Free →"}</span>
              </Link>

              <Link
                href="/resume-ai"
                className="py-4 px-7 rounded-full text-sm font-bold text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.2] transition-all duration-300 no-underline flex items-center gap-2 hover:scale-[1.02] backdrop-blur-md"
              >
                <span>Analyse My Resume</span>
              </Link>
            </div>

            {/* Microcopy & Trust Details */}
            <div className="space-y-2 pt-3 border-t border-white/[0.08] w-full max-w-md">
              <div className="text-xs font-mono text-slate-300 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Start free · Instant Gemini 1.5 Pro AI Audit · No credit card required</span>
              </div>
              <div className="text-xs text-slate-400 font-mono">
                Used by 14,200+ students, engineers, data analysts & professionals.
              </div>
            </div>
          </motion.div>

          {/* Right Column: Layered Hero Workspace Preview (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroWorkspacePreview />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
