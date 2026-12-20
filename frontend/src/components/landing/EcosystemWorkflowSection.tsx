"use client";

import React from "react";
import { Upload, Cpu, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Drop your PDF, DOCX, or any format. Our AI instantly parses every section with 99.7% accuracy.",
    color: "from-burgundy-500 to-navy-900",
    bgLight: "bg-navy-50",
    textColor: "text-navy-900",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Get AI Analysis",
    description:
      "Receive a comprehensive ATS score, keyword analysis, and actionable improvement suggestions in seconds.",
    color: "from-violet-500 to-violet-600",
    bgLight: "bg-[#E8DFF0]",
    textColor: "text-forest-600",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Optimize & Apply",
    description:
      "Apply AI-powered suggestions, tailor for specific jobs, and download your perfected resume instantly.",
    color: "from-cyan-500 to-cyan-600",
    bgLight: "bg-cyan-50",
    textColor: "text-cyan-600",
  },
];

export default function EcosystemWorkflowSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#FFFFFF] relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-50 border border-burgundy-100 text-navy-900 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-burgundy-500" />
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#28252D] tracking-tight leading-[1.1]">
            Three steps to your{" "}
            <span className="bg-gradient-to-r from-navy-900 to-violet-600 bg-clip-text text-transparent">
              perfect resume
            </span>
          </h2>
          <p className="mt-4 text-lg text-[#7E778B] leading-relaxed">
            No complex setup. No learning curve. Just upload, analyze, and improve.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative group">
                {/* Connector Line (desktop only) */}
                {idx < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[2px]">
                    <div className="w-full h-full bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full" />
                    <ArrowRight
                      size={14}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-[#575163]"
                    />
                  </div>
                )}

                <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-8 hover:border-[#E6E1EC] hover:shadow-lg transition-all duration-300 text-center group-hover:-translate-y-1">
                  {/* Step Number */}
                  <div className="text-xs font-bold text-[#575163] uppercase tracking-widest mb-4">
                    Step {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mx-auto mb-5 shadow-lg group-hover:scale-105 transition-transform`}>
                    <Icon size={24} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#28252D] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#7E778B] leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <Link
            href="/resume-ai"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold transition-all shadow-sm no-underline group"
          >
            <span>Try It Now - Free</span>
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
