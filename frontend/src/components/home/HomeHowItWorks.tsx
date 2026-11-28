"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Mic,
  Video,
  FileText,
  TrendingUp,
  PhoneCall,
} from "lucide-react";

/**
 * HomeHowItWorks — Clean White Editorial Zigzag Feature Showcase
 * Interactive UI cards floating organically over soft Mint & Violet atmospheric orbs.
 */
export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F2FF] border border-[#DDD6FE] text-[#5241AD] text-xs font-semibold mb-3.5">
            <span>Unified Career Workflow</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-[#161B1D] mb-3">
            How Hirevix helps the modern job seeker
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#47545B] leading-[1.6] m-0">
            Connect your resume drafting, ATS auditing, 1-on-1 HR interview practice, and skill roadmap in one focused workspace.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {/* ROW 1: Live 1-on-1 AI HR Interview Simulator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual Left over Soft Mint/Cyan Orb */}
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 rounded-full blur-3xl opacity-50"
                style={{
                  background: "radial-gradient(circle, rgba(45,192,141,0.34), rgba(56,189,248,0.16), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(22,27,29,0.14)] text-left">
                {/* Simulated Live Video HR Header */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EDF1F5]">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#0D855C] shrink-0">
                      <img
                        src="/images/avatars/hr-priya.jpg"
                        alt="AI HR Interviewer Priya"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-[15px] text-[#161B1D]">
                          Priya Nair, Senior HR Lead
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-[10px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0D855C]" />
                          Live 1-on-1
                        </span>
                      </div>
                      <div className="text-xs text-[#68767E]">
                        Behavioral &amp; System Ownership Screening
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold text-[#161B1D] bg-[#F3F5F7] px-2.5 py-1 rounded-lg">
                    <PhoneCall className="w-3.5 h-3.5 text-[#0D855C]" />
                    <span>14:22</span>
                  </div>
                </div>

                {/* Interviewer Prompt Bubble */}
                <div className="mt-4 p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6554C0] mb-1.5">
                    Current HR Follow-Up Prompt
                  </div>
                  <p className="text-[14px] font-medium text-[#161B1D] leading-relaxed m-0">
                    &ldquo;Tell me about a time your engineering proposal faced pushback from product leadership. How did you align stakeholders without delaying release?&rdquo;
                  </p>
                </div>

                {/* Live Voice Rubric Meters */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { label: "STAR Clarity", value: "91%" },
                    { label: "Pacing & Tone", value: "Ideal" },
                    { label: "Confidence", value: "Strong" },
                  ].map((stat) => (
                    <div key={stat.label} className="p-3 rounded-xl bg-[#ECFDF7]/65 border border-[#C6F0DF]">
                      <div className="text-[10.5px] font-semibold text-[#0A6E4B]">{stat.label}</div>
                      <div className="text-[15px] font-bold text-[#161B1D] mt-0.5">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#161B1D] text-white inline-flex items-center justify-center">
                      <Mic className="w-3.5 h-3.5" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F3F5F7] text-[#161B1D] inline-flex items-center justify-center">
                      <Video className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <span className="text-xs text-[#68767E] font-medium">
                    Adaptive follow-ups tuned to your target JD
                  </span>
                </div>
              </div>
            </div>

            {/* Copy Right */}
            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF7] border border-[#B8EED8] text-[#0A6E4B] text-xs font-bold">
                <span>1-on-1 Live AI HR Interviews</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#161B1D]">
                Practice interviews that feel like speaking with a seasoned HR lead
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#47545B] leading-[1.65]">
                Stop rehearsing generic flashcards. Our adaptive HR interviewer reads your actual resume and target job description to ask realistic probing follow-ups on communication, conflict resolution, and role fit.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#161B1D]">
                {[
                  "Structured STAR scoring breakdown right after every response",
                  "Custom difficulty presets from Fresher Screening to Principal Panel",
                  "Transcript memory highlights filler words and vague claims",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D855C] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/interview"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-sm font-bold shadow-xs no-underline transition-colors"
                >
                  <span>Start Mock Interview</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* ROW 2: Live A4 Resume Studio & Smart Sections (Reversed Columns over Violet Orb) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Copy Left */}
            <div className="lg:col-span-6 space-y-5 text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F2FF] border border-[#DDD6FE] text-[#5241AD] text-xs font-bold">
                <span>Precision Document Studio</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#161B1D]">
                Edit typography, spacing, and verified impact bullets side by side
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#47545B] leading-[1.65]">
                Designers and hiring managers judge scannability in six seconds. Toggle single or multi-column layouts, swap recruiter-approved color accents, and export crisp selectable PDFs without fighting margins.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#161B1D]">
                {[
                  "Live A4 paper preview updated with zero page flicker",
                  "One-click cover letter generator matched to your chosen resume theme",
                  "Instant import from existing PDF or DOCX files",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6554C0] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-white hover:bg-[#F3F5F7] text-[#161B1D] border border-[#161B1D]/25 text-sm font-bold no-underline transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#6554C0]" />
                  <span>Open Resume Studio</span>
                </Link>
              </div>
            </div>

            {/* Visual Right over Soft Violet/Pink Orb */}
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-8 w-80 h-80 rounded-full blur-3xl opacity-50"
                style={{
                  background: "radial-gradient(circle, rgba(101,84,192,0.34), rgba(236,72,153,0.14), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(22,27,29,0.14)] text-left space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDF1F5]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#6554C0]">
                      Studio Style Inspector
                    </div>
                    <div className="text-sm font-bold text-[#161B1D]">
                      Executive Accent &amp; Layout
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {["#0D855C", "#6554C0", "#161B1D", "#0284C7"].map((clr, idx) => (
                      <span
                        key={clr}
                        className={`w-5 h-5 rounded-full border-2 ${
                          idx === 1 ? "border-[#161B1D] scale-110" : "border-white shadow-xs"
                        }`}
                        style={{ backgroundColor: clr }}
                      />
                    ))}
                  </div>
                </div>

                {/* Split Mini Editor Simulation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-2.5">
                    <div className="text-[11px] font-bold text-[#161B1D]">Active Sections</div>
                    {[
                      { name: "Professional Summary", status: "Ready" },
                      { name: "Work Experience", status: "4 roles" },
                      { name: "Quantified Outcomes", status: "Verified" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs"
                      >
                        <span className="font-semibold text-[#161B1D]">{row.name}</span>
                        <span className="text-[10.5px] font-bold text-[#0D855C]">{row.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#DDD6FE] shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#161B1D]">Vector Export Spec</span>
                      <span className="px-2 py-0.5 rounded bg-[#F4F2FF] text-[#5241AD] text-[10px] font-bold">
                        A4 PDF
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#47545B] m-0 leading-relaxed">
                      Clean selectable text layers, embedded geometric typography, and zero bitmap blur when zoomed.
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-[11px] font-bold text-[#0D855C]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>100% Machine-Readable PDF</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Career Twin OS & 6-Dimension Readiness */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 left-6 w-72 h-72 rounded-full blur-3xl opacity-45"
                style={{
                  background: "radial-gradient(circle, rgba(45,192,141,0.30), rgba(101,84,192,0.18), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(22,27,29,0.14)] text-left space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#EDF1F5]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#ECFDF7] text-[#0D855C] inline-flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#68767E] uppercase tracking-wider">
                        Career Twin Diagnostic
                      </div>
                      <div className="text-sm font-bold text-[#161B1D]">
                        Target Track: Staff Full-Stack Engineer
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-display font-bold text-[#0D855C]">87 / 100</span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "ATS Resume Match", pct: 94, bar: "bg-[#0D855C]" },
                    { label: "Architecture & Coding Depth", pct: 88, bar: "bg-[#6554C0]" },
                    { label: "HR Communication Clarity", pct: 82, bar: "bg-[#0284C7]" },
                  ].map((dim) => (
                    <div key={dim.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#161B1D]">{dim.label}</span>
                        <span className="text-[#47545B] tabular-nums">{dim.pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F3F5F7] overflow-hidden">
                        <div className={`h-full rounded-full ${dim.bar}`} style={{ width: `${dim.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF7] border border-[#B8EED8] text-[#0A6E4B] text-xs font-bold">
                <span>Career Twin Intelligence</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#161B1D]">
                Pinpoint the exact skill gap separating you from higher-level offers
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#47545B] leading-[1.65]">
                Rather than guessing which courses matter, your Career Twin cross-references real hiring role benchmarks against your resume and completed interviews to build an actionable week-by-week plan.
              </p>
              <div className="pt-2">
                <Link
                  href="/career"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-sm font-bold shadow-xs no-underline transition-colors"
                >
                  <span>Explore Career Twin OS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHowItWorks;
