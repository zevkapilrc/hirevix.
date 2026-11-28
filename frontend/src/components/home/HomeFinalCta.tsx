"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

/**
 * HomeFinalCta — Bold Emerald-to-Charcoal Closing Conversion Band
 * Sits directly above the airy light #F3F5F7 footer for stark editorial contrast.
 */
export function HomeFinalCta() {
  return (
    <section id="final-cta" className="relative overflow-hidden bg-enhancv-cta-band py-16 sm:py-20 text-white">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Crisp Floating Proof Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white text-[#161B1D] p-6 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.42)] text-left space-y-4">
              <div className="flex items-center justify-between border-b border-[#EDF1F5] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D855C]">
                  Complete Hiring Stack
                </span>
                <ShieldCheck className="w-4 h-4 text-[#0D855C]" />
              </div>
              <p className="text-[15px] font-semibold text-[#161B1D] leading-relaxed m-0">
                &ldquo;Having my ATS score, job tailoring diff, and 1-on-1 HR interview debrief in a single workspace removed days of application guesswork.&rdquo;
              </p>
              <div className="pt-1 flex items-center gap-3">
                <img
                  src="/images/avatars/candidate-arjun.jpg"
                  alt="Candidate portrait"
                  className="w-9 h-9 rounded-full object-cover object-top border border-[#E2E8F0]"
                />
                <div className="text-xs">
                  <div className="font-bold text-[#161B1D]">Product Engineering Track</div>
                  <div className="text-[#68767E]">28-Point ATS &amp; STAR Verified</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Crisp Headline & High-Contrast Action Pair */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5">
            <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white m-0">
              Your career deserves more than a generic template
            </h2>
            <p className="text-[15.5px] sm:text-[17px] text-white/85 leading-[1.6] max-w-xl mx-auto lg:mx-0 m-0">
              Build an ATS-verified resume in minutes, test your fit against real job specs, and rehearse live HR questions with zero setup friction.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/resume/builder"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[8px] bg-white hover:bg-[#ECFDF7] text-[#0A6E4B] text-[15px] font-bold shadow-[0_10px_28px_rgba(0,0,0,0.22)] no-underline transition-all"
              >
                <span>Build Your Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resume/analyzer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-white/10 hover:bg-white/18 text-white border border-white/25 text-[15px] font-bold no-underline transition-all"
              >
                <CheckCircle2 className="w-4 h-4 text-[#6EE7B7]" />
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
