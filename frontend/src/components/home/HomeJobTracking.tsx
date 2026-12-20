"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Briefcase02Icon,
  CheckmarkCircle02Icon,
  Globe02Icon,
  Layers01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

type PipelineFilter = "all" | "india" | "global";

interface RoleWorkflowSample {
  id: string;
  region: "india" | "global";
  roleTrack: string;
  regionLabel: string;
  stage: string;
  stageBadge: string;
  matchedSkills: string[];
  missingNote: string;
}

const ROLE_ARCHETYPES: readonly RoleWorkflowSample[] = [
  {
    id: "backend-in",
    region: "india",
    roleTrack: "Backend Systems Role",
    regionLabel: "India (Bengaluru / Hybrid)",
    stage: "Saved & Calibrated",
    stageBadge: "bg-[#E3F4EC] text-[#6D44B8] border-[#D9CEE6]",
    matchedSkills: ["Node.js", "PostgreSQL", "REST APIs"],
    missingNote: "Add Docker orchestration note",
  },
  {
    id: "ai-in",
    region: "india",
    roleTrack: "Applied AI Developer",
    regionLabel: "India (Hyderabad / Remote)",
    stage: "Applied",
    stageBadge: "bg-[#EAF1F8] text-[#2B5B84] border-[#BED4EB]",
    matchedSkills: ["Python", "FastAPI", "Structured Schemas"],
    missingNote: "Core backend skills match profile",
  },
  {
    id: "platform-global",
    region: "global",
    roleTrack: "Platform Software Track",
    regionLabel: "Global Remote / International",
    stage: "Interview Scheduled",
    stageBadge: "bg-[#FEF8D4] text-[#7D5422] border-[#E5D2B0]",
    matchedSkills: ["TypeScript", "System Reliability", "CI/CD"],
    missingNote: "Mock drill synced to resume",
  },
];

/**
 * HomeJobTracking - Asymmetric Top Filter + Horizontal Role Deck + Verdigris Sidebar layout
 * showcasing Job AI discovery, India/Global filtering, compatibility breakdown & Kanban tracking.
 */
export function HomeJobTracking() {
  const [regionFilter, setRegionFilter] = useState<PipelineFilter>("all");
  const filteredRoles =
    regionFilter === "all"
      ? ROLE_ARCHETYPES
      : ROLE_ARCHETYPES.filter((r) => r.region === regionFilter);

  return (
    <section
      id="jobs-tracking"
      data-testid="jobs-tracking-section"
      className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Horizontal Header + Region Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E6E1EC]">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D] m-0">
              Match roles transparently and{" "}
              <span className="text-[#6D44B8]">track every application.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
              {(
                [
                  { id: "all", label: "All Regions" },
                  { id: "india", label: "India" },
                  { id: "global", label: "Global" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setRegionFilter(f.id)}
                  className={`type-button px-3 py-1.5 rounded-lg text-xs border-none cursor-pointer transition-colors ${
                    regionFilter === f.id
                      ? "bg-[#6D44B8] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <Link
              href="/jobs"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs no-underline transition-colors"
            >
              <span>Open Jobs Hub</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </Link>
          </div>
        </div>

        {/* 8-Col Role Pipeline Stage + 4-Col Elevated Verdigris Capability Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-2xl border border-[#D9CEE6] bg-[#FAF8F5] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="type-tech-label text-[10.5px] uppercase tracking-[0.09em] text-[#0F766E]">
                Illustrative Opportunity &amp; Kanban Workflow
              </span>
              <span className="type-tech-label text-[10.5px] text-[#7E778B]">
                Profile Preferences Applied
              </span>
            </div>

            {/* Horizontal Role Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="p-4 rounded-xl bg-white border border-[#E6E1EC] shadow-2xs flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <span className={`type-tech-label inline-block px-2.5 py-0.5 rounded-full border text-[10px] ${role.stageBadge}`}>
                      {role.stage}
                    </span>
                    <div className="type-section-heading text-sm text-[#28252D]">
                      {role.roleTrack}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#7E778B]">
                      <HugeiconsIcon icon={Globe02Icon} size={12} className="text-[#0F766E]" />
                      <span>{role.regionLabel}</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#E6E1EC] space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {role.matchedSkills.map((sk) => (
                        <span
                          key={sk}
                          className="type-tech-label px-2 py-0.5 rounded bg-[#F7F5F2] text-[10px] text-[#6D44B8]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                    <div className="type-body text-[11px] text-[#575163]">
                      {role.missingNote}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom 4-Stage Pipeline Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[#E6E1EC]">
              {["Saved Roles", "Applied", "Interviewing", "Offer Review"].map((stage, i) => (
                <div
                  key={stage}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#E6E1EC] flex items-center justify-between text-xs"
                >
                  <span className="font-medium text-[#28252D]">{stage}</span>
                  <span className="type-tech-label text-[10px] text-[#0F766E]">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 4-Col Elevated Verdigris Capability Column */}
          <div className="lg:col-span-4 rounded-2xl bg-[#E5F4F2] border border-[#B5DFDA] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#B5DFDA] text-[#0F766E] type-tech-label text-[10.5px] uppercase tracking-wider">
                <HugeiconsIcon icon={Briefcase02Icon} size={13} />
                Discovery &amp; Fit
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: Search01Icon,
                    title: "India & Global Remote Search",
                    desc: "Reuses location, role & skill preferences automatically.",
                  },
                  {
                    icon: CheckmarkCircle02Icon,
                    title: "Transparent Fit Checks",
                    desc: "Contrasts matched skills against missing requirements clearly.",
                  },
                  {
                    icon: Layers01Icon,
                    title: "One Unified Kanban Board",
                    desc: "Keep saved links, tailored resumes & interviews linked.",
                  },
                ].map((c) => (
                  <div key={c.title} className="p-3 rounded-xl bg-white border border-[#C6E5E1]">
                    <div className="inline-flex items-center gap-2 type-button text-xs text-[#28252D]">
                      <HugeiconsIcon icon={c.icon} size={14} className="text-[#0F766E]" />
                      {c.title}
                    </div>
                    <p className="type-body text-[11px] text-[#575163] m-0 mt-1">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/jobs/tracker"
                className="type-button px-3 py-2 rounded-xl bg-white hover:bg-[#FAF8F5] border border-[#B5DFDA] text-xs text-[#0F766E] text-center no-underline"
              >
                Job Tracker
              </Link>
              <Link
                href="/global-jobs"
                className="type-button px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0B5B54] text-white text-xs text-center no-underline"
              >
                Global Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeJobTracking;
