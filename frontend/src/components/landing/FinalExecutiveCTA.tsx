"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

export default function FinalExecutiveCTA() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#6941F5] via-[#430011] to-[#0A0D1B] text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-white/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative text-center z-10">
        <div className="max-w-3xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#F4F7FC] backdrop-blur-md">
            <Sparkles size={13} className="text-[#E6ECF7]" />
            <span>Land Interviews 3x Faster</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Stop guessing what recruiters think.{" "}
            <span className="text-[#E6ECF7] block sm:inline">
              Audit your resume with proof.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#E6ECF7]/90 max-w-xl mx-auto leading-relaxed">
            Run deterministic 28-point ATS audits, uncover missing keywords, and create a recruiter-ready resume in minutes.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <Link
              href="/resume-ai"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-[#FAFAF8] text-[#17143F] text-sm font-bold transition-all inline-flex items-center justify-center gap-2 shadow-xl shadow-black/20 hover:scale-[1.01] active:scale-[0.99] no-underline cursor-pointer"
            >
              <span>Build My Resume Free</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              href="/templates"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/25 transition-all inline-flex items-center justify-center gap-2 no-underline backdrop-blur-sm hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <FileText size={16} />
              <span>Browse ATS Templates</span>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="pt-10 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 text-xs text-burgundy-100/80 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-300" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock size={14} className="text-emerald-300" />
              <span>Strict data privacy & isolation</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-300" />
              <span>Deterministic 28-point audit</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
