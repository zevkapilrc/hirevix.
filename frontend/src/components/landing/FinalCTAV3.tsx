"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Upload, Star, Check } from "lucide-react";

export default function FinalCTAV3() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Luxury High-Converting Callout Container */}
        <div className="relative rounded-3xl bg-[#111827] text-white p-8 sm:p-14 lg:p-16 text-center overflow-hidden shadow-2xl border border-white/10">
          
          {/* Ambient Luxury Multi-Color Glows */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#6941F5]/50 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#D97706]/25 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#10B981]/10 rounded-full blur-[90px] pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold backdrop-blur-md">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-amber-400" />
                ))}
              </div>
              <span>Trusted by 450,000+ candidates worldwide</span>
            </div>

            {/* Magnetic Headline */}
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] font-display">
                Ready to land your dream job?{" "}
                <span className="bg-gradient-to-r from-rose-300 via-amber-200 to-emerald-300 bg-clip-text text-transparent">
                  Build your winning resume today.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Join thousands of software engineers, finance leaders, product managers, and clinical specialists who landed 3.4x more recruiter screens with Hirevix.
              </p>
            </div>

            {/* Dual High-Conversion CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/resume-ai"
                className="w-full sm:w-auto px-9 py-4 rounded-xl bg-[#6941F5] hover:bg-[#8B1E3F] text-white text-base font-bold transition-all inline-flex items-center justify-center gap-2.5 shadow-lg shadow-[#6941F5]/10/40 hover:shadow-xl hover:scale-105 cursor-pointer"
              >
                <Sparkles size={17} className="text-amber-300 animate-pulse" />
                <span>Create My Resume - 100% Free</span>
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/resume-ai?tab=audit"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-base font-semibold border border-white/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
              >
                <Upload size={17} className="text-amber-400" />
                <span>Upload & Free ATS Scan</span>
              </Link>
            </div>

            {/* Reassurances */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-400" />
                <span>Instant PDF export preview</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={14} className="text-emerald-400" />
                <span>Workday & Greenhouse certified</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
