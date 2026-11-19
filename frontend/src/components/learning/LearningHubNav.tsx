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
      count: 6,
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
      <div className="bg-white rounded-2xl border border-[#E9E2FF] p-1.5 shadow-2xs flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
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
                <Icon
                  size={14}
                  className={isActive ? "text-white" : "text-[#6941F5]"}
                />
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
            <GraduationCap size={14} className="text-[#6941F5]" />
            <span>Target Goal:</span>
            <span className="font-bold text-[#17143F]">{targetRole}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningHubNav;

