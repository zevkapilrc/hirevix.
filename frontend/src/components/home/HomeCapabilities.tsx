"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, Wand2, Target, MessageSquareCode } from "lucide-react";

const AI_FEATURES = [
  {
    id: "bullets",
    icon: Wand2,
    title: "AI Content Generation",
    subtitle: "Transform rough daily notes into sharp STAR-calibrated impact bullets without inventing fake numbers.",
    before: "Worked on the backend billing service and fixed bugs for customers.",
    after: "Re-architected Node.js billing webhook workers with idempotent retry queues, lowering failed invoice retries by 42%.",
    points: [
      "Generate verified achievement suggestions from your real background",
      "Adjust tone cleanly for Principal, Manager, or Individual Contributor tracks",
      "One-click clarity polish right inside the live resume editor",
    ],
    ctaHref: "/resume/builder",
    ctaLabel: "Try AI Resume Writer",
  },
  {
    id: "tailor",
    icon: Target,
    title: "AI Job Tailoring",
    subtitle: "Compare your current draft against any job description and adapt your summary and skills cleanly.",
    before: "Experienced software engineer looking for a backend or full-stack role.",
    after: "Full-Stack Product Engineer with 5+ years scaling TypeScript, Postgres, and AWS event pipelines for high-throughput SaaS.",
    points: [
      "Side-by-side keyword gap visibility without changing factual work history",
      "Approve every proposed diff before applying to your master resume",
      "Export role-specific tailored versions in seconds",
    ],
    ctaHref: "/resume/tailor",
    ctaLabel: "Explore Job Tailoring",
  },
  {
    id: "helix",
    icon: MessageSquareCode,
    title: "Helix AI Career Assistant",
    subtitle: "Context-aware co-pilot connected directly to your ATS reports, roadmap, and interview readiness score.",
    before: "Which roles should I target first with my current resume score?",
    after: "Your backend & API reliability work scores 91% fit for Senior Platform Roles. Adding distributed tracing brings match readiness to 96%.",
    points: [
      "Always grounded in your uploaded resume & workspace telemetry",
      "Prepares targeted 1-on-1 HR interview questions from weak spots",
      "Tracks action items cleanly across Resume, Jobs, and Learning hubs",
    ],
    ctaHref: "/helix",
    ctaLabel: "Open Helix Assistant",
  },
];

/**
 * HomeCapabilities — Enhancv-style Black-to-Violet AI Assistant Band
 * (`linear-gradient(104deg, #0D1014 -> #6D5CE3)`) with crisp left accordion
 * and luminous Mint-Teal gradient showcase card.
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
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#6EE7B7] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by Helix AI</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white mb-3">
            Write a stronger resume with the AI assistant
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/75 leading-[1.6]">
            Draft bullets, tailor to job descriptions, and spot weak framing cleanly with zero guesswork.
          </p>
        </div>

        {/* Crisp Framed SaaS Split Panel (Enhancv Signature White/Teal-Violet Dual Card) */}
        <div className="rounded-[20px] bg-white text-[#161B1D] p-4 sm:p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.55)] grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT: Clean Interactive Selector Accordion */}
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
                        ? "bg-[#FAFBFD] border-[#6554C0]/30 shadow-xs"
                        : "bg-white border-transparent hover:bg-[#FAFBFD]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-[#F4F2FF] text-[#6554C0]"
                            : "bg-[#F3F5F7] text-[#68767E]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-display font-bold text-[15px] text-[#161B1D]">
                        {item.title}
                      </span>
                    </div>

                    {active && (
                      <div className="mt-3 pl-10 space-y-2">
                        <p className="text-[13px] text-[#47545B] leading-relaxed m-0">
                          {item.subtitle}
                        </p>
                        <ul className="space-y-1.5 m-0 p-0 list-none">
                          {item.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-[12.5px] text-[#161B1D]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#0D855C] shrink-0 mt-0.5" />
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
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0D855C] hover:text-[#0A6E4B] no-underline transition-colors"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Luminous Emerald-to-Violet Showcase Panel */}
          <div
            className="lg:col-span-7 rounded-[16px] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #2DC08D 0%, #34D399 28%, #5BB8E8 62%, #6D5CE3 100%)",
            }}
          >
            {/* Subtle White Diff Preview Card floating on top */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 text-[#161B1D] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#6554C0]" />
                <span>Verified AI Diff Preview</span>
              </div>

              {/* Original Line */}
              <div className="rounded-xl bg-white/92 backdrop-blur-md p-4 border border-white shadow-sm text-left">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#68767E] mb-1">
                  Before (Draft Input)
                </div>
                <p className="text-[13px] text-[#47545B] m-0 line-through decoration-[#CBD5E1]">
                  {current.before}
                </p>
              </div>

              {/* Calibrated Line */}
              <div className="rounded-xl bg-white p-4 sm:p-5 border border-white shadow-[0_20px_48px_-12px_rgba(22,27,29,0.28)] text-left">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0D855C]">
                    After (Helix Impact Rewrite)
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-[10px] font-bold">
                    Zero Fabricated Metrics
                  </span>
                </div>
                <p className="text-[14px] font-semibold text-[#161B1D] leading-relaxed m-0">
                  {current.after}
                </p>
              </div>
            </div>

            <div className="pt-5 flex flex-wrap items-center justify-between gap-3 text-white text-xs font-semibold">
              <span>Interactive review before every edit</span>
              <Link
                href="/resume/builder"
                className="px-4 py-2 rounded-lg bg-[#161B1D] hover:bg-black text-white font-bold no-underline transition-colors"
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
