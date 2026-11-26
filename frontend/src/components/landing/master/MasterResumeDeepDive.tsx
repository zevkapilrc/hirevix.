"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";
import { EvidenceChip } from "@/src/components/ui/EvidenceChip";

export function MasterResumeDeepDive() {
  const [activeHoverLine, setActiveHoverLine] = useState<number>(0);

  const demoLines = [
    {
      id: 0,
      title: "Active Metrics & Throughput",
      tag: "Missing metric",
      type: "improve" as const,
      line: "Developed merchant checkout components using React and Tailwind.",
      fix: "Engineered 24 reusable checkout components with React & Tailwind, reducing merchant onboarding latency by 28%.",
      quote: "Reduced latency by 28%",
      source: "Experience · Line 12",
      handwrittenNote: "Needs metric",
    },
    {
      id: 1,
      title: "Action Verbs & Ownership",
      tag: "Strong verb",
      type: "good" as const,
      line: "Optimized PostgreSQL indexes across 14 tables, cutting API p95 query turnaround by 42%.",
      fix: "Verified Google XYZ structure with quantified database turnaround metrics.",
      quote: "Turnaround reduced by 42%",
      source: "Experience · Line 18",
      handwrittenNote: "XYZ verified",
    },
    {
      id: 2,
      title: "Technical Skills Alignment",
      tag: "Evidence found",
      type: "evidence" as const,
      line: "Languages & Tools: TypeScript, React 18, Node.js, Python, PostgreSQL, Redis, Docker.",
      fix: "Verified technical taxonomy matching 86% of target software engineering requisitions.",
      quote: "TypeScript, Python, PostgreSQL",
      source: "Skills · Line 28",
      handwrittenNote: "Cites GitHub",
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-28 bg-white border-b border-[#E5E9F0] relative select-none text-left scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Copy + 28-point Engine Bullets */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs font-bold text-[#6941F5] uppercase tracking-wider block">
              Deterministic 28-Point Audit
            </span>

            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-[1.12] m-0"
              style={{ fontWeight: 800, fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif' }}
            >
              A score is useless without the <br />
              <span className="text-[#6941F5]">actionable next step.</span>
            </h2>

            <p className="font-sans text-base text-[#475569] leading-relaxed max-w-lg m-0">
              Most resume checkers show a vague score, forty generic complaints, and a paywall. Hyrevix evaluates your document across 28 deterministic parser checks, ranks your highest-leverage fixes, and shows you exactly what line to change.
            </p>

            <ul className="space-y-3.5 pt-2 list-none p-0 m-0">
              {[
                { title: "28-Point Deterministic Screening", desc: "Audits active verbs, single-column parsing, contact encodings, and section geometry." },
                { title: "Evidence-Backed STAR Rewrites", desc: "Reformats passive statements using Google's proven XYZ accomplishment framework." },
                { title: "Zero Synthetic Hallucinations", desc: "Every suggested bullet cites the exact line in your document that supports it." },
              ].map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#ECFDF5] border border-[#ECFDF5] flex items-center justify-center shrink-0 mt-0.5 text-[#10B981]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <div>
                    <strong className="font-sans text-sm font-semibold text-[#0F172A] block">{bullet.title}</strong>
                    <span className="font-sans text-xs text-[#475569]">{bullet.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                href="/resume/analyzer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#431DB5] text-white font-sans text-sm font-semibold transition-all shadow-[0_4px_16px_rgba(105,65,245,0.2)] hover:shadow-[0_6px_20px_rgba(105,65,245,0.3)] no-underline cursor-pointer"
              >
                <span>Check my resume</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>

          {/* Right Column: Live Interactive Resume Manuscript Inspector */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-7 rounded-[20px] bg-white border border-[#E5E9F0] shadow-[0_16px_36px_-6px_rgba(105,65,245,0.08),0_4px_12px_-2px_rgba(15,23,42,0.03)] space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E9F0]">
                <div>
                  <span className="font-display text-sm font-bold text-[#0F172A] block">
                    Interactive Manuscript Inspector
                  </span>
                  <span className="font-mono text-[11px] text-[#51607A]">
                    Click any line to view its deterministic parser diagnosis
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#DDD6FE]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
                  <span>Verified Receipt</span>
                </div>
              </div>

              {/* Interactive Lines List */}
              <div className="space-y-3">
                {demoLines.map((item, idx) => {
                  const isSelected = activeHoverLine === idx;

                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveHoverLine(idx)}
                      className={`p-4 rounded-[14px] border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#F8F7FF] border-[#6941F5] shadow-xs"
                          : "bg-white border-[#E5E9F0] hover:border-[#DDD6FE]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] uppercase font-bold text-[#51607A]">
                          {item.source}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${
                              item.type === "good"
                                ? "bg-[#ECFDF5] text-[#065F46] border-[#ECFDF5]"
                                : item.type === "evidence"
                                ? "bg-[#F0ECFF] text-[#6941F5] border-[#DDD6FE]"
                                : "bg-[#FAF8FF] text-[#D97706] border-[#FDE68A]"
                            }`}
                          >
                            {item.tag}
                          </span>
                        </div>
                      </div>

                      <p className="font-sans text-xs text-[#0F172A] leading-relaxed m-0 font-medium">
                        {item.line}
                      </p>

                      {isSelected && (
                        <div className="mt-3.5 pt-3 border-t border-[#E9E2FF] text-xs space-y-2">
                          <div className="font-mono text-[10px] font-bold text-[#6941F5] uppercase">
                            Suggested STAR / XYZ Rewrite
                          </div>
                          <p className="font-sans text-xs text-[#0F172A] font-semibold leading-relaxed m-0 bg-white p-3 rounded-xl border border-[#E9E2FF] shadow-xs">
                            &ldquo;{item.fix}&rdquo;
                          </p>
                          <div className="flex justify-between items-center text-[10px] text-[#51607A] pt-1">
                            <EvidenceChip source={item.source} quote={item.quote} confidence={96} />
                            <span className="font-mono text-[#10B981] font-bold">1-Click Apply Ready</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MasterResumeDeepDive;
