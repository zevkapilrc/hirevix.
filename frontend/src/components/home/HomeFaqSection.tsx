"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, PlusIcon } from "@hugeicons/core-free-icons";
import { AnimatedContent } from "@/src/components/ui/AnimatedContent";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-is-hirevix",
    question: "What is Hirevix, and who can use it?",
    answer:
      "Hirevix is a unified AI Career Operating System designed for students, early-career graduates, and experienced professionals. It brings A4 resume creation, deterministic ATS audits, career path intelligence, job discovery, mock interview prep, and structured learning into one connected workspace.",
  },
  {
    id: "ats-engine",
    question: "How does AI Resume Analysis work without guesswork?",
    answer:
      "Your resume PDF or DOCX is extracted in full without arbitrary truncation. Deterministic ATS checks verify reading order, contact parsing, section completeness, formatting hygiene, and keyword overlap, while Helix AI explains improvements grounded strictly in your extracted resume evidence.",
  },
  {
    id: "upload-create-resume",
    question: "Can I both upload an existing resume and create new resumes?",
    answer:
      "Yes. You can upload an existing PDF or DOCX for full extraction and ATS diagnostics, or create structured A4 resumes directly inside Resume Studio using templates, custom accent palettes, and selectable vector PDF export, while keeping uploaded drafts separated from your Master Profile unless synced.",
  },
  {
    id: "truthfulness",
    question: "Will Helix AI fabricate jobs, degrees, metrics, or skills?",
    answer:
      "Never. Strict zero-fabrication rules forbid inventing employers, titles, certifications, degrees, dates, or unverified metrics. Every tailored bullet diff sits side-by-side for your approval before saving.",
  },
  {
    id: "career-learning-ai",
    question: "What do Career AI and Learning AI provide?",
    answer:
      "Career AI evaluates your readiness against target roles, highlights verified strengths vs missing skill gaps, and builds structured career roadmaps and Career Twin milestones. Learning AI aligns curated courses and roadmaps straight to those priority skill gaps.",
  },
  {
    id: "job-ai-international",
    question: "How does Job AI work, and does Hirevix support international roles?",
    answer:
      "Job AI filters domestic India and international/remote opportunities against your Master Profile skills, experience, and location preferences, presents explainable qualification matching, and helps you track saved jobs and application statuses in one board.",
  },
  {
    id: "live-hr",
    question: "What does Interview AI cover during practice sessions?",
    answer:
      "Interview AI prepares you across role-based technical, system design, HR, and behavioral STAR sessions grounded directly in your active resume bullets and projects, returning honest evaluation notes alongside practice tracking.",
  },
  {
    id: "connected-modules",
    question: "Can I use multiple Hirevix modules together from one profile?",
    answer:
      "Yes. You enter personal details, education, experience, projects, skills, and goals once in onboarding. Resume Studio, ATS Analyzer, Career AI, Job AI, Interview AI, Learning AI, and Helix Copilot automatically reuse that Master Profile cleanly.",
  },
  {
    id: "export-pdf",
    question: "Are exported PDF resumes compatible with Workday, Greenhouse, and Lever?",
    answer:
      "Yes. Templates compile to clean A4 vector PDFs with linear selectable UTF-8 text layers and standard system headings verified against common recruiting parsers.",
  },
  {
    id: "plans-billing",
    question: "What is the difference between Free and Pro passes?",
    answer:
      "Free (₹0) includes core resume authoring, 2 ATS analyses per month, basic career roadmaps, 2 mock interviews per month, job/learning exploration, and 5 daily AI requests. Pro Monthly (₹99 / 30 days) and Pro Annual (₹199 / 365 days) expand active resumes, JD tailoring, mock interviews, and AI quota with transparent payments.",
  },
  {
    id: "privacy",
    question: "Is my resume and career profile information kept secure?",
    answer:
      "Yes. Account sessions use authenticated backend checks so only you can view or manage your documents, Master Profile, and interview practice records inside your workspace.",
  },
] as const;

export function HomeFaqSection() {
  const [openId, setOpenId] = useState<string | null>("ats-engine");

  function handleToggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      id="faq"
      data-testid="faq4-section"
      aria-labelledby="faq4-heading"
      className="border-b border-[#E6E1EC] bg-[#F7F5F2] py-10 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Sticky Guide + Bespoke Forest & Brass Interview Desk Photography */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24 text-left space-y-5"
          >
            <h2
              id="faq4-heading"
              className="type-section-heading font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#28252D] sm:text-[40px] m-0"
            >
              Frequently asked questions
            </h2>

            <p className="text-sm leading-relaxed text-[#575163] sm:text-base m-0">
              Clear answers on deterministic ATS scoring, truthfulness guardrails, workspace privacy, and PDF exports.
            </p>

            <div className="rounded-2xl border border-[#D9CEE6] bg-white p-5 shadow-level-1 space-y-3">
              <div className="type-tech-label text-[10.5px] uppercase tracking-[0.11em] text-[#6D44B8]">
                Platform Guarantees
              </div>
              <div className="space-y-2.5 text-xs text-[#575163]">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
                  <span className="font-semibold text-[#28252D] block">Deterministic Scoring Isolation</span>
                  <span>LLMs never inflate or overwrite algorithmic ATS parser rubric calculations.</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
                  <span className="font-semibold text-[#28252D] block">Zero Data Fabrication</span>
                  <span>Experience, dates, degrees, and certifications stay grounded strictly in your profile.</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F3EEF8]/60 border border-[#D9CEE6]">
                  <span className="font-semibold text-[#6D44B8] block">Single Master Profile Sync</span>
                  <span>Collects context once and reuses it across Resume, Career, Jobs, Interview, and Learning.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#575163] sm:text-sm">
              <span>Looking for billing or privacy details?</span>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D2B0] bg-[#FEF8D4] px-3.5 py-1.5 text-xs font-semibold text-[#7D5422] transition hover:border-[#B07D3C] hover:bg-[#F3E6CE] no-underline"
              >
                <span>Browse full FAQ</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
              </Link>
            </div>
          </motion.div>

          {/* Right FAQ Accordion */}
          <AnimatedContent
            distance={36}
            duration={0.65}
            ease="power3.out"
            threshold={0.1}
            className="lg:col-span-7 overflow-hidden rounded-[12px] border border-[#E6E1EC] bg-[#FFFFFF] divide-y divide-[#E6E1EC] shadow-[0_20px_50px_-32px_rgba(49,71,58,0.18)]"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const triggerId = `faq4-trigger-${item.id}`;
              const panelId = `faq4-panel-${item.id}`;
              const indexLabel = String(idx + 1).padStart(2, "0");

              return (
                <div key={item.id} className="transition-colors hover:bg-[#F7F5F2]">
                  <button
                    id={triggerId}
                    type="button"
                    data-testid={`faq4-toggle-${item.id}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-5 py-5 text-left transition-colors focus:outline-none focus-visible:bg-[#F7F5F2] sm:px-7 sm:py-6"
                  >
                    <div className="flex min-w-0 items-baseline gap-3.5 sm:gap-4">
                      <span className="shrink-0 font-mono text-xs font-semibold text-[#6D44B8]">
                        {indexLabel}
                      </span>
                      <span className="font-sans text-[15px] font-semibold leading-snug text-[#28252D] sm:text-[17px]">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#6D44B8] bg-[#6D44B8] text-white"
                          : "border-[#E6E1EC] bg-[#F7F5F2] text-[#6D44B8]"
                      }`}
                    >
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center justify-center"
                      >
                        <HugeiconsIcon icon={PlusIcon} size={16} strokeWidth={1.9} />
                      </motion.span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pl-[50px] pr-12 text-sm leading-relaxed text-[#575163] sm:px-7 sm:pb-6 sm:pl-[62px] sm:pr-16 sm:text-[15px]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

export default HomeFaqSection;
