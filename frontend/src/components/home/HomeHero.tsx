"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Star,
  FileSearch,
  Briefcase,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

/**
 * HomeHero — Atmospheric Mint-Cyan-Violet watercolor mesh with unboxed
 * 3D isometric stacked resume mockup & live ATS telemetry card.
 */
export function HomeHero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <HomeHeroBackdrop mode="mesh" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Editorial Headline + Clear Dual CTAs + Grounded Trust Proof */}
          <div className="lg:col-span-6 max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF7] border border-[#B8EED8] text-[#0A6E4B] text-xs font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#0D855C]" />
              <span>AI Career Operating System</span>
            </div>

            <h1 className="font-display font-bold tracking-[-0.03em] text-[#161B1D] text-[38px] sm:text-[50px] lg:text-[56px] leading-[1.06] mb-5">
              Land more interviews with Hirevix&apos;s{" "}
              <span className="text-[#6554C0]">Resume Builder</span>
            </h1>

            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#47545B] mb-7 max-w-lg mx-auto lg:mx-0 font-normal">
              Build a crisp, recruiter-ready resume with 28 deterministic ATS checks,
              one-click job tailoring, and live 1-on-1 AI HR mock interviews.
            </p>

            {/* Primary Mint Emerald + Crisp Outlined Charcoal CTA Pair */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <Link
                href="/resume/builder"
                data-testid="hero-primary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-[15px] font-bold shadow-[0_6px_22px_rgba(13,133,92,0.28)] hover:shadow-[0_10px_28px_rgba(13,133,92,0.36)] transition-all duration-150 no-underline"
              >
                <span>Build Your Resume</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/resume/analyzer"
                data-testid="hero-secondary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-white hover:bg-[#F3F5F7] text-[#161B1D] text-[15px] font-bold border border-[#161B1D]/25 shadow-2xs transition-all duration-150 no-underline"
              >
                <FileSearch className="w-4 h-4 text-[#6554C0]" />
                <span>Get Your Resume Score</span>
              </Link>
            </div>

            {/* Grounded Trust Strip (Zero Fake Testimonials) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2 text-[13px] text-[#47545B]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <span
                      key={idx}
                      className="w-5 h-5 rounded-[3px] bg-[#0D855C] text-white inline-flex items-center justify-center"
                    >
                      <Star className="w-3 h-3 fill-white" />
                    </span>
                  ))}
                </div>
                <span className="font-bold text-[#161B1D]">28-Point ATS Check</span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D855C]" />
                <span>
                  <strong className="text-[#161B1D]">Zero AI Hallucinations</strong> verified claims
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Unboxed Floating 3D Perspective Dual-Layer Resume Composition */}
          <div className="lg:col-span-6 hero-3d-stage relative py-2 sm:py-4 lg:pl-2 select-none">
            {/* Ambient floating micro dots (signature Enhancv touch) */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-4 right-10 w-3.5 h-3.5 rounded-full bg-[#2DC08D]/40 animate-float-slow"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute bottom-10 left-4 w-3 h-3 rounded-full bg-[#6554C0]/30"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-1/2 -left-3 w-2.5 h-2.5 rounded-full bg-[#38BDF8]/45"
            />

            <div className="relative max-w-[540px] mx-auto pt-4 pb-2 sm:pb-6">
              {/* BACK LAYER: ATS Check + Job Tailoring Telemetry Sheet */}
              <div
                className="hero-3d-sheet hidden sm:block absolute -left-4 lg:-left-6 top-6 w-[58%] rounded-[14px] bg-white/95 backdrop-blur-sm border border-[#E2E8F0] p-4 shadow-[0_24px_60px_-14px_rgba(22,27,29,0.16)] z-10"
              >
                <div className="flex items-center justify-between border-b border-[#EDF1F5] pb-2.5 mb-3">
                  <span className="text-[11px] font-bold text-[#161B1D] tracking-tight">
                    ATS Diagnostics
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-[10px] font-bold">
                    Passed
                  </span>
                </div>

                {/* Mini semi-ring ATS Score */}
                <div className="flex items-center gap-3 mb-3.5 p-2.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="4.5"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="#0D855C"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray="119.38"
                        strokeDashoffset="9.5"
                      />
                    </svg>
                    <span className="absolute text-[11px] font-bold text-[#161B1D] tabular-nums">
                      92%
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#161B1D]">Parse Rate Ready</div>
                    <div className="text-[10px] text-[#68767E]">28 of 28 checks audited</div>
                  </div>
                </div>

                <div className="space-y-2 text-[10.5px]">
                  <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#68767E]">
                    Tailored Skills Match
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#ECFDF7] text-[#0A6E4B] font-semibold">
                      React &amp; Next.js
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#ECFDF7] text-[#0A6E4B] font-semibold">
                      System Design
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#F4F2FF] text-[#5241AD] font-semibold">
                      CI/CD Telemetry
                    </span>
                  </div>
                  <div className="pt-1.5 space-y-1 text-[#47545B]">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D855C] shrink-0" />
                      <span>Quantified latency &amp; conversion impact</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D855C] shrink-0" />
                      <span>Single-column clean PDF reading order</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FRONT LAYER: 3D Angled Crisp A4 Resume Sheet with Portrait Headshot */}
              <div className="hero-3d-stage relative sm:ml-auto w-full sm:w-[82%] z-20">
                {/* Overlapping Floating Target Application Pills (Enhancv visual signature) */}
                <div className="hidden sm:flex flex-col items-end gap-1.5 absolute -right-3 top-6 z-30">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] text-[#4C1D95] text-[10.5px] font-bold shadow-[0_6px_16px_rgba(101,84,192,0.18)]">
                    <Briefcase className="w-3 h-3 text-[#6554C0]" />
                    <span>Application at CloudScale</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D1FAE5] border border-[#A7F3D0] text-[#064E3B] text-[10.5px] font-bold shadow-[0_6px_16px_rgba(13,133,92,0.16)] -mr-2">
                    <CheckCircle2 className="w-3 h-3 text-[#0D855C]" />
                    <span>ATS Score 94% Verified</span>
                  </div>
                </div>

                {/* Actual Clean White Resume Sheet */}
                <div className="hero-3d-sheet relative rounded-[14px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_28px_70px_-14px_rgba(22,27,29,0.22),0_10px_28px_-8px_rgba(101,84,192,0.16)] text-left">
                  {/* Top Resume Identity Row with Circular Portrait Avatar */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#EDF1F5] pb-4 mb-4">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-[19px] sm:text-[21px] text-[#161B1D] tracking-tight m-0">
                        Arjun Mehta
                      </h2>
                      <p className="text-[12px] font-semibold text-[#6554C0] mt-0.5 mb-2">
                        Senior Product Engineer | Distributed Web Apps
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#68767E]">
                        <span>arjun.mehta@hirevix.demo</span>
                        <span>Bengaluru / Remote</span>
                        <span>linkedin.com/in/arjunmehta</span>
                      </div>
                    </div>

                    <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full overflow-hidden border-[3px] border-white shadow-[0_6px_18px_rgba(22,27,29,0.16)] shrink-0 bg-[#F3F5F7]">
                      <img
                        src="/images/avatars/candidate-arjun.jpg"
                        alt="Candidate portrait"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Two-Column Crisp Resume Document Body */}
                  <div className="grid grid-cols-12 gap-4 text-[10.5px] leading-[1.45]">
                    {/* Main Experience Column */}
                    <div className="col-span-7 space-y-3">
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#161B1D] border-b border-[#161B1D]/15 pb-1 mb-1.5">
                          Summary
                        </div>
                        <p className="text-[#47545B] m-0">
                          Senior Full-Stack Engineer with 6+ years architecting low-latency FinTech checkout flows and real-time analytics surfaces.
                        </p>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#161B1D] border-b border-[#161B1D]/15 pb-1 mb-2">
                          Experience
                        </div>

                        <div className="space-y-2.5">
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-[#161B1D]">Staff Frontend Engineer</span>
                              <span className="text-[9px] text-[#68767E]">2023 Present</span>
                            </div>
                            <div className="text-[10px] font-semibold text-[#0D855C] mb-1">
                              Razorpay Core Checkout
                            </div>
                            <ul className="list-disc pl-3.5 space-y-1 text-[#47545B] m-0">
                              <li>Cut checkout p95 latency by 38%, lifting mobile conversion +6.4%.</li>
                              <li>Led design system migration across 14 product squads cleanly.</li>
                            </ul>
                          </div>

                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-[#161B1D]">Senior Software Engineer</span>
                              <span className="text-[9px] text-[#68767E]">2020 2023</span>
                            </div>
                            <div className="text-[10px] font-semibold text-[#0D855C] mb-1">
                              Postman API Runtime
                            </div>
                            <ul className="list-disc pl-3.5 space-y-1 text-[#47545B] m-0">
                              <li>Scaled collaborative workspace state sync for 250k active teams.</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Accent Column */}
                    <div className="col-span-5 space-y-3 pl-3 border-l border-[#EDF1F5]">
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#161B1D] border-b border-[#161B1D]/15 pb-1 mb-1.5">
                          Key Achievements
                        </div>
                        <div className="space-y-1.5 text-[#47545B]">
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0D855C] mt-1.5 shrink-0" />
                            <span>99.98% uptime over 18M daily requests</span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6554C0] mt-1.5 shrink-0" />
                            <span>3x faster onboarding with typed API SDK</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#161B1D] border-b border-[#161B1D]/15 pb-1 mb-1.5">
                          Skills
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS"].map((s) => (
                            <span
                              key={s}
                              className="px-1.5 py-0.5 rounded bg-[#F3F5F7] text-[#161B1D] text-[9.5px] font-medium"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#161B1D] border-b border-[#161B1D]/15 pb-1 mb-1.5">
                          Education
                        </div>
                        <div className="font-bold text-[#161B1D] text-[10px]">B.Tech Computer Science</div>
                        <div className="text-[#68767E] text-[9.5px]">NIT Surathkal</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
