"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Accordion, AccordionItem } from "@/src/components/ui/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "faq-1",
    title: "Is the ATS score an official grade issued by recruiting systems?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        No commercial applicant tracking system (Workday, Greenhouse, Taleo, Lever) publishes a single universal score. Our score is a rigorous readiness estimate computed from 28 deterministic screening rules tested against enterprise parsing heuristics.
      </p>
    ),
  },
  {
    id: "faq-2",
    title: "How is my resume and personal contact data protected?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Your resume is processed entirely in memory with TLS 1.3 encryption. We never sell your personal information to third-party data brokers and never train public language models on your documents.
      </p>
    ),
  },
  {
    id: "faq-3",
    title: "What can I do on the Free plan versus Pro?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Free candidates receive 3 complete 28-point diagnostic audits every month, full access to verified ATS templates, and core career radar previews with zero credit card required. Pro unlocks unlimited scans, continuous versioning, 1-click bullet rewrites, and the AI Mock Interview Arena.
      </p>
    ),
  },
  {
    id: "faq-4",
    title: "What file formats and size limits are supported?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        We support text-based PDF, Microsoft Word (.docx, .doc), and plain text (.txt) documents up to 5 MB. Text-based PDFs preserve the cleanest layout geometry across enterprise applicant parsers.
      </p>
    ),
  },
  {
    id: "faq-5",
    title: "How does Hirevix ensure it doesn't hallucinate fake achievements?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        We enforce an Evidence Verification Layer. Every bullet rewrite and suggested metric must cite the exact line in your resume that supports it. If a metric is missing, our system prompts you to supply real numbers rather than inventing fictional percentages.
      </p>
    ),
  },
  {
    id: "faq-6",
    title: "Do you offer student or college placement discounts?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes! Students with a valid educational email (.edu, .ac.in, or university ID) receive an automatic 35% discount on annual subscriptions. We also partner directly with college placement cells for campus-wide cohort licenses.
      </p>
    ),
  },
  {
    id: "faq-7",
    title: "Can I permanently delete my uploaded resumes and analysis logs?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes. You have complete sovereignty over your data. You can delete individual analysis audits or purge your entire profile with a single click in your Settings dashboard at any time.
      </p>
    ),
  },
  {
    id: "faq-8",
    title: "What payment methods are supported (UPI, Cards, NetBanking)?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        We accept all Indian UPI payment apps (Google Pay, PhonePe, Paytm, BHIM, CRED), Credit and Debit Cards (Visa, Mastercard, RuPay, Amex), NetBanking across 50+ banks, and international cards via Cashfree Payments.
      </p>
    ),
  },
];

export function HomeFaqSection() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-14 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Plain-Language Answers</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Frequently asked{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:to-indigo-300">
              questions.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-xl mx-auto leading-relaxed m-0 font-medium">
            Everything you need to know about our deterministic ATS scoring engine, data privacy commitments, and candidate tools.
          </p>
        </div>

        {/* High-Craft Accordion */}
        <div className="bg-white/80 dark:bg-ink-900/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-border-light dark:border-border-dark shadow-xs">
          <Accordion items={FAQ_ITEMS} defaultExpanded={["faq-1"]} />
        </div>

        {/* Footer Support Prompt */}
        <div className="mt-10 text-center text-xs text-ink-500 dark:text-ink-400 font-medium">
          Have a question not listed here?{" "}
          <Link
            href="/contact"
            className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 underline underline-offset-4 cursor-pointer no-underline"
          >
            Reach out to our engineering team &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HomeFaqSection;
