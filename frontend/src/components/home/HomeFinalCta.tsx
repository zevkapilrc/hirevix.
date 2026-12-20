"use client";

import React from "react";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Briefcase02Icon,
  CheckmarkCircle02Icon,
  Compass01Icon,
  File01Icon,
  Mic01Icon,
  Search01Icon,
  Target02Icon,
} from "@hugeicons/core-free-icons";

interface ModuleLinkCard {
  id: string;
  tag: string;
  title: string;
  detail: string;
  href: string;
  icon: typeof File01Icon;
  tagColor: string;
  iconBox: string;
}

const MODULE_LINKS: ModuleLinkCard[] = [
  {
    id: "studio",
    tag: "ISO A4 EDITOR",
    title: "Split-Pane Resume Studio",
    detail: "Selectable vector PDFs with predictable page breaks.",
    href: "/resume/builder",
    icon: File01Icon,
    tagColor: "text-[#CFC7DC]",
    iconBox: "bg-white/10 border-white/15 text-[#F7F5F2]",
  },
  {
    id: "ats",
    tag: "28 RULES",
    title: "Deterministic ATS Audit",
    detail: "Line-by-line parser sequence and metric density check.",
    href: "/resume/analyzer",
    icon: Search01Icon,
    tagColor: "text-[#5EEAD4]",
    iconBox: "bg-[#0F766E]/35 border-[#5EEAD4]/25 text-[#99F6E4]",
  },
  {
    id: "tailor",
    tag: "APPROVE-FIRST",
    title: "Target JD Calibration",
    detail: "Side-by-side diffs without fabricating credentials.",
    href: "/resume/tailor",
    icon: Target02Icon,
    tagColor: "text-[#E8C88E]",
    iconBox: "bg-[#B07D3C]/25 border-[#D4A964]/35 text-[#FEF8D4]",
  },
  {
    id: "interview",
    tag: "STAR PREP",
    title: "1-on-1 Mock Interview Arena",
    detail: "Practice follow-up drills calibrated from your bullets.",
    href: "/interview/mock",
    icon: Mic01Icon,
    tagColor: "text-[#F4A28B]",
    iconBox: "bg-[#B8563A]/30 border-[#F4A28B]/30 text-[#FBEFEA]",
  },
  {
    id: "twin",
    tag: "SKILL PASSPORT",
    title: "Verified Career Twin",
    detail: "Proof-backed competencies and shareable public profiles.",
    href: "/career/twin",
    icon: Compass01Icon,
    tagColor: "text-[#93C5FD]",
    iconBox: "bg-[#2B5B84]/40 border-[#93C5FD]/30 text-[#EAF1F8]",
  },
  {
    id: "jobs",
    tag: "FIT & TRACKER",
    title: "Role Matching & Kanban",
    detail: "Explainable skill overlap paired with offer pipelines.",
    href: "/jobs",
    icon: Briefcase02Icon,
    tagColor: "text-[#86EFAC]",
    iconBox: "bg-[#1E7A55]/35 border-[#86EFAC]/30 text-[#E3F4EC]",
  },
];

/**
 * HomeFinalCta - Deep Forest Green (#6D44B8) & Brushed Brass Architectural SaaS Finale.
 */
export function HomeFinalCta() {
  return (
    <section
      id="final-cta"
      data-testid="cta4-section"
      className="relative py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E6E1EC] overflow-hidden"
    >
      {/* Outer gallery white precision dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(95, 74, 139, 0.11) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#16231B] via-[#6D44B8] to-[#23352B] border border-[#5B34A3] text-[#F7F5F2] pt-14 sm:pt-16 pb-10 sm:pb-12 px-5 sm:px-10 text-center shadow-[0_24px_64px_-20px_rgba(49,71,58,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(237, 244, 242, 0.22) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <ScrollReveal
              mode="scrub"
              splitBy="words"
              effect="fade"
              stagger={0.05}
              smoothing={0}
              baseOpacity={0.15}
              baseRotation={2}
              baseOffset={0}
              enableBlur={true}
              blurStrength={4}
              containerClassName="m-0"
              textClassName="type-section-heading font-heading font-semibold tracking-[-0.025em] text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.08] text-white"
            >
              Your Next Career Move Starts Here.
            </ScrollReveal>

            <p className="type-body text-sm sm:text-base text-[#F7F5F2]/85 leading-[1.6] max-w-xl mx-auto m-0">
              Manage your resume studio, 28-point ATS checks, skill roadmap, job pipeline, interview practice, and Helix guidance inside one unified workspace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/signup"
                data-testid="cta4-primary"
                data-typography-role="button"
                className="type-button w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-white hover:bg-[#F7F5F2] text-[#6D44B8] text-sm font-semibold shadow-level-1 no-underline transition-colors whitespace-nowrap"
              >
                <span>Get Started</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
              </Link>
              <Link
                href="/features"
                data-testid="cta4-secondary"
                data-typography-role="button"
                className="type-button w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold no-underline transition-colors whitespace-nowrap"
              >
                <span>Explore Features</span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {MODULE_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group rounded-[12px] bg-[#1C2D23]/90 hover:bg-[#16231B] border border-white/15 hover:border-[#D4A964]/40 p-4 transition-colors no-underline flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.08em] font-semibold ${item.tagColor}`}>
                    <span className={`w-6 h-6 rounded-[6px] border inline-flex items-center justify-center ${item.iconBox}`}>
                      <HugeiconsIcon icon={item.icon} size={13} strokeWidth={1.8} />
                    </span>
                    {item.tag}
                  </span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={15}
                    strokeWidth={1.8}
                    className="text-[#CFC7DC] transition-transform group-hover:translate-x-0.5"
                  />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white leading-snug">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#F7F5F2]/75 m-0 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#CFC7DC]">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={1.8} className="text-[#5EEAD4]" />
              Zero fabricated claims
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={1.8} className="text-[#D4A964]" />
              A4 selectable vector PDFs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} strokeWidth={1.8} className="text-[#86EFAC]" />
              Private workspace storage
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeFinalCta;
