"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import CursorSpotlight from "./effects/CursorSpotlight";
import MagneticButton from "./effects/MagneticButton";

export function FinalCtaBandSection() {
  return (
    <CursorSpotlight
      radius={320}
      glowColor="rgba(232, 160, 180, 0.25)"
      className="py-24 sm:py-32 bg-[radial-gradient(ellipse_at_center,_var(--wine-900)_0%,_var(--wine-950)_70%,_var(--dark-base)_100%)] text-white border-b border-[var(--wine-900)] relative overflow-hidden select-none"
    >
      {/* Subtle Grain Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative center glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] rounded-full bg-[var(--wine-500)]/20 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 space-y-8">
        
        {/* Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-[var(--wine-100)] tracking-wide shadow-soft">
          <Sparkles size={12} strokeWidth={1.5} className="text-white" />
          <span>Start Auditing in Under 60 Seconds</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-[-0.035em] leading-[1.08] m-0">
          Your resume is an extension of you. Make it unmistakable.
        </h2>

        {/* Subline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[var(--wine-100)]/85 leading-relaxed font-normal m-0">
          Join thousands of applicants auditing their documents with deterministic engineering precision. Build, audit, and tailor your application free.
        </p>

        {/* Two CTAs: Primary White Pill + Secondary Ghost Pill */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <MagneticButton maxPull={8}>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-white hover:bg-[var(--wine-50)] text-[var(--wine-800)] text-sm font-semibold shadow-soft hover:shadow-hover transition-all duration-200 no-underline min-h-[48px] group"
            >
              <span>Get started with Hirevix</span>
              <ArrowRight size={15} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MagneticButton>

          <MagneticButton maxPull={8}>
            <Link
              href="/templates"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent hover:bg-white/10 border border-white/20 hover:border-white/40 text-white text-sm font-medium transition-all duration-200 no-underline min-h-[48px]"
            >
              <span>Explore ATS templates</span>
            </Link>
          </MagneticButton>
        </div>

        {/* Guarantee Subtext */}
        <div className="pt-6 flex items-center justify-center gap-4 flex-wrap text-xs font-mono text-[var(--wine-200)]/80">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
            AES-256 encrypted
          </span>
          <span>&bull;</span>
          <span>100% OCR single-column guarantee</span>
          <span>&bull;</span>
          <span>No credit card required</span>
        </div>

      </div>
    </CursorSpotlight>
  );
}

export default FinalCtaBandSection;
