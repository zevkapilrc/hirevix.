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
      <div className="w-full max-w-full bg-white rounded-2xl border border-[#E9E2FF] p-1.5 shadow-2xs flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all no-underline ${
                  isActive
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF]"
                }`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-[#6941F5]"} />
                <span>{tab.label}</span>

                {typeof tab.count === "number" && tab.count > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold leading-none ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-[#F0ECFF] text-[#6941F5]"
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
          <div className="hidden lg:flex items-center gap-2 pr-3 text-xs text-[#51607A]">
            <Briefcase size={13} className="text-[#6941F5]" />
            <span>Target:</span>
            <span className="font-bold text-[#17143F]">{targetRole}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default JobsHubNav;

