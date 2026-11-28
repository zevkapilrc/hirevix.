"use client";

import React from "react";
import { Accordion, AccordionItem } from "@/src/components/ui/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "ats-engine",
    title: "How does Hirevix compute ATS resume scores without AI guesswork?",
    content:
      "Every numeric ATS score is computed by a deterministic 28-point parser engine auditing reading order, heading hierarchy, contact parseability, metric quantification density, and keyword overlap against your target role. Helix AI explains and improves phrasing without inflating or fabricating numbers.",
  },
  {
    id: "live-hr",
    title: "How realistic is the 1-on-1 AI HR interview session?",
    content:
      "The live interviewer reads your active resume and target job description before starting, conducts a conversational voice or typed round with adaptive behavioral follow-ups, and generates a structured STAR clarity debrief.",
  },
  {
    id: "truthfulness",
    title: "Will Helix AI fabricate fake jobs, metrics, or skills on my resume?",
    content:
      "Never. Strict factual grounding rules prevent inventing employers, degrees, metrics, or dates you have not confirmed. All suggested diffs appear side-by-side for your approval before saving.",
  },
  {
    id: "export-pdf",
    title: "Are exported PDF resumes compatible with Workday, Greenhouse, and Lever?",
    content:
      "Yes. All templates compile to clean A4 and US Letter vector PDFs with linear selectable text streams and standard system headings tested against modern recruiting parsers.",
  },
  {
    id: "privacy",
    title: "Who can view my uploaded resumes and interview recordings?",
    content:
      "Only you inside your private workspace. Documents travel over encrypted TLS connections, are never sold to third-party recruiters, and can be exported or permanently deleted anytime.",
  },
];

/**
 * HomeFaqSection — Clean Editorial FAQ Block with Generous Spacing
 */
export function HomeFaqSection() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-24 border-t border-[#E2E8F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[38px] leading-[1.15] text-[#161B1D] mb-3">
            Frequently asked questions about Hirevix
          </h2>
          <p className="text-[15px] text-[#47545B] m-0">
            Clear answers on ATS scoring accuracy, AI privacy, templates, and PDF exports.
          </p>
        </div>

        <Accordion items={FAQ_ITEMS} defaultExpanded={["ats-engine"]} variant="divider" />
      </div>
    </section>
  );
}

export default HomeFaqSection;
