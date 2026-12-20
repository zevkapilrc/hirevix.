"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Upload, ShieldCheck } from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

export default function FinalCTA() {
  const { user } = useFirebaseAuth();

  return (
    <section className="py-28 sm:py-36 bg-[#050505] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative overflow-hidden">
      {/* Controlled burgundy radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-[#5F4A8B]/40 via-[#3B0713]/15 to-transparent blur-[160px] pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#12080D]/90 via-[#0D0D0D] to-[#050505] border border-rose-500/30 text-center space-y-8 shadow-[0_0_80px_rgba(45, 7, 21,0.3)] backdrop-blur-2xl"
        >
          
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300 shadow-[0_0_20px_rgba(225,29,72,0.2)]">
            <Sparkles size={14} className="text-rose-400 animate-pulse" />
            <span>Start Your Career Upgrade Today</span>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display leading-tight">
              Your next opportunity starts with a{" "}
              <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(225,29,72,0.4)]">
                clearer story.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#575163] font-normal leading-relaxed">
              Build, analyse, improve, and tailor your resume in one focused career operating system.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/resume-ai"
              className="py-4 px-9 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#5F4A8B] via-[#DC2626] to-[#392A59] shadow-[0_0_35px_rgba(225,29,72,0.5)] border border-rose-400/40 flex items-center gap-2.5 group hover:scale-[1.03] transition-all no-underline"
            >
              <Sparkles size={16} className="text-amber-300" />
              <span>{user ? "Go to AI Resume Workspace →" : "Build My Resume Free →"}</span>
            </Link>

            <Link
              href="/resume-ai"
              className="py-4 px-8 rounded-full text-sm font-bold text-[#F7F4F4] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] transition-all no-underline flex items-center gap-2 hover:scale-[1.02]"
            >
              <Upload size={15} className="text-rose-400" />
              <span>Analyse Existing Resume</span>
            </Link>
          </div>

          <div className="text-xs font-mono text-[#7E778B] pt-2 flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Free trial available · No credit card required · 100% Privacy Encrypted</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
