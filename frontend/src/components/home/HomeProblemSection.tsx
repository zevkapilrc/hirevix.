"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Layers01Icon,
} from "@hugeicons/core-free-icons";

interface FrictionPoint {
  id: string;
  challenge: string;
  symptom: string;
  fragmentedReality: string;
  hirevixResolution: string;
  moduleHref: string;
  moduleLabel: string;
}

const FRICTION_POINTS: readonly FrictionPoint[] = [
  {
    id: "resume-creation",
    challenge: "Formatting & Structuring Resumes",
    symptom: "Multi-column docs scramble parser reading order.",
    fragmentedReality:
      "Candidates rebuild layouts in generic word processors without seeing how hidden columns or textboxes fracture ATS parsing streams.",
    hirevixResolution:
      "Resume Studio pairs structured sections with linear A4 and US Letter templates that compile into clean UTF-8 vector PDFs.",
    moduleHref: "/resume/builder",
    moduleLabel: "Open Resume Studio",
  },
  {
    id: "ats-clarity",
    challenge: "Confusing ATS Compatibility",
    symptom: "Opaque percentage gauges fail to explain why resumes drop.",
    fragmentedReality:
      "Unverified scorecards assign fluctuating numbers without identifying structural parse errors, missing contact tokens, or JD gaps.",
    hirevixResolution:
      "Hirevix executes 28 deterministic rules across hierarchy, contact extractability, metric density, and keyword overlap.",
    moduleHref: "/resume/analyze",
    moduleLabel: "Inspect 28-Point Audit",
  },
  {
    id: "skill-gaps",
    challenge: "Invisible Skill Gaps",
    symptom: "Hard to pinpoint what actually blocks target roles.",
    fragmentedReality:
      "Candidates rely on scattered social posts instead of structured comparisons against their verified work history and projects.",
    hirevixResolution:
      "Career AI maps proven experience against desired target roles to isolate genuine competency gaps clearly.",
    moduleHref: "/career/skill-gap",
    moduleLabel: "Explore Skill Gaps",
  },
  {
    id: "learning-focus",
    challenge: "Unstructured Course Consumption",
    symptom: "Random tutorials rarely raise hiring readiness.",
    fragmentedReality:
      "Hours disappear across disconnected playlists with no traceable alignment to missing role qualifications.",
    hirevixResolution:
      "Learning AI anchors roadmaps and curated coursework straight to the exact gaps uncovered by Career AI.",
    moduleHref: "/learning",
    moduleLabel: "View Learning Hub",
  },
  {
    id: "job-discovery",
    challenge: "Scattered Job Tabs & Spreadsheets",
    symptom: "Tailored drafts and statuses fall out of sync.",
    fragmentedReality:
      "Saved roles live in browser bookmarks while application notes, compatibility checks, and resume snapshots drift apart.",
    hirevixResolution:
      "Job AI brings India and global opportunities, qualification matching, and Kanban tracking into one organized space.",
    moduleHref: "/jobs",
    moduleLabel: "Explore Jobs Workspace",
  },
  {
    id: "interview-prep",
    challenge: "Unprepared Interview Defense",
    symptom: "Generic trivia fails when interviewers probe specifics.",
    fragmentedReality:
      "Static flashcard prep leaves candidates flat-footed when follow-ups challenge real architecture or delivery numbers.",
    hirevixResolution:
      "Interview AI generates contextual rounds built straight from bullets inside your active resume.",
    moduleHref: "/interview/mock",
    moduleLabel: "Practice Mock Interviews",
  },
  {
    id: "career-guidance",
    challenge: "Decisions Without Unified Context",
    symptom: "Disconnected tools only ever see half your profile.",
    fragmentedReality:
      "Resumes, target goals, saved jobs, and practice loops sit in silos that force constant repetitive form entry.",
    hirevixResolution:
      "One centralized Master Profile informs every module and grounds Helix Copilot responses without fabrication.",
    moduleHref: "/career",
    moduleLabel: "Open Career Hub",
  },
];

/**
 * HomeProblemSection - Warm Editorial Alabaster (#F6F3EC) narrative band pairing magazine
 * rule typography with a stepped interactive ledger and dual-plate comparison stage.
 */
export function HomeProblemSection() {
  const [selectedId, setSelectedId] = useState<string>(FRICTION_POINTS[0].id);
  const activeIdx = Math.max(0, FRICTION_POINTS.findIndex((i) => i.id === selectedId));
  const current = FRICTION_POINTS[activeIdx] ?? FRICTION_POINTS[0];

  return (
    <section
      id="problem"
      data-testid="problem-section"
      className="py-16 sm:py-24 bg-white border-b border-[#E6E1EC] text-left relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Focused Vertical Section Header */}
        <div className="mb-10 sm:mb-12 max-w-2xl space-y-3">
          <ScrollReveal
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.05}
            smoothing={0}
            baseOpacity={0.1}
            baseRotation={2}
            baseOffset={0}
            enableBlur={true}
            blurStrength={4}
            containerClassName="m-0"
            textClassName="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D]"
          >
            Effort fails when fragmented tools break your signal.
          </ScrollReveal>
          <p className="type-body text-sm sm:text-[15.5px] text-[#575163] leading-[1.6] m-0 max-w-[60ch]">
            Students and engineers rarely struggle from lack of talent. Disconnected resumes, opaque ATS filters, blind skill gaps, and scattered job tracking slow every step.
          </p>
        </div>

        {/* Asymmetric Stepped Ledger Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Clean Editorial Index Rail */}
          <div className="lg:col-span-5 divide-y divide-[#E6E1EC] border-y border-[#E6E1EC]">
            {FRICTION_POINTS.map((item, idx) => {
              const active = item.id === selectedId;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`w-full py-3.5 px-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 border-none ${
                    active
                      ? "bg-[#F3EEF8] text-[#28252D]"
                      : "bg-transparent hover:bg-[#FAF8F5] text-[#575163]"
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`type-tech-label text-[11px] pt-0.5 shrink-0 ${
                        active ? "text-[#6D44B8] font-semibold" : "text-[#7E778B]"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <div className={`type-button text-sm leading-snug ${active ? "text-[#28252D]" : "text-[#575163]"}`}>
                        {item.challenge}
                      </div>
                      <div className="type-body text-xs text-[#7E778B] mt-0.5 truncate">
                        {item.symptom}
                      </div>
                    </div>
                  </div>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    className={`shrink-0 transition-transform ${
                      active ? "text-[#6D44B8] translate-x-0.5" : "text-[#AEA7BA]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Layered Editorial Contrast Showcase + Architectural Plate */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-2xl border border-[#E6E1EC] bg-white p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(95,74,139,0.12)] space-y-6">
              {/* Top Diagnostic Strip + Inset Editorial Plate */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-5 border-b border-[#EFEBF5]">
                <div className="sm:col-span-8 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="type-tech-label px-2.5 py-0.5 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#4A3D18] text-[10px] uppercase tracking-wider">
                      Diagnostic {String(activeIdx + 1).padStart(2, "0")} / 07
                    </span>
                    <span className="type-tech-label text-[10.5px] text-[#7E778B]">
                      System Contrast
                    </span>
                  </div>
                  <h3 className="type-section-heading text-xl sm:text-2xl text-[#28252D] m-0">
                    {current.challenge}
                  </h3>
                </div>

                <div className="sm:col-span-4 rounded-xl overflow-hidden border border-[#E6E1EC] aspect-[16/10] bg-[#FAF8F5] shadow-2xs">
                  <img
                    src="/images/editorial/plate-01-grid-proportions.jpg"
                    alt="Architectural A4 grid and editorial measurement precision plate"
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>

              {/* Contrasting Cards: Fragmented vs Unified Obsidian-Emerald */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#EAC5B8] bg-[#FBEFEA]/65 p-5 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="type-tech-label inline-block text-[10px] uppercase tracking-[0.11em] text-[#B8563A]">
                      Without System Sync
                    </span>
                    <p className="type-body text-xs sm:text-[13.5px] text-[#575163] leading-relaxed m-0">
                      {current.fragmentedReality}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#EAC5B8]/60 type-tech-label text-[10px] text-[#B8563A]">
                    Disconnected workflow state
                  </div>
                </div>

                <div className="rounded-xl border border-[#5B34A3] bg-gradient-to-br from-[#0B1712] via-[#132E24] to-[#6D44B8] p-5 text-white space-y-2.5 flex flex-col justify-between shadow-[0_18px_38px_-14px_rgba(95, 74, 139,0.45)]">
                  <div className="space-y-2">
                    <span className="type-tech-label inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.11em] text-[#FEF8D4]">
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="text-[#EEE8FA]" />
                      With Hirevix OS
                    </span>
                    <p className="type-body text-xs sm:text-[13.5px] text-[#E6F2EC] leading-relaxed m-0">
                      {current.hirevixResolution}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/15 flex items-center justify-between">
                    <span className="type-tech-label text-[10px] text-[#FEF8D4]">
                      Master Profile Synced
                    </span>
                    <HugeiconsIcon icon={Layers01Icon} size={13} className="text-[#EEE8FA]" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="type-body text-xs text-[#575163]">
                  Stored once centrally, never re-entered across tools.
                </span>
                <Link
                  href={current.moduleHref}
                  data-typography-role="button"
                  className="type-button inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#113A2E] text-white text-xs no-underline transition-colors"
                >
                  <span>{current.moduleLabel}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeProblemSection;
