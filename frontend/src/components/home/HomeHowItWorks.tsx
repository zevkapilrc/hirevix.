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
 * HomeHowItWorks — Royal Lavender Editorial Workflow Walkthrough
 */
export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="bg-hirevix-dotted-soft py-16 sm:py-24 overflow-hidden border-t border-[#EFEBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1FC] border border-[#DDD5F7] text-[#583DB2] text-xs font-semibold mb-3.5">
            <span>Connected Career System</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-[#17132B] mb-3">
            Built to elevate every step from resume draft to offer
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#4B4666] leading-[1.6] m-0">
            Unlike standalone builders, Hirevix connects your live resume, 1-on-1 HR interview rounds, and role readiness radar in sync.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {/* ROW 1: 1-on-1 Live AI HR Interview Room */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 rounded-full blur-3xl opacity-55"
                style={{
                  background: "radial-gradient(circle, rgba(128,100,216,0.34), rgba(99,102,241,0.16), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E6E1F5] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(23,19,43,0.14)] text-left">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EFEBF9]">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#8064D8] shrink-0">
                      <img
                        src="/images/avatars/hr-priya.jpg"
                        alt="AI HR Interviewer Priya"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-[15px] text-[#17132B]">
                          Priya Nair, Senior HR Lead
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                          Live 1-on-1
                        </span>
                      </div>
                      <div className="text-xs text-[#6D678A]">
                        Behavioral &amp; System Ownership Screening
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold text-[#17132B] bg-[#F4F1FC] px-2.5 py-1 rounded-lg">
                    <PhoneCall className="w-3.5 h-3.5 text-[#8064D8]" />
                    <span>14:22</span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-[#FAF9FE] border border-[#E6E1F5]">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#8064D8] mb-1.5">
                    Current HR Follow-Up Prompt
                  </div>
                  <p className="text-[14px] font-medium text-[#17132B] leading-relaxed m-0">
                    &ldquo;Tell me about a time your engineering proposal faced pushback from product leadership. How did you align stakeholders without delaying release?&rdquo;
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { label: "STAR Clarity", value: "91%" },
                    { label: "Pacing & Tone", value: "Ideal" },
                    { label: "Confidence", value: "Strong" },
                  ].map((stat) => (
                    <div key={stat.label} className="p-3 rounded-xl bg-[#F4F1FC]/75 border border-[#DDD5F7]">
                      <div className="text-[10.5px] font-semibold text-[#583DB2]">{stat.label}</div>
                      <div className="text-[15px] font-bold text-[#17132B] mt-0.5">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#17132B] text-white inline-flex items-center justify-center">
                      <Mic className="w-3.5 h-3.5" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F4F1FC] text-[#8064D8] inline-flex items-center justify-center">
                      <Video className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <span className="text-xs text-[#6D678A] font-medium">
                    Adaptive follow-ups tuned to your target JD
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1FC] border border-[#DDD5F7] text-[#583DB2] text-xs font-bold">
                <span>1-on-1 Live AI HR Interviews</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#17132B]">
                Rehearse interviews that adapt just like a seasoned HR partner
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#4B4666] leading-[1.65]">
                Stop memorizing scripted flashcards. Our conversational HR simulator reviews your active resume and target job description to ask realistic follow-up probes and score every STAR answer.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#17132B]">
                {[
                  "Structured STAR breakdown immediately after each turn",
                  "Calibration modes from Junior Screenings to Staff Panel",
                  "Highlights vague statements and missing measurable outcomes",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8064D8] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/interview"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-sm font-bold shadow-[0_6px_18px_rgba(128,100,216,0.28)] no-underline transition-colors"
                >
                  <span>Start Mock Interview</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* ROW 2: Precision A4 Document Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1FC] border border-[#DDD5F7] text-[#583DB2] text-xs font-bold">
                <span>Precision Document Studio</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#17132B]">
                Design crisp A4 typography with real-time ATS feedback
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#4B4666] leading-[1.65]">
                Balance readability in six seconds without breaking recruiter parser rules. Switch column structures, test royal accent themes, and export razor-sharp vector PDFs.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#17132B]">
                {[
                  "Instant live A4 paper preview as you type or import DOCX/PDF",
                  "Matched cover letter studio synced from the same experience JSON",
                  "Zero hidden layout tables or bitmap text compression",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#8064D8] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white hover:bg-[#FAF9FE] text-[#17132B] border border-[#D4CCF0] text-sm font-bold no-underline transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#8064D8]" />
                  <span>Open Resume Studio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-8 w-80 h-80 rounded-full blur-3xl opacity-50"
                style={{
                  background: "radial-gradient(circle, rgba(128,100,216,0.34), rgba(192,132,252,0.16), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E6E1F5] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(23,19,43,0.14)] text-left space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFEBF9]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#8064D8]">
                      Studio Style Inspector
                    </div>
                    <div className="text-sm font-bold text-[#17132B]">
                      Executive Accent &amp; Layout
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {["#8064D8", "#583DB2", "#17132B", "#0284C7"].map((clr, idx) => (
                      <span
                        key={clr}
                        className={`w-5 h-5 rounded-full border-2 ${
                          idx === 0 ? "border-[#17132B] scale-110" : "border-white shadow-xs"
                        }`}
                        style={{ backgroundColor: clr }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#FAF9FE] border border-[#E6E1F5] space-y-2.5">
                    <div className="text-[11px] font-bold text-[#17132B]">Active Sections</div>
                    {[
                      { name: "Executive Summary", status: "Ready" },
                      { name: "Work Experience", status: "4 roles" },
                      { name: "Quantified Outcomes", status: "Verified" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-white border border-[#E6E1F5] text-xs"
                      >
                        <span className="font-semibold text-[#17132B]">{row.name}</span>
                        <span className="text-[10.5px] font-bold text-[#8064D8]">{row.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#DDD5F7] shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#17132B]">Vector Export Spec</span>
                      <span className="px-2 py-0.5 rounded bg-[#F4F1FC] text-[#583DB2] text-[10px] font-bold">
                        A4 PDF
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#4B4666] m-0 leading-relaxed">
                      Clean selectable text streams, crisp typographic rhythm, and zero compression artifacts.
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-[11px] font-bold text-[#059669]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>100% Machine-Readable PDF</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Career Twin OS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 left-6 w-72 h-72 rounded-full blur-3xl opacity-45"
                style={{
                  background: "radial-gradient(circle, rgba(128,100,216,0.32), rgba(99,102,241,0.18), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E6E1F5] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(23,19,43,0.14)] text-left space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#EFEBF9]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#F4F1FC] text-[#8064D8] inline-flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#6D678A] uppercase tracking-wider">
                        Career Twin Diagnostic
                      </div>
                      <div className="text-sm font-bold text-[#17132B]">
                        Target Track: Staff Full-Stack Engineer
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-display font-bold text-[#8064D8]">87 / 100</span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "ATS Resume Match", pct: 94, bar: "bg-[#8064D8]" },
                    { label: "Architecture & Coding Depth", pct: 88, bar: "bg-[#6C4EC7]" },
                    { label: "HR Communication Clarity", pct: 82, bar: "bg-[#059669]" },
                  ].map((dim) => (
                    <div key={dim.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#17132B]">{dim.label}</span>
                        <span className="text-[#4B4666] tabular-nums">{dim.pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F4F1FC] overflow-hidden">
                        <div className={`h-full rounded-full ${dim.bar}`} style={{ width: `${dim.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F1FC] border border-[#DDD5F7] text-[#583DB2] text-xs font-bold">
                <span>Career Twin Intelligence</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#17132B]">
                Pinpoint exact competency gaps before your next promotion loop
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#4B4666] leading-[1.65]">
                Your Career Twin benchmarks your verified resume impact and interview transcripts against industry seniority bands to build a focused weekly action plan.
              </p>
              <div className="pt-2">
                <Link
                  href="/career"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-sm font-bold shadow-[0_6px_18px_rgba(128,100,216,0.28)] no-underline transition-colors"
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
