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
  SparklesIcon,
} from "@hugeicons/core-free-icons";

interface EcosystemNode {
  id: string;
  step: string;
  name: string;
  role: string;
  href: string;
  readsFrom: string;
  outputsTo: string;
  summary: string;
  icon: typeof File01Icon;
}

const ECOSYSTEM_NODES: readonly EcosystemNode[] = [
  {
    id: "resume",
    step: "01",
    name: "Resume Intelligence",
    role: "Full Extraction & 28-Point ATS",
    href: "/resume/analyze",
    readsFrom: "Uploaded PDF / DOCX & Master Profile",
    outputsTo: "Verified Skills, Timeline & ATS Gaps",
    summary:
      "Extracts complete work, education, project, and skills structure without arbitrary truncation, scores formatting deterministically, and calibrates target bullets cleanly.",
    icon: File01Icon,
  },
  {
    id: "career",
    step: "02",
    name: "Career Intelligence",
    role: "Skill Gaps, Readiness & Career Twin",
    href: "/career",
    readsFrom: "Verified Experience & Desired Role Goals",
    outputsTo: "Priority Skill Gaps & Structured Roadmap",
    summary:
      "Benchmarks where you stand against target tracks, separates verified competencies from missing requirements, and plots actionable career milestones.",
    icon: Compass01Icon,
  },
  {
    id: "learning",
    step: "03",
    name: "Learning Intelligence",
    role: "Roadmaps & Targeted Skill Acquisition",
    href: "/learning",
    readsFrom: "Identified Skill Gaps & Target Track",
    outputsTo: "Updated Competencies & Tracked Progress",
    summary:
      "Connects priority gaps straight to structured roadmaps and curated coursework so learning time translates directly into measurable role readiness.",
    icon: BookOpen01Icon,
  },
  {
    id: "jobs",
    step: "04",
    name: "Job Intelligence",
    role: "Role Discovery, Fit & Pipeline",
    href: "/jobs",
    readsFrom: "Master Profile Preferences, Location & Skills",
    outputsTo: "Role Fit Breakdown & Active Applications",
    summary:
      "Surfaces relevant India and global opportunities with transparent qualification overlap and keeps every saved role organized inside one tracker.",
    icon: Briefcase02Icon,
  },
  {
    id: "interview",
    step: "05",
    name: "Interview Intelligence",
    role: "Role-Specific Rounds & STAR Evaluation",
    href: "/interview/mock",
    readsFrom: "Active Resume Projects & Target Job Context",
    outputsTo: "Readiness Rubric & Answer Debriefs",
    summary:
      "Conducts HR, technical, and behavioral drills anchored directly in bullets from your active resume rather than disconnected script prompts.",
    icon: Mic01Icon,
  },
  {
    id: "copilot",
    step: "06",
    name: "Hirevix AI Copilot",
    role: "Centralized Context-Aware Guidance",
    href: "/helix",
    readsFrom: "Centralized AI Context Builder Across Modules",
    outputsTo: "Evidence-Grounded Answers & Module Actions",
    summary:
      "Synthesizes your profile, ATS report, skill gaps, matched roles, and interview history through centralized AI orchestration with zero fabrication.",
    icon: SparklesIcon,
  },
];

/**
 * HomeEcosystemFlow - Full-bleed Dark Obsidian Atelier (#0B120E) contrast band showcasing
 * the bespoke 3D Emerald Lattice artwork alongside the interactive 6-node system bus.
 */
export function HomeEcosystemFlow() {
  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const current =
    ECOSYSTEM_NODES.find((n) => n.id === activeId) ?? ECOSYSTEM_NODES[0];

  return (
    <section
      id="ecosystem"
      data-testid="ecosystem-section"
      className="py-16 sm:py-24 bg-[#F4F7F6] text-[#28252D] border-b border-[#E6E1EC] text-left relative overflow-hidden"
    >
      {/* Subtle precision emerald dotted canvas matching light theme lock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(95, 74, 139, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Asymmetric Split: Editorial Headline + Visual Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="type-tech-label inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] uppercase tracking-[0.12em] text-[#6D44B8]">
              Connected Ecosystem
            </span>

            <h2 className="type-section-heading font-heading text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-[#28252D] m-0">
              Six specialized engines.{" "}
              <span className="text-[#6D44B8]">One living context graph.</span>
            </h2>

            <p className="type-body text-sm sm:text-base text-[#575163] leading-[1.65] m-0 max-w-xl">
              Your Master Profile routes verified context across Resume Analysis, Skill Gaps, Career Roadmap, Learning, Job Fit, and Interview Preparation automatically.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/signup"
                data-typography-role="button"
                className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6D44B8] hover:bg-[#113A2E] text-white text-xs sm:text-sm no-underline transition-colors"
              >
                <span>Explore Hirevix Ecosystem</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
              </Link>
              <span className="type-tech-label text-[11px] text-[#6D44B8] px-3 py-1.5 rounded-xl border border-[#D9CEE6] bg-white">
                Shared Master Profile Schema
              </span>
            </div>
          </div>

          {/* Right Bespoke 3D Emerald Prism Illustration */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl border border-[#E6E1EC] bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(40, 37, 45,0.12)] overflow-hidden">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#0B120E]">
                <img
                  src="/images/editorial/copilot-lattice-dark.jpg"
                  alt="Obsidian and emerald 3D prism connected to five orbital system nodes"
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="mt-2.5 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 text-[#28252D] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span>Active Bus: {current.name}</span>
                </span>
                <span className="type-tech-label text-[10.5px] text-[#6D44B8]">
                  NODE {current.step} &middot; {current.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 6-Node System Bus + Live Readout */}
        <div className="rounded-2xl border border-[#E6E1EC] bg-white p-4 sm:p-6 space-y-5 shadow-[0_14px_40px_-18px_rgba(40, 37, 45,0.08)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
            {ECOSYSTEM_NODES.map((node, idx) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors flex flex-col justify-between gap-2.5 ${
                    selected
                      ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-[0_10px_24px_-10px_rgba(95, 74, 139,0.4)]"
                      : "bg-[#FAF8F5] hover:bg-[#F3EEF8] border-[#E6E1EC] text-[#28252D]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-7 h-7 rounded-lg inline-flex items-center justify-center border ${
                        selected
                          ? "bg-white/15 border-white/25 text-white"
                          : "bg-white border-[#E6E1EC] text-[#6D44B8]"
                      }`}
                    >
                      <HugeiconsIcon icon={node.icon} size={14} />
                    </span>
                    <span
                      className={`type-tech-label text-[10px] ${
                        selected ? "text-[#FEF8D4]" : "text-[#7E778B]"
                      }`}
                    >
                      NODE {node.step}
                    </span>
                  </div>

                  <div>
                    <div className={`type-button text-xs sm:text-[13px] ${selected ? "text-white" : "text-[#28252D]"}`}>
                      {node.name}
                    </div>
                    <div
                      className={`text-[10.5px] mt-0.5 ${
                        selected ? "text-[#D2E6DD]" : "text-[#575163]"
                      }`}
                    >
                      {idx < ECOSYSTEM_NODES.length - 1 ? "Syncs forward" : "Synthesizes all"}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="type-tech-label px-2.5 py-0.5 rounded-full bg-[#6D44B8] text-white text-[10px] uppercase">
                  Stage {current.step}
                </span>
                <span className="type-tech-label text-[10.5px] text-[#6D44B8]">
                  {current.role}
                </span>
              </div>
              <h3 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0">
                {current.name}
              </h3>
              <p className="type-body text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
                {current.summary}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white border border-[#E6E1EC] space-y-1.5">
                <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#7E778B]">
                  Inputs Consumed
                </div>
                <div className="type-button text-xs sm:text-[13px] text-[#28252D]">
                  {current.readsFrom}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] space-y-1.5">
                <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#6D44B8]">
                  Signal Synced Downstream
                </div>
                <div className="type-button text-xs sm:text-[13px] text-[#6D44B8]">
                  {current.outputsTo}
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="type-tech-label text-[10.5px] text-[#8EA398]">
                  Resume Analysis &rarr; Skill Gaps &rarr; Roadmap &rarr; Jobs &rarr; Interview Prep
                </span>
                <Link
                  href={current.href}
                  data-typography-role="button"
                  className="type-button inline-flex items-center gap-1.5 text-xs text-[#EEE8FA] hover:text-white no-underline transition-colors"
                >
                  <span>Open {current.name}</span>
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

export default HomeEcosystemFlow;
