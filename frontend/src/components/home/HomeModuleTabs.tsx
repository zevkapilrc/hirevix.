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
    label: "Resume Builder",
    icon: FileText,
    title: "Start with a resume that passes both parsers and human eyes.",
    desc: "Compose in a live dual-pane studio with recruiter-vetted typography, flexible A4 columns, and clean vector PDF export.",
    bullets: [
      "Real-time spacing and section balance controls",
      "Match custom color accents cleanly without breaking ATS contrast",
      "Import existing DOCX/PDF drafts in seconds",
    ],
    href: "/resume/builder",
    cta: "Launch Resume Builder",
    metricLabel: "Vector Output",
    metricValue: "A4 & US Letter PDF",
    highlight: "99.4% Parser Readability",
  },
  {
    id: "ats",
    label: "ATS Checker",
    icon: FileSearch,
    title: "28 deterministic checks isolate every formatting and keyword trap.",
    desc: "Pinpoint missing technical requirements, unquantified statements, and structural blind spots before submitting an application.",
    bullets: [
      "Objective deterministic score with zero AI score fabrication",
      "Side-by-side extracted plaintext inspection",
      "Priority fix list ranked by recruiter screening impact",
    ],
    href: "/resume/analyzer",
    cta: "Check Your Resume Score",
    metricLabel: "Diagnostic Depth",
    metricValue: "28 Verified Rules",
    highlight: "Workday & Greenhouse Audited",
  },
  {
    id: "interview",
    label: "AI HR Interview",
    icon: Video,
    title: "Rehearse realistic 1-on-1 HR conversations tuned to your actual resume.",
    desc: "Practice conversational voice or text interviews with adaptive follow-up questions, STAR clarity scoring, and pacing feedback.",
    bullets: [
      "HR interviewer asks specific questions referencing your past projects",
      "Detailed rubric covering structure, conciseness, and confidence",
      "Full curated STAR behavioral & role-specific question archive",
    ],
    href: "/interview",
    cta: "Start Live HR Practice",
    metricLabel: "Feedback Style",
    metricValue: "1-on-1 Adaptive Call",
    highlight: "Real-Time Rubric Debrief",
  },
  {
    id: "career",
    label: "Career Twin OS",
    icon: Compass,
    title: "Visualize your 6-dimension promotion readiness and target transition plan.",
    desc: "Synthesize resume strengths, interview fluency, and market expectations into a realistic step-by-step career trajectory.",
    bullets: [
      "Track concrete readiness benchmarks across target levels",
      "Spot missing leadership or systems competencies early",
      "Sync roadmap milestones directly with curated study tracks",
    ],
    href: "/career",
    cta: "Open Career Twin OS",
    metricLabel: "Readiness Axis",
    metricValue: "6 Core Dimensions",
    highlight: "Dynamic Skill Gap Telemetry",
  },
  {
    id: "jobs",
    label: "Job Radar",
    icon: Briefcase,
    title: "Evaluate compatibility and organize active applications cleanly.",
    desc: "Compare real open roles against your verified skills profile, prepare tailored cover letters, and manage pipeline status in one tracker.",
    bullets: [
      "Transparent skill compatibility breakdown for every saved job",
      "One-click launch into Job Tailor before applying",
      "Pipeline stage tracker from saved lead to final offer",
    ],
    href: "/jobs",
    cta: "Explore Job Radar",
    metricLabel: "Application Flow",
    metricValue: "Match + Track + Tailor",
    highlight: "Zero Fabricated Listings",
  },
  {
    id: "learning",
    label: "Learning Hub",
    icon: BookOpen,
    title: "Close verified skill gaps with targeted technical and interview tracks.",
    desc: "Follow practical study playlists linked directly to weaknesses surfaced inside your ATS analysis and mock HR sessions.",
    bullets: [
      "Curated topic milestones without overwhelming filler",
      "Direct tie-in to role requirements you plan to apply for next",
      "Track completion right inside your weekly workspace goals",
    ],
    href: "/learning",
    cta: "Browse Learning Hub",
    metricLabel: "Focus Mode",
    metricValue: "Gap-Linked Tracks",
    highlight: "Integrated Study Progress",
  },
];

/**
 * HomeModuleTabs — Full-Bleed Dark (#161B1D) All-In-One Toolkit Switcher
 * Vibrant Mint active pill selector driving an interactive showcase container.
 */
export function HomeModuleTabs() {
  const [activeId, setActiveId] = useState("builder");
  const active = TOOLKIT_MODULES.find((m) => m.id === activeId) || TOOLKIT_MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="modules"
      className="relative overflow-hidden bg-[#161B1D] py-16 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(45,192,141,0.45), rgba(101,84,192,0.35), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[30px] sm:text-[42px] leading-[1.12] text-white m-0">
            One place to run your entire job search
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/70 m-0 leading-[1.6]">
            Every tool connects seamlessly so your resume updates inform your ATS checks, mock HR rounds, and application pipeline.
          </p>
        </div>

        {/* Interactive Mint Pill Tab Row */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {TOOLKIT_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSelected = mod.id === active.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all border ${
                  isSelected
                    ? "bg-[#0D855C] text-white border-[#2DC08D] shadow-[0_6px_20px_rgba(13,133,92,0.35)]"
                    : "bg-white/[0.06] hover:bg-white/[0.12] text-white/80 hover:text-white border-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{mod.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Content Stage */}
        <div className="rounded-[20px] bg-[#1F2629] border border-white/12 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D855C]/20 border border-[#2DC08D]/40 text-[#6EE7B7] text-xs font-bold">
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
                  <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-sm font-bold shadow-[0_8px_24px_rgba(13,133,92,0.34)] no-underline transition-colors"
              >
                <span>{active.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Crisp Telemetry Highlight Card inside Dark Container */}
          <div className="lg:col-span-5">
            <div className="rounded-[16px] bg-white text-[#161B1D] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] space-y-4">
              <div className="flex items-center justify-between border-b border-[#EDF1F5] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#68767E]">
                  {active.metricLabel}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>Active Module</span>
                </span>
              </div>

              <div className="font-display font-bold text-[22px] text-[#161B1D]">
                {active.metricValue}
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                <div className="text-xs font-bold text-[#6554C0]">{active.highlight}</div>
                <p className="text-xs text-[#47545B] m-0 leading-relaxed">
                  Synced directly with Helix AI context and your central Hirevix workspace history.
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
