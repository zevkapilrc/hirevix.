"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BookOpen01Icon,
  CheckmarkCircle02Icon,
  Layers01Icon,
} from "@hugeicons/core-free-icons";

interface LearningTrackPreview {
  id: string;
  label: string;
  gapOrigin: string;
  roadmapTitle: string;
  steps: Array<{ order: string; topic: string; kind: string }>;
}

const LEARNING_TRACKS: readonly LearningTrackPreview[] = [
  {
    id: "backend-cloud",
    label: "Backend & Cloud",
    gapOrigin: "Triggered by Career AI gap check",
    roadmapTitle: "Production Reliability & Tracing",
    steps: [
      { order: "01", topic: "OpenTelemetry Trace Propagation", kind: "Core Lab" },
      { order: "02", topic: "PostgreSQL Query Plans & Locks", kind: "Applied Guide" },
      { order: "03", topic: "Kubernetes Probes & Auto-Scaling", kind: "Roadmap Step" },
    ],
  },
  {
    id: "frontend-arch",
    label: "Frontend Systems",
    gapOrigin: "Aligned with Full-Stack target roles",
    roadmapTitle: "Accessible Design Systems & State",
    steps: [
      { order: "01", topic: "SSR Hydration & Caching Boundaries", kind: "Architecture" },
      { order: "02", topic: "WCAG 2.2 Keyboard & ARIA Patterns", kind: "Accessibility" },
      { order: "03", topic: "End-to-End Playwright Verification", kind: "Quality Check" },
    ],
  },
];

/**
 * HomeLearningSkills - 3-Column Asymmetric Architectural Curriculum Grid (#F7F5F2)
 * pairing Editorial Intent (left) + Gap-Driven Stepper (center) + Mastery Tower (right).
 */
export function HomeLearningSkills() {
  const [selectedId, setSelectedId] = useState<string>(LEARNING_TRACKS[0].id);
  const current =
    LEARNING_TRACKS.find((t) => t.id === selectedId) ?? LEARNING_TRACKS[0];

  return (
    <section
      id="learning-skills"
      data-testid="learning-skills-section"
      className="py-16 sm:py-24 bg-[#F7F5F2] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Column 1 (4 cols): Editorial Narrative */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#D9CEE6] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="type-tech-label inline-flex items-center gap-2 rounded-full border border-[#B5DFDA] bg-[#E5F4F2] px-3 py-1 text-[10.5px] uppercase tracking-[0.12em] text-[#0F766E]">
                <HugeiconsIcon icon={BookOpen01Icon} size={13} />
                <span>Learning AI</span>
              </div>

              <h2 className="type-section-heading font-heading text-[26px] sm:text-[32px] leading-[1.12] tracking-[-0.025em] text-[#28252D] m-0">
                Learn strictly what unlocks your next role.
              </h2>

              <p className="type-body text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
                Every course and roadmap milestone inside Hirevix ties back to skill gaps surfaced by your Career AI assessment and Master Profile goals.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E6E1EC] flex flex-wrap gap-2">
              <Link
                href="/learning"
                data-typography-role="button"
                className="type-button inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs no-underline transition-colors"
              >
                <span>Learning Hub</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
              </Link>
              <Link
                href="/learning/courses"
                data-typography-role="button"
                className="type-button inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#E5F4F2] border border-[#E6E1EC] text-[#28252D] text-xs no-underline transition-colors"
              >
                <span>Courses</span>
              </Link>
            </div>
          </div>

          {/* Column 2 (5 cols): Interactive Curriculum Stepper */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D9CEE6] p-6 flex flex-col justify-between gap-4 shadow-level-1">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
              <div>
                <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#0F766E]">
                  {current.gapOrigin}
                </div>
                <div className="type-section-heading text-sm sm:text-base text-[#28252D]">
                  {current.roadmapTitle}
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
                {LEARNING_TRACKS.map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setSelectedId(tr.id)}
                    className={`type-button px-2.5 py-1 rounded-lg text-[11px] border-none cursor-pointer transition-colors ${
                      selectedId === tr.id
                        ? "bg-[#6D44B8] text-white"
                        : "bg-transparent text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    {tr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {current.steps.map((st) => (
                <div
                  key={st.order}
                  className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="type-tech-label w-7 h-7 rounded-lg bg-[#E5F4F2] border border-[#B5DFDA] text-[#0F766E] inline-flex items-center justify-center text-xs shrink-0">
                      {st.order}
                    </span>
                    <span className="type-button text-xs text-[#28252D] truncate">
                      {st.topic}
                    </span>
                  </div>
                  <span className="type-tech-label px-2 py-0.5 rounded-full bg-white border border-[#E6E1EC] text-[10px] text-[#575163] shrink-0">
                    {st.kind}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-[#7E778B]">
              <span>Structured milestones</span>
              <Link
                href="/learning/paths"
                className="type-button text-[#0F766E] hover:underline no-underline"
              >
                Explore All Paths &rarr;
              </Link>
            </div>
          </div>

          {/* Column 3 (3 cols): Dark Emerald Progress Loop Card */}
          <div className="lg:col-span-3 rounded-2xl bg-gradient-to-b from-[#0F2E24] via-[#6D44B8] to-[#392A59] border border-[#5B34A3] p-6 text-white flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="type-tech-label text-[10px] uppercase tracking-[0.11em] text-[#FEF8D4]">
                Loop Closing
              </div>
              <h3 className="type-section-heading text-lg text-white m-0">
                Profile &rarr; Gap &rarr; Mastery
              </h3>
              <p className="type-body text-xs text-[#D2E6DD] m-0 leading-relaxed">
                Completed courses update your Skill Passport and unlock higher job-fit coverage automatically.
              </p>
            </div>

            <div className="space-y-2">
              {[
                "Gap-driven coursework",
                "Saved playlists & progress",
                "Synced with Career Twin",
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2 text-xs text-[#E6F2EC]">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-[#EEE8FA] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <Link
              href="/learning/my-learning"
              data-typography-role="button"
              className="type-button w-full py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs text-center inline-flex items-center justify-center gap-1.5 no-underline transition-colors"
            >
              <HugeiconsIcon icon={Layers01Icon} size={14} />
              <span>My Learning</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeLearningSkills;
