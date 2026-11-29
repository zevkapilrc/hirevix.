"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  FileSearch,
  Video,
  Star,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

/**
 * HomeHero — Original Hirevix Royal Lavender (#8064D8) Showcase
 * Pairs crisp editorial typography with a dimensional 3D Triple-Platform Stack:
 * Live A4 Resume Sheet + 28-Point ATS Ring + 1-on-1 Live AI HR Session Badge.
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
          {/* LEFT: Editorial Headline + Purple Primary Action */}
          <div className="lg:col-span-6 max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#E2E8F0] text-[#0F172A] text-xs font-bold mb-5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>AI Career Operating System</span>
            </div>

            <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F172A] text-[38px] sm:text-[50px] lg:text-[56px] leading-[1.06] mb-5">
              Build a career profile{" "}
              <span className="text-[#2563EB]">that wins offers.</span>
            </h1>

            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#475569] mb-7 max-w-lg mx-auto lg:mx-0 font-normal">
              Unite precision A4 resume authoring, 28 deterministic ATS checks, and realistic 1-on-1 AI HR interviews in one connected workspace.
            </p>

            {/* Primary Purple #8064D8 CTA + Clean Neutral Secondary CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <Link
                href="/resume/builder"
                data-testid="hero-primary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-[15px] font-bold shadow-[0_8px_24px_rgba(128,100,216,0.34)] hover:shadow-[0_12px_30px_rgba(128,100,216,0.44)] transition-all duration-150 no-underline"
              >
                <span>Open Resume Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/resume/analyzer"
                data-testid="hero-secondary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-[15px] font-bold border border-[#CBD5E1] shadow-2xs transition-all duration-150 no-underline"
              >
                <FileSearch className="w-4 h-4 text-[#0D9488]" />
                <span>Run 28-Point ATS Scan</span>
              </Link>
            </div>

            {/* Unified SaaS Proof & ATS Compatibility Bar */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2.5 px-3.5 py-2.5 rounded-xl bg-white/85 backdrop-blur-xs border border-[#E2E8F0] shadow-xs text-[12.5px] text-[#475569]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <span
                      key={idx}
                      className="w-4 h-4 rounded-[3px] bg-[#059669] text-white inline-flex items-center justify-center"
                    >
                      <Star className="w-2.5 h-2.5 fill-white" />
                    </span>
                  ))}
                </div>
                <span className="font-bold text-[#0F172A]">28-Point Engine</span>
              </div>

              <span className="hidden sm:inline-block w-px h-4 bg-[#E2E8F0]" aria-hidden="true" />

              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                <span>
                  <strong className="text-[#0F172A]">Zero Fabrication</strong>
                </span>
              </div>

              <span className="hidden xl:inline-block w-px h-4 bg-[#E2E8F0]" aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {["Workday", "Greenhouse", "Lever", "Ashby"].map((ats) => (
                  <span
                    key={ats}
                    className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[10.5px] font-semibold text-[#334155]"
                  >
                    {ats}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Unboxed 3D Triple-Signal Hirevix Workspace Stack */}
          <div className="lg:col-span-6 hero-3d-stage relative py-2 sm:py-4 lg:pl-2 select-none">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-4 right-10 w-3.5 h-3.5 rounded-full bg-[#38BDF8]/45 animate-float-slow"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute bottom-10 left-4 w-3 h-3 rounded-full bg-[#10B981]/35"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-1/2 -left-3 w-2.5 h-2.5 rounded-full bg-[#F59E0B]/45"
            />

            <div className="relative max-w-[540px] mx-auto pt-4 pb-6">
              {/* BACK LAYER: 28-Point Deterministic ATS Inspector Card */}
              <div className="hero-3d-sheet hidden sm:block absolute -left-4 lg:-left-6 top-8 w-[56%] rounded-[16px] bg-white/95 backdrop-blur-sm border border-[#E2E8F0] p-4 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.16)] z-10">
                <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5 mb-3">
                  <span className="text-[11px] font-bold text-[#0F172A] tracking-tight">
                    Career Twin + ATS
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold">
                    Synced
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3.5 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90">
                      <circle cx="24" cy="24" r="19" fill="none" stroke="#E2E8F0" strokeWidth="4.5" />
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        fill="none"
                        stroke="#059669"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray="119.38"
                        strokeDashoffset="9.5"
                      />
                    </svg>
                    <span className="absolute text-[11px] font-bold text-[#0F172A] tabular-nums">
                      94%
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#0F172A]">Parse Readiness</div>
                    <div className="text-[10px] text-[#64748B]">28 / 28 checks verified</div>
                  </div>
                </div>

                <div className="space-y-2 text-[10.5px]">
                  <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#64748B]">
                    Verified Competencies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] font-semibold">
                      React &amp; Next.js
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FFFBEB] text-[#B45309] font-semibold">
                      System Design
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#059669] font-semibold">
                      ATS Safe
                    </span>
                  </div>
                </div>
              </div>

              {/* FRONT LAYER: 3D Angled A4 Resume Sheet */}
              <div className="hero-3d-stage relative sm:ml-auto w-full sm:w-[82%] z-20">
                {/* Floating Overlapping AI HR Interview Pill */}
                <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 -right-2 px-3.5 py-2 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_14px_34px_rgba(15,23,42,0.16)] z-30">
                  <img
                    src="/images/avatars/hr-priya.jpg"
                    alt="AI HR Interviewer Priya"
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#0D9488]"
                  />
                  <div className="text-left">
                    <div className="text-[10.5px] font-bold text-[#0F172A] flex items-center gap-1">
                      <Video className="w-3 h-3 text-[#0D9488]" />
                      <span>1-on-1 AI HR Call</span>
                    </div>
                    <div className="text-[9.5px] text-[#059669] font-semibold">
                      STAR Clarity 94% Verified
                    </div>
                  </div>
                </div>

                {/* Top Floating Target Track Pill */}
                <div className="hidden sm:flex items-center gap-1.5 absolute -right-3 top-6 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[10.5px] font-bold shadow-[0_8px_20px_rgba(15,23,42,0.28)] z-30">
                  <CheckCircle2 className="w-3 h-3 text-[#34D399]" />
                  <span>Target Track: Staff Engineer</span>
                </div>

                {/* Actual Clean A4 Document Preview */}
                <div className="hero-3d-sheet relative rounded-[16px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_28px_70px_-14px_rgba(15,23,42,0.18),0_10px_28px_-8px_rgba(37,99,235,0.10)] text-left">
                  <div className="h-1.5 w-16 rounded-full bg-[#2563EB] mb-3.5" />

                  <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] pb-4 mb-4">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-[19px] sm:text-[21px] text-[#0F172A] tracking-tight m-0">
                        Arjun Mehta
                      </h2>
                      <p className="text-[12px] font-bold text-[#2563EB] mt-0.5 mb-2">
                        Senior Product Engineer | Distributed Systems
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-[#64748B]">
                        <span>arjun.mehta@hirevix.demo</span>
                        <span>Bengaluru</span>
                        <span>github.com/arjunmehta</span>
                      </div>
                    </div>

                    <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full overflow-hidden border-[3px] border-white shadow-[0_6px_18px_rgba(15,23,42,0.14)] shrink-0 bg-[#F8FAFC]">
                      <img
                        src="/images/avatars/candidate-arjun.jpg"
                        alt="Candidate portrait"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 text-[11px] sm:text-[10.5px] leading-[1.45]">
                    <div className="sm:col-span-7 space-y-3">
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#2563EB] border-b border-[#F1F5F9] pb-1 mb-1.5">
                          Executive Summary
                        </div>
                        <p className="text-[#475569] m-0">
                          Senior Full-Stack Engineer with 6+ years architecting low-latency FinTech checkout flows and real-time analytics platforms.
                        </p>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#2563EB] border-b border-[#F1F5F9] pb-1 mb-2">
                          Experience
                        </div>
                        <div className="space-y-2.5">
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-[#0F172A]">Staff Frontend Engineer</span>
                              <span className="text-[9px] text-[#64748B]">2023 Present</span>
                            </div>
                            <div className="text-[10px] font-semibold text-[#0D9488] mb-1">
                              Razorpay Core Checkout
                            </div>
                            <ul className="list-disc pl-3.5 space-y-1 text-[#475569] m-0">
                              <li>Cut checkout p95 latency by 38%, lifting mobile conversion +6.4%.</li>
                              <li>Led design system migration across 14 product squads cleanly.</li>
                            </ul>
                          </div>

                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-[#0F172A]">Senior Software Engineer</span>
                              <span className="text-[9px] text-[#64748B]">2020 2023</span>
                            </div>
                            <div className="text-[10px] font-semibold text-[#0D9488] mb-1">
                              Postman API Runtime
                            </div>
                            <ul className="list-disc pl-3.5 space-y-1 text-[#475569] m-0">
                              <li>Scaled collaborative workspace state sync for 250k active teams.</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-5 space-y-3 pt-3 sm:pt-0 sm:pl-3 border-t sm:border-t-0 sm:border-l border-[#F1F5F9]">
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#059669] border-b border-[#F1F5F9] pb-1 mb-1.5">
                          Verified Impact
                        </div>
                        <div className="space-y-1.5 text-[#475569]">
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                            <span>99.98% uptime over 18M daily requests</span>
                          </div>
                          <div className="flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] mt-1.5 shrink-0" />
                            <span>3x faster onboarding via typed API SDK</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#D97706] border-b border-[#F1F5F9] pb-1 mb-1.5">
                          Skills
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {["TypeScript", "React", "Next.js", "Node.js", "Postgres", "AWS"].map((s) => (
                            <span
                              key={s}
                              className="px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#0F172A] text-[9.5px] font-medium"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] border-b border-[#F1F5F9] pb-1 mb-1.5">
                          Education
                        </div>
                        <div className="font-bold text-[#0F172A] text-[10px]">B.Tech Computer Science</div>
                        <div className="text-[#64748B] text-[9.5px]">NIT Surathkal</div>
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
