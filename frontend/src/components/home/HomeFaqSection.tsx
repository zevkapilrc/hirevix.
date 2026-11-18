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
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        No commercial applicant tracking system (Workday, Greenhouse, Taleo, Lever) publishes a single universal score. Our score is a rigorous readiness estimate computed from 28 deterministic screening rules tested against enterprise parsing heuristics.
      </p>
    ),
  },
  {
    id: "faq-2",
    title: "How is my resume and personal contact data protected?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        Your resume is processed entirely in memory with TLS 1.3 encryption. We never sell your personal information to third-party data brokers and never train public language models on your documents.
      </p>
    ),
  },
  {
    id: "faq-3",
    title: "What can I do on the Free plan versus Pro?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        Free candidates receive 3 complete 28-point diagnostic audits every month, full access to verified ATS templates, and core career radar previews with zero credit card required. Pro unlocks unlimited scans, continuous versioning, 1-click bullet rewrites, and the AI Mock Interview Arena.
      </p>
    ),
  },
  {
    id: "faq-4",
    title: "What file formats and size limits are supported?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        We support text-based PDF, Microsoft Word (.docx, .doc), and plain text (.txt) documents up to 5 MB. Text-based PDFs preserve the cleanest layout geometry across enterprise applicant parsers.
      </p>
    ),
  },
  {
    id: "faq-5",
    title: "How does Hirevix ensure it doesn't hallucinate fake achievements?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        We enforce an Evidence Verification Layer. Every bullet rewrite and suggested metric must cite the exact line in your resume that supports it. If a metric is missing, our system prompts you to supply real numbers rather than inventing fictional percentages.
      </p>
    ),
  },
  {
    id: "faq-6",
    title: "Do you offer student or college placement discounts?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        Yes! Students with a valid educational email (.edu, .ac.in, or university ID) receive an automatic 35% discount on annual subscriptions. We also partner directly with college placement cells for campus-wide cohort licenses.
      </p>
    ),
  },
  {
    id: "faq-7",
    title: "Can I permanently delete my uploaded resumes and analysis logs?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        Yes. You have complete sovereignty over your data. You can delete individual analysis audits or purge your entire profile with a single click in your Settings dashboard at any time.
      </p>
    ),
  },
  {
    id: "faq-8",
    title: "What payment methods are supported (UPI, Cards, NetBanking)?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0">
        We accept all Indian UPI payment apps (Google Pay, PhonePe, Paytm, BHIM, CRED), Credit and Debit Cards (Visa, Mastercard, RuPay, Amex), NetBanking across 50+ banks, and international cards via Cashfree Payments.
      </p>
    ),
  },
];

export function HomeFaqSection() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center space-y-3">
          <div className="inline-block">
            <Eyebrow>Plain-Language Answers</Eyebrow>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0 font-display">
            Frequently asked{" "}
            <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
              questions.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Straightforward explanations of parser rules, data retention, UPI billing, and campus placements.
          </p>
        </div>

        {/* Accordion with 45° Rotating Plus-to-Cross Animation */}
        <Accordion items={FAQ_ITEMS} />

        {/* Support & College Placement Reassurance Card */}
        <div className="mt-12 p-6 rounded-2xl bg-lavender-50/70 dark:bg-ink-900 border border-border-light dark:border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-ink-950 dark:text-white m-0 flex items-center justify-center sm:justify-start gap-2">
              <HelpCircle className="w-4 h-4 text-violet-600" />
              <span>Have a specific question or university cohort inquiry?</span>
            </h3>
            <p className="text-xs text-ink-500 dark:text-ink-400 m-0">
              Our engineering support team and placement cell specialists respond directly within 2 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-ink-800 border border-border-light dark:border-border-dark hover:border-violet-300 dark:hover:border-violet-700 text-xs font-semibold text-ink-950 dark:text-white transition-all shadow-2xs hover:shadow-xs no-underline group cursor-pointer"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HomeFaqSection;

