"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "Is the ATS score an official grade issued by recruiting systems?",
    a: "No commercial applicant tracking system (Workday, Greenhouse, Taleo, Lever) publishes a single universal score. Our score is a rigorous readiness estimate computed from 28 deterministic screening rules tested against enterprise parsing heuristics.",
  },
  {
    q: "How is my resume and personal contact data protected?",
    a: "Your resume is processed entirely in memory with TLS 1.3 encryption. We never sell your personal information to third-party data brokers and never train public language models on your documents.",
  },
  {
    q: "What can I do on the Free plan versus Pro?",
    a: "Free candidates receive 3 complete 28-point diagnostic audits every month, full access to 30+ ATS templates, and core career radar previews with zero credit card required. Pro unlocks unlimited scans, continuous versioning, 1-click bullet rewrites, and the AI Mock Interview Arena.",
  },
  {
    q: "What file formats and size limits are supported?",
    a: "We support text-based PDF, Microsoft Word (.docx, .doc), and plain text (.txt) documents up to 5 MB. Text-based PDFs preserve the cleanest layout geometry across enterprise applicant parsers.",
  },
  {
    q: "How does Hirevix ensure it doesn't hallucinate fake achievements?",
    a: "We enforce an Evidence Verification Layer. Every bullet rewrite and suggested metric must cite the exact line in your resume that supports it. If a metric is missing, our system prompts you to supply real numbers rather than inventing fictional percentages.",
  },
  {
    q: "Do you offer student or college placement discounts?",
    a: "Yes! Students with a valid educational email (.edu, .ac.in, or university ID) receive an automatic 35% discount on annual subscriptions. We also partner directly with college placement cells for campus-wide licenses.",
  },
  {
    q: "Can I permanently delete my uploaded resumes and analysis logs?",
    a: "Yes. You have complete sovereignty over your data. You can delete individual analysis audits or purge your entire profile with a single click in your Settings dashboard at any time.",
  },
  {
    q: "What payment methods are supported (UPI, Cards, NetBanking)?",
    a: "We accept all Indian UPI payment apps (Google Pay, PhonePe, Paytm, BHIM, CRED), Credit and Debit Cards (Visa, Mastercard, RuPay, Amex), NetBanking across 50+ banks, and international cards via Cashfree Payments.",
  },
];

/**
 * Section 12: FAQ Accordion
 * 8 honest questions covering ATS, privacy, free tier, file types, accuracy, students, deletion, UPI.
 */
export function MasterFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-3xl mx-auto">
        
          {/* Centered Section Header */}
          <div className="mb-14 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EEFF] border border-[#2F5BFF]/20 text-[#2F5BFF] font-mono text-[11px] font-bold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2F5BFF]" />
              <span>Plain-Language Answers</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B1535] tracking-tight leading-[1.1] m-0 text-balance"
              style={{ fontWeight: 900, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
            >
              Frequently asked <span className="text-[#2F5BFF] underline decoration-[#2F5BFF]/30 underline-offset-8">questions.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#4A5578] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
              Straightforward explanations of parser rules, data retention, UPI billing, and campus placements.
            </p>
          </div>

          {/* 8 Accordion Items */}
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`rounded-[16px] border transition-all overflow-hidden ${
                    isOpen
                      ? "bg-[#F5F7FC] border-[#2F5BFF]/30 shadow-soft-sm"
                      : "bg-white border-[#E9E2FF] hover:border-[#2F5BFF]/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                  >
                    <span
                      className="font-display text-base sm:text-lg font-bold text-[#0B1535] leading-snug"
                      style={{ fontWeight: 700, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
                    >
                      {faq.q}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-[#E8EEFF] text-[#2F5BFF]" : "bg-[#F5F7FC] text-[#4A5578]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 font-sans text-xs sm:text-sm text-[#4A5578] leading-relaxed border-t border-[#E9E2FF]/60 mt-1">
                      <p className="m-0 pt-3">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default MasterFaq;
