"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, Briefcase, CheckCircle2, ArrowRight, Sparkles, Target } from "lucide-react";

export default function HomepageAudiences() {
  const [activeTab, setActiveTab] = useState<"students" | "professionals">("students");

  const studentFeatures = [
    "First-time resume building with structured academic project templates",
    "Internship discovery filtered by entry-level skill requirements",
    "Skill gap bridging from university coursework to production tooling",
    "Campus placement mock interview rounds with behavioral feedback",
    "Visual career path planning to navigate your first 3 years in industry",
  ];

  const professionalFeatures = [
    "Executive resume restructuring emphasizing P&L and leadership scope",
    "Cross-domain transition mapping (e.g., Engineer to Product Manager)",
    "High-confidentiality job matching with salary benchmark data",
    "Advanced STAR interview rehearsal for senior and managerial loops",
    "LinkedIn & digital portfolio optimization to attract inbound executive recruiters",
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E6E4E0]/80">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header with Switcher Tabs */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Tailored Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-5">
            Engineered for every stage of your career.
          </h2>
          
          {/* Audience Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#FFFFFF] border border-[var(--hx-border)] shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab("students")}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "students"
                  ? "bg-[var(--hx-primary)] text-white shadow-xs"
                  : "text-[var(--hx-text-2)] hover:text-[var(--hx-text)]"
              }`}
            >
              <GraduationCap size={16} />
              <span>For Students & Grads</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("professionals")}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === "professionals"
                  ? "bg-[var(--hx-primary)] text-white shadow-xs"
                  : "text-[var(--hx-text-2)] hover:text-[var(--hx-text)]"
              }`}
            >
              <Briefcase size={16} />
              <span>For Experienced Professionals</span>
            </button>
          </div>
        </div>

        {/* Dynamic Card Display */}
        <div className="max-w-4xl mx-auto bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] p-8 sm:p-10 shadow-[var(--hx-shadow-md)] text-left">
          {activeTab === "students" ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2">
                  Campus to Corporate
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[var(--hx-text)] tracking-tight mb-4">
                  From classroom to career.
                </h3>
                <p className="text-sm text-[var(--hx-text-2)] leading-relaxed mb-6">
                  Turn coursework, hackathons, and student projects into recruiter-grade proof of competency. Hirevix. helps you bridge the gap between academic theory and high-demand hiring requirements.
                </p>

                <ul className="space-y-3 mb-8">
                  {studentFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hx-text-2)]">
                      <CheckCircle2 size={16} className="text-[var(--hx-success)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/resume/builder"
                  className="no-underline inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--hx-primary)] text-white text-xs font-semibold hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] transition-colors shadow-2xs"
                >
                  <span>Build Student Resume</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="md:col-span-5 bg-[var(--hx-bg)] rounded-xl border border-[var(--hx-border)] p-5 text-xs text-[var(--hx-text-2)] space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase text-[var(--hx-text-muted)]">
                  Student Kit Highlights
                </div>
                <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[var(--hx-border)]">
                  <div className="font-bold text-[var(--hx-text)] text-xs">Academic Project Structurer</div>
                  <p className="text-[11px] text-[var(--hx-text-muted)] mt-1">Converts lab assignments into GitHub-linked production case studies.</p>
                </div>
                <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[var(--hx-border)]">
                  <div className="font-bold text-[var(--hx-text)] text-xs">First-Round Placement Prep</div>
                  <p className="text-[11px] text-[var(--hx-text-muted)] mt-1">Targeted behavioral question practice for major campus recruiting drives.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2">
                  Mid & Senior Trajectory
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[var(--hx-text)] tracking-tight mb-4">
                  Your next move starts here.
                </h3>
                <p className="text-sm text-[var(--hx-text-2)] leading-relaxed mb-6">
                  Position your accumulated expertise for leadership, higher compensation bands, and strategic organizational roles with targeted impact metrics and verified career trajectory roadmaps.
                </p>

                <ul className="space-y-3 mb-8">
                  {professionalFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--hx-text-2)]">
                      <CheckCircle2 size={16} className="text-[var(--hx-success)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/resume-ai"
                  className="no-underline inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--hx-primary)] text-white text-xs font-semibold hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] transition-colors shadow-2xs"
                >
                  <span>Audit Professional Profile</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="md:col-span-5 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-5 text-xs text-[#7E778B] space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase text-[#7E778B]">
                  Executive Suite Highlights
                </div>
                <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC]">
                  <div className="font-bold text-[#28252D] text-xs">Compensation Benchmark Intel</div>
                  <p className="text-[11px] text-[#7E778B] mt-1">Real-time salary percentile data across metro technology centers.</p>
                </div>
                <div className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC]">
                  <div className="font-bold text-[#28252D] text-xs">Executive Letterheads</div>
                  <p className="text-[11px] text-[#7E778B] mt-1">C-suite presentation documents synchronized with your personal brand.</p>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
