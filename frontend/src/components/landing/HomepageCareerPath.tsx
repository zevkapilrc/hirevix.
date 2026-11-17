"use client";

import React from "react";
import Link from "next/link";
import { TrendingUp, Compass, Sparkles, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

export default function HomepageCareerPath() {
  const stages = [
    {
      badge: "CURRENT",
      badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
      role: "Junior Data Analyst",
      experience: "0-2 Years",
      skills: ["Excel", "Basic SQL", "Reporting"],
      focus: "Mastering database queries and structured data clean-up.",
      isCurrent: true,
    },
    {
      badge: "CURRENT",
      badgeColor: "bg-slate-100 text-slate-700 border-slate-300",
      role: "Junior Data Analyst",
      experience: "0-2 Years",
      skills: ["Excel", "Basic SQL", "Reporting"],
      focus: "Mastering database queries and structured data clean-up.",
      isCurrent: true,
    },
    {
      badge: "NEXT",
      badgeColor: "bg-[#6941F5]/10 text-[#17143F] border-[#6941F5]/20",
      role: "Data Analyst",
      experience: "2-4 Years",
      skills: ["Advanced SQL", "Power BI", "Tableau", "Python"],
      focus: "Building automated executive dashboards and business KPI reports.",
    },
    {
      badge: "TARGET",
      badgeColor: "bg-[#FAF8FF] text-[#16A34A] border-[#16A34A]/30",
      role: "Senior Data Analyst",
      experience: "4-6 Years",
      skills: ["A/B Testing", "Statistical Modeling", "Stakeholder Alignment"],
      focus: "Driving cross-functional experimentation and strategic data pipelines.",
      highlight: true,
    },
    {
      badge: "FUTURE",
      badgeColor: "bg-[#6941F5]/10 text-[#17143F] border-[#6941F5]/20",
      role: "Analytics Lead",
      experience: "6+ Years",
      skills: ["Team Mentorship", "Data Strategy", "Revenue Modeling"],
      focus: "Leading engineering and product analytics roadmaps.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F5F1E9] border-b border-[#E7E3F5]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17143F] block mb-2.5">
            Trajectory Modeling
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#1B1535] tracking-tight leading-[1.15] mb-4">
            See where your skills can take you.
          </h2>
          <p className="text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Map out realistic, skill-grounded multi-phase milestone roadmaps from your current role to your dream position.
          </p>
        </div>

        {/* Stepped Horizontal Progression on Desktop / Vertical on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
          {stages.map((stage, idx) => (
            <div
              key={stage.role}
              className={`rounded-2xl border p-5 sm:p-6 text-left flex flex-col justify-between transition-all duration-200 ${
                stage.highlight
                  ? "border-[#6941F5] ring-1 ring-[#6941F5]/20 bg-[#FFFCF7] shadow-xs"
                  : "bg-[#FFFCF7] border-[#E7E3F5] hover:border-[#6941F5]/40"
              }`}
            >
              <div>
                {/* Stage Tag */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${stage.badgeColor}`}
                  >
                    {stage.badge}
                  </span>
                  <span className="text-[11px] font-mono text-[#5F5F5F]">
                    Step {idx + 1}
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-base font-bold text-[#1B1535] mb-1">
                  {stage.role}
                </h3>
                <p className="text-xs font-semibold text-[#5F5F5F] mb-4">
                  {stage.experience}
                </p>

                {/* Skills Needed */}
                <div className="space-y-2 mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#5F5F5F] block">
                    Core Competencies
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {stage.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#F5F1E9] border border-[#E7E3F5] text-[#1B1535]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Focus Milestone */}
                <p className="text-xs text-[#5F5F5F] leading-snug">
                  {stage.focus}
                </p>
              </div>

              {/* Progress Indicator for current */}
              {stage.isCurrent && (
                <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                  <CheckCircle2 size={13} />
                  <span>Current Starting Point</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Transition Recommendation Callout */}
        <div className="max-w-3xl mx-auto bg-[#6941F5]/8 rounded-2xl border border-[#E7E3F5] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FFFCF7] border border-[#E7E3F5] text-[#17143F] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#17143F]">
                AI Transition Recommendation
              </span>
              <p className="text-xs sm:text-sm text-[#1B1535] font-medium mt-0.5 leading-snug">
                &quot;Add SQL + Power BI + statistical analysis to strengthen your bridge from Junior to Senior Data Analyst.&quot;
              </p>
            </div>
          </div>

          <Link
            href="/career-path"
            className="no-underline shrink-0 px-5 py-2.5 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-semibold transition-all inline-flex items-center gap-1.5 shadow-xs"
          >
            <span>Explore My Roadmap</span>
            <ArrowRight size={13} />
          </Link>
        </div>

      </div>
    </section>
  );
}
