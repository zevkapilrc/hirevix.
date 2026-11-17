"use client";

import React from "react";
import Link from "next/link";
import { UploadCloud, ShieldCheck, FileEdit, Send, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { DataFlowBeam } from "@/src/components/signals";

const STEPS = [
  {
    number: "01",
    title: "Upload & Extract Vector Geometry",
    description: "Drop your PDF or Word document. Our dual-parser extracts text glyphs, vector layout, and recognized section headers without graphic table traps.",
    badge: "Under 10 Seconds",
    image: "/images/how-it-thinks-1-extract.svg",
    icon: UploadCloud,
    accent: "#6941F5",
  },
  {
    number: "02",
    title: "Deterministic 28-Point Audit",
    description: "Evaluated against 28 screening heuristics used by Workday, Greenhouse, Taleo, and Lever. You receive an overall score, category breakdown, and recruiter verdict.",
    badge: "28 Checks",
    image: "/images/how-it-thinks-2-verify.svg",
    icon: ShieldCheck,
    accent: "#10B981",
  },
  {
    number: "03",
    title: "Fix & Tailor with Verifiable Evidence",
    description: "Review manuscript margin notes highlighting missing metrics and weak verbs. Apply 1-click Google XYZ accomplishment rewrites with zero synthetic hallucination.",
    badge: "Zero Hallucination",
    image: "/images/how-it-thinks-3-score.svg",
    icon: FileEdit,
    accent: "#6941F5",
  },
  {
    number: "04",
    title: "Practice & Apply with High Confidence",
    description: "Simulate targeted technical interview rounds on your specific skill gaps and submit evidence-backed job applications with matched candidate scores.",
    badge: "Targeted Match",
    image: "/images/how-it-thinks-4-advise.svg",
    icon: Send,
    accent: "#10B981",
  },
];

export function MasterHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#FAF8FF] border-b border-[#E9E2FF]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Centered Bold Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-mono text-xs font-bold uppercase tracking-wider">
            <span>The Career Progression</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#17143F] tracking-tight leading-[1.12] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-jakarta), var(--font-heading), "Plus Jakarta Sans", sans-serif' }}
          >
            Four continuous steps. One unbroken{" "}
            <span className="text-[#6941F5] underline decoration-[#6941F5]/30 underline-offset-8">
              thread.
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#51607A] max-w-2xl mx-auto leading-relaxed m-0 text-balance">
            From raw PDF ingestion to verified employer submission along the Career Thread. Zero re-uploading between tools.
          </p>
        </div>

        {/* Data-Flow Beams between Sequential Steps */}
        <div className="hidden lg:block max-w-4xl mx-auto mb-8">
          <DataFlowBeam orientation="horizontal" />
        </div>

        {/* 4 Connected Sequential Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step, idx) => {
            const IconComp = step.icon;

            return (
              <div
                key={idx}
                className="relative p-7 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm hover:shadow-soft-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm font-mono border shadow-2xs group-hover:scale-105 transition-transform"
                      style={{
                        backgroundColor: `${step.accent}15`,
                        color: step.accent,
                        borderColor: `${step.accent}30`,
                      }}
                    >
                      {step.number}
                    </div>
                    <span
                      className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: `${step.accent}10`,
                        color: step.accent,
                        borderColor: `${step.accent}25`,
                      }}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <h3
                    className="font-display text-lg font-black text-[#17143F] tracking-tight group-hover:text-[#6941F5] transition-colors m-0"
                    style={{ fontWeight: 800, fontFamily: 'var(--font-jakarta), var(--font-heading), "Plus Jakarta Sans", sans-serif' }}
                  >
                    {step.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2.5">
                    {step.description}
                  </p>

                  {step.image && (
                    <div className="my-4 w-full h-32 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-center p-2 relative overflow-hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        width={140}
                        height={120}
                        className="object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-[#E9E2FF] flex items-center gap-2 text-xs font-mono font-medium text-[#51607A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Step 0{idx + 1} of 04</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Callout */}
        <div className="mt-12 text-center">
          <Link
            href="/resume/analyze"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#431DB5] text-white font-sans text-sm font-semibold transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg no-underline"
          >
            <span>Start your progression</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MasterHowItWorks;
