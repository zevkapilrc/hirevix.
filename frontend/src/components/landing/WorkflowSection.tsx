"use client";

import React from "react";
import Link from "next/link";
import { Upload, Sparkles, Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Create or upload",
    description: "Start from an ATS-friendly template or upload your existing resume in PDF or DOCX format.",
    icon: Upload,
    badge: "10-Sec Parse",
    highlights: ["Upload PDF/DOCX or start blank", "Automatic section extraction", "Taleo/Workday parser safety check"]
  },
  {
    step: "02",
    title: "Improve with intelligence",
    description: "Receive section-level feedback, rewrite suggestions, keyword guidance, and role-specific recommendations.",
    icon: Sparkles,
    badge: "AI Section Audit",
    highlights: ["Evidence-based section scoring", "STAR bullet point metrics generator", "Missing technical skill DNA alerts"]
  },
  {
    step: "03",
    title: "Apply with confidence",
    description: "Tailor your resume, prepare for interviews, and find opportunities aligned with your profile.",
    icon: Briefcase,
    badge: "Interview Ready",
    highlights: ["Job-description tailoring match", "Interactive interview question bank", "5-year career velocity trajectory"]
  }
];

export default function WorkflowSection() {
  return (
    <section className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <span>Guided Workflow</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            From blank page to stronger application.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            A clear, 3-step sequence designed to take the guesswork out of resume creation and career advancement.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WORKFLOW_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="p-8 rounded-3xl bg-[#101010] border border-white/[0.1] hover:border-rose-500/40 transition-all duration-300 space-y-6 flex flex-col justify-between shadow-xl group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-rose-400">{s.step}</span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-white/[0.05] text-slate-300 border border-white/[0.08] uppercase">
                      {s.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#6941F5]/20 border border-[#6941F5]/40 flex items-center justify-center text-rose-300 group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B9B2B4] leading-relaxed">{s.description}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] space-y-2">
                  {s.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/resume-ai"
            className="py-4 px-9 rounded-full text-sm font-bold text-white bg-[#6941F5] hover:bg-[#961D3B] no-underline inline-flex items-center gap-2 shadow-lg shadow-[#6941F5]/10/30 border border-rose-400/20"
          >
            <span>Start your workflow</span>
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
