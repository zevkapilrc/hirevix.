"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  Briefcase02Icon,
  Compass01Icon,
  File01Icon,
  Mic01Icon,
  Shield01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";

interface DashboardFocusModule {
  id: string;
  label: string;
  href: string;
  summaryTitle: string;
  summaryDetail: string;
  syncedFields: string[];
  icon: typeof File01Icon;
  badgeText: string;
}

const DASHBOARD_MODULES: readonly DashboardFocusModule[] = [
  {
    id: "resume",
    label: "Resume & ATS",
    href: "/resume",
    summaryTitle: "A4 Studio + Deterministic 28-Point Parser Audit",
    summaryDetail:
      "Tracks active resume versions, parser section completeness, and formatting hygiene without arbitrary truncation.",
    syncedFields: ["Work History", "Projects", "Verified Skills"],
    icon: File01Icon,
    badgeText: "Master Sync",
  },
  {
    id: "career",
    label: "Career & Twin",
    href: "/career",
    summaryTitle: "Role Readiness & Skill Gap Trajectory",
    summaryDetail:
      "Displays role alignment milestones, verified competencies from your Skill Passport, and prioritized next steps.",
    syncedFields: ["Target Roles", "Skill Gaps", "Education"],
    icon: Compass01Icon,
    badgeText: "Roadmap Active",
  },
  {
    id: "jobs",
    label: "Jobs & Tracker",
    href: "/jobs",
    summaryTitle: "Opportunity Discovery & Application Pipeline",
    summaryDetail:
      "Organizes saved roles, qualification overlap checks, and active application statuses in one unified tracker.",
    syncedFields: ["Location Prefs", "Matched Skills", "Saved Roles"],
    icon: Briefcase02Icon,
    badgeText: "Pipeline Board",
  },
  {
    id: "interview",
    label: "Interview Prep",
    href: "/interview",
    summaryTitle: "Technical, System Design & Behavioral Arena",
    summaryDetail:
      "Logs mock interview debriefs, STAR feedback notes, and follow-up question practice calibrated to your profile.",
    syncedFields: ["Project Bullets", "STAR Notes", "Practice Logs"],
    icon: Mic01Icon,
    badgeText: "STAR Practice",
  },
  {
    id: "learning",
    label: "Learning Hub",
    href: "/learning",
    summaryTitle: "Gap-Aligned Learning Roadmaps & Resources",
    summaryDetail:
      "Surfaces course tracks and milestones linked directly to uncovered competencies so learning feeds career readiness.",
    syncedFields: ["Gap Priorities", "Saved Courses", "Milestones"],
    icon: BookOpen01Icon,
    badgeText: "Skill Growth",
  },
];

/**
 * HomeConnectedDashboard - Layered SaaS Operating System frame where an elevated
 * Obsidian Master Schema backplate overlaps the live 5-module Workspace Command card.
 */
export function HomeConnectedDashboard() {
  const [selectedId, setSelectedId] = useState<string>(DASHBOARD_MODULES[0].id);
  const current =
    DASHBOARD_MODULES.find((m) => m.id === selectedId) ?? DASHBOARD_MODULES[0];

  return (
    <section
      id="dashboard-preview"
      data-testid="connected-dashboard-section"
      className="py-16 sm:py-24 bg-[#F7F5F2] border-b border-[#E6E1EC] text-left relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Architectural Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D] m-0">
              One calm operating view{" "}
              <span className="text-[#6D44B8]">across every stage.</span>
            </h2>

            <p className="type-body text-sm sm:text-base text-[#575163] leading-[1.6] m-0">
              Monitor resume hygiene, target skill readiness, active job applications, interview drills, and learning milestones side by side inside one centralized hub.
            </p>
          </div>

          <Link
            href="/dashboard"
            data-typography-role="button"
            className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs sm:text-sm no-underline transition-colors self-start lg:self-auto shrink-0 shadow-sm"
          >
            <span>Open Workspace Dashboard</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
          </Link>
        </div>

        {/* Layered Dual-Window Composition: Dark Schema Backplate + Foreground White App Window */}
        <div className="relative pt-2 sm:pt-4">
          {/* Elevated Backplate Layer showing synchronized profile schema tokens */}
          <div className="mx-3 sm:mx-8 rounded-t-2xl bg-[#6D44B8] border border-b-0 border-[#6D44B8] px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#FEF8D4]" />
                <span className="w-2 h-2 rounded-full bg-[#EEE8FA]" />
                <span className="w-2 h-2 rounded-full bg-white/40" />
              </div>
              <span className="type-tech-label text-[10.5px] uppercase tracking-[0.1em] text-[#D2E6DD]">
                Authoritative Master Profile Schema · Single Source of Truth
              </span>
            </div>
            <span className="type-tech-label text-[10px] text-[#FEF8D4]">
              Syncing Personal, Education, Skills, Experience &amp; Goals
            </span>
          </div>

          {/* Foreground Overlapping SaaS Window */}
          <div className="rounded-2xl border border-[#B8CDC4] bg-white p-4 sm:p-7 shadow-[0_28px_68px_-22px_rgba(95, 74, 139,0.24)] space-y-5 relative z-10">
            {/* Top Bar + Module Switcher */}
            <div className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <ScoreIndicator
                  score={84}
                  maxScore={100}
                  size="sm"
                  variant="ring"
                  strokeColor="#6D44B8"
                  showTierBadge={false}
                  animate={false}
                />
                <div>
                  <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#6D44B8]">
                    Workspace Telemetry (Illustrative View)
                  </div>
                  <div className="type-section-heading text-sm sm:text-base text-[#28252D]">
                    Profile Completeness &amp; Active Module State
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DASHBOARD_MODULES.map((mod) => {
                  const active = mod.id === selectedId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      className={`type-button px-3 py-1.5 rounded-lg text-xs border cursor-pointer transition-colors ${
                        active
                          ? "bg-[#6D44B8] border-[#6D44B8] text-white"
                          : "bg-white border-[#E6E1EC] text-[#575163] hover:border-[#6D44B8]/45"
                      }`}
                    >
                      {mod.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric 5/7 Workspace Detail Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-5 rounded-xl bg-gradient-to-br from-[#0F2E24] via-[#6D44B8] to-[#392A59] border border-[#5B34A3] p-5 text-white flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#FEF8D4]">
                      <HugeiconsIcon icon={current.icon} size={15} />
                      {current.label}
                    </span>
                    <span className="type-tech-label text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 text-[#FEF8D4]">
                      {current.badgeText}
                    </span>
                  </div>

                  <h3 className="type-section-heading text-lg text-white m-0">
                    {current.summaryTitle}
                  </h3>

                  <p className="type-body text-xs sm:text-sm text-[#D2E6DD] leading-relaxed m-0">
                    {current.summaryDetail}
                  </p>

                  <div className="pt-2 space-y-1.5">
                    <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#FEF8D4]">
                      Reused Master Profile Fields
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {current.syncedFields.map((field) => (
                        <span
                          key={field}
                          className="type-tech-label px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-[10.5px] text-white"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#FEF8D4]">
                    <HugeiconsIcon icon={Shield01Icon} size={13} />
                    Zero duplicate entry
                  </span>
                  <Link
                    href={current.href}
                    data-typography-role="button"
                    className="type-button inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F7F5F2] hover:bg-white text-[#6D44B8] text-xs no-underline transition-colors"
                  >
                    <span>Open Module</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-[10px] uppercase tracking-[0.08em] text-[#6D44B8]">
                      Resume &amp; ATS State
                    </span>
                    <span className="type-tech-label text-[10px] text-[#0F766E]">
                      Deterministic
                    </span>
                  </div>
                  <div className="type-section-heading text-sm text-[#28252D]">
                    Section completeness &amp; parser readiness
                  </div>
                  <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                    Review uploaded documents, edit A4 layouts, and inspect JD tailoring snapshots cleanly without mutating your core profile.
                  </p>
                </div>

                <div className="rounded-xl bg-[#EAF1F8]/55 border border-[#BED4EB] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-[10px] uppercase tracking-[0.08em] text-[#2B5B84]">
                      Career &amp; Learning Progress
                    </span>
                    <span className="type-tech-label text-[10px] text-[#2B5B84]">
                      Goal-Aligned
                    </span>
                  </div>
                  <div className="type-section-heading text-sm text-[#28252D]">
                    Skill gaps tied directly to learning tracks
                  </div>
                  <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                    Track role readiness checkpoints alongside courses recommended from your active career goals.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FBEFEA]/50 border border-[#EAC5B8] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-[10px] uppercase tracking-[0.08em] text-[#B8563A]">
                      Job Pipeline &amp; Interviews
                    </span>
                    <span className="type-tech-label text-[10px] text-[#B8563A]">
                      Unified
                    </span>
                  </div>
                  <div className="type-section-heading text-sm text-[#28252D]">
                    Saved applications synced with STAR prep
                  </div>
                  <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                    Move roles across application stages while practicing technical and behavioral rounds calibrated to your resume.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FEF8D4]/85 border border-[#E5D2B0] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="type-tech-label text-[10px] uppercase tracking-[0.08em] text-[#7D5422] inline-flex items-center gap-1">
                      <HugeiconsIcon icon={SparklesIcon} size={12} />
                      Helix Recommendations
                    </span>
                  </div>
                  <div className="type-section-heading text-sm text-[#28252D]">
                    Contextual next actions on every login
                  </div>
                  <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                    Highlights incomplete profile signals, missing JD skills, or recommended interview rounds next in priority.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeConnectedDashboard;
