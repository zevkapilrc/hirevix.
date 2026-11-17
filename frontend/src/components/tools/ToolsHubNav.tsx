"use client";

import React from "react";
import Link from "next/link";
import {
  Wrench,
  FileText,
  PenTool,
  TrendingUp,
  Share2,
  FileSearch,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export type ToolsHubTab =
  | "all"
  | "resume"
  | "writing"
  | "career"
  | "branding"
  | "jd";

interface Props {
  activeTab: ToolsHubTab;
}

export function ToolsHubNav({ activeTab }: Props) {
  const tabs = [
    {
      id: "all",
      label: "All Career Tools",
      href: "/tools",
      icon: Wrench,
      description: "Directory of focused micro-tools and career utilities",
    },
    {
      id: "resume",
      label: "Resume Tools",
      href: "/tools/resume",
      icon: FileText,
      description: "Deterministic ATS diagnostics, live A4 studio, and tailoring",
    },
    {
      id: "writing",
      label: "Writing Studio",
      href: "/tools/writing",
      icon: PenTool,
      description: "Cover letter drafter, STAR achievement rewrites, and cold outreach",
    },
    {
      id: "career",
      label: "Career Trajectory",
      href: "/tools/career",
      icon: TrendingUp,
      description: "Trajectory simulation, seniority ladders, and skill delta audits",
    },
    {
      id: "branding",
      label: "LinkedIn & Branding",
      href: "/tools/linkedin-summary",
      icon: Share2,
      description: "Headline formulas, executive about narratives, and profile preview",
    },
    {
      id: "jd",
      label: "JD Analyzer",
      href: "/tools/jd-analyzer",
      icon: FileSearch,
      description: "OCR keyword extraction, screening criteria, and requirements audit",
    },
  ];

  return (
    <div className="w-full bg-white border-b border-[#E9E2FF] sticky top-[68px] z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Platform Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 pb-2 text-xs border-b border-[#F0ECFF]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[#51607A]">
            <Link href="/" className="hover:text-[#6941F5] transition-colors font-medium">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
            <Link href="/tools" className="hover:text-[#6941F5] transition-colors font-medium">
              Tools Ecosystem
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
            <span className="text-[#6941F5] font-semibold">
              {tabs.find((t) => t.id === activeTab)?.label ?? "Utilities"}
            </span>
          </nav>

          <div className="flex items-center gap-3 text-[11px] text-[#51607A]">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Deterministic Rubrics</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#6941F5]" />
              <span>Zero Synthetic Filler</span>
            </div>
          </div>
        </div>

        {/* Tab Row */}
        <nav
          aria-label="Tools Navigation Tabs"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF]"
                }`}
                title={tab.description}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#6941F5]"}`} />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
