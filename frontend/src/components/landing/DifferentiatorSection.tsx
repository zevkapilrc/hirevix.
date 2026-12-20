"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight } from "lucide-react";

interface MatrixRow {
  criteria: string;
  traditional: string;
  chatgpt: string;
  hirevix: string;
}

const COMPARISON_ROWS: MatrixRow[] = [
  {
    criteria: "ATS Parser Compatibility",
    traditional: "Multi-column tables and text boxes that scramble Workday and Taleo OCR extraction.",
    chatgpt: "Outputs raw markdown or unformatted text with no PDF vector rendering engine.",
    hirevix: "100% verified single-column geometry engineered for clean optical parsing.",
  },
  {
    criteria: "Hallucination Guardrails",
    traditional: "No intelligence capabilities. Manual guesswork and generic buzzword lists.",
    chatgpt: "Frequently invents false degrees, inflated revenue figures, and fabricated roles.",
    hirevix: "Strict evidence-first grounding. Suggestions draw solely from verified source experience.",
  },
  {
    criteria: "Bullet Point Impact",
    traditional: "Passive responsibility lists like 'Responsible for managing client emails'.",
    chatgpt: "Generic corporate buzzwords like 'Synergized cross-functional paradigms'.",
    hirevix: "Google XYZ standard: Accomplished [X], measured by [Y], by doing [Z].",
  },
  {
    criteria: "ATS Scoring Fidelity",
    traditional: "No scoring. Complete blind application submissions.",
    chatgpt: "Arbitrary percentage grades that fluctuate with every prompt generation.",
    hirevix: "28 deterministic mathematical checks. Same document produces the exact same score.",
  },
  {
    criteria: "Data Privacy & Isolation",
    traditional: "Resumes frequently stored insecurely or shared with third-party aggregators.",
    chatgpt: "Sensitive career history may be used for model training without explicit isolation.",
    hirevix: "AES-256 encryption at rest. Zero customer resume data used for public model training.",
  },
  {
    criteria: "Connected Application Loop",
    traditional: "Isolated template download with zero ongoing interview preparation.",
    chatgpt: "No role-specific interview simulation or competency radar.",
    hirevix: "Unified workflow: Resume Studio to ATS Audit to Requisition Tailoring to STAR Arena.",
  },
];

export default function DifferentiatorSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-semibold font-mono uppercase tracking-wider shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#3F6B50]" />
            <span>The Deterministic Advantage</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-navy-900 font-display leading-[1.12] m-0">
            Why serious applicants choose Hirevix. over generic AI tools.
          </h2>

          <p className="font-ui text-base sm:text-lg text-[#7E778B] leading-relaxed">
            The difference between getting filtered out by an automated scanner and booking interview callbacks is architectural rigor.
          </p>
        </div>

        {/* Modern Responsive Matrix Table */}
        <div className="rounded-[18px] border border-[#E6E1EC] bg-[#FFFFFF] overflow-hidden shadow-xs">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-[#FFFFFF] border-b border-[#E6E1EC] p-4 sm:p-5 text-xs font-bold text-navy-900 uppercase tracking-wider items-center">
            <div className="col-span-12 md:col-span-3 text-left font-mono">
              Evaluation Pillar
            </div>
            <div className="hidden md:block md:col-span-3 text-left text-[#7E778B] font-mono">
              Canva / MS Word
            </div>
            <div className="hidden md:block md:col-span-3 text-left text-[#7E778B] font-mono">
              Generic ChatGPT
            </div>
            <div className="hidden md:block md:col-span-3 text-left text-[#28252D] font-mono font-bold">
              Hirevix. Engine
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-[#E6E1EC]">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 text-xs items-start hover:bg-[#FFFFFF] transition-colors gap-3 md:gap-0 text-left"
              >
                {/* Criteria */}
                <div className="col-span-12 md:col-span-3 font-semibold text-navy-900 pr-4">
                  {row.criteria}
                </div>

                {/* Traditional Word / Canva */}
                <div className="col-span-12 md:col-span-3 text-[#7E778B] pr-4 flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-[#A32F2F] shrink-0 mt-0.5 md:hidden" />
                  <span>{row.traditional}</span>
                </div>

                {/* ChatGPT */}
                <div className="col-span-12 md:col-span-3 text-[#7E778B] pr-4 flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5 md:hidden" />
                  <span>{row.chatgpt}</span>
                </div>

                {/* Hirevix. OS */}
                <div className="col-span-12 md:col-span-3 font-medium text-navy-900 bg-navy-50/40 md:bg-transparent p-2.5 md:p-0 rounded-lg flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3F6B50] shrink-0 mt-0.5" />
                  <span>{row.hirevix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-2 text-center">
          <Link
            href="/resume-ai"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-ui text-xs font-semibold shadow-xs transition-colors no-underline cursor-pointer"
          >
            <span>Experience deterministic ATS evaluation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
