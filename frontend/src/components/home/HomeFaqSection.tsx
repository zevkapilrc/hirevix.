"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionItem } from "@/src/components/ui/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "faq-1",
    title: "What is Hirevix?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Hirevix is a unified AI Career Operating System connecting deterministic 28-point ATS screening, A4 resume drafting, career gap simulation, 1-on-1 mock interviews, and job application tracking in one workspace.
      </p>
    ),
  },
  {
    id: "faq-2",
    title: "Who is Hirevix built for?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Students, early-career software engineers, senior individual contributors, and engineering managers who want structured precision rather than bloated keyword stuffing.
      </p>
    ),
  },
  {
    id: "faq-3",
    title: "Is resume analysis free to try?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Yes. Every account receives monthly 28-point ATS diagnostic scans for free with no credit card required, plus clean PDF resume drafting.
      </p>
    ),
  },
  {
    id: "faq-4",
    title: "How does ATS scoring work?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Our deterministic parser evaluates font geometry, reading order, section anchors, contact formatting, and JD keyword overlap rather than asking an LLM to guess a score.
      </p>
    ),
  },
  {
    id: "faq-5",
    title: "Can I tailor my resume to a specific job description?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Yes. Paste any job description inside the Analyzer or Tailor workspace to inspect missing requirements and review evidence-grounded STAR edits before applying them.
      </p>
    ),
  },
  {
    id: "faq-6",
    title: "How is my personal data protected?",
    content: (
      <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
        Your documents use TLS encryption in transit, are never sold to recruiters or data brokers, and you can export or permanently erase your workspace anytime.
      </p>
    ),
  },
];

export function HomeFaqSection() {
  return (
    <section
      id="faq"
      className="py-14 sm:py-20 bg-white dark:bg-[#09090B] select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
              Questions, answered cleanly.
            </h2>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
              Everything about deterministic ATS verification, privacy safeguards, and billing.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B3FD9] dark:text-[#A78BFA] hover:underline no-underline pt-1"
            >
              <span>Still have a question? Contact support</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-8">
            <Accordion items={FAQ_ITEMS} variant="divider" defaultExpanded={["faq-1"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeFaqSection;
