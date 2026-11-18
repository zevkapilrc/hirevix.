"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { Accordion, AccordionItem } from "@/src/components/ui/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "faq-1",
    title: "What is Hirevix?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Hirevix is a unified AI Career Operating System designed to connect every stage of your professional journey. Rather than functioning as a standalone resume generator, Hirevix integrates deterministic 28-point ATS screening, career trajectory mapping, mock interview simulation, job application tracking, and targeted skill development into a single platform.
      </p>
    ),
  },
  {
    id: "faq-2",
    title: "Who can use Hirevix?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Hirevix is built for students, early-career software engineers, senior individual contributors, and engineering leaders who prioritize precision. Whether you are creating your first production-grade resume, benchmarking your skills against staff-level requisitions, or managing multiple interview pipelines, Hirevix provides structured tools for every stage.
      </p>
    ),
  },
  {
    id: "faq-3",
    title: "Is resume analysis available for free?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes. Every candidate receives complete 28-point ATS diagnostic scans every month for free with no credit card required. This includes our parseability inspection, section-by-section margin feedback, and access to our production ATS-verified templates.
      </p>
    ),
  },
  {
    id: "faq-4",
    title: "How does ATS analysis work?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Our deterministic diagnostic engine evaluates your document against 28 screening heuristics tested across enterprise applicant tracking systems including Workday, Greenhouse, Taleo, and Lever. It inspects font geometry, table traps, heading hierarchies, contact syntax, and keyword alignment without fuzzy or hallucinated scoring.
      </p>
    ),
  },
  {
    id: "faq-5",
    title: "Can I tailor my resume to a job description?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes. In both our Resume Analyzer and Builder, you can paste any employer job description to instantly compare requirement keywords against your verified accomplishments. The system highlights coverage gaps and helps you formulate evidence-grounded STAR bullets that match the target role.
      </p>
    ),
  },
  {
    id: "faq-6",
    title: "Does Hirevix provide interview preparation?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes. Our Interview Preparation module includes role-calibrated question banks covering system design, coding architecture, and leadership behavioral scenarios. You can draft structured STAR responses and receive instant feedback on concept coverage, technical depth, and delivery clarity.
      </p>
    ),
  },
  {
    id: "faq-7",
    title: "Can I track job applications?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Yes. Hirevix features a built-in Application Pipeline Kanban where you can bookmark discovered opportunities, track statuses across Saved, Applied, Screening, Interviewing, and Offer stages, and set automated follow-up reminders.
      </p>
    ),
  },
  {
    id: "faq-8",
    title: "What is included in Pro?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Hirevix Pro includes unlimited 28-point ATS diagnostic scans with full version history, 1-click evidence-grounded STAR bullet rewrites, unlimited interview simulator sessions, Career Twin deep gap analysis, complete learning path tracks, and priority technical support.
      </p>
    ),
  },
  {
    id: "faq-9",
    title: "How is personal information protected?",
    content: (
      <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-300 leading-relaxed m-0 font-medium">
        Your documents and personal information are transmitted using TLS 1.3 encryption and processed strictly in memory. We never sell your personal contact information to third-party data brokers and never train public machine learning models on your private documents. You maintain complete sovereignty to delete your data at any time.
      </p>
    ),
  },
];

export function HomeFaqSection() {
  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-14 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Section 10 · FAQ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.08] m-0 font-display">
            Everything you{" "}
            <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 dark:from-violet-400 dark:via-lavender-200 dark:to-indigo-300">
              need to know.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Clear, transparent answers about our deterministic ATS technology, privacy standards, and platform capabilities.
          </p>
        </div>

        {/* 9 Specified Questions in Minimal Accordion */}
        <Accordion items={FAQ_ITEMS} defaultExpanded={["faq-1"]} />

      </div>
    </section>
  );
}

export default HomeFaqSection;
