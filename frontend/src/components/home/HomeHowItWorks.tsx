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
    <section id="how-it-works" className="bg-hirevix-dotted-soft py-16 sm:py-24 overflow-hidden border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold mb-3.5">
            <span>Connected Career System</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-[#0F172A] mb-3">
            Built to elevate every step from resume draft to offer
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#475569] leading-[1.6] m-0">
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
                  background: "radial-gradient(circle, rgba(13,148,136,0.24), rgba(56,189,248,0.14), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.12)] text-left">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F1F5F9]">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#0D9488] shrink-0">
                      <img
                        src="/images/avatars/hr-priya.jpg"
                        alt="AI HR Interviewer Priya"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-[15px] text-[#0F172A]">
                          Priya Nair, Senior HR Lead
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                          Live 1-on-1
                        </span>
                      </div>
                      <div className="text-xs text-[#64748B]">
                        Behavioral &amp; System Ownership Screening
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold text-[#0F172A] bg-[#F0FDFA] px-2.5 py-1 rounded-lg border border-[#99F6E4]">
                    <PhoneCall className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>14:22</span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#0D9488] mb-1.5">
                    Current HR Follow-Up Prompt
                  </div>
                  <p className="text-[14px] font-medium text-[#0F172A] leading-relaxed m-0">
                    &ldquo;Tell me about a time your engineering proposal faced pushback from product leadership. How did you align stakeholders without delaying release?&rdquo;
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { label: "STAR Clarity", value: "91%", tone: "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]" },
                    { label: "Pacing & Tone", value: "Ideal", tone: "bg-[#EFF6FF] border-[#BFDBFE] text-[#1E3A8A]" },
                    { label: "Confidence", value: "Strong", tone: "bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]" },
                  ].map((stat) => (
                    <div key={stat.label} className={`p-3 rounded-xl border ${stat.tone}`}>
                      <div className="text-[10.5px] font-semibold opacity-85">{stat.label}</div>
                      <div className="text-[15px] font-bold text-[#0F172A] mt-0.5">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-[#0F172A] text-white inline-flex items-center justify-center">
                      <Mic className="w-3.5 h-3.5" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4] inline-flex items-center justify-center">
                      <Video className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <span className="text-xs text-[#64748B] font-medium">
                    Adaptive follow-ups tuned to your target JD
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                <span>1-on-1 Live AI HR Interviews</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#0F172A]">
                Rehearse interviews that adapt just like a seasoned HR partner
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.65]">
                Stop memorizing scripted flashcards. Our conversational HR simulator reviews your active resume and target job description to ask realistic follow-up probes and score every STAR answer.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#0F172A]">
                {[
                  "Structured STAR breakdown immediately after each turn",
                  "Calibration modes from Junior Screenings to Staff Panel",
                  "Highlights vague statements and missing measurable outcomes",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-bold">
                <span>Precision Document Studio</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#0F172A]">
                Design crisp A4 typography with real-time ATS feedback
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.65]">
                Balance readability in six seconds without breaking recruiter parser rules. Switch column structures, test curated accent themes, and export razor-sharp vector PDFs.
              </p>
              <ul className="space-y-2.5 p-0 m-0 list-none text-[14.5px] text-[#0F172A]">
                {[
                  "Instant live A4 paper preview as you type or import DOCX/PDF",
                  "Matched cover letter studio synced from the same experience JSON",
                  "Zero hidden layout tables or bitmap text compression",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/resume/builder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-sm font-bold no-underline transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  <span>Open Resume Studio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-8 w-80 h-80 rounded-full blur-3xl opacity-50"
                style={{
                  background: "radial-gradient(circle, rgba(37,99,235,0.22), rgba(56,189,248,0.14), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.12)] text-left space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      Studio Style Inspector
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      Executive Accent &amp; Layout
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {["#2563EB", "#0D9488", "#0F172A", "#D97706"].map((clr, idx) => (
                      <span
                        key={clr}
                        className={`w-5 h-5 rounded-full border-2 ${
                          idx === 0 ? "border-[#0F172A] scale-110" : "border-white shadow-xs"
                        }`}
                        style={{ backgroundColor: clr }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                    <div className="text-[11px] font-bold text-[#0F172A]">Active Sections</div>
                    {[
                      { name: "Executive Summary", status: "Ready", tone: "text-[#059669]" },
                      { name: "Work Experience", status: "4 roles", tone: "text-[#2563EB]" },
                      { name: "Quantified Outcomes", status: "Verified", tone: "text-[#D97706]" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs"
                      >
                        <span className="font-semibold text-[#0F172A]">{row.name}</span>
                        <span className={`text-[10.5px] font-bold ${row.tone}`}>{row.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">Vector Export Spec</span>
                      <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] text-[10px] font-bold">
                        A4 PDF
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#475569] m-0 leading-relaxed">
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
                  background: "radial-gradient(circle, rgba(245,158,11,0.22), rgba(16,185,129,0.14), transparent 72%)",
                }}
              />
              <div className="relative rounded-[20px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.12)] text-left space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] inline-flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                        Career Twin Diagnostic
                      </div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        Target Track: Staff Full-Stack Engineer
                      </div>
                    </div>
                  </div>
                  <span className="text-base font-display font-bold text-[#0F172A]">87 / 100</span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "ATS Resume Match", pct: 94, bar: "bg-[#2563EB]" },
                    { label: "Architecture & Coding Depth", pct: 88, bar: "bg-[#0D9488]" },
                    { label: "HR Communication Clarity", pct: 82, bar: "bg-[#D97706]" },
                  ].map((dim) => (
                    <div key={dim.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#0F172A]">{dim.label}</span>
                        <span className="text-[#475569] tabular-nums">{dim.pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                        <div className={`h-full rounded-full ${dim.bar}`} style={{ width: `${dim.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-xs font-bold">
                <span>Career Twin Intelligence</span>
              </div>
              <h3 className="font-display font-bold tracking-[-0.02em] text-[26px] sm:text-[34px] leading-[1.16] text-[#0F172A]">
                Pinpoint exact competency gaps before your next promotion loop
              </h3>
              <p className="text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.65]">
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
