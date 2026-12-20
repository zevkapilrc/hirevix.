"use client";

import React from "react";
import Link from "next/link";
import { Lock, ShieldCheck, Eye, Trash2, ArrowRight } from "lucide-react";

const TRUST_PILLARS = [
  {
    title: "Isolated Processing",
    description: "Uploaded PDF and DOCX files are processed in secure, isolated buffers strictly to calculate your diagnostic audit score.",
    icon: Lock,
    badge: "Candidate Isolation",
  },
  {
    title: "Transparent Evidence Citations",
    description: "Every audit score cites exact text lines and mathematical rule logic. No black-box automated filters or mystery grades.",
    icon: Eye,
    badge: "Explainable Logic",
  },
  {
    title: "1-Click Permanent Deletion",
    description: "Delete your uploaded resumes, generated reports, practice history, and profile data permanently at any time from settings.",
    icon: Trash2,
    badge: "Data Ownership",
  },
  {
    title: "Zero Model Training",
    description: "Your resumes and employment milestones are never sold, never shared with recruiters, and never used to train public AI models.",
    icon: ShieldCheck,
    badge: "Strict Privacy",
  },
];

export default function TrustPrivacySection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-semibold font-mono uppercase tracking-wider shadow-xs">
            <Lock size={13} className="text-[#28252D]" />
            <span>Candidate Data Protection</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight leading-[1.12] m-0">
            Your career documents belong exclusively to you.
          </h2>

          <p className="font-ui text-base sm:text-lg text-[#7E778B] leading-relaxed">
            Hirevix. is built with strict privacy boundaries: isolated candidate environments, zero public AI training, and full account controls.
          </p>
        </div>

        {/* Highlight Banner Card */}
        <div className="p-7 sm:p-10 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden text-left">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#3F6B50] font-semibold uppercase tracking-wider bg-[#E8DFF0] px-3 py-1 rounded-full border border-[#B4D8C1]">
              <ShieldCheck size={14} /> Zero Public Model Training
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900 leading-tight m-0">
              Your resume data is never used to train public language models
            </h3>
            <p className="font-ui text-xs sm:text-sm text-[#62545A] leading-relaxed m-0">
              Unlike generic web tools, Hirevix. processes your resume strictly to generate your diagnostic audit and tailored suggestions. Your work history and intellectual property remain confidential.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center sm:items-end gap-2">
            <Link
              href="/privacy"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-ui text-xs font-semibold shadow-xs transition-colors no-underline cursor-pointer"
            >
              <span>Read Privacy Policy</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* 4 Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {TRUST_PILLARS.map((p, idx) => {
            const Icon = p.icon;

            return (
              <div
                key={idx}
                className="p-6 bg-[#FFFFFF] rounded-[18px] border border-[#E6E1EC] hover:border-[#CCB8C0] shadow-xs transition-colors duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 border border-[#E6E1EC] flex items-center justify-center text-[#28252D]">
                      <Icon size={18} />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] bg-navy-50 border border-[#E6E1EC] px-2 py-0.5 rounded-full">
                      {p.badge}
                    </span>
                  </div>

                  <h4 className="font-ui text-base font-bold text-navy-900 m-0">
                    {p.title}
                  </h4>

                  <p className="font-ui text-xs text-[#7E778B] leading-relaxed m-0">
                    {p.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
