"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  FileSearch,
  Sparkles,
  Briefcase,
  TrendingUp,
  Mic,
  ArrowRight,
} from "lucide-react";

export default function HomepageWorkspaceEcosystem() {
  const features = [
    {
      number: "01",
      title: "Resume Builder",
      description: "Build polished, ATS-ready resumes with flexible templates.",
      icon: FileText,
      accentColor: "var(--hx-resume)",
      bgSoft: "var(--hx-resume-bg)",
      borderSoft: "var(--hx-primary-border)",
      href: "/resume/builder",
      actionText: "Build resume",
    },
    {
      number: "02",
      title: "Resume Analyzer",
      description: "Understand what's working, what's missing, and what recruiters see first.",
      icon: FileSearch,
      accentColor: "var(--hx-analytics)",
      bgSoft: "var(--hx-analytics-bg)",
      borderSoft: "rgba(14, 116, 144, 0.25)",
      href: "/resume-ai",
      actionText: "Analyze score",
    },
    {
      number: "03",
      title: "AI Career Copilot",
      description: "Get intelligent suggestions grounded strictly in your experience.",
      icon: Sparkles,
      accentColor: "var(--hx-ai-2)",
      bgSoft: "var(--hx-ai-soft)",
      borderSoft: "var(--hx-primary-border)",
      href: "/resume-ai",
      actionText: "Open Copilot",
    },
    {
      number: "04",
      title: "Job Intelligence",
      description: "Discover verified roles that match your skills and career targets.",
      icon: Briefcase,
      accentColor: "var(--hx-jobs)",
      bgSoft: "var(--hx-jobs-bg)",
      borderSoft: "rgba(21, 128, 61, 0.25)",
      href: "/jobs",
      actionText: "Find matches",
    },
    {
      number: "05",
      title: "Career Path",
      description: "Map the skills, roles, and milestones that move your career forward.",
      icon: TrendingUp,
      accentColor: "var(--hx-career)",
      bgSoft: "var(--hx-career-bg)",
      borderSoft: "rgba(37, 99, 235, 0.25)",
      href: "/career-path",
      actionText: "View roadmap",
    },
    {
      number: "06",
      title: "Interview Prep",
      description: "Practice role-specific questions and defend your projects in real time.",
      icon: Mic,
      accentColor: "var(--hx-interview)",
      bgSoft: "var(--hx-interview-bg)",
      borderSoft: "rgba(194, 87, 12, 0.25)",
      href: "/interview",
      actionText: "Practice now",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--hx-bg-band)] border-b border-[var(--hx-border)]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Unified Career Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-4">
            Everything you need for your next career move.
          </h2>
          <p className="text-base sm:text-lg text-[var(--hx-text-2)] leading-relaxed">
            From your first resume to your next interview, Hirevix. brings your career workflow into one intelligent workspace.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] p-6 lg:p-7 flex flex-col justify-between shadow-[var(--hx-shadow-sm)] hover:border-[var(--hx-primary-border)] hover:shadow-[var(--hx-shadow-hover)] hover:-translate-y-0.5 transition-all duration-200 group text-left"
              >
                <div>
                  {/* Top Bar: Icon + Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                      style={{
                        backgroundColor: item.bgSoft,
                        color: item.accentColor,
                        border: `1px solid ${item.borderSoft}`,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--hx-placeholder)]">
                      {item.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[var(--hx-text)] mb-2 group-hover:text-[var(--hx-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--hx-text-2)] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="pt-4 border-t border-[var(--hx-border-light)]">
                  <Link
                    href={item.href}
                    className="no-underline inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--hx-text-2)] group-hover:text-[var(--hx-primary)] transition-colors"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
