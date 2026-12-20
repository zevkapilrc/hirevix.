"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  Target02Icon,
} from "@hugeicons/core-free-icons";

interface RoadmapTrack {
  id: string;
  roleTitle: string;
  readinessLabel: string;
  verifiedCount: string;
  stages: Array<{ step: string; title: string; summary: string; state: "Cleared" | "Active Focus" | "Target Horizon" }>;
  gaps: Array<{ skill: string; status: "Verified" | "Gap" }>;
}

const CAREER_TRACKS: readonly RoadmapTrack[] = [
  {
    id: "backend",
    roleTitle: "Backend Platform Engineer Track",
    readinessLabel: "Illustrative Progression",
    verifiedCount: "Core APIs Verified",
    stages: [
      { step: "01", title: "Full-Stack / API Foundations", summary: "REST schemas, SQL models & auth verified", state: "Cleared" },
      { step: "02", title: "Distributed Systems & Reliability", summary: "Tracing instrumentation & queue resilience", state: "Active Focus" },
      { step: "03", title: "Senior Platform Architecture", summary: "Multi-region SLOs & capacity planning", state: "Target Horizon" },
    ],
    gaps: [
      { skill: "PostgreSQL Indexing & Migrations", status: "Verified" },
      { skill: "REST & Auth Architecture", status: "Verified" },
      { skill: "Distributed Tracing & Observability", status: "Gap" },
      { skill: "Kubernetes Production Operations", status: "Gap" },
    ],
  },
  {
    id: "ai",
    roleTitle: "Applied AI & ML Engineer Track",
    readinessLabel: "Illustrative Progression",
    verifiedCount: "Python Stack Verified",
    stages: [
      { step: "01", title: "Data & Python Engineering Core", summary: "FastAPI pipelines & structured validation", state: "Cleared" },
      { step: "02", title: "LLM Evaluation & Retrieval Pipelines", summary: "Deterministic verification & latency telemetry", state: "Active Focus" },
      { step: "03", title: "Staff AI Systems Lead", summary: "Multi-model routing & reliability governance", state: "Target Horizon" },
    ],
    gaps: [
      { skill: "Structured Data Pipelines", status: "Verified" },
      { skill: "FastAPI Service Deployment", status: "Verified" },
      { skill: "Deterministic Evaluation Harnesses", status: "Gap" },
      { skill: "Latency & Cost Telemetry", status: "Gap" },
    ],
  },
];

/**
 * HomeCareerIntelligence - Warm Editorial Stone (#F6F3EC) showcase pairing our bespoke
 * isometric emerald sculpture artwork with a horizontal 3-horizon trajectory & gap matrix.
 */
export function HomeCareerIntelligence() {
  const [trackId, setTrackId] = useState<string>(CAREER_TRACKS[0].id);
  const current =
    CAREER_TRACKS.find((t) => t.id === trackId) ?? CAREER_TRACKS[0];

  return (
    <section
      id="career-intelligence"
      data-testid="career-intelligence-section"
      className="py-16 sm:py-24 bg-[#F4F7F6] border-b border-[#E6E1EC] text-left relative overflow-hidden"
    >
      {/* Calibrated architectural dotted canvas matching light theme lock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(95, 74, 139, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Editorial Artwork Hero-Pair: Left Copy (6 cols) + Right Isometric Emerald Plate (6 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="type-section-heading font-heading text-[30px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#28252D] m-0">
              See your next milestone before{" "}
              <span className="text-[#6D44B8] italic font-semibold">guessing your next move.</span>
            </h2>

            <p className="type-body text-sm sm:text-base text-[#575163] leading-[1.65] m-0 max-w-xl">
              Career AI maps proven experience against target industry tracks, separates skill gaps from verified strengths, and builds structured milestones inside Career Twin and Skill Passport.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E6E1EC]">
                {CAREER_TRACKS.map((tr) => {
                  const active = tr.id === trackId;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => setTrackId(tr.id)}
                      className={`type-button px-3 py-1.5 rounded-lg text-xs border-none cursor-pointer transition-colors ${
                        active
                          ? "bg-[#6D44B8] text-white"
                          : "bg-transparent text-[#575163] hover:text-[#28252D]"
                      }`}
                    >
                      {tr.id === "backend" ? "Backend Track" : "AI Systems Track"}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/career"
                data-typography-role="button"
                className="type-button inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs no-underline transition-colors"
              >
                <span>Open Career Intelligence</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E6E1EC] bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(40, 37, 45,0.12)]">
              <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#FAF8F5]">
                <img
                  src="/images/editorial/career-architecture-emerald.jpg"
                  alt="Isometric frosted glass and deep emerald architectural career steps"
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="mt-2.5 px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-[#28252D]">
                  <HugeiconsIcon icon={Compass01Icon} size={14} className="text-[#6D44B8]" />
                  {current.roleTitle}
                </span>
                <span className="type-tech-label text-[10px] text-[#6D44B8]">
                  {current.readinessLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal 3-Horizon Stepped Progression + Skill Gap Strip */}
        <div className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-7 space-y-6 shadow-level-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {current.stages.map((st) => {
              const isActive = st.state === "Active Focus";
              const isCleared = st.state === "Cleared";
              return (
                <div
                  key={st.step}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    isActive
                      ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-sm"
                      : "bg-[#FAF8F5] border-[#E6E1EC] text-[#28252D]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`type-tech-label px-2.5 py-0.5 rounded-md text-[10.5px] ${
                        isActive
                          ? "bg-[#FEF8D4] text-[#091410]"
                          : isCleared
                          ? "bg-[#E3F4EC] text-[#6D44B8]"
                          : "bg-white text-[#7E778B]"
                      }`}
                    >
                      HORIZON {st.step}
                    </span>
                    <span
                      className={`type-tech-label text-[10px] ${
                        isActive ? "text-[#FEF8D4]" : isCleared ? "text-[#6D44B8]" : "text-[#7E778B]"
                      }`}
                    >
                      {st.state}
                    </span>
                  </div>
                  <div>
                    <div className="type-section-heading text-sm sm:text-base">
                      {st.title}
                    </div>
                    <p className={`type-body text-xs m-0 mt-1 ${isActive ? "text-[#D2E6DD]" : "text-[#575163]"}`}>
                      {st.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-4 border-t border-[#E6E1EC]">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {current.gaps.map((g) => (
                <div
                  key={g.skill}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-between gap-2 text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-[#28252D] truncate">
                    <HugeiconsIcon
                      icon={g.status === "Verified" ? CheckmarkCircle02Icon : Target02Icon}
                      size={14}
                      className={g.status === "Verified" ? "text-[#6D44B8] shrink-0" : "text-[#0F766E] shrink-0"}
                    />
                    <span className="truncate">{g.skill}</span>
                  </span>
                  <span className={`type-tech-label text-[9.5px] shrink-0 ${g.status === "Verified" ? "text-[#6D44B8]" : "text-[#0F766E]"}`}>
                    {g.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {[
                { title: "Career Explorer", href: "/career/explorer" },
                { title: "Roadmap", href: "/career/roadmap" },
                { title: "Skill Gaps", href: "/career/skill-gap" },
                { title: "Career Twin", href: "/career/twin" },
              ].map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F7F5F2] hover:bg-[#EEE8FA] border border-[#D9CEE6] text-xs font-semibold text-[#6D44B8] flex items-center justify-between no-underline transition-colors"
                >
                  <span>{lnk.title}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeCareerIntelligence;
