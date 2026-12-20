"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatedContent } from "@/src/components/ui/AnimatedContent";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Mic01Icon,
  Search01Icon,
  Target02Icon,
  Upload01Icon,
} from "@hugeicons/core-free-icons";

interface WorkflowStage {
  id: string;
  verb: string;
  title: string;
  description: string;
  outcome: string;
  href: string;
  cta: string;
  icon: typeof Upload01Icon;
  theme: {
    activeBorder: string;
    iconActive: string;
    iconIdle: string;
    verbColor: string;
    outcomeColor: string;
  };
}

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: "import",
    verb: "Import & Author",
    title: "Structure a linear A4 resume",
    description:
      "Upload an existing PDF or DOCX, or draft inside Hirevix Resume Studio with predictable single-column typography.",
    outcome: "Canonical baseline stored privately in your workspace",
    href: "/resume/builder",
    cta: "Open Resume Studio",
    icon: Upload01Icon,
    theme: {
      activeBorder: "border-[#6D44B8]",
      iconActive: "border-[#6D44B8] bg-[#6D44B8] text-white",
      iconIdle: "border-[#CFC7DC] bg-[#EEE8FA] text-[#6D44B8]",
      verbColor: "text-[#6D44B8]",
      outcomeColor: "text-[#6D44B8]",
    },
  },
  {
    id: "audit",
    verb: "Audit",
    title: "Inspect 28 deterministic ATS signals",
    description:
      "Verify reading sequence, contact parseability, section hierarchy, and quantified metric density identically every run.",
    outcome: "Zero black-box heuristics or score inflation",
    href: "/resume/analyze",
    cta: "Run 28-Point Audit",
    icon: Search01Icon,
    theme: {
      activeBorder: "border-[#0F766E]",
      iconActive: "border-[#0F766E] bg-[#0F766E] text-white",
      iconIdle: "border-[#B5DFDA] bg-[#E5F4F2] text-[#0F766E]",
      verbColor: "text-[#0F766E]",
      outcomeColor: "text-[#0F766E]",
    },
  },
  {
    id: "tailor",
    verb: "Tailor",
    title: "Calibrate bullets side-by-side to any JD",
    description:
      "Compare target role requirements against your experience with approve-first diffs that protect titles and dates.",
    outcome: "Every revision reviewed before merging",
    href: "/resume/tailor",
    cta: "Tailor for a Role",
    icon: Target02Icon,
    theme: {
      activeBorder: "border-[#6D44B8]",
      iconActive: "border-[#6D44B8] bg-[#6D44B8] text-white",
      iconIdle: "border-[#D9CEE6] bg-[#F7F5F2] text-[#6D44B8]",
      verbColor: "text-[#6D44B8]",
      outcomeColor: "text-[#6D44B8]",
    },
  },
  {
    id: "rehearse",
    verb: "Rehearse",
    title: "Practice live rounds and track pipelines",
    description:
      "Run HR and role-calibrated interviews grounded in your actual projects, then organize offers in one Kanban tracker.",
    outcome: "Synchronized STAR debriefs and Skill Passport",
    href: "/interview/mock",
    cta: "Start Interview Practice",
    icon: Mic01Icon,
    theme: {
      activeBorder: "border-[#2B5B84]",
      iconActive: "border-[#2B5B84] bg-[#2B5B84] text-white",
      iconIdle: "border-[#BED4EB] bg-[#EAF1F8] text-[#2B5B84]",
      verbColor: "text-[#2B5B84]",
      outcomeColor: "text-[#2B5B84]",
    },
  },
] as const;

/**
 * HomeHowItWorks - Interactive 4-stage architectural SaaS pipeline with domain-coded badges.
 */
export function HomeHowItWorks() {
  const [activeId, setActiveId] = useState<string>(WORKFLOW_STAGES[0].id);

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-5-section"
      aria-labelledby="how-it-works-5-heading"
      className="relative border-b border-[#E6E1EC] bg-[#F7F5F2] py-10 text-left sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Masthead + Forest Green & Brushed Brass Showcase Card */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2
              id="how-it-works-5-heading"
              className="mb-0 type-section-heading font-heading text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#28252D] sm:text-[42px]"
            >
              Four deliberate stages from draft to offer-ready
            </h2>

            <p className="mt-4 mb-0 text-sm leading-relaxed text-[#575163] sm:text-base">
              Every module reads from the same verified career profile so your resume structure, job calibrations, and mock interview prep never drift out of sync.
            </p>

            {/* Forest Green + Brass Hardware Showcase CTA Module */}
            <div
              data-testid="how-it-works-green-cta"
              className="mt-5 sm:mt-8 rounded-[16px] border border-[#5B34A3] bg-gradient-to-br from-[#192920] via-[#6D44B8] to-[#5B34A3] p-5 text-[#F7F5F2] shadow-[0_24px_55px_-22px_rgba(49,71,58,0.42)] sm:p-7"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D4A964]">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={15} strokeWidth={1.8} className="text-[#D4A964]" />
                <span>Ready in under 5 minutes</span>
              </div>

              <h3 className="mt-2.5 mb-0 type-section-heading font-heading text-xl font-semibold leading-snug text-white sm:text-2xl">
                Build your verified A4 baseline for free
              </h3>

              <p className="mt-2 mb-0 text-sm leading-relaxed text-[#F7F5F2]/85">
                Start with Resume Studio authoring and 28-point ATS diagnostics, with zero credit card required and zero fabricated edits.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/resume/builder"
                  data-testid="how-it-works-primary-cta"
                  data-typography-role="button"
                  className="type-button inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#F7F5F2] hover:bg-[#FFFFFF] px-5 text-sm font-semibold text-[#6D44B8] no-underline shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Start Draft Free</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.9} />
                </Link>

                <Link
                  href="/resume/analyze"
                  data-typography-role="button"
                  className="type-button inline-flex h-11 items-center justify-center rounded-[8px] border border-[#D4A964]/45 bg-white/10 px-4 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/20 whitespace-nowrap"
                >
                  <span>Check ATS Score</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Domain-Coded Workflow Stages */}
          <div className="lg:col-span-7">
            <AnimatedContent
              data-testid="how-it-works-steps"
              distance={40}
              duration={0.65}
              ease="power3.out"
              stagger={0.08}
              threshold={0.1}
              className="space-y-4"
            >
            {WORKFLOW_STAGES.map((item) => {
              const isActive = activeId === item.id;

              return (
                <div
                  key={item.id}
                  data-testid={`how-it-works-step-${item.id}`}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className={`group rounded-[12px] border p-4 transition-all duration-200 sm:p-7 ${
                    isActive
                      ? `${item.theme.activeBorder} bg-[#FFFFFF] shadow-[0_20px_48px_-28px_rgba(49,71,58,0.22)]`
                      : "border-[#E6E1EC] bg-[#F7F5F2] hover:border-[#6D44B8]/60 hover:bg-[#FFFFFF]"
                  }`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border transition-colors ${
                          isActive ? item.theme.iconActive : item.theme.iconIdle
                        }`}
                      >
                        <HugeiconsIcon icon={item.icon} size={20} strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${item.theme.verbColor}`}>
                          {item.verb}
                        </span>

                        <h3 className="mt-1 mb-0 type-section-heading font-heading text-lg font-semibold tracking-tight text-[#28252D] sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 mb-0 text-sm leading-relaxed text-[#575163]">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E1EC] pt-3.5">
                          <span className={`text-xs font-medium ${item.theme.outcomeColor}`}>
                            {item.outcome}
                          </span>

                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28252D] no-underline transition-colors hover:text-[#6D44B8]"
                          >
                            <span>{item.cta}</span>
                            <HugeiconsIcon
                              icon={ArrowRight01Icon}
                              size={14}
                              strokeWidth={1.9}
                              className="transition-transform duration-150 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            </AnimatedContent>
          </div>
        </div>

        {/* Complete 10-Step Profile-Powered User Journey */}
        <div
          data-testid="ten-step-journey"
          className="mt-10 sm:mt-14 rounded-2xl border border-[#D9CEE6] bg-white p-5 sm:p-7 shadow-level-1"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E6E1EC]">
            <div>
              <span className="type-tech-label text-[10.5px] uppercase tracking-[0.11em] text-[#6D44B8]">
                End-to-End Profile Flow
              </span>
              <h3 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0 mt-0.5">
                How your Master Profile powers all ten steps without repeat entry
              </h3>
            </div>
            <Link
              href="/onboarding"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-1.5 text-xs text-[#6D44B8] hover:text-[#5B34A3] no-underline shrink-0"
            >
              <span>Start Onboarding</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-5 gap-2.5 sm:gap-3">
            {[
              { step: "01", label: "Create your account", detail: "Firebase session linked to private workspace" },
              { step: "02", label: "Complete your profile", detail: "Personal, education, skills & goals stored once" },
              { step: "03", label: "Build or upload resume", detail: "Import PDF/DOCX or draft inside Studio" },
              { step: "04", label: "Analyze your resume", detail: "Run 28 deterministic ATS & section checks" },
              { step: "05", label: "Understand strengths & gaps", detail: "Isolate missing keywords & competencies" },
              { step: "06", label: "Explore career paths", detail: "Review Career AI & Career Twin roadmaps" },
              { step: "07", label: "Discover relevant jobs", detail: "Match profile fit & save applications" },
              { step: "08", label: "Prepare for interviews", detail: "Practice role & STAR defense drills" },
              { step: "09", label: "Develop skills cleanly", detail: "Follow gap-aligned Learning AI tracks" },
              { step: "10", label: "Track career progress", detail: "Monitor readiness inside one dashboard" },
            ].map((item) => (
              <div
                key={item.step}
                className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="type-tech-label px-2 py-0.5 rounded bg-[#F3EEF8] text-[#6D44B8] text-[10px]">
                    {item.step}
                  </span>
                </div>
                <div className="type-button text-xs text-[#28252D] leading-snug">
                  {item.label}
                </div>
                <div className="type-body text-[11px] text-[#7E778B] leading-snug">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHowItWorks;
