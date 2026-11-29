"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

/**
 * HomeFinalCta — Royal Lavender to Midnight Indigo Conversion Band
 */
export function HomeFinalCta() {
  return (
    <section id="final-cta" className="relative overflow-hidden bg-enhancv-cta-band py-16 sm:py-20 text-white">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-[#0F172A] overflow-hidden shadow-[0_24px_60px_-14px_rgba(0,0,0,0.42)] text-left border border-white/15">
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#E2E8F0]">
                <img
                  src="/images/home/executive-coach.jpg"
                  alt="Senior career advisor reviewing candidate preparation notes at a studio desk"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] text-[11px] font-bold shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                    <span>28-Point ATS &amp; STAR Verified</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#0F172A]/80 backdrop-blur-xs text-white text-[10.5px] font-semibold">
                    Zero Fabrication
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-3.5">
                <p className="text-[14.5px] font-semibold text-[#0F172A] leading-relaxed m-0">
                  &ldquo;Seeing my exact ATS gaps, tailoring bullets with factual guardrails, and rehearsing with an adaptive HR lead changed how confidently I apply.&rdquo;
                </p>
                <div className="pt-1 flex items-center gap-3 border-t border-[#F1F5F9]">
                  <img
                    src="/images/avatars/candidate-arjun.jpg"
                    alt="Candidate portrait"
                    className="w-9 h-9 rounded-full object-cover object-top border border-[#E2E8F0]"
                  />
                  <div className="text-xs">
                    <div className="font-bold text-[#0F172A]">Engineering &amp; Product Track</div>
                    <div className="text-[#64748B]">Resume Studio + Live HR Simulator</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white m-0">
              Your next career move deserves intelligence, not guesswork
            </h2>
            <p className="text-[15.5px] sm:text-[17px] text-white/85 leading-[1.6] max-w-xl mx-auto lg:mx-0 m-0">
              Author an ATS-verified resume in minutes, validate JD fit transparently, and walk into your HR conversation prepared.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/resume/builder"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-[15px] font-bold shadow-[0_10px_28px_rgba(128,100,216,0.38)] no-underline transition-all"
              >
                <span>Open Resume Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resume/analyzer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-white/10 hover:bg-white/18 text-white border border-white/25 text-[15px] font-bold no-underline transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                <span>Free ATS Score Check</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeFinalCta;
