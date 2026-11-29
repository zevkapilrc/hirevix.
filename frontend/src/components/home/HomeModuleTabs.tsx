"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  FileSearch,
  Compass,
  Video,
  Briefcase,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const TOOLKIT_MODULES = [
  {
    id: "builder",
    label: "Resume Studio",
    icon: FileText,
    title: "Draft in a precision dual-pane studio that keeps every section parser-safe.",
    desc: "Control spacing, typography, and A4 columns with real-time ATS feedback and instant selectable PDF exports.",
    bullets: [
      "Real-time visual margin & column balance controls",
      "Match Royal Lavender or executive themes cleanly with full contrast",
      "Import existing DOCX or PDF drafts without re-typing",
    ],
    href: "/resume/builder",
    cta: "Launch Resume Studio",
    metricLabel: "Vector Output",
    metricValue: "A4 & US Letter PDF",
    highlight: "99.4% Parser Readability",
  },
  {
    id: "ats",
    label: "ATS Checker",
    icon: FileSearch,
    title: "28 deterministic checks pinpoint formatting traps and keyword gaps.",
    desc: "Expose missing competencies, weak unquantified phrasing, and broken reading order before applying.",
    bullets: [
      "Objective deterministic engine with zero AI score fabrication",
      "Linear extracted text inspector mirroring Workday parsers",
      "Ranked quick fixes mapped to highest recruiter screening impact",
    ],
    href: "/resume/analyzer",
    cta: "Run 28-Point Check",
    metricLabel: "Diagnostic Depth",
    metricValue: "28 Verified Rules",
    highlight: "Workday & Greenhouse Safe",
  },
  {
    id: "interview",
    label: "AI HR Interview",
    icon: Video,
    title: "Practice realistic 1-on-1 HR conversations calibrated to your target role.",
    desc: "Engage in adaptive voice or typed mock interviews with live probing follow-ups and STAR scoring.",
    bullets: [
      "Questions adapt directly to projects inside your resume",
      "Structured feedback on clarity, structure, and delivery pace",
      "Curated STAR behavioral and technical question bank included",
    ],
    href: "/interview",
    cta: "Enter Mock Interview Room",
    metricLabel: "Session Format",
    metricValue: "1-on-1 Adaptive HR Call",
    highlight: "Live STAR Rubric Debrief",
  },
  {
    id: "career",
    label: "Career Twin OS",
    icon: Compass,
    title: "Benchmark promotion readiness across 6 core engineering & business axes.",
    desc: "Track resume strengths alongside interview fluency and market expectations inside one unified twin model.",
    bullets: [
      "Compare concrete competency levels against senior targets",
      "Receive prioritized weekly skill-closing missions",
      "Export shareable Proof-of-Skill Passport evidence links",
    ],
    href: "/career",
    cta: "Open Career Twin OS",
    metricLabel: "Readiness Model",
    metricValue: "6 Core Dimensions",
    highlight: "Dynamic Gap Telemetry",
  },
  {
    id: "jobs",
    label: "Job Radar",
    icon: Briefcase,
    title: "Evaluate honest compatibility scores across open roles and track submissions.",
    desc: "See exact matched vs missing skills against every job spec and jump cleanly into JD Tailoring.",
    bullets: [
      "Transparent compatibility scoring backed by real profile skills",
      "One-click launch into bespoke resume tailoring per job",
      "Organized pipeline board from saved lead to offer stage",
    ],
    href: "/jobs",
    cta: "Explore Job Radar",
    metricLabel: "Pipeline Mode",
    metricValue: "Match + Tailor + Track",
    highlight: "Verified Vacancy Sync",
  },
  {
    id: "learning",
    label: "Learning Hub",
    icon: BookOpen,
    title: "Close missing skill gaps with structured paths linked to your target role.",
    desc: "Study high-leverage skills and test competency readiness directly through targeted assessments.",
    bullets: [
      "Curated learning pathways without noisy filler modules",
      "Direct sync back to your Career Twin competency matrix",
      "Built-in interactive concept quizzes and mastery checks",
    ],
    href: "/learning",
    cta: "Open Learning Hub",
    metricLabel: "Curriculum Flow",
    metricValue: "Gap-Linked Tracks",
    highlight: "Direct Career Twin Sync",
  },
];

/**
 * HomeModuleTabs — Full-Bleed Midnight Indigo (#17132B) OS Switcher with Royal Lavender Active Tabs
 */
export function HomeModuleTabs() {
  const [activeId, setActiveId] = useState("builder");
  const active = TOOLKIT_MODULES.find((m) => m.id === activeId) || TOOLKIT_MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="modules"
      className="relative overflow-hidden bg-hirevix-dotted-dark py-16 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(128,100,216,0.55), rgba(91,63,217,0.35), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white m-0">
            One operating system for every career milestone
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/75 m-0 leading-[1.6]">
            Six synchronized modules sharing one verified context layer from resume drafting through offer negotiation.
          </p>
        </div>

        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {TOOLKIT_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSelected = mod.id === active.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all border ${
                  isSelected
                    ? "bg-[#8064D8] text-white border-[#9B82E6] shadow-[0_8px_22px_rgba(128,100,216,0.40)]"
                    : "bg-white/[0.06] hover:bg-white/[0.12] text-white/80 hover:text-white border-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{mod.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-[20px] bg-[#211B3F] border border-white/12 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8064D8]/25 border border-[#9B82E6]/40 text-[#D4CCF0] text-xs font-bold">
              <ActiveIcon className="w-3.5 h-3.5" />
              <span>{active.label}</span>
            </div>

            <h3 className="font-display font-bold text-[24px] sm:text-[32px] leading-[1.18] text-white m-0">
              {active.title}
            </h3>

            <p className="text-[15px] text-white/75 leading-[1.65] m-0">
              {active.desc}
            </p>

            <ul className="space-y-2.5 p-0 m-0 list-none">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[14px] text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#9B82E6] shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-sm font-bold shadow-[0_8px_24px_rgba(128,100,216,0.38)] no-underline transition-colors"
              >
                <span>{active.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[16px] bg-white text-[#17132B] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] space-y-4">
              <div className="flex items-center justify-between border-b border-[#EFEBF9] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D678A]">
                  {active.metricLabel}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F4F1FC] text-[#583DB2] text-[11px] font-bold">
                  <Sparkles className="w-3 h-3 text-[#8064D8]" />
                  <span>Active Module</span>
                </span>
              </div>

              <div className="font-display font-bold text-[22px] text-[#17132B]">
                {active.metricValue}
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9FE] border border-[#E6E1F5] space-y-1.5">
                <div className="text-xs font-bold text-[#8064D8]">{active.highlight}</div>
                <p className="text-xs text-[#4B4666] m-0 leading-relaxed">
                  Synced directly with Helix AI intelligence and your unified Hirevix workspace state.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeModuleTabs;
