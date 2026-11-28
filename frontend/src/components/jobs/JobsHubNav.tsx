"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Bookmark,
  FileCheck2,
  KanbanSquare,
  Briefcase,
  ChevronRight,
} from "lucide-react";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";

export type JobsHubTab = "find" | "saved" | "applications" | "tracker";

interface Props {
  activeTab: JobsHubTab;
  savedCount?: number;
  applicationsCount?: number;
  targetRole?: string;
}

export function JobsHubNav({
  activeTab,
  savedCount: propSavedCount,
  applicationsCount: propApplicationsCount,
  targetRole,
}: Props) {
  const { savedJobs } = useSavedJobsStore();
  const savedCount =
    propSavedCount !== undefined
      ? propSavedCount
      : Object.keys(savedJobs || {}).length;

  const tabs = [
    {
      id: "find",
      label: "Find Jobs",
      href: "/jobs",
      icon: Search,
      description: "Discover curated career opportunities tailored to your technical profile",
    },
    {
      id: "saved",
      label: "Saved Jobs",
      href: "/jobs/saved",
      icon: Bookmark,
      count: savedCount,
      description: "Bookmarked positions shortlisted for application and review",
    },
    {
      id: "applications",
      label: "My Applications",
      href: "/jobs/applications",
      icon: FileCheck2,
      count: propApplicationsCount,
      description: "Comprehensive registry of all active and historical submissions",
    },
    {
      id: "tracker",
      label: "Application Tracker",
      href: "/jobs/tracker",
      icon: KanbanSquare,
      description: "Pipeline visualization of recruitment stages and interview milestones",
    },
  ];

  return (
    <div className="w-full max-w-full space-y-4 overflow-hidden">
      {/* ── BREADCRUMB STRIP ── */}
      <div className="flex items-center gap-2 text-xs text-[#51607A] font-medium overflow-hidden">
        <Link
          href="/dashboard"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A] truncate"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60 shrink-0" />
        <Link
          href="/jobs"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A] truncate"
        >
          Jobs Ecosystem
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60 shrink-0" />
        <span className="text-[#17143F] font-bold truncate">
          {tabs.find((t) => t.id === activeTab)?.label}
        </span>
      </div>

      {/* ── 4-TAB JOBS HUB SUB-NAVIGATION ── */}
      <div className="w-full max-w-full bg-white rounded-xl border border-[#E4E4EA] p-1 shadow-[0_1px_2px_rgba(9,9,11,0.03)] flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-[9px] text-xs font-semibold transition-all no-underline ${
                  isActive
                    ? "bg-[#8064D8] text-white shadow-[0_4px_14px_rgba(128,100,216,0.28)]"
                    : "text-[#4B4666] hover:text-[#17132B] hover:bg-[#F4F1FC]"
                }`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-[#71717A]"} />
                <span>{tab.label}</span>

                {typeof tab.count === "number" && tab.count > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold leading-none ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#F4F4F7] text-[#3F3F46]"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {targetRole && (
          <div className="hidden lg:flex items-center gap-2 pr-3 text-xs text-[#52525B]">
            <Briefcase size={13} className="text-[#5B3FD9]" />
            <span>Target:</span>
            <span className="font-bold text-[#09090B]">{targetRole}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default JobsHubNav;

