"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  BookOpen,
  GraduationCap,
  Layers,
  FolderGit2,
  ChevronRight,
  Bookmark,
  Target,
} from "lucide-react";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";

export type LearningHubTab =
  | "explore"
  | "courses"
  | "paths"
  | "categories"
  | "mylearning";

interface Props {
  activeTab: LearningHubTab;
  targetRole?: string;
}

export function LearningHubNav({ activeTab, targetRole }: Props) {
  const { enrolledPathIds, savedResourceIds, completedModuleIds } =
    useLearningStore();

  const myLearningCount = enrolledPathIds.length + savedResourceIds.length;

  const tabs = [
    {
      id: "explore",
      label: "Explore Learning",
      href: "/learning",
      icon: Compass,
      description: "Curated learning resources, featured roadmaps, and career development",
    },
    {
      id: "courses",
      label: "Courses",
      href: "/learning/courses",
      icon: BookOpen,
      count: CURATED_FREE_RESOURCES.length,
      description: "Verified technical curriculums from top universities and open platforms",
    },
    {
      id: "paths",
      label: "Learning Paths",
      href: "/learning/paths",
      icon: GraduationCap,
      count: CAREER_LEARNING_PATHS.length,
      description: "Structured step-by-step career curriculums calibrated to industry roles",
    },
    {
      id: "categories",
      label: "Categories",
      href: "/learning/categories",
      icon: Layers,
      count: 8,
      description: "Browsable engineering taxonomy across core technical domains",
    },
    {
      id: "mylearning",
      label: "My Learning",
      href: "/learning/my-learning",
      icon: Target,
      count: myLearningCount > 0 ? myLearningCount : undefined,
      description: "Your enrolled paths, active modules, and saved resource library",
    },
  ];

  return (
    <div className="w-full space-y-4 font-sans">
      {/* ── BREADCRUMB STRIP ── */}
      <div className="flex items-center gap-2 text-xs text-[#51607A] font-medium">
        <Link
          href="/dashboard"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A]"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60" />
        <Link
          href="/learning"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A]"
        >
          Learning Ecosystem
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60" />
        <span className="text-[#17143F] font-bold">
          {tabs.find((t) => t.id === activeTab)?.label}
        </span>
      </div>

      {/* ── 5-TAB LEARNING SUB-NAVIGATION ── */}
      <div className="bg-white rounded-xl border border-[#E4E4EA] p-1 shadow-[0_1px_2px_rgba(9,9,11,0.03)] flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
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
                <Icon
                  size={14}
                  className={isActive ? "text-white" : "text-[#71717A]"}
                />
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
            <GraduationCap size={14} className="text-[#5B3FD9]" />
            <span>Target Goal:</span>
            <span className="font-bold text-[#09090B]">{targetRole}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningHubNav;

