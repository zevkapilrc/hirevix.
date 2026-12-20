"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from "lucide-react";

export default function HomepageResumeAnalyzer() {
  const pillars = [
    { label: "Formatting & Layout", score: 96, color: "#16A34A", status: "Optimal" },
    { label: "Technical Skills", score: 95, color: "#16A34A", status: "Verified" },
    { label: "Keyword Alignment", score: 92, color: "#000000", status: "Strong" },
    { label: "Work Experience", score: 88, color: "#000000", status: "Calibrated" },
    { label: "Measurable Impact", score: 82, color: "#B39A72", status: "Actionable" },
  ];

  const features = [
    "Identify missing contact details, sections, and structural headers",
    "Detect weak, passive bullet points and suggest quantified metrics",
    "Highlight high-priority skill gaps against target industry benchmarks",
    "Improve semantic keyword alignment for Workday, Greenhouse and Taleo",
    "Compare your original draft directly against the AI-optimized version",
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC]/80">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ── LEFT: Large ATS Score Visualization & Diagnostic Breakdown ── */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-8 shadow-lg text-left">
              
              {/* Header Score Overview */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#E6E1EC]">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                    Deterministic ATS Audit
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <span className="text-5xl font-black text-[#28252D] tracking-tight">87</span>
                    <span className="text-lg font-bold text-[#7E778B]">/ 100</span>
                    <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-bold font-mono bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/30">
                      +18 improvement
                    </span>
                  </div>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] text-[#16A34A] border border-[#16A34A]/30 flex items-center justify-center font-black text-xl shadow-2xs">
                  A
                </div>
              </div>

              {/* 5-Pillar Diagnostics Breakdown */}
              <div className="space-y-4">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Scoring Pillars
                </div>

                {pillars.map((pillar) => (
                  <div key={pillar.label} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-[#575163]">{pillar.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-[#7E778B]">{pillar.status}</span>
                        <span className="font-mono font-bold text-[#28252D]">{pillar.score}%</span>
                      </div>
                    </div>
                    {/* Progress Track */}
                    <div className="w-full h-2 rounded-full bg-[#E6E1EC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pillar.score}%`, backgroundColor: pillar.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Heuristic Footer Note */}
              <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex items-center gap-2 text-xs text-[#7E778B]">
                <ShieldCheck size={16} className="text-[#16A34A] shrink-0" />
                <span>Calibrated across 28 compliance checks for Taleo, Workday, and Lever parsers.</span>
              </div>

            </div>
          </div>

          {/* ── RIGHT: Value Proposition & Feature Checklist ── */}
          <div className="lg:col-span-6 text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D] block mb-2.5">
              Deep Content Intelligence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#28252D] tracking-tight leading-[1.15] mb-5">
              Know what your resume is really saying.
            </h2>
            <p className="text-base sm:text-lg text-[#7E778B] leading-relaxed mb-8">
              Hirevix. analyzes your resume against structure, skills, achievements, keywords, and job requirements to pinpoint exactly how recruiters and screening algorithms evaluate your profile.
            </p>

            {/* Checklist */}
            <ul className="space-y-3.5 mb-8">
              {features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#575163]">
                  <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div>
              <Link
                href="/resume-ai"
                className="no-underline inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#5F4A8B] text-white text-[15px] font-semibold tracking-tight shadow-sm hover:bg-[#49376F] transition-all hover:shadow active:scale-[0.99]"
              >
                <span>Analyze My Resume</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
