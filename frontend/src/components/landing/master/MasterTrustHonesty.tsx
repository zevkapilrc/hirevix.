"use client";

import React from "react";
import { ShieldCheck, Quote, Lock, Trash2, CheckCircle2 } from "lucide-react";

/**
 * Section 11: Trust & Honesty — "How our AI stays honest"
 * Zero-hallucination, evidence chips, data privacy, delete anytime.
 */
export function MasterTrustHonesty() {
  const commitments = [
    {
      icon: ShieldCheck,
      title: "Zero-Hallucination Policy",
      description: "Generic AI tools invent metrics like 'boosted revenue by 300%' for freshers. Hirevix strictly prohibits fabricating data. If an outcome isn't in your genuine experience, we ask for it.",
    },
    {
      icon: Quote,
      title: "Verifiable Evidence Chips",
      description: "Every single ATS finding, recruiter insight, and score deduction links directly to the line in your resume that triggered it. You never have to guess why a score changed.",
    },
    {
      icon: Lock,
      title: "Zero LLM Training on Your Data",
      description: "Your resume, contact info, and transcripts are processed in memory with TLS 1.3 encryption. We never sell your personal data or train public language models on your documents.",
    },
    {
      icon: Trash2,
      title: "Permanent One-Click Deletion",
      description: "You have complete ownership of your career assets. Export your diagnostic reports as clean PDFs or permanently purge all uploaded files and analysis logs anytime in Settings.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-14 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EEFF] border border-[#2F5BFF]/20 text-[#2F5BFF] font-mono text-[11px] font-bold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5BFF]" />
            <span>Zero Hallucination &amp; Transparency</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B1535] tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            How Hirevix stays <span className="text-[#2F5BFF] underline decoration-[#2F5BFF]/30 underline-offset-8">truthful.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#4A5578] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            In a market filled with synthetic claims and invented metrics, Hirevix grounds every single recommendation in real receipts.
          </p>
        </div>

        {/* 4 Commitments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {commitments.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <div
                key={idx}
                className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E8EEFF] text-[#2F5BFF] flex items-center justify-center shrink-0 mb-4 shadow-2xs">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h3
                    className="font-display text-lg font-black text-[#0B1535] tracking-tight mb-2 m-0"
                    style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
                  >
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-[#4A5578] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E9E2FF] flex items-center gap-1.5 text-[11px] font-mono text-[#10B981] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Guaranteed Principle</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default MasterTrustHonesty;
