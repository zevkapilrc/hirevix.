"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "Is Hirevix. really free to use?",
    a: "Yes. You can build, edit, and export resumes using our complete library of 15+ ATS templates and run 3 full diagnostic ATS audits every month completely free with no credit card required.",
  },
  {
    q: "Is my resume data safe and private?",
    a: "Absolutely. We enforce strict multi-tenant data isolation. Your resumes and personal details are encrypted at rest with AES-256 and TLS 1.3 in transit. We never sell your data or train public large language models on your private documents.",
  },
  {
    q: "How is the ATS score calculated?",
    a: "Our engine runs a deterministic 28-point mathematical audit evaluating font glyph encoding, single-column geometry, keyword frequency against live market job postings, XYZ bullet metric density, and standard section header recognition used by Workday, Taleo, and Greenhouse.",
  },
  {
    q: "Which file formats can I upload?",
    a: "You can upload standard PDF, DOCX, or DOC files up to 10MB. Our parser extracts all your experience, skills, education, and projects cleanly without character scrambling or missing text.",
  },
  {
    q: "Can I switch templates without losing my content?",
    a: "Yes! All templates consume a unified, normalized profile data model. You can switch between Minimal, Modern, Campus Fresher, or Tech Specialist with a single click, and all your bullets, dates, and sections adapt instantly.",
  },
  {
    q: "Can Hirevix. help me prepare for technical interviews?",
    a: "Yes. Our Interview Arena generates role-specific technical and behavioral interview questions derived directly from your resume and target job description, scoring your spoken or typed responses against actual hiring rubrics.",
  },
  {
    q: "Can I edit AI suggestions before applying them?",
    a: "Yes. Helix AI Copilot operates with strict human-in-the-loop controls. Every proposed bullet change is presented as a reviewable visual diff that you can edit, customize, or reject before applying to your document.",
  },
  {
    q: "Does Hirevix. guarantee an ATS pass or a job offer?",
    a: "No software can guarantee a hiring decision or interview callback, and any service claiming so is misleading. What Hirevix. guarantees is that your resume uses 100% compliant single-column OCR geometry readable by Workday, Taleo, and Greenhouse, and enforces verified Google XYZ impact standards.",
  },
  {
    q: "What is your refund policy for Pro subscriptions?",
    a: "We offer a 100% money-back guarantee within 7 days of upgrading. If you do not feel Hirevix. gave you a clear advantage in your preparation, contact support for a prompt refund.",
  },
];

export default function HomepageFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none">
      <div className="w-full max-w-[800px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D] bg-navy-50 px-3.5 py-1 rounded-full border border-[#E6E1EC] inline-block mb-3 shadow-xs">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-[1.15] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="font-ui text-base text-[#62545A] leading-relaxed">
            Everything you need to know about our ATS verification, pricing, and data security.
          </p>
        </div>

        {/* Single Column Accordion (800px max) */}
        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-[14px] border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[#5F4A8B] bg-[#FFFFFF] shadow-xs"
                    : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#CCB8C0]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-ui text-sm sm:text-base font-semibold text-navy-900 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-[#5F4A8B] text-white rotate-180"
                        : "bg-[#FFFFFF] text-[#62545A] border border-[#E6E1EC]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#62545A] font-ui leading-relaxed border-t border-slate-200/60">
                    <p className="m-0">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
