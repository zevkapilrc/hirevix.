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
    <div className="w-full space-y-3 sm:space-y-4 font-sans">
      {/* ── BREADCRUMB STRIP ── */}
      <div className="flex items-center gap-2 text-xs text-[#64748B] font-medium overflow-hidden">
        <Link
          href="/dashboard"
          className="hover:text-[#0F172A] transition no-underline text-[#64748B] shrink-0"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-[#94A3B8] shrink-0" />
        <Link
          href="/learning"
          className="hover:text-[#0F172A] transition no-underline text-[#64748B] shrink-0"
        >
          Learning Ecosystem
        </Link>
        <ChevronRight size={12} className="text-[#94A3B8] shrink-0" />
        <span className="text-[#0F172A] font-bold truncate">
          {tabs.find((t) => t.id === activeTab)?.label}
        </span>
      </div>

      {/* ── 5-TAB LEARNING SUB-NAVIGATION ── */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-1.5 shadow-2xs flex items-center justify-between gap-1 overflow-x-auto no-scrollbar snap-x">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-3.5 py-2.5 min-h-[40px] rounded-[9px] text-xs font-semibold transition-all no-underline whitespace-nowrap shrink-0 snap-start ${
                  isActive
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                }`}
              >
                <Icon
                  size={14}
                  className={isActive ? "text-[#FBBF24]" : "text-[#64748B]"}
                />
                <span>{tab.label}</span>

                {typeof tab.count === "number" && tab.count > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold leading-none ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#F1F5F9] text-[#334155]"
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
          <div className="hidden lg:flex items-center gap-2 pr-3 text-xs text-[#475569]">
            <GraduationCap size={14} className="text-[#D97706]" />
            <span>Target Goal:</span>
            <span className="font-bold text-[#0F172A]">{targetRole}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningHubNav;

