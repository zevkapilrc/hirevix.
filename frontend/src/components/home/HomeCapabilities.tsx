"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, Wand2, Target, MessageSquareCode } from "lucide-react";

const AI_FEATURES = [
  {
    id: "bullets",
    icon: Wand2,
    title: "Helix Bullet Calibrator",
    subtitle: "Convert raw engineering or business notes into crisp impact bullets grounded strictly in your real background.",
    before: "Worked on the backend billing service and fixed bugs for customers.",
    after: "Re-architected Node.js billing webhook workers with idempotent retry queues, lowering failed invoice retries by 42%.",
    points: [
      "Strict zero-hallucination guardrails on dates, metrics, and employers",
      "Calibrate tone cleanly for Individual Contributor, Lead, or Director roles",
      "Side-by-side approval diff before applying edits",
    ],
    ctaHref: "/resume/builder",
    ctaLabel: "Try Bullet Calibrator",
  },
  {
    id: "tailor",
    icon: Target,
    title: "Precision Job Tailoring",
    subtitle: "Inspect exact keyword gaps between your draft and any target job spec and adapt your framing cleanly.",
    before: "Experienced software engineer looking for a backend or full-stack role.",
    after: "Full-Stack Product Engineer with 5+ years scaling TypeScript, Postgres, and AWS event pipelines for high-throughput SaaS.",
    points: [
      "Deterministic missing skill highlighting tied directly to the JD",
      "Keep master resume intact with per-application tailored snapshots",
      "Instant A4 PDF re-export after approving diffs",
    ],
    ctaHref: "/resume/tailor",
    ctaLabel: "Open Job Tailoring",
  },
  {
    id: "helix",
    icon: MessageSquareCode,
    title: "Helix AI Career Co-Pilot",
    subtitle: "Grounded workspace assistant aware of your ATS report scores, role targets, and interview mock history.",
    before: "Which roles should I target first with my current resume score?",
    after: "Your backend & API reliability work scores 91% fit for Senior Platform Roles. Adding distributed tracing brings match readiness to 96%.",
    points: [
      "Context-aware guidance linked across Resume, Career Twin, and Jobs",
      "Prepares targeted follow-up drills for weak STAR areas",
      "Available globally from the Ask Helix dock",
    ],
    ctaHref: "/helix",
    ctaLabel: "Launch Helix Workspace",
  },
];

/**
 * HomeCapabilities — Royal Lavender AI Intelligence Band (#130F26 -> #8064D8)
 */
export function HomeCapabilities() {
  const [selectedId, setSelectedId] = useState("bullets");
  const current = AI_FEATURES.find((f) => f.id === selectedId) || AI_FEATURES[0];

  return (
    <section
      id="ai-assistant"
      className="relative overflow-hidden bg-enhancv-ai-gradient py-16 sm:py-24 text-white"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#D4CCF0] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#9B82E6]" />
            <span>Powered by Helix Intelligence</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white mb-3">
            Context-aware AI built for factual career precision
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/75 leading-[1.6]">
            Rewrite bullets, align keywords to real JDs, and resolve ATS weak spots with approve-first clarity.
          </p>
        </div>

        <div className="rounded-[20px] bg-white text-[#17132B] p-4 sm:p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.55)] grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-2 py-2">
            <div className="space-y-2">
              {AI_FEATURES.map((item) => {
                const Icon = item.icon;
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left rounded-xl p-4 transition-all cursor-pointer border ${
                      active
                        ? "bg-[#FAF9FE] border-[#8064D8]/35 shadow-xs"
                        : "bg-white border-transparent hover:bg-[#FAF9FE]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-[#F4F1FC] text-[#8064D8]"
                            : "bg-[#F4F1FC]/60 text-[#6D678A]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-display font-bold text-[15px] text-[#17132B]">
                        {item.title}
                      </span>
                    </div>

                    {active && (
                      <div className="mt-3 pl-10 space-y-2">
                        <p className="text-[13px] text-[#4B4666] leading-relaxed m-0">
                          {item.subtitle}
                        </p>
                        <ul className="space-y-1.5 m-0 p-0 list-none">
                          {item.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-[12.5px] text-[#17132B]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#8064D8] shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 pl-4">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#6C4EC7] hover:text-[#583DB2] no-underline transition-colors"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-7 rounded-[16px] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #8064D8 0%, #6346C4 48%, #2E1F6B 100%)",
            }}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 text-[#17132B] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#8064D8]" />
                <span>Verified AI Diff Preview</span>
              </div>

              <div className="rounded-xl bg-white/92 backdrop-blur-md p-4 border border-white shadow-sm text-left">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6D678A] mb-1">
                  Before (Draft Input)
                </div>
                <p className="text-[13px] text-[#4B4666] m-0 line-through decoration-[#D4CCF0]">
                  {current.before}
                </p>
              </div>

              <div className="rounded-xl bg-white p-4 sm:p-5 border border-white shadow-[0_20px_48px_-12px_rgba(23,19,43,0.34)] text-left">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8064D8]">
                    After (Helix Impact Rewrite)
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-bold">
                    Zero Fabricated Metrics
                  </span>
                </div>
                <p className="text-[14px] font-semibold text-[#17132B] leading-relaxed m-0">
                  {current.after}
                </p>
              </div>
            </div>

            <div className="pt-5 flex flex-wrap items-center justify-between gap-3 text-white text-xs font-semibold">
              <span>Interactive review before every change</span>
              <Link
                href="/resume/builder"
                className="px-4 py-2 rounded-lg bg-[#17132B] hover:bg-black text-white font-bold no-underline transition-colors"
              >
                Open in Resume Studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeCapabilities;
