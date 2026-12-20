"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, HelpCircle } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What is included in the free tier vs Pro?",
    answer:
      "On the free candidate tier, you can build and export resumes using our complete library of 15+ ATS templates and run 3 full 28-point diagnostic audits every month with zero credit card required. Pro unlocks unlimited job requisition tailoring, STAR interview mock simulations, and real-time Career Radar tracking.",
  },
  {
    question: "What makes a resume truly ATS-compliant?",
    answer:
      "Applicant tracking systems (like Workday, Greenhouse, and Taleo) use optical parsers that read top-to-bottom. Two-column templates cause parsers to read horizontally across columns, merging work history with education into scrambled text. Hirevix. guarantees strict single-column OCR geometry, verified font glyph encoding, and headers in document flow.",
  },
  {
    question: "Does Hirevix. invent qualifications or hallucinate achievements?",
    answer:
      "Never. We enforce a strict zero-hallucination architecture. Helix Copilot operates strictly on evidence provided in your uploaded documents. Every proposed bullet point change is presented as a reviewable visual diff with source citations, requiring your manual approval before applying.",
  },
  {
    question: "Which file formats and languages are supported?",
    answer:
      "You can upload standard PDF, DOCX, or DOC documents up to 10MB. Our 28-point scoring matrix is calibrated for English-language enterprise applicant tracking heuristics and recruiter rubrics globally.",
  },
  {
    question: "How is my personal resume data secured?",
    answer:
      "All documents are encrypted with AES-256 at rest and transmitted using TLS 1.3. We enforce multi-tenant data isolation. Your career history and personal contact details are never used to train public machine learning models or sold to third-party data aggregators.",
  },
  {
    question: "Can universities or bootcamp placement cells use Hirevix.?",
    answer:
      "Yes. Our institutional portal enables training and placement officers (TPOs) to monitor cohort-wide ATS readiness, run bulk audits on student batches, and export recruiter-ready vector PDF packages before campus placement drives.",
  },
  {
    question: "What support is available if I have questions?",
    answer:
      "Our team provides direct in-app support, comprehensive documentation guides on ATS parser mechanics, and continuous engine updates aligned with enterprise HR tech releases.",
  },
];

export function FaqAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      {/* Structured FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-xs font-mono font-medium text-[var(--wine-800)] mb-3.5">
            <HelpCircle size={13} strokeWidth={1.5} className="text-[var(--wine-600)]" />
            <span>Honest Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Frequently asked questions.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our deterministic scoring engine, privacy isolation, and application workflows.
          </p>
        </div>

        {/* Accordion List with Smooth Height Animation */}
        <div className="max-w-3xl mx-auto divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer border-none bg-transparent p-0 group"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-[var(--text-1)] group-hover:text-[var(--wine-600)] transition-colors leading-snug">
                    {faq.question}
                  </span>
                  
                  {/* Plus to Cross Icon Rotation */}
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[var(--wine-600)] text-white"
                        : "bg-[var(--surface-alt)] text-[var(--text-2)] group-hover:bg-[var(--wine-50)] group-hover:text-[var(--wine-700)]"
                    }`}
                  >
                    <Plus size={15} strokeWidth={2} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pb-1 text-xs sm:text-sm text-[var(--text-2)] leading-relaxed m-0 font-normal">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FaqAccordionSection;
