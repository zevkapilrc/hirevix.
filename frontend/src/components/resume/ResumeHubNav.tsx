"use client";

import React from "react";
import {
  LayoutGrid,
  ScanLine,
  FileEdit,
  Target,
  MailCheck,
  FolderOpen,
  LayoutTemplate,
  ShieldCheck,
} from "lucide-react";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";

export type ResumeHubTab =
  | "overview"
  | "analyze"
  | "builder"
  | "tailor"
  | "cover-letter"
  | "my-resumes"
  | "templates";

interface ResumeHubNavProps {
  activeTab: ResumeHubTab;
  inAppShell?: boolean;
}

const RESUME_NAV_ITEMS: PlatformLabelItem[] = [
  {
    id: "overview",
    label: "Resume Overview",
    shortLabel: "Overview",
    href: "/resume",
    icon: LayoutGrid,
    description: "Resume intelligence suite overview and quick actions",
  },
  {
    id: "analyze",
    label: "28-Point ATS",
    shortLabel: "ATS Check",
    href: "/resume/analyze",
    icon: ScanLine,
    description: "Deterministic 28-point ATS audit and parser check",
  },
  {
    id: "builder",
    label: "Resume Studio",
    shortLabel: "Studio",
    href: "/resume/builder",
    icon: FileEdit,
    description: "A4 vector resume editor and instant PDF export",
  },
  {
    id: "tailor",
    label: "JD Tailor",
    href: "/resume/tailor",
    icon: Target,
    description: "Match resume bullets against any job description",
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    href: "/cover-letter",
    icon: MailCheck,
    description: "Paired cover letter studio with tone refinement",
  },
  {
    id: "my-resumes",
    label: "My Resumes",
    href: "/resume/my-resumes",
    icon: FolderOpen,
    description: "Saved drafts, version history, and score comparison",
  },
  {
    id: "templates",
    label: "Templates",
    href: "/resume/templates",
    icon: LayoutTemplate,
    description: "ATS-verified resume layouts",
  },
];

export function ResumeHubNav({
  activeTab,
  inAppShell = false,
}: ResumeHubNavProps) {
  return (
    <FixedPlatformLabelBar
      inAppShell={inAppShell}
      testIdPrefix="resume"
      ariaLabel="Resume Suite Navigation"
      activeId={activeTab}
      items={RESUME_NAV_ITEMS}
      rightSlot={
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#49376F] shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
          <span>28-Point ATS Verified</span>
        </span>
      }
    />
  );
}

export default ResumeHubNav;
