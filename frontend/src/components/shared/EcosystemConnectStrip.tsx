"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Compass, FileText, GraduationCap, Mic } from "lucide-react";

export type EcosystemSurface = "career" | "jobs" | "learning" | "interview";

interface Props {
  current: EcosystemSurface;
  targetRole?: string;
}

const LINKS_BY_SURFACE: Record<
  EcosystemSurface,
  Array<{
    id: string;
    label: string;
    detail: string;
    href: (role: string) => string;
    icon: React.ComponentType<{ className?: string }>;
    tone: string;
  }>
> = {
  career: [
    {
      id: "jobs",
      label: "Matched Jobs",
      detail: "Apply directly on company portals",
      href: (r) => `/jobs?q=${encodeURIComponent(r)}`,
      icon: Briefcase,
      tone: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
    },
    {
      id: "learning",
      label: "Close Skill Gaps",
      detail: "Structured paths & courses",
      href: () => "/learning/paths",
      icon: GraduationCap,
      tone: "bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]",
    },
    {
      id: "interview",
      label: "Practice Interviews",
      detail: "Role-calibrated mock loops",
      href: () => "/interview",
      icon: Mic,
      tone: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
    },
  ],
  jobs: [
    {
      id: "career",
      label: "Skill Gap Check",
      detail: "Compare against target bar",
      href: () => "/career/skill-gap",
      icon: Compass,
      tone: "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
    },
    {
      id: "resume",
      label: "Tailor Resume",
      detail: "Align bullets to JD",
      href: () => "/resume/tailor",
      icon: FileText,
      tone: "bg-[#F7F5F2] text-[#5F4A8B] border-[#B8DFCD]",
    },
    {
      id: "interview",
      label: "Prep Interview",
      detail: "Role & HR drill room",
      href: () => "/interview",
      icon: Mic,
      tone: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
    },
  ],
  learning: [
    {
      id: "career",
      label: "Career Roadmap",
      detail: "Sync milestones & readiness",
      href: () => "/career/roadmap",
      icon: Compass,
      tone: "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
    },
    {
      id: "jobs",
      label: "Explore Open Roles",
      detail: "Put new skills to work",
      href: (r) => `/jobs?q=${encodeURIComponent(r)}`,
      icon: Briefcase,
      tone: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
    },
    {
      id: "interview",
      label: "Test in Mock Loop",
      detail: "Verify technical recall",
      href: () => "/interview",
      icon: Mic,
      tone: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
    },
  ],
  interview: [
    {
      id: "resume",
      label: "Resume Audit",
      detail: "Verify claims & bullets",
      href: () => "/resume/analyze",
      icon: FileText,
      tone: "bg-[#F7F5F2] text-[#5F4A8B] border-[#B8DFCD]",
    },
    {
      id: "career",
      label: "Career Twin",
      detail: "Track readiness & gaps",
      href: () => "/career/twin",
      icon: Compass,
      tone: "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
    },
    {
      id: "jobs",
      label: "Apply to Roles",
      detail: "Direct company applications",
      href: (r) => `/jobs?q=${encodeURIComponent(r)}`,
      icon: Briefcase,
      tone: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
    },
  ],
};

export function EcosystemConnectStrip({ current, targetRole = "Software Engineer" }: Props) {
  const items = LINKS_BY_SURFACE[current];

  return (
    <section
      aria-label="Connected Career Ecosystem"
      className="rounded-2xl bg-white border border-[#DCE7E2] p-4 sm:p-5 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#7E778B]">
          Connected Hirevix Workflow
        </span>
        <span className="type-tech-label text-[10.5px] text-[#5F4A8B] truncate">
          Synced to {targetRole}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href(targetRole)}
              className="group p-3 rounded-xl bg-[#F9FBFA] hover:bg-[#F7F5F2]/60 border border-[#DCE7E2] hover:border-[#5F4A8B]/35 flex items-center justify-between gap-3 no-underline transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${item.tone}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="type-button text-xs font-semibold text-[#28252D] truncate">
                    {item.label}
                  </div>
                  <div className="type-body text-[11px] text-[#7E778B] truncate">
                    {item.detail}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#7E778B] group-hover:text-[#5F4A8B] shrink-0 transition-colors" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
