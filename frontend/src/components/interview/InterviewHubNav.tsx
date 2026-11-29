"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  BookOpen,
  CalendarCheck,
  Video,
  Target,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

export type InterviewNavTabId = "overview" | "questions" | "prep" | "mock" | "analytics";

interface Props {
  activeTab: InterviewNavTabId;
  targetRole?: string;
  readinessScore?: number;
}

export function InterviewHubNav({
  activeTab,
  targetRole,
  readinessScore,
}: Props) {
  const pathname = usePathname();
  const profile = useCareerProfileStore((s) => s.profile);

  const displayRole =
    targetRole ||
    profile.targetRoles?.[0] ||
    profile.currentRole ||
    "Software Systems Engineer";

  const displayScore =
    readinessScore ?? profile.interviewPrep?.readinessScore ?? 78;

  const TABS = [
    {
      id: "overview" as const,
      label: "Interview Overview",
      href: "/interview",
      icon: Compass,
      description: "Preparation hub & readiness",
    },
    {
      id: "questions" as const,
      label: "Question Bank",
      href: "/interview/questions",
      icon: BookOpen,
      description: "Curated questions & guides",
    },
    {
      id: "prep" as const,
      label: "Preparation Plan",
      href: "/interview/prep",
      icon: CalendarCheck,
      description: "21-day structured practice",
    },
    {
      id: "mock" as const,
      label: "Mock Interview",
      href: "/interview/mock",
      icon: Video,
      description: "Realistic 5-round simulation",
    },
    {
      id: "analytics" as const,
      label: "Performance & Analytics",
      href: "/interview/analytics",
      icon: BarChart3,
      description: "Detailed readiness & trends",
    },
  ];

  return (
    <div className="w-full space-y-4 mb-6">
      {/* ── Sub-Navigation Tabs ── */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-1.5 shadow-2xs flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[40px] rounded-[9px] font-sans text-xs font-semibold transition-all no-underline shrink-0 snap-start ${
                isActive
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#34D399]" : "text-[#64748B]"}`} />
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-md font-mono font-semibold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                {tab.id === "overview"
                  ? `${displayScore}% Ready`
                  : tab.id === "questions"
                  ? "Library"
                  : tab.id === "prep"
                  ? "21 Days"
                  : tab.id === "mock"
                  ? "5 Rounds"
                  : "Analytics"}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
