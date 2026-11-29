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
    <div className="w-full space-y-3 sm:space-y-4 font-sans">
      {/* Breadcrumb Strip */}
      <div className="flex items-center gap-2 text-xs text-[#64748B] font-medium overflow-hidden">
        <Link
          href="/dashboard"
          className="hover:text-[#0F172A] transition no-underline text-[#64748B] shrink-0"
        >
          Career Platform
        </Link>
        <ChevronRight size={12} className="text-[#94A3B8] shrink-0" />
        <Link
          href="/career"
          className="hover:text-[#0F172A] transition no-underline text-[#64748B] shrink-0"
        >
          Career OS
        </Link>
        <ChevronRight size={12} className="text-[#94A3B8] shrink-0" />
        <span className="text-[#0F172A] font-bold truncate">{activeLabel}</span>
      </div>

      {/* Horizontal Studio Navigation Ribbon */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-1.5 shadow-2xs flex items-center justify-between gap-2 overflow-x-auto no-scrollbar snap-x">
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
                  className={isActive ? "text-[#38BDF8]" : "text-[#64748B]"}
                />
                <span>{tab.label}</span>

                {typeof tab.count === "number" && tab.count > 0 && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold leading-none ${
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

        {(targetRole || typeof readinessScore === "number") && (
          <div className="hidden xl:flex items-center gap-3 pr-3 text-xs text-[#475569] shrink-0">
            {targetRole && (
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#059669]" />
                <span>Target:</span>
                <span className="font-bold text-[#0F172A]">{targetRole}</span>
              </div>
            )}
            {typeof readinessScore === "number" && (
              <span className="px-2.5 py-1 rounded-md bg-[#EFF6FF] text-[#1D4ED8] font-mono text-[11px] font-bold">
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
