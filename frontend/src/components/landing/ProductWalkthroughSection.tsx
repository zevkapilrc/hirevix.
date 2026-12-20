"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Compass,
  Mic,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Cpu,
} from "lucide-react";

export default function ProductWalkthroughSection() {
  return (
    <section id="walkthrough" className="py-20 sm:py-28 bg-[#FFFFFF] space-y-24 sm:space-y-32">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Walkthrough Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <span>Core Product Walkthrough</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#28252D]">
            A complete career toolkit. Zero guesswork.
          </h2>
          <p className="text-base text-[#7E778B] leading-relaxed">
            Every feature in Hirevix. is designed around verifiable evidence and actionable recruiter feedback - taking you from first draft to final offer.
          </p>
        </div>

        {/* ── 1. Resume Forge (Image-Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FC] text-[#28252D]">
              Resume Forge
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28252D] leading-tight">
              Format a recruiter-ready resume without layout bugs.
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Never worry about multi-column table traps or corrupted PDF text again. Resume Forge formats your bullets into clean, ATS-tested hierarchies with single-page density guarantees.
            </p>
            <div className="pt-2">
              <Link
                href="/resume-ai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#28252D] hover:text-[#28252D] no-underline group"
              >
                <span>Try Resume Forge</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Visual Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] text-xs">
                <span className="font-semibold text-[#28252D]">Executive Clean Template</span>
                <span className="font-mono text-[#166534] bg-[#DCFCE7] px-2 py-0.5 rounded text-[11px]">
                  100% ATS Readability
                </span>
              </div>
              <div className="bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] p-4 space-y-3 font-sans">
                <div className="border-b border-[#F3F4F6] pb-2">
                  <div className="text-sm font-bold text-[#28252D]">Marcus Vance</div>
                  <div className="text-[11px] text-[#7E778B]">marcus.vance@example.com · San Francisco, CA · github.com/marcusv</div>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="font-semibold text-[#374151] uppercase tracking-wider text-[10px]">Work Experience</div>
                  <div className="p-2.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#374151] leading-relaxed">
                    ● Re-engineered core transaction router with Go and gRPC, reducing p99 latency from 180ms to 22ms for 8.5M daily active users.
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#7E778B] font-mono pt-1">
                <span>Layout: Single Column</span>
                <span>Font: 10.5pt Inter</span>
                <span>Margins: 0.75 in</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. 28-Point ATS Engine (Image-Left) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-20 sm:pt-28">
          {/* Visual Mockup */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                <div>
                  <span className="text-xs font-semibold text-[#28252D]">Pillar Calibration Report</span>
                  <p className="text-[11px] text-[#7E778B]">Evaluated across 28 deterministic ATS parameters</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-[#28252D] font-mono">94/100</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#16A34A]" />
                    <span className="font-medium text-[#28252D]">Layout &amp; Parser Compliance</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#166534] font-semibold">20 / 20 pts</span>
                </div>

                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#16A34A]" />
                    <span className="font-medium text-[#28252D]">STAR Bullet Impact Quantification</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#166534] font-semibold">23 / 25 pts</span>
                </div>

                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#16A34A]" />
                    <span className="font-medium text-[#28252D]">Role Keyword Alignment</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#166534] font-semibold">19 / 20 pts</span>
                </div>

                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#FED7AA] bg-[#FFF7ED] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={14} className="text-[#C2410C]" />
                    <span className="font-medium text-[#9A3412]">Explicit Date Formatting Standard</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#C2410C] font-semibold">14 / 17 pts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 text-left order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FC] text-[#28252D]">
              ATS Engine
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28252D] leading-tight">
              Deterministic math. Not arbitrary AI guesswork.
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Run your resume against the exact parsing rules used by Workday, Taleo, and Greenhouse before submitting. Every check provides a mathematical score and exact remediation steps.
            </p>
            <div className="pt-2">
              <Link
                href="/resume-ai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#28252D] hover:text-[#28252D] no-underline group"
              >
                <span>Inspect All 28 Checks</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── 3. Career Radar (Image-Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-20 sm:pt-28">
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FC] text-[#28252D]">
              Career Radar
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28252D] leading-tight">
              Map the exact skills required for your next promotion.
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Visualize the skill and experience gap between your current background and target seniority roles. Uncover verified learning projects and real market compensation bands.
            </p>
            <div className="pt-2">
              <Link
                href="/career-path"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#28252D] hover:text-[#28252D] no-underline group"
              >
                <span>Explore Career Radar</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Visual Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] text-xs">
                <span className="font-semibold text-[#28252D]">Target Trajectory: Staff Systems Engineer</span>
                <span className="font-mono text-[#28252D] font-semibold">$185k - $230k Base</span>
              </div>

              {/* Trajectory Milestones */}
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#28252D]">Skill Match: 84% Ready</span>
                    <span className="text-[11px] text-[#166534] font-mono">2 Critical Gaps Left</span>
                  </div>
                  <div className="w-full bg-[#F3F4F6] rounded-full h-2">
                    <div className="bg-[#5F4A8B] h-2 rounded-full w-[84%]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                    <div className="text-[10px] uppercase font-mono text-[#7E778B]">Verified In Resume</div>
                    <div className="font-semibold text-[#15803D]">● Distributed Kafka</div>
                    <div className="font-semibold text-[#15803D]">● High-Scale PostgreSQL</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#FFFFFF] border border-[#FED7AA] bg-[#FFF7ED] space-y-1">
                    <div className="text-[10px] uppercase font-mono text-[#9A3412]">Gap To Bridge</div>
                    <div className="font-semibold text-[#C2410C]">● Multi-region Sharding</div>
                    <div className="font-semibold text-[#C2410C]">● CapEx Infrastructure Planning</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4. Interview Arena (Image-Left) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-20 sm:pt-28">
          {/* Visual Mockup */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] text-xs">
                <span className="font-semibold text-[#28252D]">Simulation: Staff System Design Loop</span>
                <span className="font-mono text-[#166534] bg-[#DCFCE7] px-2 py-0.5 rounded text-[11px]">
                  Turn 4 of 6
                </span>
              </div>

              {/* AI Interlocutor Question */}
              <div className="p-3.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
                <div className="text-[11px] font-semibold text-[#28252D] uppercase tracking-wider">
                  AI Hiring Manager
                </div>
                <p className="text-xs text-[#1F2937] leading-relaxed">
                  &ldquo;You mentioned using a single Redis instance for cache invalidation. How does your design handle a partition where 30% of read replicas receive stale state during peak traffic?&rdquo;
                </p>
              </div>

              {/* Feedback Rubric Pill */}
              <div className="p-3 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#16A34A]" />
                  <span className="font-medium text-[#166534]">STAR Rubric Evaluation: Strong Trade-off Defense</span>
                </div>
                <span className="font-mono font-semibold text-[#166534]">Grade: A</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 text-left order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FC] text-[#28252D]">
              Interview Arena
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28252D] leading-tight">
              Rehearse with an AI recruiter that challenges your trade-offs.
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Practice behavioral, system design, and role-specific hiring loops with an adaptive AI coach that evaluates your answers, challenges weak assumptions, and grades rubric rubrics.
            </p>
            <div className="pt-2">
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#28252D] hover:text-[#28252D] no-underline group"
              >
                <span>Enter Interview Arena</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── 5. Helix AI Copilot (Image-Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-20 sm:pt-28">
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F4F7FC] text-[#28252D]">
              Helix AI Copilot
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28252D] leading-tight">
              An intelligent career advisor strictly grounded in your facts.
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Ask questions, tailor applications to specific job descriptions, and extract verifiable talking points without hallucinations. Helix cites the exact resume lines it uses.
            </p>
            <div className="pt-2">
              <Link
                href="/resume-ai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#28252D] hover:text-[#28252D] no-underline group"
              >
                <span>Explore Helix Copilot</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Visual Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 sm:p-6 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] text-xs">
                <span className="font-semibold text-[#28252D]">Helix Grounded Query</span>
                <span className="font-mono text-[#7E778B]">Grounding: 100% Verifiable</span>
              </div>

              <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-xs">
                <span className="text-[10px] font-mono uppercase text-[#7E778B]">Candidate Prompt</span>
                <p className="text-[#28252D] font-medium">
                  &ldquo;Extract my strongest metrics demonstrating latency reduction for a Senior Backend role.&rdquo;
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F4F7FC] border border-[#E6ECF7] space-y-2 text-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#28252D]">
                  <Sparkles size={13} />
                  <span>Helix Grounded Citations</span>
                </div>
                <div className="text-[#374151] space-y-1 text-[11px] leading-relaxed">
                  <p>1. Reduced p99 tail latency by 42% across 14M events/min (Stripe, Page 1)</p>
                  <p>2. Cut transaction router response from 180ms to 22ms via gRPC (Uber, Page 2)</p>
                </div>
                <div className="text-[10px] font-mono text-[#28252D] pt-1">
                  ✓ Verified: Zero fabricated claims or ungrounded statistics.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
