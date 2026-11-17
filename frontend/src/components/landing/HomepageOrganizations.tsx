"use client";

import React from "react";
import Link from "next/link";
import { School, Users, Building, ArrowRight, ShieldCheck, BarChart3, LineChart } from "lucide-react";

export default function HomepageOrganizations() {
  const orgs = [
    {
      title: "Universities & Colleges",
      subtitle: "For Career Centers & Placement Cells",
      icon: School,
      description: "Empower graduating cohorts with institutional resume auditing, placement tracking dashboards, and automated ATS readiness certification.",
      benefits: ["Batch student resume scoring", "Placement velocity analytics", "Custom university letterheads"],
      link: "/institution",
      actionText: "For Colleges",
    },
    {
      title: "Recruitment Teams",
      subtitle: "For Talent Acquisition & Agencies",
      icon: Users,
      description: "Screen inbound applicant pools with deterministic criteria rather than opaque keyword filters, reducing time-to-interview by 40%.",
      benefits: ["Automated applicant benchmarking", "Standardized STAR evaluation", "Fraud & hallucination detection"],
      link: "/recruiter",
      actionText: "For Recruiters",
    },
    {
      title: "Enterprise Workforce",
      subtitle: "For HR & L&D Leadership",
      icon: Building,
      description: "Map internal workforce capabilities, model organizational skill gaps, and build transparent internal mobility pathways.",
      benefits: ["Enterprise skill matrix mapping", "Internal mobility roadmaps", "DPDP & GDPR compliant data tier"],
      link: "/enterprise",
      actionText: "For Enterprises",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-[#E7E3F5]/80">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17143F] block mb-2.5">
            Institutional Scale
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#1B1535] tracking-tight leading-[1.15] mb-4">
            Career intelligence for organizations.
          </h2>
          <p className="text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Help students, employees and candidates build stronger career outcomes with institutional-grade analytics and AI coaching.
          </p>
        </div>

        {/* 3 Organization Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {orgs.map((org) => {
            const Icon = org.icon;
            return (
              <div
                key={org.title}
                className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-7 text-left flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all duration-200"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E7E3F5] text-[#17143F] flex items-center justify-center mb-5 shadow-2xs">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-[#1B1535] mb-1">
                    {org.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">
                    {org.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {org.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {org.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E7E3F5]/80">
                  <Link
                    href={org.link}
                    className="no-underline inline-flex items-center gap-1.5 text-xs font-bold text-[#17143F] hover:underline"
                  >
                    <span>{org.actionText}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Institutional Action */}
        <div className="text-center">
          <Link
            href="/enterprise"
            className="no-underline inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6941F5] text-white text-sm font-semibold hover:bg-[#1B1535] transition-colors shadow-sm"
          >
            <span>Explore Organizations Platform</span>
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
