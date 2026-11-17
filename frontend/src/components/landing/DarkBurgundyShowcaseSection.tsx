"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Cpu,
  Lock,
  Columns3,
  ScanLine,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const TECHNICAL_PILLARS = [
  {
    icon: ShieldAlert,
    title: "Anti-Hallucination Guarantee",
    subtitle: "Zero Fabricated Facts",
    description:
      "If a competency, company, or metric is not present in your uploaded resume, Hirevix strictly reports 'Not mentioned'. We never infer phantom knowledge or fabricate unverified statistics.",
    badge: "Strict Evidence-First",
  },
  {
    icon: Cpu,
    title: "Deterministic Consistency",
    subtitle: "Stable 28-Point Math",
    description:
      "The exact same document always yields the exact same ATS score. We do not gamble your career on non-deterministic LLM temperature swings.",
    badge: "Deterministic Logic",
  },
  {
    icon: Lock,
    title: "Multi-User Data Isolation",
    subtitle: "Zero Cross-Contamination",
    description:
      "Every document, token, and cache entry is strictly scoped by User ID and Resume ID. User A's data can never leak to User B under any network condition.",
    badge: "Tenant Isolation",
  },
  {
    icon: Columns3,
    title: "Multi-Column Layout Awareness",
    subtitle: "Reading Order Reconstruction",
    description:
      "Our coordinate engine separates left and right columns, sidebars, headers, and footers-preventing text flattening and paragraph corruption.",
    badge: "Geometric Parsing",
  },
  {
    icon: ScanLine,
    title: "Layered OCR Fallback",
    subtitle: "Scanned & Flattened Resumes",
    description:
      "When native text layers are corrupted, unreadable, or missing, the system automatically triggers structural OCR preprocessing without manual intervention.",
    badge: "Automated Fallback",
  },
];

export default function DarkBurgundyShowcaseSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#0B1D33] text-[#FFFCF7] relative border-b border-[#6941F5] overflow-hidden">
      {/* Background Architectural Gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b from-[#6941F5]/50 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#6941F5] border border-white/10 text-xs font-bold font-mono uppercase tracking-wider text-[#E7E3F5] mb-3">
            <span>Engineering Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFFCF7] leading-[1.12]">
            Engineering rigor. Not marketing hype.
          </h2>
          <p className="text-base sm:text-lg text-[#FFFCF7]/80 mt-4 leading-relaxed">
            Most career tools rely on generic LLM prompts that hallucinate skills and invent fake metrics.
            Hirevix is engineered with deterministic parsing, multi-column geometry, and verifiable evidence.
          </p>
        </div>

        {/* Technical Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {TECHNICAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-[14px] bg-[#6941F5]/70 border border-white/10 hover:border-[#B39A72]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#1B1535] text-[#FFFCF7] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/10 text-[#FFFCF7]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#FFFCF7] mb-1">
                    {pillar.title}
                  </h3>
                  <div className="text-xs font-mono text-[#E7E3F5] mb-3">
                    {pillar.subtitle}
                  </div>
                  <p className="text-xs text-[#FFFCF7]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#E7E3F5] font-semibold">
                  <CheckCircle2 size={13} />
                  <span>Production Verified</span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Direct Production Audit CTA */}
          <div className="p-6 rounded-[14px] bg-[#6941F5] border border-[#B39A72]/30 flex flex-col justify-between text-left">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#E7E3F5] font-bold">
                Production Test Suite
              </span>
              <h3 className="text-xl font-bold text-[#FFFCF7] mt-2 mb-2">
                Audit your resume with 28 deterministic checks.
              </h3>
              <p className="text-xs text-[#FFFCF7]/85 leading-relaxed">
                Run our layout parser against Taleo, Workday, and Greenhouse compliance criteria in 3 seconds.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/resume-ai"
                className="w-full py-3 px-4 rounded-lg bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] text-xs font-bold transition-all inline-flex items-center justify-center gap-2 no-underline shadow-md"
              >
                <span>Run Free Production Diagnostic</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
