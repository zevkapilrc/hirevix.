"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Briefcase02Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  File01Icon,
  Mic01Icon,
  Search01Icon,
  Shield01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ScoreRing } from "@/src/components/ui/ScoreRing";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";

type PreviewTab = "studio" | "ats" | "copilot";
type HeroTemplateId = "executive-minimal" | "modern-tech" | "classic";
type HeroSectionId = "summary" | "experience" | "skills" | "education";

const PREVIEW_TABS: Array<{
  id: PreviewTab;
  label: string;
  mobileLabel: string;
  icon: typeof File01Icon;
}> = [
  { id: "studio", label: "Resume Studio", mobileLabel: "Studio", icon: File01Icon },
  { id: "ats", label: "28-Point ATS", mobileLabel: "ATS", icon: Search01Icon },
  { id: "copilot", label: "Career Copilot", mobileLabel: "Copilot", icon: SparklesIcon },
];

const HERO_TEMPLATES: Array<{
  id: HeroTemplateId;
  label: string;
  atsScore: number;
  metrics: Array<{ label: string; value: number; tag: string }>;
}> = [
  {
    id: "executive-minimal",
    label: "Executive",
    atsScore: 96,
    metrics: [
      { label: "Reading Order", value: 100, tag: "Linear" },
      { label: "STAR Density", value: 94, tag: "Verified" },
      { label: "Export Clarity", value: 98, tag: "ISO A4" },
    ],
  },
  {
    id: "modern-tech",
    label: "Modern",
    atsScore: 94,
    metrics: [
      { label: "Reading Order", value: 97, tag: "Linear" },
      { label: "STAR Density", value: 92, tag: "Indexed" },
      { label: "Export Clarity", value: 96, tag: "ISO A4" },
    ],
  },
  {
    id: "classic",
    label: "Classic",
    atsScore: 95,
    metrics: [
      { label: "Reading Order", value: 100, tag: "Linear" },
      { label: "STAR Density", value: 93, tag: "Verified" },
      { label: "Export Clarity", value: 97, tag: "ISO A4" },
    ],
  },
];

const HERO_INSPECTOR_SECTIONS: Array<{
  id: HeroSectionId;
  title: string;
  fullTitle: string;
  state: string;
  lensBadge: string;
  lensTop: string;
  lensHeight: string;
  activeClass: string;
  stateColor: string;
}> = [
  {
    id: "summary",
    title: "Summary",
    fullTitle: "Summary",
    state: "Structured",
    lensBadge: "Summary · Concise Pitch",
    lensTop: "14%",
    lensHeight: "14%",
    activeClass: "bg-[#EEE8FA] border-[#6D44B8]/45 text-[#28252D]",
    stateColor: "text-[#6D44B8]",
  },
  {
    id: "experience",
    title: "Experience",
    fullTitle: "Experience",
    state: "STAR Pass",
    lensBadge: "Experience · STAR Verified",
    lensTop: "29%",
    lensHeight: "34%",
    activeClass: "bg-[#FEF8D4] border-[#EDE3AE] text-[#5B34A3]",
    stateColor: "text-[#5B34A3]",
  },
  {
    id: "skills",
    title: "Tech Stack",
    fullTitle: "Tech Stack",
    state: "Indexed",
    lensBadge: "Skills · Keyword Mapped",
    lensTop: "65%",
    lensHeight: "14%",
    activeClass: "bg-[#EEE8FA] border-[#7966A0]/40 text-[#5B34A3]",
    stateColor: "text-[#6D44B8]",
  },
  {
    id: "education",
    title: "Education",
    fullTitle: "Education",
    state: "Verified",
    lensBadge: "Education · Credentials",
    lensTop: "80%",
    lensHeight: "12%",
    activeClass: "bg-[#F7F5F2] border-[#6D44B8]/35 text-[#6D44B8]",
    stateColor: "text-[#6D44B8]",
  },
];

const ATS_CHECK_PREVIEW = [
  {
    label: "Single-Column Linear Reading Order",
    category: "Parser Safety",
    status: "Pass",
    chipClass: "bg-[#EEE8FA] border-[#D9CEE6] text-[#5B34A3]",
    statusColor: "text-[#6D44B8]",
  },
  {
    label: "Standard Section Headers & Hierarchy",
    category: "Structure",
    status: "Pass",
    chipClass: "bg-[#FEF8D4] border-[#EDE3AE] text-[#5B34A3]",
    statusColor: "text-[#5B34A3]",
  },
  {
    label: "Quantified STAR Achievement Coverage",
    category: "Impact Density",
    status: "89% Verified",
    chipClass: "bg-[#F3EEF8] border-[#D9CEE6] text-[#6D44B8]",
    statusColor: "text-[#6D44B8]",
  },
  {
    label: "Selectable UTF-8 PDF Text Layer",
    category: "Export Engine",
    status: "Vector PDF",
    chipClass: "bg-[#EAF1F8] border-[#BED4EB] text-[#2B5B84]",
    statusColor: "text-[#2B5B84]",
  },
];

/**
 * HomeHero - Royal Purple (#6D44B8) & Butter Cream (#FEF8D4) Split Hero
 * crafted for above-the-fold mobile elegance and full-width desktop clarity.
 */
export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PreviewTab>("studio");
  const [activeTemplate, setActiveTemplate] = useState<HeroTemplateId>("executive-minimal");
  const [activeSection, setActiveSection] = useState<HeroSectionId>("experience");

  const currentTemplateMeta =
    HERO_TEMPLATES.find((t) => t.id === activeTemplate) ?? HERO_TEMPLATES[0];
  const currentSectionMeta =
    HERO_INSPECTOR_SECTIONS.find((s) => s.id === activeSection) ??
    HERO_INSPECTOR_SECTIONS[1];

  return (
    <section
      id="hero"
      aria-label="Hirevix Career Operating System Hero"
      className="relative overflow-x-clip bg-[#F7F5F2] text-[#28252D] border-b border-[#E6E1EC]"
    >
      {/* Interactive Hirevix Botanical Mist + Emerald Silk Grainient Backdrop */}
      <HomeHeroBackdrop mode="mesh" />

      <div className="relative z-10 w-full max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN (6 cols): Editorial SaaS Proposition */}
          <div className="lg:col-span-6 text-left space-y-4 sm:space-y-5">
            {/* Single Restrained Hero Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9CEE6] bg-[#FEF8D4] px-3 py-1.5 shadow-2xs">
              <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.9} className="text-[#5B34A3]" />
              <span className="type-tech-label font-mono text-[10.5px] sm:text-[11px] font-normal uppercase tracking-[0.13em] text-[#5B34A3]">
                Your Career · Intelligently Engineered
              </span>
            </div>

            {/* Hero Display Headline */}
            <h1
              data-typography-role="hero"
              className="type-hero font-hero tracking-[-0.03em] text-[#28252D] text-[32px] xs:text-[36px] sm:text-[44px] lg:text-[48px] xl:text-[54px] leading-[1.08] m-0"
            >
              Build Your Career.{" "}
              <span className="relative inline-block text-[#6D44B8] leading-[1.1] pb-0.5">
                <span>Become Unstoppable.</span>
              </span>
            </h1>

            {/* Clear Subheadline */}
            <p className="type-body text-[14.5px] sm:text-[16.5px] leading-[1.6] text-[#575163] m-0 max-w-[48ch] font-normal">
              Everything you need to prepare, prove your skills, discover opportunities and build a successful career — all in one intelligent platform.
            </p>

            {/* Primary & Secondary Action Pair */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <StarBorder
                as={Link}
                href="/signup"
                data-testid="hero-primary-cta"
                data-typography-role="button"
                theme="dark"
                backgroundColor="#6D44B8"
                textColor="#FFFFFF"
                borderColor="rgba(255, 255, 255, 0.22)"
                color="#FEF8D4"
                trailColor="#EEE8FA"
                radius={12}
                thickness={1.25}
                glow={0.55}
                duration={4.2}
                hover="lap"
                clickPulse={true}
                className="type-button group w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 sm:px-6 rounded-xl hover:bg-[#5B34A3] active:scale-[0.98] text-white text-[13.5px] sm:text-sm font-semibold shadow-[0_10px_24px_-8px_rgba(95,74,139,0.42)] transition-colors duration-150 no-underline whitespace-nowrap"
              >
                <span>Get Started Free</span>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.9}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </StarBorder>

              <Link
                href="#home-platform"
                data-testid="hero-secondary-cta"
                data-typography-role="button"
                className="type-button w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-4 sm:px-5 rounded-xl bg-white/95 hover:bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC] hover:border-[#6D44B8]/50 text-[13.5px] sm:text-sm font-semibold transition-colors duration-150 no-underline whitespace-nowrap shadow-[0_2px_8px_rgba(40,37,45,0.04)]"
              >
                <HugeiconsIcon icon={Compass01Icon} size={15} strokeWidth={1.85} className="text-[#6D44B8]" />
                <span>Explore Hirevix</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN (6 cols): Executive Multi-Module SaaS Workbench */}
          <div className="lg:col-span-6 relative">
            <div
              data-testid="hero-product-preview"
              className="rounded-2xl sm:rounded-[20px] bg-white border border-[#E6E1EC] shadow-[0_24px_56px_-18px_rgba(95,74,139,0.2),0_4px_14px_rgba(40,37,45,0.05)] overflow-hidden"
            >
              {/* Single-Row Compact Chrome Header + Segmented Switcher */}
              <div className="bg-gradient-to-r from-[#F3EEF8] to-[#F7F5F2] border-b border-[#E6E1EC] px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6D44B8]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EDE3AE]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CFC7DC]" />
                  </div>
                  <span className="type-tech-label hidden xs:inline ml-1 font-mono text-[10.5px] sm:text-[11px] text-[#575163] truncate">
                    hirevix.os
                    <span className="hidden sm:inline"> / workspace</span>
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Preview Hirevix modules"
                  className="inline-flex items-center p-1 rounded-xl bg-white border border-[#E6E1EC] gap-0.5 sm:gap-1 shadow-2xs shrink-0"
                >
                  {PREVIEW_TABS.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`type-button relative px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer border-none whitespace-nowrap shrink-0 ${
                          active
                            ? "text-white"
                            : "text-[#575163] hover:text-[#28252D] bg-transparent"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-workbench-pill"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 32 }
                            }
                            className="absolute inset-0 rounded-lg bg-[#6D44B8] shadow-xs"
                          />
                        )}
                        <HugeiconsIcon
                          icon={tab.icon}
                          size={13}
                          strokeWidth={1.9}
                          className="relative z-10 shrink-0"
                        />
                        <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                        <span className="relative z-10 sm:hidden">{tab.mobileLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Workspace Stage Body */}
              <div className="p-3 sm:p-5 bg-[#FAF8F5] sm:min-h-[420px]">
                <AnimatePresence initial={false} mode="wait">
                  {activeTab === "studio" && (
                    <motion.div
                      key="studio"
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 items-stretch"
                    >
                      {/* Left Workspace Inspector: Live Engine Telemetry + Interactive Section Selector */}
                      <div className="sm:col-span-5 flex flex-col justify-between gap-2.5 text-left">
                        {/* Royal Purple Telemetry Module */}
                        <div className="rounded-xl bg-gradient-to-br from-[#392A59] via-[#6D44B8] to-[#5B34A3] border border-[#7966A0]/50 p-3.5 text-white shadow-[0_12px_28px_-10px_rgba(95,74,139,0.45)] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/10 border border-white/15 shrink-0">
                                <HugeiconsIcon icon={Shield01Icon} size={13} className="text-[#FEF8D4]" />
                              </span>
                              <div className="min-w-0">
                                <div className="type-tech-label text-[9px] uppercase tracking-[0.1em] text-[#FEF8D4] whitespace-nowrap">
                                  Parser Engine
                                </div>
                                <div className="type-section-heading text-xs text-white leading-tight whitespace-nowrap">
                                  {currentTemplateMeta.label}
                                </div>
                              </div>
                            </div>
                            <span
                              data-numeric="true"
                              className="type-dashboard-number px-2 py-0.5 rounded-full bg-[#FEF8D4]/15 border border-[#FEF8D4]/30 text-[#FEF8D4] text-xs whitespace-nowrap shrink-0"
                            >
                              {currentTemplateMeta.atsScore}/100
                            </span>
                          </div>

                          <div className="space-y-2 pt-0.5">
                            {currentTemplateMeta.metrics.map((m) => (
                              <div key={m.label} className="space-y-1">
                                <div className="flex items-center justify-between text-[10.5px]">
                                  <span className="text-[#EEE8FA]">{m.label}</span>
                                  <span className="type-tech-label text-[9.5px] text-[#FEF8D4]">
                                    {m.tag} · {m.value}%
                                  </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#EEE8FA] to-[#FEF8D4] transition-all duration-300"
                                    style={{ width: `${m.value}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Outline Inspector Chips (syncs live lens on A4 Sheet) */}
                        <div className="rounded-xl bg-white border border-[#E6E1EC] p-3 flex-1 flex flex-col justify-between gap-2.5">
                          <div className="flex items-center justify-between">
                            <span className="type-tech-label text-[10px] font-mono uppercase tracking-[0.09em] text-[#6D44B8]">
                              Inspect A4 Structure
                            </span>
                            <span className="type-tech-label px-2 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#6D44B8] text-[9.5px]">
                              ISO A4
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-1 gap-1.5">
                            {HERO_INSPECTOR_SECTIONS.map((row) => {
                              const isSelected = activeSection === row.id;
                              return (
                                <button
                                  key={row.id}
                                  type="button"
                                  onClick={() => setActiveSection(row.id)}
                                  onMouseEnter={() => setActiveSection(row.id)}
                                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] sm:text-xs flex items-center justify-between gap-1 cursor-pointer transition-colors text-left ${
                                    isSelected
                                      ? row.activeClass
                                      : "bg-[#FAF8F5] hover:bg-[#F7F5F2] border-[#E6E1EC] text-[#575163]"
                                  }`}
                                >
                                  <span className="truncate font-medium sm:hidden">{row.title}</span>
                                  <span className="truncate font-medium hidden sm:inline">{row.fullTitle}</span>
                                  <span className={`type-tech-label text-[9.5px] shrink-0 ${isSelected ? row.stateColor : "text-[#7E778B]"}`}>
                                    {row.state}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          <Link
                            href="/resume/builder"
                            className="type-button hidden sm:inline-flex items-center justify-between px-3 py-2 rounded-lg bg-[#F7F5F2] hover:bg-[#EEE8FA] border border-[#E6E1EC] text-xs font-semibold text-[#6D44B8] no-underline transition-colors"
                          >
                            <span>Open Resume Studio</span>
                            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                          </Link>
                        </div>
                      </div>

                      {/* Right Architectural Stage: Layered 3D Folio + Live Section Lens */}
                      <div
                        className="sm:col-span-7 relative flex flex-col items-center justify-between gap-2.5 rounded-xl border border-[#D9CEE6] p-3 sm:p-4 overflow-hidden"
                        style={{
                          backgroundColor: "#F3EEF8",
                          backgroundImage:
                            "radial-gradient(rgba(95, 74, 139, 0.16) 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      >
                        <div className="w-full flex items-center justify-between gap-2 relative z-10">
                          <span className="type-tech-label inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 border border-[#D9CEE6] text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.08em] text-[#6D44B8] whitespace-nowrap shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6D44B8] shrink-0" />
                            A4 Folio
                          </span>
                          <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white border border-[#E6E1EC] shadow-2xs">
                            {HERO_TEMPLATES.map((tpl) => {
                              const selected = activeTemplate === tpl.id;
                              return (
                                <button
                                  key={tpl.id}
                                  type="button"
                                  onClick={() => setActiveTemplate(tpl.id)}
                                  className={`type-button px-2 py-1 rounded-md text-[10px] sm:text-[10.5px] font-semibold border-none cursor-pointer transition-colors ${
                                    selected
                                      ? "bg-[#6D44B8] text-white"
                                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                                  }`}
                                >
                                  {tpl.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Layered Dual-Sheet Perspective Folio + Active Inspection Reticle */}
                        <div className="relative my-1 flex items-center justify-center">
                          {/* Back ghost sheet for clean physical depth */}
                          <div
                            aria-hidden="true"
                            className="hidden sm:block absolute inset-0 rounded-md bg-white/80 border border-[#D9CEE6] shadow-sm -rotate-3 -translate-x-2.5 translate-y-1.5"
                          />

                          <div
                            data-resume-paper="true"
                            className="hirevix-paper-preserve relative w-[216px] h-[296px] sm:w-[244px] sm:h-[330px] rounded-md bg-white border border-[#CFC7DC] shadow-[0_20px_42px_-12px_rgba(95,74,139,0.28),0_4px_12px_rgba(40,37,45,0.08)] overflow-hidden select-none"
                          >
                            <div
                              className="origin-top-left pointer-events-none scale-[0.272] sm:scale-[0.307]"
                              style={{
                                width: "794px",
                                height: "1123px",
                              }}
                            >
                              <ResumeTemplateRenderer
                                data={DEFAULT_RESUME_DATA}
                                templateId={activeTemplate}
                                themeId=""
                                ignoreTransientPreview={true}
                              />
                            </div>

                            {/* Synchronized Section Inspector Reticle */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-2 rounded border border-[#6D44B8]/55 bg-[#6D44B8]/[0.06] transition-all duration-300"
                              style={{
                                top: currentSectionMeta.lensTop,
                                height: currentSectionMeta.lensHeight,
                              }}
                            >
                              <span className="type-tech-label absolute -top-2.5 right-1.5 px-1.5 py-0.5 rounded bg-[#6D44B8] text-white text-[8px] tracking-wider uppercase shadow-xs">
                                {currentSectionMeta.lensBadge}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Bottom Verification Telemetry Strip */}
                        <div className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/95 border border-[#D9CEE6] text-[10px] text-[#575163] relative z-10">
                          <span className="inline-flex items-center gap-1 font-medium text-[#6D44B8]">
                            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-[#6D44B8]" />
                            28 Parser Checks
                          </span>
                          <span className="type-tech-label text-[9.5px] text-[#5B34A3]">
                            UTF-8 Vector PDF
                          </span>
                        </div>

                        <Link
                          href="/resume/builder"
                          className="type-button sm:hidden w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#D9CEE6] text-xs font-semibold text-[#6D44B8] no-underline shadow-2xs"
                        >
                          <span>Customize Template</span>
                          <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.9} />
                        </Link>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "ats" && (
                    <motion.div
                      key="ats"
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl bg-white border border-[#E6E1EC] p-4 sm:p-5 space-y-3.5 text-left"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E6E1EC]">
                        <div className="flex items-center gap-3">
                          <ScoreRing score={96} size="sm" strokeColor="#6D44B8" showBandLabel={false} />
                          <div>
                            <div className="type-tech-label text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#6D44B8]">
                              Deterministic Parser Diagnostics
                            </div>
                            <div className="type-section-heading text-sm sm:text-base text-[#28252D] mt-0.5">
                              28-Point Rubric &amp; Reading Order
                            </div>
                          </div>
                        </div>
                        <span className="type-button inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[11px] text-[#6D44B8]">
                          <HugeiconsIcon icon={Shield01Icon} size={13} strokeWidth={1.8} />
                          Zero AI Inflation
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {ATS_CHECK_PREVIEW.map((chk) => (
                          <div
                            key={chk.label}
                            className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] space-y-1"
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <span className={`type-tech-label px-2 py-0.5 rounded-full border text-[9.5px] uppercase ${chk.chipClass}`}>
                                {chk.category}
                              </span>
                              <span className={`type-button text-[11px] inline-flex items-center gap-1 ${chk.statusColor}`}>
                                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} strokeWidth={1.8} />
                                {chk.status}
                              </span>
                            </div>
                            <div className="type-body text-xs font-medium text-[#28252D]">
                              {chk.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
                        <span className="type-body text-xs text-[#575163]">
                          Upload your PDF or DOCX to run all 28 parser &amp; keyword audits.
                        </span>
                        <Link
                          href="/resume/analyze"
                          className="type-button w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-semibold no-underline whitespace-nowrap"
                        >
                          <span>Run ATS Check</span>
                          <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                        </Link>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "copilot" && (
                    <motion.div
                      key="copilot"
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl bg-white border border-[#E6E1EC] p-4 sm:p-5 space-y-3.5 text-left"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-lg bg-[#6D44B8] text-[#FEF8D4] flex items-center justify-center border border-[#5B34A3]">
                            <HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={1.8} />
                          </span>
                          <div>
                            <div className="type-section-heading text-sm text-[#28252D]">
                              Helix Career Ecosystem
                            </div>
                            <div className="type-body text-[11px] text-[#7E778B]">
                              Grounded exclusively in your verified resume &amp; goals
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <Link
                          href="/career/roadmap"
                          className="p-3 rounded-xl bg-[#EAF1F8] hover:bg-[#DCE9F5] border border-[#BED4EB] transition-colors no-underline space-y-1 flex sm:block items-center justify-between gap-3"
                        >
                          <div>
                            <div className="type-button text-xs text-[#28252D]">Career Roadmap</div>
                            <div className="type-body text-[11px] text-[#575163]">
                              Role gap checks &amp; milestones
                            </div>
                          </div>
                          <HugeiconsIcon icon={Compass01Icon} size={17} strokeWidth={1.8} className="text-[#2B5B84] shrink-0 sm:mt-1.5" />
                        </Link>
                        <Link
                          href="/interview/mock"
                          className="p-3 rounded-xl bg-[#FBEFEA] hover:bg-[#F7E2D9] border border-[#EAC5B8] transition-colors no-underline space-y-1 flex sm:block items-center justify-between gap-3"
                        >
                          <div>
                            <div className="type-button text-xs text-[#28252D]">Mock Interviews</div>
                            <div className="type-body text-[11px] text-[#575163]">
                              Technical &amp; behavioral STAR prep
                            </div>
                          </div>
                          <HugeiconsIcon icon={Mic01Icon} size={17} strokeWidth={1.8} className="text-[#B8563A] shrink-0 sm:mt-1.5" />
                        </Link>
                        <Link
                          href="/jobs"
                          className="p-3 rounded-xl bg-[#E5F4F2] hover:bg-[#D5ECE9] border border-[#B5DFDA] transition-colors no-underline space-y-1 flex sm:block items-center justify-between gap-3"
                        >
                          <div>
                            <div className="type-button text-xs text-[#28252D]">Job Pipeline</div>
                            <div className="type-body text-[11px] text-[#575163]">
                              Role matching &amp; kanban tracker
                            </div>
                          </div>
                          <HugeiconsIcon icon={Briefcase02Icon} size={17} strokeWidth={1.8} className="text-[#0F766E] shrink-0 sm:mt-1.5" />
                        </Link>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FEF8D4] border border-[#EDE3AE] text-xs text-[#4A3D18] flex flex-wrap items-center justify-between gap-2.5">
                        <span className="type-body">Continue with Helix AI Copilot for tailored resume edits and interview drills.</span>
                        <Link
                          href="/helix"
                          className="type-button inline-flex items-center gap-1 font-semibold text-[#6D44B8] hover:text-[#392A59] no-underline whitespace-nowrap"
                        >
                          <span>Open Helix</span>
                          <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Quick-App Strip Below Workbench (< lg) */}
            <div className="grid grid-cols-2 gap-2 pt-3 lg:hidden">
              {[
                { label: "Resume Studio", href: "/resume", icon: File01Icon, tone: "text-[#6D44B8] bg-[#F3EEF8]" },
                { label: "Tailor to JD", href: "/resume/tailor", icon: Shield01Icon, tone: "text-[#5B34A3] bg-[#FEF8D4]" },
                { label: "Find Jobs", href: "/jobs", icon: Briefcase02Icon, tone: "text-[#247A57] bg-[#E7F4EE]" },
                { label: "Mock Interview", href: "/interview", icon: Mic01Icon, tone: "text-[#4D5E8C] bg-[#EDF1FA]" },
              ].map((qa) => (
                <Link
                  key={qa.href}
                  href={qa.href}
                  className="p-2.5 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/40 flex items-center gap-2.5 no-underline shadow-[0_2px_6px_rgba(40,37,45,0.03)] active:scale-[0.98] transition-colors"
                >
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${qa.tone}`}>
                    <HugeiconsIcon icon={qa.icon} size={14} />
                  </span>
                  <span className="type-button text-xs font-semibold text-[#28252D] truncate">{qa.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
