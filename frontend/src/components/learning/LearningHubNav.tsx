"use client";

import React, { createContext, useContext } from "react";
import {
  Compass,
  BookOpen,
  Code2,
  GraduationCap,
  Layers,
  Target,
} from "lucide-react";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { SKILL_DISCOVERY_CATALOG } from "@/src/modules/learning/data/skillDiscoveryCatalog";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";

export type LearningHubTab =
  | "explore"
  | "courses"
  | "skills"
  | "categories"
  | "mylearning";

export const LearningShellContext = createContext<{
  activeTab: LearningHubTab;
  onSelectTab: (tab: LearningHubTab) => void;
} | null>(null);

interface Props {
  activeTab: LearningHubTab;
  targetRole?: string;
}

export function buildLearningNavItems(
  myLearningCount: number
): PlatformLabelItem[] {
  return [
    {
      id: "explore",
      label: "Explore Learning",
      shortLabel: "Explore",
      href: "/learning",
      icon: Compass,
      description:
        "Curated learning resources, featured roadmaps, and career development",
    },
    {
      id: "courses",
      label: "Courses",
      href: "/learning/courses",
      icon: BookOpen,
      count: CURATED_FREE_RESOURCES.length,
      description:
        "Verified technical curriculums from top universities and open platforms",
    },
    {
      id: "skills",
      label: "Free Skills",
      shortLabel: "Skills",
      href: "/learning/skills",
      icon: Code2,
      count: SKILL_DISCOVERY_CATALOG.length,
      description:
        "Discover skills, learn from verified free external resources, and track progress",
    },
    {
      id: "categories",
      label: "Categories",
      href: "/learning/categories",
      icon: Layers,
      count: 8,
      description:
        "Browsable engineering taxonomy across core technical domains",
    },
    {
      id: "mylearning",
      label: "My Learning",
      href: "/learning/my-learning",
      icon: Target,
      count: myLearningCount > 0 ? myLearningCount : undefined,
      description:
        "Your enrolled paths, active modules, and saved resource library",
    },
  ];
}

export function LearningHubNav({ activeTab, targetRole }: Props) {
  const shellCtx = useContext(LearningShellContext);
  const { enrolledPathIds, savedResourceIds } = useLearningStore();

  if (shellCtx) {
    return null;
  }

  const myLearningCount = enrolledPathIds.length + savedResourceIds.length;
  const items = buildLearningNavItems(myLearningCount);

  return (
    <FixedPlatformLabelBar
      inAppShell
      testIdPrefix="learning"
      ariaLabel="Learning Ecosystem Navigation"
      activeId={activeTab}
      items={items}
      rightSlot={
        targetRole ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
            <GraduationCap className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
            <span className="truncate max-w-[160px]">{targetRole}</span>
          </span>
        ) : undefined
      }
    />
  );
}

export default LearningHubNav;
