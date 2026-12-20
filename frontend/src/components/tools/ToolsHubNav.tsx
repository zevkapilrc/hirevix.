"use client";

import React from "react";
import {
  Wrench,
  FileText,
  PenTool,
  TrendingUp,
  Share2,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";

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

const TOOLS_NAV_ITEMS: PlatformLabelItem[] = [
  {
    id: "all",
    label: "All Career Tools",
    shortLabel: "All Tools",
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
    shortLabel: "Career Path",
    href: "/tools/career",
    icon: TrendingUp,
    description: "Trajectory simulation, seniority ladders, and skill delta audits",
  },
  {
    id: "branding",
    label: "LinkedIn & Branding",
    shortLabel: "Branding",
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

export function ToolsHubNav({ activeTab }: Props) {
  return (
    <FixedPlatformLabelBar
      testIdPrefix="tools"
      ariaLabel="Tools Navigation Tabs"
      activeId={activeTab}
      items={TOOLS_NAV_ITEMS}
      rightSlot={
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#49376F] shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
          <span>Zero Synthetic Filler</span>
        </span>
      }
    />
  );
}

export default ToolsHubNav;
