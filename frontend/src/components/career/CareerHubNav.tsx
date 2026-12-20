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

const TAB_ICON_TONES: Record<CareerHubNavTab, { idle: string; active: string }> = {
  overview: { idle: "text-[#5F4A8B] bg-[#F7F5F2]", active: "text-white bg-white/20" },
  explorer: { idle: "text-[#4F46E5] bg-[#EEF2FF]", active: "text-white bg-white/20" },
  roadmap: { idle: "text-[#0F766E] bg-[#F0FDFA]", active: "text-white bg-white/20" },
  "skill-gap": { idle: "text-[#D97706] bg-[#FFFBEB]", active: "text-white bg-white/20" },
  twin: { idle: "text-[#7C3AED] bg-[#F5F3FF]", active: "text-white bg-white/20" },
  missions: { idle: "text-[#E11D48] bg-[#FFF1F2]", active: "text-white bg-white/20" },
  passport: { idle: "text-[#2563EB] bg-[#EFF6FF]", active: "text-white bg-white/20" },
};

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
    <div className="w-full space-y-3 sm:space-y-4 font-sans">
      {/* Breadcrumb Strip */}
      <div className="flex items-center gap-2 text-xs text-ink-500 font-medium overflow-hidden">
        <Link
          href="/dashboard"
          className="hover:text-ink-950 transition no-underline text-ink-500 shrink-0"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-ink-400 shrink-0" />
        <Link
          href="/career"
          className="hover:text-ink-950 transition no-underline text-ink-500 shrink-0"
        >
          Career OS
        </Link>
        <ChevronRight size={12} className="text-ink-400 shrink-0" />
        <span className="text-ink-950 font-bold truncate">{activeLabel}</span>
      </div>

      {/* Horizontal Studio Navigation Ribbon — Mobile Optimized with Snap & Edge Fade */}
      <div className="relative bg-white rounded-2xl border border-[#E6E1EC] p-1.5 shadow-[0_2px_10px_rgba(40, 37, 45,0.04)] flex flex-col xl:flex-row xl:items-center justify-between gap-2 overflow-hidden">
        <div className="relative flex-1 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-1 pr-6 xl:pr-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              const tone = TAB_ICON_TONES[tab.id];

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-all no-underline whitespace-nowrap shrink-0 snap-start ${
                    isActive
                      ? "bg-[#5F4A8B] text-white shadow-[0_4px_12px_-4px_rgba(95, 74, 139,0.45)]"
                      : "text-[#575163] hover:text-[#28252D] hover:bg-[#F4F7F6]"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg inline-flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? tone.active : tone.idle
                    }`}
                  >
                    <Icon size={13.5} strokeWidth={2.1} />
                  </span>
                  <span>{tab.label}</span>

                  {typeof tab.count === "number" && tab.count > 0 && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold leading-none tabular-nums ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#F7F5F2] text-[#5F4A8B]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          {/* Mobile right-edge scroll hint */}
          <div
            aria-hidden="true"
            className="xl:hidden pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white to-transparent"
          />
        </div>

        {(targetRole || typeof readinessScore === "number") && (
          <div className="flex items-center justify-between xl:justify-end gap-2 px-2.5 py-1.5 xl:py-0 xl:pr-3 border-t xl:border-t-0 border-[#F7F5F2] text-xs text-[#575163] shrink-0">
            {targetRole && (
              <div className="flex items-center gap-1.5 min-w-0">
                <ShieldCheck size={14} className="text-[#5F4A8B] shrink-0" />
                <span className="hidden sm:inline text-[#7E778B]">Target:</span>
                <span className="font-bold text-[#28252D] truncate">{targetRole}</span>
              </div>
            )}
            {typeof readinessScore === "number" && (
              <span className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] border border-[#D9CEE6] text-[#5F4A8B] font-mono text-[11px] font-bold tabular-nums shrink-0">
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
