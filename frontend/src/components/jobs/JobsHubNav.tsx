"use client";

import React, { createContext, useContext } from "react";
import {
  Search,
  Bookmark,
  FileCheck2,
  KanbanSquare,
  Briefcase,
} from "lucide-react";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";

export type JobsHubTab = "find" | "saved" | "applications" | "tracker";

export const JobsShellContext = createContext<{
  activeTab: JobsHubTab;
  onSelectTab: (tab: JobsHubTab) => void;
} | null>(null);

interface Props {
  activeTab: JobsHubTab;
  savedCount?: number;
  applicationsCount?: number;
  targetRole?: string;
}

export function buildJobsNavItems(
  savedCount: number,
  applicationsCount?: number
): PlatformLabelItem[] {
  return [
    {
      id: "find",
      label: "Find Jobs",
      href: "/jobs",
      icon: Search,
      description:
        "Discover curated career opportunities tailored to your technical profile",
    },
    {
      id: "saved",
      label: "Saved Jobs",
      href: "/jobs/saved",
      icon: Bookmark,
      count: savedCount > 0 ? savedCount : undefined,
      description:
        "Bookmarked positions shortlisted for application and review",
    },
    {
      id: "applications",
      label: "Applications",
      href: "/jobs/applications",
      icon: FileCheck2,
      count:
        typeof applicationsCount === "number" && applicationsCount > 0
          ? applicationsCount
          : undefined,
      description:
        "Comprehensive registry of all active and historical submissions",
    },
    {
      id: "tracker",
      label: "Tracker",
      href: "/jobs/tracker",
      icon: KanbanSquare,
      description:
        "Pipeline visualization of recruitment stages and interview milestones",
    },
  ];
}

export function JobsHubNav({
  activeTab,
  savedCount: propSavedCount,
  applicationsCount: propApplicationsCount,
  targetRole,
}: Props) {
  const shellCtx = useContext(JobsShellContext);
  const { savedJobs } = useSavedJobsStore();

  // When rendered inside JobsPlatformShell, the shell owns the top fixed bar.
  if (shellCtx) {
    return null;
  }

  const savedCount =
    propSavedCount !== undefined
      ? propSavedCount
      : Object.keys(savedJobs || {}).length;

  const items = buildJobsNavItems(savedCount, propApplicationsCount);

  return (
    <FixedPlatformLabelBar
      inAppShell
      testIdPrefix="jobs"
      ariaLabel="Jobs Ecosystem Navigation"
      activeId={activeTab}
      items={items}
      rightSlot={
        targetRole ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
            <Briefcase className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
            <span className="truncate max-w-[160px]">{targetRole}</span>
          </span>
        ) : undefined
      }
    />
  );
}

export default JobsHubNav;
