"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Mail, CheckCircle2 } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { cn } from "@/lib/utils";

const MANIFESTO_PILLARS = [
  {
    number: "01",
    title: "Evidence over hype",
    body: "We refuse to inflate bullets with fabricated statistics. If you don't know the exact percentage latency reduction, we help you measure or clarify the scope — we never invent numbers out of thin air.",
  },
  {
    number: "02",
    title: "A score is useless without the next step",
    body: "An ATS number (e.g. '74/100') does not get you an interview offer. Hirevix translates diagnosis into a single, executable Next Best Action so you never stare at a report wondering what to fix next.",
  },
  {
    number: "03",
    title: "We never sell your data & privacy first",
    body: "Your resume is your professional identity. We never sell candidate profiles to recruiters, never train open models on your private documents, and provide instant one-click deletion of all your files and account data.",
  },
  {
    number: "04",
    title: "Engineered for Indian student realities",
    body: "Built ground-up with UPI & RuPay billing (₹99/mo, no overseas card blocks), generous Free tiers, campus placement cutoffs (CGPA radar), and realistic tier-1/tier-2 engineering and product hiring benchmarks.",
  },
];

const ROADMAP = [
  { quarter: "Q1 2026", title: "Deterministic 28-Point ATS Parser V3", status: "Shipped", desc: "Simulation for Workday, Greenhouse, Taleo, and Lever tokenizers." },
  { quarter: "Q2 2026", title: "Manuscript Margin Notes & Evidence Guard", status: "Shipped", desc: "Annotated line-by-line editorial feedback with zero-hallucination metric validation." },
  { quarter: "Q3 2026", title: "Campus Placement Mode & T&P Batch Console", status: "In Rollout", desc: "Cohort-wide ATS readiness audits and company cutoff matrices for universities." },
  { quarter: "Q4 2026", title: "Speech-to-Text Interview Arena & Copilot", status: "Active Development", desc: "Real-time voice defense drills challenging candidate project claims." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-16 pb-24 text-left">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-mono font-medium text-[#6941F5] mb-6">
          <span>OUR MANIFESTO · OCTOBER 2026</span>
        </div>

        {/* Serif Headline with Italic Accent */}
        <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-[#17143F] tracking-tight leading-[1.1] mb-10">
          To anyone who has sent a hundred resumes into an{" "}
          <span className="italic font-serif text-[#6941F5]">electronic void.</span>
        </h1>

        {/* Written Letter / Manifesto in Editorial Typography */}
        <div className="space-y-6 text-base sm:text-lg text-[#51607A] leading-relaxed border-l-2 border-[#6941F5]/30 pl-6 sm:pl-8 my-10">
          <p>
            Every year, millions of engineering students and early-career job seekers graduate with genuine technical capability — distributed systems projects, production web apps, competitive code repositories.
          </p>
          <p>
            Then they apply for jobs.
          </p>
          <p>
            They upload their resumes into corporate portals like Workday, Taleo, and Greenhouse. Within six seconds, an automated OCR parser misreads their two-column template, discards their key skills, or drops their application because of an arbitrary formatting flaw. The candidate receives an automated rejection email three weeks later — or silence.
          </p>
          <p>
            To cope, candidates turned to generative AI tools. But AI tools introduced a worse problem: they hallucinated fake metrics. They wrote lines like <em>&quot;Led high-impact initiatives supercharging cloud ROI by 300%&quot;</em> for twenty-year-old interns who had never managed a cloud budget. In technical interviews, interviewers probed those lines, candidates faltered, and trust broke.
          </p>
          <p className="font-medium text-[#17143F]">
            We started Hirevix to restore truth to career preparation.
          </p>
          <p>
            Hirevix is built on a simple premise: <strong>evidence beats hype, and a score is useless without the next action</strong>. We don&apos;t just tell you that your resume scored a 68. We show you the exact four lines that failed the parser, ask you for your real engineering numbers, and provide the one-click fix.
          </p>
        </div>

        {/* Marginalia note */}
        <div className="my-10 p-6 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#6941F5] font-semibold tracking-wider block mb-1">
              FOUNDING COMMITMENT
            </span>
            <p className="font-serif italic text-xl text-[#6941F5] leading-snug">
              &quot;Never invent a number. Never sell a candidate. Always give the next action.&quot;
            </p>
          </div>
          <span className="text-xs font-mono text-[#51607A] shrink-0">Bengaluru & Chennai · 2026</span>
        </div>

        {/* ── 4 Manifesto Commitments ── */}
        <section className="my-16">
          <div className="mb-8">
            <span className="text-[11px] font-mono uppercase text-[#51607A] tracking-wider block mb-1">
              ENGINEERING PILLARS
            </span>
            <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#17143F]">
              How we build every tool in Hirevix
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MANIFESTO_PILLARS.map((p) => (
              <div
                key={p.number}
                className="p-6 rounded-2xl bg-white border border-[#E9E2FF] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#6941F5] uppercase tracking-wider block mb-2">
                    Pillar {p.number}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-[#17143F] mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#51607A] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Public Engineering Roadmap ── */}
        <section className="my-16 p-8 rounded-2xl bg-white border border-[#E9E2FF] shadow-xs">
          <div className="mb-6">
            <span className="text-[11px] font-mono uppercase text-[#51607A] tracking-wider block mb-1">
              PUBLIC DISPATCH
            </span>
            <h2 className="font-display font-medium text-2xl text-[#17143F]">
              What we are shipping
            </h2>
            <p className="text-xs text-[#51607A] mt-1">
              Public milestones for our parser engine, university placement consoles, and interview arena.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ROADMAP.map((m, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-[#6941F5]">{m.quarter}</span>
                  <span
                    className={cn(
                      "text-[10px] font-mono px-2 py-0.5 rounded font-semibold",
                      m.status === "Shipped"
                        ? "bg-[#FFFFFF] text-[#18794E] border border-[#E9E2FF]"
                        : m.status === "In Rollout"
                        ? "bg-[#FFFFFF] text-[#9A6700] border border-[#E9E2FF]"
                        : "bg-white text-[#6941F5] border border-[#E9E2FF]"
                    )}
                  >
                    {m.status}
                  </span>
                </div>
                <h4 className="font-medium text-sm text-[#17143F] mb-1 leading-snug">{m.title}</h4>
                <p className="text-[11px] text-[#51607A] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Direct Dispatch Note ── */}
        <section className="my-12 p-8 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div>
            <h3 className="font-display font-medium text-xl text-[#17143F]">Have a suggestion or an edge case?</h3>
            <p className="text-xs text-[#51607A] mt-1 max-w-md leading-relaxed">
              Our engineering team reads every bug report, parser anomaly, and student feedback note within 24 hours.
            </p>
          </div>
          <a
            href="mailto:founders@hirevix.com"
            className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#0B1D33] text-white text-xs font-semibold transition-all inline-flex items-center gap-2 shrink-0 shadow-xs"
          >
            <Mail className="w-4 h-4" />
            <span>Write to the team</span>
          </a>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}
