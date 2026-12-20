"use client";

import React from "react";
import Link from "next/link";
import { FileText, Mail, Target, ArrowRight, CheckCircle2, Link2 } from "lucide-react";

export default function HomepageApplicationPackage() {
  const elements = [
    {
      title: "Target Job Description",
      subtitle: "Verified Keywords & Requisition",
      icon: Target,
      color: "var(--hx-jobs)",
      bgColor: "bg-[var(--hx-jobs-bg)]",
      borderColor: "border-[var(--hx-jobs)]/30",
      desc: "Extracts primary technical requirements, cultural signals, and experience baselines.",
    },
    {
      title: "ATS-Ready Resume",
      subtitle: "Hard Evidence & Achievements",
      icon: FileText,
      color: "var(--hx-resume)",
      bgColor: "bg-[var(--hx-resume-bg)]",
      borderColor: "border-[var(--hx-primary-border)]/40",
      desc: "Structures your actual career trajectory with quantified metrics and clean formatting.",
    },
    {
      title: "Synchronized Cover Letter",
      subtitle: "Strategic Narrative & Motivation",
      icon: Mail,
      color: "var(--hx-career)",
      bgColor: "bg-[var(--hx-career-bg)]",
      borderColor: "border-[var(--hx-career)]/30",
      desc: "Echoes your resume's strongest proof points in a tailored, professional personal letter.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[var(--hx-border)]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Holistic Application Suite
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-4">
            One application. One consistent story.
          </h2>
          <p className="text-base sm:text-lg text-[var(--hx-text-2)] leading-relaxed">
            Inconsistent messaging confuses recruiters. Hirevix. binds your resume, cover letter, and target job description into a cohesive application package.
          </p>
        </div>

        {/* 3 Interconnected Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {elements.map((el, i) => {
            const Icon = el.icon;
            return (
              <div
                key={el.title}
                className="bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] p-6 text-left flex flex-col justify-between hover:border-[var(--hx-primary-border)] hover:shadow-[var(--hx-shadow-hover)] hover:-translate-y-0.5 transition-all shadow-[var(--hx-shadow-sm)] relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${el.bgColor} ${el.borderColor}`}
                      style={{ color: el.color }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--hx-placeholder)]">0{i + 1}</span>
                  </div>

                  <h3 className="text-base font-bold text-[var(--hx-text)] mb-1">
                    {el.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--hx-text-muted)] mb-3">
                    {el.subtitle}
                  </p>
                  <p className="text-xs text-[var(--hx-text-2)] leading-relaxed">
                    {el.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--hx-border-light)] flex items-center gap-1.5 text-xs font-semibold text-[var(--hx-success)]">
                  <CheckCircle2 size={13} />
                  <span>Styles & Fonts Matched</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Link */}
        <div className="text-center">
          <Link
            href="/cover-letter"
            className="no-underline inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--hx-primary)] text-white text-sm font-semibold hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] transition-colors shadow-sm"
          >
            <span>Open Application Studio</span>
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
