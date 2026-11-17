"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Cpu,
  FileCheck2,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface InsightArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  href: string;
}

interface WhyHirevixDiffSectionProps {
  insights?: InsightArticle[];
}

export function WhyHirevixDiffSection({ insights = [] }: WhyHirevixDiffSectionProps) {
  const PILLARS = [
    {
      id: "zero-hallucination",
      icon: Sparkles,
      title: "Zero-Hallucination AI",
      badge: "Grounded Only",
      description:
        "Generic chatbots invent credentials, inflate revenues, and hallucinate tools. Hirevix enforces strict multi-tenant evidence grounding: suggestions draw exclusively from your actual verified experience.",
    },
    {
      id: "deterministic-engine",
      icon: Cpu,
      title: "Deterministic ATS Engine",
      badge: "Mathematical",
      description:
        "Not an arbitrary LLM grade that shifts with every regeneration. Our 28-point algorithm checks font glyph encoding, column bounding boxes, and keyword proximity identically every run.",
    },
    {
      id: "evidence-validation",
      icon: FileCheck2,
      title: "Evidence Validation",
      badge: "Human-in-the-Loop",
      description:
        "Every calibrated bullet point includes an interactive citation linking back to your source history. You maintain full granular accept/reject veto power over every word.",
    },
    {
      id: "privacy-security",
      icon: Lock,
      title: "Enterprise Privacy & Isolation",
      badge: "AES-256",
      description:
        "Your career history is personal. All documents are encrypted at rest with AES-256 and transmitted via TLS 1.3. Zero customer resume data is ever used to train public machine learning models.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-alt)] border-b border-[var(--hairline)] select-none">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-xs font-mono font-medium text-[var(--wine-800)] mb-3.5">
            <ShieldCheck size={13} strokeWidth={1.5} className="text-[var(--wine-600)]" />
            <span>Architectural Integrity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Why Hirevix is different.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            The difference between getting dropped by an automated OCR parser and booking interview callbacks is architectural rigor.
          </p>
        </div>

        {/* 4 Architectural Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="p-7 sm:p-8 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300 text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center border border-[var(--hairline)]">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[var(--wine-800)] bg-[var(--wine-50)] px-2.5 py-1 rounded-full border border-[var(--hairline)]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--text-1)] tracking-tight mb-2 m-0">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed m-0">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--hairline)] flex items-center justify-between text-[11px] font-mono text-[var(--text-3)]">
                  <span>Architecture Standard</span>
                  <span className="text-[var(--wine-600)] font-medium">&bull; Enforced</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Insights Blog Cards (only rendered if real articles exist) */}
        {insights.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[var(--hairline)] max-w-5xl mx-auto text-left">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-semibold text-[var(--text-1)] m-0">
                  Engineering Insights &amp; Research
                </h3>
                <p className="text-xs text-[var(--text-2)] mt-1 m-0">
                  Whitepapers on applicant tracking geometry and parser heuristics.
                </p>
              </div>
              <Link
                href="/resources"
                className="text-xs font-semibold text-[var(--wine-600)] hover:text-[var(--wine-700)] no-underline flex items-center gap-1"
              >
                <span>View all articles</span>
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all no-underline block group"
                >
                  <div className="text-[10px] font-mono text-[var(--text-3)] mb-2">
                    {item.date} &bull; {item.readTime}
                  </div>
                  <h4 className="text-sm font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-600)] transition-colors m-0 leading-snug">
                    {item.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default WhyHirevixDiffSection;
