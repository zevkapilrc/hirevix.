"use client";

import React, { createContext, useContext } from "react";
import {
  Compass,
  BookOpen,
  CalendarCheck,
  BarChart3,
  Target,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";

export type InterviewNavTabId =
  | "overview"
  | "questions"
  | "prep"
  | "analytics";

export const InterviewShellContext = createContext<{
  activeTab: InterviewNavTabId;
  onSelectTab: (tab: InterviewNavTabId) => void;
} | null>(null);

interface Props {
  activeTab: InterviewNavTabId;
  targetRole?: string;
  readinessScore?: number;
}

export function buildInterviewNavItems(
  readinessScore?: number
): PlatformLabelItem[] {
  const hasScore = typeof readinessScore === "number" && readinessScore > 0;
  return [
    {
      id: "overview",
      label: "Interview Hub",
      shortLabel: "Overview",
      href: "/interview",
      icon: Compass,
      ...(hasScore ? { badge: `${Math.round(readinessScore)}%` } : {}),
      description: "Preparation hub & readiness",
    },
    {
      id: "questions",
      label: "Question Bank",
      shortLabel: "Questions",
      href: "/interview/questions",
      icon: BookOpen,
      description: "10,000+ curated questions & coding problems",
    },
    {
      id: "prep",
      label: "Preparation Plan",
      shortLabel: "Prep Plan",
      href: "/interview/prep",
      icon: CalendarCheck,
      description: "Personalized structured practice",
    },
    {
      id: "analytics",
      label: "Performance & Analytics",
      shortLabel: "Analytics",
      href: "/interview/analytics",
      icon: BarChart3,
      description: "Detailed readiness & weak-topic trends",
    },
  ];
}

export function InterviewHubNav({
  activeTab,
  targetRole,
  readinessScore,
}: Props) {
  const shellCtx = useContext(InterviewShellContext);
  const profile = useCareerProfileStore((s) => s.profile);

  if (shellCtx) {
    return null;
  }

  const displayRole =
    targetRole ||
    profile.targetRoles?.[0] ||
    profile.currentRole ||
    "Software Systems Engineer";

  const displayScore =
    typeof readinessScore === "number"
      ? readinessScore
      : profile.interviewPrep?.readinessScore;

  const items = buildInterviewNavItems(displayScore);

  return (
    <FixedPlatformLabelBar
      inAppShell
      testIdPrefix="interview"
      ariaLabel="Interview Arena Navigation"
      activeId={activeTab}
      items={items}
      rightSlot={
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#C9DFD2] text-[11px] font-medium text-[#18221E] shadow-2xs">
          <Target className="w-3.5 h-3.5 text-[#174C3C] shrink-0" />
          <span className="truncate max-w-[160px]">{displayRole}</span>
        </span>
      }
    />
  );
}

export default InterviewHubNav;
