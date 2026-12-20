"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: "Is Hirevix. only a resume builder, or a full career platform?",
    answer:
      "Hirevix. is an end-to-end AI Career Platform. Beyond creating ATS-compliant resumes, it audits 28 layout vectors, runs adaptive multi-turn AI interview simulations, constructs 5-phase career trajectories, and calculates semantic job match percentages.",
  },
  {
    question: "Can I upload my existing PDF or Word resume?",
    answer:
      "Yes. Upload any PDF or DOCX file. Our parser extracts work experience, projects, education, and technical stacks within 10 seconds without corrupting formatting.",
  },
  {
    question: "Will Hirevix. invent fake achievements or hallucinate?",
    answer:
      "No. Hirevix. enforces a strict anti-hallucination policy. It only enhances, quantifies, and structures evidence already present in your background. Every suggestion cites exact sentence-level reasoning.",
  },
  {
    question: "Is Hirevix. suitable for non-tech backgrounds?",
    answer:
      "Absolutely. Hirevix. has dedicated navigators for Commerce (B.Com/BBA), Core Engineering (Mech/Civil/ECE), Life Sciences, Humanities & Arts, and Self-Taught career switchers.",
  },
  {
    question: "How do AI Interview Arenas differ from question banks?",
    answer:
      "Unlike static question banks, Hirevix.'s 15 arenas are multi-turn conversational simulations. The AI challenges weak assumptions, asks probing follow-ups, and scores answers with explainable Rubric Evidence Maps.",
  },
  {
    question: "How does Hirevix. protect my data?",
    answer:
      "Your documents are protected with 256-bit TLS 1.3 encryption and processed in memory-only sandboxes. We never sell your resume to recruiters, never index your data, and never use it to train public AI models. You can permanently wipe everything with 1 click.",
  },
  {
    question: "What's included in Free (₹0) vs Pro (₹99)?",
    answer:
      "Free includes full 28-point ATS scans, resume building, PDF downloads, and daily quizzes. Pro (₹99/month) unlocks unlimited STAR rewrites, all 15 interview arenas, 5-phase career trajectories, and 1:1 job auto-tailoring.",
  },
  {
    question: "Can I tailor my resume to a specific job posting?",
    answer:
      "Yes - paste any job description. Hirevix. calculates your Match Score, highlights missing keywords, and automatically rewrites relevant bullet points to align with the role.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto flex flex-col gap-4"
        >
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal tracking-tight text-[#28252D] leading-tight">
            Frequently asked{" "}
            <span className="italic text-[#28252D]">questions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed">
            Everything you need to know about Hirevix.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto w-full space-y-3">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#FFFFFF] border-[#5F4A8B]/15 shadow-sm"
                    : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#D1D5DB]"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer border-none bg-transparent outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-[#28252D] leading-snug pr-4">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown
                      size={16}
                      className={`shrink-0 transition-colors ${
                        isOpen ? "text-[#28252D]" : "text-[#9CA3AF]"
                      }`}
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-[#7E778B] leading-relaxed border-t border-[#F3F4F6]">
                        <div className="pt-4">
                          {item.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
