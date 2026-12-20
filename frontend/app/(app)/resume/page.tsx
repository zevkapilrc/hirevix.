"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Book02Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  EyeIcon,
  File01Icon,
  File02Icon,
  Layout01Icon,
  PlusIcon,
  Search01Icon,
  Shield01Icon,
  SparklesIcon,
  Target02Icon,
} from "@hugeicons/core-free-icons";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { ResumeHubNav } from "@/src/components/resume/ResumeHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { ResumeSheet } from "@/src/components/ui/ResumeSheet";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplateMetadata } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  usePersonalizedResumeData,
  getSampleCandidateForTemplate,
} from "@/src/modules/templates/utils/usePersonalizedResumeData";

const RESUME_FEATURES = [
  {
    id: "builder",
    badge: "Editor",
    title: "A4 Vector Resume Builder",
    description:
      "Draft with instant live formatting, balanced margins, color themes, and crisp vector PDF export.",
    href: "/resume/builder",
    cta: "Open Builder",
    icon: File01Icon,
    badgeClass: "bg-[#E8DFF0] text-[#5F4A8B] border-[#D9CEE6]",
    iconBg: "bg-[#5F4A8B] text-[#FFFFFF]",
    borderHover: "hover:border-[#5F4A8B]",
  },
  {
    id: "ats-scanner",
    badge: "Diagnostics",
    title: "28-Point ATS Score Audit",
    description:
      "Check linear parse order, contact extraction, section naming, and quantified metric coverage before applying.",
    href: "/resume/analyzer",
    cta: "Scan Resume",
    icon: Search01Icon,
    badgeClass: "bg-[#FEF8D4] text-[#4A3D18] border-[#EDE3AE]",
    iconBg: "bg-[#49376F] text-[#FEF8D4]",
    borderHover: "hover:border-[#49376F]",
  },
  {
    id: "tailor",
    badge: "Role Match",
    title: "Side-by-Side JD Tailoring",
    description:
      "Compare your bullets against any job description and approve clean refinements without fake claims.",
    href: "/resume/tailor",
    cta: "Tailor to Job",
    icon: Target02Icon,
    badgeClass: "bg-[#F7F5F2] text-[#5F4A8B] border-[#D9CEE6]",
    iconBg: "bg-[#5F4A8B] text-[#FFFFFF]",
    borderHover: "hover:border-[#5F4A8B]",
  },
  {
    id: "workspace",
    badge: "Library",
    title: "Saved Drafts & Cover Letters",
    description:
      "Manage role-specific resume versions, paired cover letters, and instant export history in one place.",
    href: "/resume/my-resumes",
    cta: "My Resumes",
    icon: File02Icon,
    badgeClass: "bg-[#EAF1F8] text-[#2B5B84] border-[#C5D8EC]",
    iconBg: "bg-[#2B5B84] text-[#FFFFFF]",
    borderHover: "hover:border-[#2B5B84]",
  },
] as const;

const ATS_AUDIT_PILLARS = [
  {
    id: "format",
    label: "Parser Geometry",
    score: "100%",
    summary:
      "Single and structured 65/35 A4 grids engineered free of floating text boxes that break enterprise screeners.",
    checks: [
      "Standard UTF-8 font glyph encoding",
      "Linear chronological section anchors",
      "Balanced vector PDF margins (0.5 to 0.75 in)",
    ],
  },
  {
    id: "impact",
    label: "STAR Quantification",
    score: "92%",
    summary:
      "Highlights passive duties and surfaces opportunities to attach measurable latency, revenue, or delivery outcomes.",
    checks: [
      "High-signal ownership action verbs",
      "Quantified scale, speed, and quality metrics",
      "Explicit tool and framework attribution",
    ],
  },
  {
    id: "keywords",
    label: "JD Alignment",
    score: "94%",
    summary:
      "Detects missing domain skills directly from your target job description with approve-first suggestions.",
    checks: [
      "Required stack parity detection",
      "Role-level vocabulary alignment",
      "Zero fabricated credentials or padded keywords",
    ],
  },
];

const RESUME_GUIDES = [
  {
    id: "ats-28-points",
    title: "The 28-Point ATS Checklist",
    category: "Parser Standards",
    readTime: "4 min",
    snippet:
      "Exact rules Workday, Greenhouse, and Lever use for font encoding, hierarchy, and clean table elimination.",
    highlights: [
      "Avoid nested floating tables or text boxes that break linear extraction",
      "Use canonical section headings (Experience, Education, Skills, Projects)",
      "Embed crisp standard sans/serif vector typography",
      "Keep all employment timelines consistent in Month Year format",
    ],
  },
  {
    id: "star-bullets",
    title: "Quantified STAR Bullet Playbook",
    category: "Impact Writing",
    readTime: "4 min",
    snippet:
      "Turn passive job duties into crisp metric-backed proof without inventing numbers or exaggerating scope.",
    highlights: [
      "Open every bullet with a high-signal ownership verb (Architected, Reduced, Shipped)",
      "Pair technical actions with concrete scale, speed, or quality results",
      "Cite specific languages, frameworks, and systems inline",
      "Cut filler adjectives like seasoned or team player",
    ],
  },
  {
    id: "column-debate",
    title: "Single-Column vs. Two-Column",
    category: "Layout Strategy",
    readTime: "5 min",
    snippet:
      "Pick the safest layout density for senior engineering, finance, academic, or product applications.",
    highlights: [
      "Single-column fits banking, legal, and conservative enterprise roles",
      "Structured 65/35 two-column excels for dense technical stacks",
      "Keep chronological experience in the primary reading column",
      "Preserve generous whitespace so recruiters scan key wins in seconds",
    ],
  },
];

const THEME_SWATCHES = [
  { id: "purple", label: "Royal Purple", color: "#5F4A8B" },
  { id: "forest-green", label: "Forest", color: "#174C3C" },
  { id: "teal", label: "Teal", color: "#0F766E" },
  { id: "royal-blue", label: "Cobalt", color: "#1D4ED8" },
  { id: "brown", label: "Bronze", color: "#9A6B2F" },
  { id: "charcoal", label: "Ink", color: "#262626" },
] as const;

export default function ResumeLandingPage() {
  const router = useRouter();
  const [activePillar, setActivePillar] = useState<string>("format");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMetadata | null>(null);
  const [modalTheme, setModalTheme] = useState<string>("purple");
  const [activeGuide, setActiveGuide] = useState<(typeof RESUME_GUIDES)[0] | null>(null);

  const { isPersonalized, resumeData: personalizedResumeData } =
    usePersonalizedResumeData(previewTemplate?.id);

  const featuredTemplates = useMemo(
    () => RESUME_TEMPLATES_REGISTRY.slice(0, 3),
    []
  );

  const currentPillar =
    ATS_AUDIT_PILLARS.find((p) => p.id === activePillar) || ATS_AUDIT_PILLARS[0];

  const handleUseTemplate = useCallback(
    (templateId: string, themeId = "forest-green") => {
      try {
        useTemplateEngineStore.getState().setTemplateId(templateId);
        useTemplateEngineStore.getState().setThemeId(themeId);
      } catch {
        // Optional outside builder
      }
      router.push(
        `/resume/builder?template=${encodeURIComponent(templateId)}&theme=${encodeURIComponent(themeId)}`
      );
    },
    [router]
  );

  useEffect(() => {
    if (!previewTemplate && !activeGuide) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewTemplate(null);
        setActiveGuide(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "unset";
    };
  }, [previewTemplate, activeGuide]);

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] flex flex-col font-sans selection:bg-[#D5E6DF] selection:text-[#28252D]">
      <MarketingNavbar />
      <ResumeHubNav activeTab="overview" />

      <main id="main-content" className="flex-1 w-full">
        {/* ═══ 1. PREMIUM RESUME HERO STAGE ═══ */}
        <section className="relative isolate overflow-hidden border-b border-[#E6E1EC] bg-gradient-to-b from-[#F7F5F2] via-[#E8DFF0]/45 to-[#F7F5F2] pt-8 pb-8 sm:pt-11 sm:pb-12">
          <HomeHeroBackdrop mode="mesh" />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left Narrative & Quick Jump */}
              <div className="lg:col-span-7 space-y-4 lg:pr-4 text-left">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#D9CEE6] text-[#6D44B8] text-[10.5px] sm:text-[11px] type-tech-label uppercase tracking-[0.12em] shadow-[0_2px_8px_-4px_rgba(109,68,184,0.28)]">
                    <HugeiconsIcon icon={SparklesIcon} size={13} className="text-[#6D44B8]" />
                    <span>A4 Resume Intelligence Suite</span>
                  </div>
                  <span className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10.5px] font-mono">
                    96 · ATS Ready
                  </span>
                </div>

                <h1 className="type-hero font-heading text-[32px] sm:text-[44px] lg:text-[52px] font-bold text-[#28252D] tracking-[-0.03em] leading-[1.05] m-0">
                  Craft a resume that{" "}
                  <span className="text-[#6D44B8] relative inline-block">
                    clears every filter.
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 right-0 -bottom-1 h-[3px] rounded-full bg-gradient-to-r from-[#6D44B8]/70 via-[#A78BFA]/60 to-transparent"
                    />
                  </span>
                </h1>

                <p className="text-sm sm:text-[15.5px] text-[#575163] leading-[1.68] max-w-none m-0">
                  Draft clean, recruiter-ready A4 vector resumes, verify 28 deterministic ATS parsing and formatting signals, and tailor every bullet side-by-side against your target job description — with zero fabricated skills, zero watermarks on free exports, and instant print-ready PDF downloads built for modern hiring teams.
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#28252D]">
                  {[
                    "Clean watermark-free PDFs",
                    "Grounded, zero-fabrication bullets",
                    "Instant JD keyword alignment",
                  ].map((point) => (
                    <span key={point} className="inline-flex items-center gap-1.5">
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-[#047857] shrink-0" />
                      <span>{point}</span>
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <Link
                    href="/resume/builder"
                    data-typography-role="button"
                    className="type-button h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] active:scale-[0.98] text-[#FFFFFF] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 no-underline shadow-[0_8px_22px_-8px_rgba(109,68,184,0.5)] hover:shadow-[0_12px_28px_-8px_rgba(109,68,184,0.65)] hover:-translate-y-[1px] transition-all duration-200 whitespace-nowrap"
                  >
                    <HugeiconsIcon icon={PlusIcon} size={15} />
                    <span>Build Free</span>
                  </Link>

                  <Link
                    href="/resume/analyzer"
                    className="h-11 sm:h-12 px-4 sm:px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#EEE8FA] text-[#28252D] border border-[#E6E1EC] hover:border-[#6D44B8] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 no-underline transition-colors whitespace-nowrap"
                  >
                    <HugeiconsIcon icon={Search01Icon} size={15} className="text-[#6D44B8]" />
                    <span>Check ATS</span>
                  </Link>
                </div>

                {/* Compact Proof Strip */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 max-w-md">
                  {[
                    { value: "28", label: "ATS Checks", accent: "bg-[#6D44B8]" },
                    { value: "A4", label: "Vector PDF", accent: "bg-[#0A0A0A]" },
                    { value: "0", label: "Fake Claims", accent: "bg-[#047857]" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/95 backdrop-blur-sm border border-[#E6E1EC] px-3 py-2.5 text-left shadow-[0_6px_18px_-12px_rgba(40,37,45,0.16)]"
                    >
                      <span className={`block w-5 h-[2px] rounded-full ${stat.accent} mb-1.5`} />
                      <div className="type-dashboard-number text-lg sm:text-xl text-[#28252D] tabular-nums leading-tight">
                        {stat.value}
                      </div>
                      <div className="text-[10.5px] text-[#575163] font-medium mt-0.5">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Anchor Strip */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 pt-1">
                  <a
                    href="#resume-features"
                    className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/90 hover:bg-[#EEE8FA] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition-colors shrink-0"
                  >
                    Core Features
                  </a>
                  <a
                    href="#ats-engine"
                    className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/90 hover:bg-[#EEE8FA] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition-colors shrink-0"
                  >
                    ATS Engine
                  </a>
                  <a
                    href="#resume-templates"
                    className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FEF8D4] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] no-underline transition-colors shrink-0"
                  >
                    Templates
                  </a>
                </div>
              </div>

              {/* Right Live Studio Preview Visual */}
              <div className="lg:col-span-5 flex justify-center pt-4 lg:pt-0">
                <div className="relative w-full max-w-[420px]">
                  {/* Soft ambient purple glow */}
                  <div
                    className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-br from-[#6D44B8]/18 via-transparent to-[#F5C542]/16 blur-2xl"
                    aria-hidden="true"
                  />

                  {/* Studio Window Chrome */}
                  <div className="relative rounded-2xl bg-[#FFFFFF] border border-[#D9CEE6] shadow-[0_32px_72px_-20px_rgba(40,37,45,0.28)] overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#FAF8FC] border-b border-[#E6E1EC] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FCA5A5]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FCD34D]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#6EE7B7]" />
                      </div>
                      <span className="inline-flex items-stretch leading-none select-none">
                        <span className="bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.16em] px-1.5 py-[2px] text-[8px] flex items-center">
                          HIREVIX
                        </span>
                        <span className="bg-white text-[#0A0A0A] border-y border-r border-[#0A0A0A] font-bold uppercase tracking-[0.16em] px-1.5 py-[2px] text-[8px] flex items-center">
                          STUDIO
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#047857]">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#047857]" />
                        </span>
                        Live
                      </span>
                    </div>

                    <div className="p-3 bg-[#F7F5F2]">
                      <div className="max-h-[340px] sm:max-h-[380px] overflow-hidden rounded-xl border border-[#E6E1EC] bg-white shadow-sm">
                        <ResumeSheet
                          name="Elsa"
                          role="Senior Systems & Product Engineer"
                          score={96}
                          isScanning={true}
                          className="shadow-none border-none max-w-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Floating ATS Score Badge */}
                  <div className="hidden sm:flex absolute -top-3.5 -right-3.5 bg-[#28252D] text-[#FFFFFF] px-3.5 py-2 rounded-2xl shadow-[0_14px_30px_-8px_rgba(40,37,45,0.45)] border border-white/15 items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F9D45B] to-[#D4A017] flex items-center justify-center font-mono font-bold text-xs text-[#28252D]">
                      96
                    </span>
                    <div className="text-left leading-tight">
                      <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#CFC7DC]">
                        ATS Score
                      </div>
                      <div className="text-xs font-bold text-[#FFFFFF]">28 / 28 Passed</div>
                    </div>
                  </div>

                  {/* Floating Verified Grounding Pill */}
                  <div className="hidden sm:flex absolute -bottom-3 -left-3 bg-white px-3 py-1.5 rounded-full border border-[#D9CEE6] shadow-[0_10px_24px_-8px_rgba(109,68,184,0.28)] items-center gap-1.5 text-[11px] font-semibold text-[#6D44B8]">
                    <HugeiconsIcon icon={Shield01Icon} size={13} className="text-[#6D44B8]" />
                    <span>Zero Fabrication · PDF Ready</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Powered by Hirevix Studio Branding Line */}
            <div className="mt-7 sm:mt-8 pt-4 border-t border-[#E6E1EC]/80 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-[#575163]">
              <span className="font-medium">Resume building is powered by</span>
              <span className="inline-flex items-stretch leading-none select-none shadow-[0_2px_6px_-2px_rgba(0,0,0,0.24)]">
                <span className="bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.18em] px-1.5 py-[2px] text-[9px] flex items-center">
                  HIREVIX
                </span>
                <span className="bg-white text-[#0A0A0A] border-y border-r border-[#0A0A0A] font-bold uppercase tracking-[0.18em] px-1.5 py-[2px] text-[9px] flex items-center">
                  STUDIO
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* ═══ 2. DEDICATED RESUME FEATURES SUITE ═══ */}
        <section
          id="resume-features"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-8 pb-4 sm:pb-5 border-b border-[#E6E1EC]">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5F4A8B]">
                <HugeiconsIcon icon={Layout01Icon} size={14} className="text-[#5F4A8B]" />
                <span>Resume Features</span>
              </div>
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
                textClassName="font-display text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight"
              >
                Four connected tools built around one clean draft
              </ScrollReveal>
            </div>

            <Link
              href="/resume/my-resumes"
              className="hidden sm:inline-flex h-10 px-4 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs font-bold items-center gap-1.5 no-underline transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open My Resumes</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-6">
            {RESUME_FEATURES.map((feat) => (
              <Link
                key={feat.id}
                href={feat.href}
                className={`group rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] ${feat.borderHover} p-3.5 sm:p-6 shadow-[0_6px_22px_rgba(40, 37, 45,0.04)] hover:shadow-[0_18px_38px_rgba(49,71,58,0.12)] transition-all duration-200 flex flex-col justify-between gap-3 sm:gap-5 no-underline text-left active:scale-[0.98]`}
              >
                <div className="space-y-2.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center ${feat.iconBg} shadow-xs shrink-0`}>
                      <HugeiconsIcon icon={feat.icon} size={18} />
                    </span>
                    <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold border ${feat.badgeClass}`}>
                      {feat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-lg font-bold text-[#28252D] m-0 group-hover:text-[#5F4A8B] transition-colors leading-snug">
                      {feat.title}
                    </h3>
                    <p className="hidden sm:block text-sm text-[#43564B] mt-1.5 leading-relaxed m-0">
                      {feat.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 sm:pt-4 border-t border-[#E8F0EC] flex items-center justify-between text-[11px] sm:text-xs font-bold text-[#5F4A8B]">
                  <span>{feat.cta}</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ═══ 3. INTERACTIVE 28-POINT ATS DIAGNOSTIC ENGINE ═══ */}
        <section
          id="ats-engine"
          className="scroll-mt-24 border-y border-[#E6E1EC] bg-[#F6FAF8] py-14 sm:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                <HugeiconsIcon icon={Shield01Icon} size={14} className="text-[#0F766E]" />
                <span>28-Point ATS Engine</span>
              </div>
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
                textClassName="font-display text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight"
              >
                Inspect how screeners score every section
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Pillar Selector */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {ATS_AUDIT_PILLARS.map((pillar) => {
                  const active = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-md"
                          : "bg-[#FFFFFF]/70 border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-sm font-bold text-[#28252D]">{pillar.label}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                            active
                              ? "bg-[#5F4A8B] text-[#FFFFFF]"
                              : "bg-[#E8DFF0] text-[#5F4A8B]"
                          }`}
                        >
                          {pillar.score}
                        </span>
                      </div>
                      <p className="text-xs text-[#43564B] leading-relaxed m-0">
                        {pillar.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Dark Forest Diagnostic Readout */}
              <div className="lg:col-span-7">
                <div className="h-full rounded-3xl bg-gradient-to-br from-[#16241C] via-[#24382C] to-[#5F4A8B] text-[#F7F5F2] p-7 sm:p-9 border border-[#D4A964]/35 shadow-[0_20px_44px_rgba(40, 37, 45,0.16)] flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4A964] font-bold">
                          Active Check Group
                        </span>
                        <h3 className="text-2xl font-bold text-[#FFFFFF] mt-1 m-0">
                          {currentPillar.label}
                        </h3>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-xl bg-[#1E7A55]/35 border border-[#E8DFF0]/30 font-mono text-sm font-extrabold text-[#E8DFF0]">
                        {currentPillar.score} Verified
                      </span>
                    </div>

                    <p className="text-sm text-[#C7D9D0] leading-relaxed m-0">
                      {currentPillar.summary}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {currentPillar.checks.map((chk) => (
                        <div
                          key={chk}
                          className="flex items-center gap-3 rounded-xl bg-[#FFFFFF]/8 border border-[#FFFFFF]/12 px-4 py-3 text-xs sm:text-sm text-[#FFFFFF]"
                        >
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            size={16}
                            className="text-[#E8DFF0] shrink-0"
                          />
                          <span>{chk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#FFFFFF]/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#B8CCC0]">
                      Deterministic scoring with zero score inflation.
                    </span>
                    <Link
                      href="/resume/analyzer"
                      className="h-10 px-5 rounded-xl bg-[#D4A964] hover:bg-[#DFB977] text-[#28252D] text-xs font-extrabold inline-flex items-center gap-1.5 no-underline transition-colors whitespace-nowrap"
                    >
                      <span>Run Full ATS Audit</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 4. FEATURED RESUME TEMPLATES ═══ */}
        <section
          id="resume-templates"
          className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E6E1EC]">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5F4A8B]">
                <HugeiconsIcon icon={File01Icon} size={14} className="text-[#5F4A8B]" />
                <span>Curated Layouts</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight m-0">
                Start from an ATS-verified design
              </h2>
            </div>

            <Link
              href="/templates/resume"
              className="h-10 px-4 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs font-bold inline-flex items-center gap-1.5 no-underline transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse all 15 templates</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-7">
            {featuredTemplates.map((tmpl) => {
              const sampleData = isPersonalized
                ? personalizedResumeData
                : getSampleCandidateForTemplate(tmpl.id);
              const safeTheme =
                !tmpl.defaultTheme || tmpl.defaultTheme === "burgundy"
                  ? "forest-green"
                  : tmpl.defaultTheme;

              return (
                <article
                  key={tmpl.id}
                  className="group rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-[0_6px_22px_rgba(40, 37, 45,0.05)] hover:shadow-[0_18px_38px_rgba(49,71,58,0.13)] overflow-hidden transition-all duration-200 flex flex-col justify-between"
                >
                  <div
                    onClick={() => {
                      setModalTheme(safeTheme);
                      setPreviewTemplate(tmpl);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setModalTheme(safeTheme);
                        setPreviewTemplate(tmpl);
                      }
                    }}
                    className="relative aspect-[1/1.32] bg-[#FAF8F5] overflow-hidden border-b border-[#E5EEEC] cursor-pointer select-none"
                  >
                    <div
                      data-resume-paper="true"
                      className="w-[794px] h-[1123px] origin-top-left pointer-events-none bg-[#FFFFFF] scale-[0.218] sm:scale-[0.38] lg:scale-[0.445] transition-transform duration-300"
                    >
                      <ResumeTemplateRenderer
                        templateId={tmpl.id}
                        themeId={safeTheme}
                        data={sampleData}
                        isThumbnail={true}
                      />
                    </div>

                    <div className="hidden sm:flex absolute inset-0 bg-[#28252D]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-150 items-center justify-center">
                      <span className="px-4 py-2 rounded-full bg-[#FFFFFF] text-[#28252D] text-xs font-bold shadow-md inline-flex items-center gap-1.5">
                        <HugeiconsIcon icon={EyeIcon} size={14} className="text-[#5F4A8B]" />
                        <span>Preview</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-[#28252D] truncate m-0">
                        {tmpl.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-[#7E778B] truncate mt-0.5 m-0">
                        {tmpl.atsScore}% ATS
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tmpl.id, safeTheme)}
                      className="h-7 sm:h-8 px-2.5 sm:px-3.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Use</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ═══ 5. RESUME WRITING PLAYBOOKS ═══ */}
        <section
          id="resume-guides"
          className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        >
          <div className="mb-6 pb-4 border-b border-[#E6E1EC] space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2B5B84]">
              <HugeiconsIcon icon={Book02Icon} size={14} className="text-[#2B5B84]" />
              <span>Writing Guides</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight m-0">
              Practical resume guides
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESUME_GUIDES.map((guide) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => setActiveGuide(guide)}
                className="group rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] p-6 text-left shadow-[0_6px_20px_rgba(40, 37, 45,0.04)] transition-all flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#2B5B84]">{guide.category}</span>
                    <span className="text-[#7E778B] font-mono">{guide.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#28252D] m-0 group-hover:text-[#5F4A8B] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#43564B] leading-relaxed m-0">
                    {guide.snippet}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B]">
                  <span>Read Playbook</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <HirevixFooter />

      {/* ═══ TEMPLATE PREVIEW MODAL ═══ */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewTemplate(null)}
            className="fixed inset-0 z-50 bg-[#28252D]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={previewTemplate.name}
              className="relative w-full max-w-5xl max-h-[90vh] rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="px-6 py-4 border-b border-[#E5EEEC] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-base sm:text-lg font-bold text-[#28252D] m-0">
                    {previewTemplate.name}
                  </h2>
                  <span className="text-xs font-semibold text-[#1E7A55] bg-[#E3F4EC] px-2.5 py-0.5 rounded-full">
                    {previewTemplate.atsScore}% ATS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-center text-[#7E778B] hover:text-[#28252D] cursor-pointer"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={15} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#F7F5F2] p-4 sm:p-6 flex flex-col items-center gap-4 border-b lg:border-b-0 lg:border-r border-[#E5EEEC]">
                  <div className="flex items-center gap-1.5 bg-[#FFFFFF] px-3 py-1.5 rounded-full border border-[#E6E1EC] self-start">
                    <span className="text-[11px] font-semibold text-[#7E778B] mr-1">Color:</span>
                    {THEME_SWATCHES.map((sw) => {
                      const active = modalTheme === sw.id;
                      return (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => setModalTheme(sw.id)}
                          title={sw.label}
                          aria-label={`Color ${sw.label}`}
                          className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                            active
                              ? "scale-125 ring-2 ring-[#5F4A8B] ring-offset-1"
                              : "hover:scale-110"
                          }`}
                          style={{ backgroundColor: sw.color }}
                        />
                      );
                    })}
                  </div>

                  <div
                    data-resume-paper="true"
                    className="relative bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] shadow-lg overflow-hidden shrink-0"
                    style={{ width: 430, height: 608 }}
                  >
                    <div
                      className="w-[794px] h-[1123px] origin-top-left pointer-events-none bg-[#FFFFFF]"
                      style={{ transform: `scale(${430 / 794})` }}
                    >
                      <ResumeTemplateRenderer
                        templateId={previewTemplate.id}
                        themeId={modalTheme}
                        data={
                          isPersonalized
                            ? personalizedResumeData
                            : getSampleCandidateForTemplate(previewTemplate.id)
                        }
                        scale={1}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 bg-[#FFFFFF]">
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-[#7E778B]">
                        {previewTemplate.layoutType}
                      </span>
                      <h3 className="text-2xl font-bold text-[#28252D] mt-1 mb-2">
                        {previewTemplate.name}
                      </h3>
                      <p className="text-sm text-[#43564B] leading-relaxed m-0">
                        {previewTemplate.aiMatchReason || previewTemplate.tagline}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8DFF0] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#1E7A55]">
                        <HugeiconsIcon icon={Shield01Icon} size={15} />
                        <span>Verified for Workday, Greenhouse &amp; Lever</span>
                      </div>
                      <p className="text-xs text-[#7E778B] m-0">
                        Best for: {previewTemplate.recommendedFor}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleUseTemplate(previewTemplate.id, modalTheme)}
                    className="w-full h-12 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <span>Use This Template</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ GUIDE PLAYBOOK MODAL ═══ */}
      <AnimatePresence>
        {activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGuide(null)}
            className="fixed inset-0 z-50 bg-[#28252D]/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeGuide.title}
              className="w-full max-w-lg rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xl p-6 sm:p-7 space-y-5 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-[#2B5B84]">
                    {activeGuide.category} · {activeGuide.readTime}
                  </span>
                  <h2 className="text-xl font-bold text-[#28252D] mt-1 m-0">
                    {activeGuide.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  aria-label="Close playbook"
                  className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-center text-[#7E778B] hover:text-[#28252D] cursor-pointer"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={15} />
                </button>
              </div>

              <p className="text-sm text-[#43564B] leading-relaxed m-0">
                {activeGuide.snippet}
              </p>

              <ul className="space-y-2.5 p-0 m-0 list-none">
                {activeGuide.highlights.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#28252D] bg-[#FAF8F5] border border-[#E8DFF0] rounded-xl p-3"
                  >
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={16}
                      className="text-[#1E7A55] shrink-0 mt-0.5"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/resume/builder"
                className="w-full h-11 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-xs font-bold flex items-center justify-center gap-2 no-underline transition-colors"
              >
                <span>Apply in Resume Studio</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
