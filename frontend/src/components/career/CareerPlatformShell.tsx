"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import {
  LayoutGrid,
  Compass,
  Route,
  Target,
  BrainCircuit,
  Flame,
  Award,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";
import { CAREER_ROLES_CATALOG } from "@/src/components/career/CareerWorkspaceHub";
import { CareerCommandStudio } from "@/src/components/career/CareerCommandStudio";

const CareerWorkspaceHub = dynamic(
  () => import("@/src/components/career/CareerWorkspaceHub").then((m) => m.CareerWorkspaceHub),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[380px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading career module...
      </div>
    ),
  }
);

const CareerTwinWorkspace = dynamic(
  () => import("@/src/components/career/CareerTwinWorkspace"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[380px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Career Digital Twin...
      </div>
    ),
  }
);

const AdaptiveMissionsWorkspace = dynamic(
  () => import("@/src/components/career/AdaptiveMissionsWorkspace"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[380px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Adaptive Missions...
      </div>
    ),
  }
);

const SkillPassportWorkspace = dynamic(
  () => import("@/src/components/career/SkillPassportWorkspace"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[380px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Skill Passport...
      </div>
    ),
  }
);

export type CareerPlatformTab =
  | "overview"
  | "explorer"
  | "roadmap"
  | "skill-gap"
  | "twin"
  | "missions"
  | "passport";

interface CareerTabConfig {
  id: CareerPlatformTab;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  count?: number;
}

export function normalizeCareerPlatformTab(raw?: string | null): CareerPlatformTab {
  if (!raw) return "overview";
  const lower = raw.replace(/^#/, "").toLowerCase();
  if (lower === "explorer" || lower === "radar") return "explorer";
  if (lower === "roadmap" || lower === "growth-path") return "roadmap";
  if (lower === "skill-gap") return "skill-gap";
  if (lower === "twin") return "twin";
  if (lower === "missions") return "missions";
  if (lower === "passport" || lower === "skill-passport") return "passport";
  return "overview";
}

const CAREER_TABS: CareerTabConfig[] = [
  {
    id: "overview",
    label: "Career",
    shortLabel: "Career",
    icon: LayoutGrid,
  },
  {
    id: "explorer",
    label: "Role Explorer",
    shortLabel: "Roles",
    icon: Compass,
    count: CAREER_ROLES_CATALOG.length,
  },
  {
    id: "roadmap",
    label: "Roadmap",
    shortLabel: "Roadmap",
    icon: Route,
  },
  {
    id: "skill-gap",
    label: "Skill Gap",
    shortLabel: "Skill Gap",
    icon: Target,
  },
  {
    id: "twin",
    label: "Career Twin",
    shortLabel: "Twin",
    icon: BrainCircuit,
  },
  {
    id: "missions",
    label: "Missions",
    shortLabel: "Missions",
    icon: Flame,
  },
  {
    id: "passport",
    label: "Skill Passport",
    shortLabel: "Passport",
    icon: Award,
  },
];

export interface CareerPlatformShellProps {
  initialTab?: string | null;
  profileBanner?: React.ReactNode;
}

export function CareerPlatformShell({
  initialTab,
  profileBanner,
}: CareerPlatformShellProps) {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CareerPlatformTab>(() =>
    normalizeCareerPlatformTab(initialTab)
  );

  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const { context, refreshContext } = useCareerOSStore();

  const contentAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    refreshContext();
  }, [refreshContext]);

  // Read URL ?tab= or #tab on mount and hash changes without triggering Next Suspense navigation
  useEffect(() => {
    if (initialTab) return;
    const syncFromUrl = () => {
      const searchTab = new URLSearchParams(window.location.search).get("tab");
      const hashTab = window.location.hash;
      if (hashTab) {
        setActiveTab(normalizeCareerPlatformTab(hashTab));
      } else if (searchTab) {
        setActiveTab(normalizeCareerPlatformTab(searchTab));
      }
    };
    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, [initialTab]);

  const handleSelectTab = useCallback(
    (tab: CareerPlatformTab, scrollToContent = false) => {
      setActiveTab(tab);
      if (typeof window !== "undefined") {
        const nextHash = tab === "overview" ? "" : `#${tab}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(
            window.history.state,
            "",
            `${window.location.pathname}${nextHash}`
          );
        }
      }
      if (scrollToContent && contentAnchorRef.current) {
        const rect = contentAnchorRef.current.getBoundingClientRect();
        if (rect.top < 120 || rect.top > window.innerHeight * 0.72) {
          const y = window.scrollY + rect.top - 132;
          window.scrollTo({
            top: Math.max(0, y),
            behavior: reduceMotion ? "auto" : "smooth",
          });
        }
      }
    },
    [reduceMotion]
  );

  const activeConfig = useMemo(
    () => CAREER_TABS.find((t) => t.id === activeTab) || CAREER_TABS[0],
    [activeTab]
  );

  const resolvedTargetRole =
    context?.identity?.target_role ||
    activeTargetRole ||
    profile?.targetRole ||
    profile?.targetRoles?.[0] ||
    "Select Target Role";

  const verifiedSkillsCount =
    context?.skills_intelligence?.length ?? profile?.skills?.length ?? 0;

  const completedSessionsCount =
    context?.interview_summary?.completed_sessions ?? 0;

  return (
    <div
      className={`text-left max-w-7xl mx-auto ${
        activeTab === "overview" ? "space-y-3 pb-2" : "space-y-4 md:space-y-5 pb-12"
      }`}
    >
      {/* ── PERMANENT FIXED 7-TAB BAR UNDER LOGO NAVBAR (MOBILE + DESKTOP) ── */}
      <FixedPlatformLabelBar
        inAppShell
        testIdPrefix="career"
        ariaLabel="Career Platform Navigation"
        activeId={activeTab}
        onSelect={(id) => handleSelectTab(id as CareerPlatformTab, true)}
        items={CAREER_TABS.map((t) => ({
          id: t.id,
          label: t.label,
          icon: t.icon,
          count: t.count,
        }))}
        rightSlot={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
            <span className="truncate max-w-[160px]">{resolvedTargetRole}</span>
          </span>
        }
      />

      {/* ── SUB-TAB COMPACT HEADER (ONLY SHOWN WHEN LEAVING COMMAND HUB OVERVIEW) ── */}
      {activeTab !== "overview" && (
        <>
          {profileBanner && <div>{profileBanner}</div>}
          <section
            data-testid="career-platform-hero"
            aria-label="Career Platform Overview and Navigation"
            className="relative isolate overflow-hidden rounded-[20px] bg-white border border-[#E6E1EC] shadow-[0_12px_32px_-16px_rgba(95,74,139,0.16)]"
          >
            <HomeHeroBackdrop mode="mesh" />

            <div className="relative z-10 p-4 sm:p-5 lg:px-6 lg:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 text-[#575163] text-xs min-w-0">
                  <span className="type-tech-label uppercase tracking-[0.08em] text-[10.5px] text-[#5F4A8B]">
                    Career Platform
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#AEA7BA] shrink-0" />
                  <span className="font-semibold text-[#28252D] truncate">
                    {activeConfig.label}
                  </span>
                </div>
                <h1 className="type-page-heading text-xl sm:text-2xl text-[#28252D] tracking-[-0.02em] m-0">
                  {activeConfig.label} ·{" "}
                  <span className="text-[#5F4A8B]">{resolvedTargetRole}</span>
                </h1>
              </div>

              <div className="flex items-center flex-wrap gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs text-[#28252D]">
                  <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span className="type-dashboard-number tabular-nums">{verifiedSkillsCount}</span>
                  <span className="text-[#575163]">Skills</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF8D4]/75 border border-[#EDE3AE] text-xs text-[#28252D]">
                  <span className="type-dashboard-number tabular-nums">{CAREER_ROLES_CATALOG.length}</span>
                  <span className="text-[#4A3D18]">Tracks</span>
                </span>
                {completedSessionsCount > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#575163]">
                    {completedSessionsCount} drills synced
                  </span>
                )}
                <Link
                  href="/profile"
                  className="type-button h-8 px-3 rounded-xl border border-[#D9CEE6] bg-white text-xs text-[#5F4A8B] hover:border-[#5F4A8B] inline-flex items-center gap-1 no-underline"
                >
                  <span>Profile</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── DYNAMIC BELOW-THE-BAR WORKSPACE CONTENT (ONLY THIS SECTION CHANGES) ── */}
      <div
        id="career-platform-content"
        ref={contentAnchorRef}
        role="tabpanel"
        aria-label={activeConfig.label}
        className="scroll-mt-28"
      >
        {activeTab === "overview" && (
          <CareerCommandStudio embedded onSwitchTab={handleSelectTab} />
        )}
        {(activeTab === "explorer" || activeTab === "roadmap" || activeTab === "skill-gap") && (
          <CareerWorkspaceHub
            embedded
            controlledTab={activeTab}
            onNavigateTab={handleSelectTab}
          />
        )}
        {activeTab === "twin" && (
          <CareerTwinWorkspace embedded onNavigateTab={handleSelectTab} />
        )}
        {activeTab === "missions" && (
          <AdaptiveMissionsWorkspace embedded onNavigateTab={handleSelectTab} />
        )}
        {activeTab === "passport" && (
          <SkillPassportWorkspace embedded onNavigateTab={handleSelectTab} />
        )}
      </div>
    </div>
  );
}

export default CareerPlatformShell;
