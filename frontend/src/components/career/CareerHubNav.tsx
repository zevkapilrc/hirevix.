"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Route,
  Target,
  BrainCircuit,
  ShieldCheck,
  Award,
  Flame,
  ChevronRight,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { CAREER_ROLES_CATALOG } from "@/src/components/career/CareerWorkspaceHub";

export type CareerHubNavTab =
  | "overview"
  | "explorer"
  | "roadmap"
  | "skill-gap"
  | "twin"
  | "missions"
  | "passport";

interface Props {
  activeTab: CareerHubNavTab;
  targetRole?: string;
  readinessScore?: number;
}

export function CareerHubNav({ activeTab, targetRole, readinessScore }: Props) {
  const tabs: Array<{
    id: CareerHubNavTab;
    label: string;
    href: string;
    icon: LucideIcon;
    count?: number;
  }> = [
    {
      id: "overview",
      label: "Career Studio",
      href: "/career",
      icon: LayoutGrid,
    },
    {
      id: "explorer",
      label: "Role Explorer",
      href: "/career/explorer",
      icon: Compass,
      count: CAREER_ROLES_CATALOG.length,
    },
    {
      id: "roadmap",
      label: "Roadmap",
      href: "/career/roadmap",
      icon: Route,
    },
    {
      id: "skill-gap",
      label: "Skill Gap",
      href: "/career/skill-gap",
      icon: Target,
    },
    {
      id: "twin",
      label: "Career Twin",
      href: "/career/twin",
      icon: BrainCircuit,
    },
    {
      id: "missions",
      label: "Missions",
      href: "/career/missions",
      icon: Flame,
    },
    {
      id: "passport",
      label: "Skill Passport",
      href: "/career/skill-passport",
      icon: Award,
    },
  ];

  const activeLabel = tabs.find((t) => t.id === activeTab)?.label || "Career Studio";

  return (
    <div className="w-full space-y-4 font-sans">
      {/* Breadcrumb Strip */}
      <div className="flex items-center gap-2 text-xs text-[#51607A] font-medium">
        <Link
          href="/dashboard"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A]"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60" />
        <Link
          href="/career"
          className="hover:text-[#6941F5] transition no-underline text-[#51607A]"
        >
          Career OS
        </Link>
        <ChevronRight size={12} className="text-[#51607A]/60" />
        <span className="text-[#17143F] font-bold">{activeLabel}</span>
      </div>

      {/* Horizontal Studio Navigation Ribbon */}
      <div className="bg-white rounded-xl border border-[#E4E4EA] p-1 shadow-[0_1px_2px_rgba(9,9,11,0.03)] flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-[9px] text-xs font-semibold transition-all no-underline whitespace-nowrap shrink-0 ${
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
                    className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold leading-none ${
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

        {(targetRole || typeof readinessScore === "number") && (
          <div className="hidden xl:flex items-center gap-3 pr-3 text-xs text-[#52525B] shrink-0">
            {targetRole && (
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#059669]" />
                <span>Target:</span>
                <span className="font-bold text-[#09090B]">{targetRole}</span>
              </div>
            )}
            {typeof readinessScore === "number" && (
              <span className="px-2.5 py-1 rounded-md bg-[#F4F3FF] text-[#5B3FD9] font-mono text-[11px] font-bold">
                {Math.round(readinessScore)}% Ready
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CareerHubNav;
