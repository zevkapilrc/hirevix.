"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Mic, TrendingUp } from "lucide-react";

interface NavPreviewPanelProps {
  pillarId: string;
  onNavigate?: () => void;
}

const PANEL_DATA: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  }
> = {
  resume: {
    eyebrow: "28-Point ATS Engine",
    title: "See parser readiness before you apply",
    description: "Audit reading order, metric density, and keyword gaps in seconds.",
    ctaLabel: "Analyze resume",
    ctaHref: "/resume/analyzer",
  },
  templates: {
    eyebrow: "A4 Vector Layouts",
    title: "15 recruiter-tested templates",
    description: "Clean single and dual-column systems built for Workday and Greenhouse.",
    ctaLabel: "Browse templates",
    ctaHref: "/templates/resume",
  },
  career: {
    eyebrow: "Career Twin OS",
    title: "Map milestones to your next level",
    description: "Benchmark role readiness and verify skills with concrete artifacts.",
    ctaLabel: "Open roadmap",
    ctaHref: "/career/roadmap",
  },
  interview: {
    eyebrow: "Interview Arena",
    title: "Rehearse STAR loops with live debriefs",
    description: "Practice technical and behavioral questions tailored to your resume.",
    ctaLabel: "Start mock round",
    ctaHref: "/interview/mock",
  },
  jobs: {
    eyebrow: "Application Pipeline",
    title: "Track matches from saved to offer",
    description: "Compare skill fit transparently and manage every active application.",
    ctaLabel: "Open tracker",
    ctaHref: "/jobs/tracker",
  },
  learning: {
    eyebrow: "Targeted Upskilling",
    title: "Close verified skill gaps faster",
    description: "Follow role-specific learning tracks tied directly to your ATS audit.",
    ctaLabel: "View learning paths",
    ctaHref: "/learning/paths",
  },
  tools: {
    eyebrow: "STAR Bullet Optimizer",
    title: "Turn passive notes into measurable impact",
    description: "Upgrade phrasing with strict zero-fabrication guardrails.",
    ctaLabel: "Launch tools",
    ctaHref: "/tools/resume",
  },
};

function PanelVisual({ pillarId }: { pillarId: string }) {
  switch (pillarId) {
    case "resume":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-2.5 shadow-level-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#575163]">ATS Readability</span>
            <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
              94 / 100
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E8DFF0] overflow-hidden">
            <div className="h-full w-[94%] rounded-full bg-[#0F766E]" />
          </div>
          <div className="pt-1.5 border-t border-[#E6E1EC] flex items-center justify-between text-[11px] text-[#575163]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1E7A55]" strokeWidth={1.6} />
              Linear order verified
            </span>
            <span className="font-mono text-[#9A6B2F] font-semibold">28/28</span>
          </div>
        </div>
      );

    case "templates":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 flex items-center gap-3 shadow-level-1">
          <div className="w-12 h-16 rounded-[6px] bg-white border border-[#E5D2B0] p-1.5 shrink-0 space-y-1 shadow-level-1">
            <div className="w-6 h-1 rounded-full bg-[#B07D3C]" />
            <div className="w-full h-0.5 rounded-full bg-[#E6E1EC]" />
            <div className="w-8 h-0.5 rounded-full bg-[#E6E1EC]" />
            <div className="pt-1 space-y-0.5">
              <div className="w-full h-0.5 rounded-full bg-[#E6E1EC]" />
              <div className="w-7 h-0.5 rounded-full bg-[#E6E1EC]" />
              <div className="w-full h-0.5 rounded-full bg-[#E6E1EC]" />
            </div>
          </div>
          <div className="space-y-1 text-left">
            <div className="text-xs font-semibold text-[#28252D]">Executive Single-Column</div>
            <div className="text-[11px] text-[#575163]">Selectable A4 &amp; Letter PDF</div>
            <div className="inline-flex items-center gap-1 text-[10px] font-mono text-[#9A6B2F] font-semibold">
              <Check className="w-3 h-3" strokeWidth={1.6} />
              Workday safe
            </div>
          </div>
        </div>
      );

    case "career":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-2 shadow-level-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#575163]">Frontend Engineer II</span>
            <span className="text-[#1E7A55] font-mono font-medium">Verified</span>
          </div>
          <div className="h-3 ml-2 border-l border-dashed border-[#BED4EB]" />
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#28252D] font-semibold inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#2B5B84]" strokeWidth={1.6} />
              Staff Frontend Architect
            </span>
            <span className="text-[#2B5B84] font-mono font-semibold">3 steps</span>
          </div>
        </div>
      );

    case "interview":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-2.5 shadow-level-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-[#B8563A] font-medium">
              <Mic className="w-3.5 h-3.5" strokeWidth={1.6} />
              System Design Loop
            </span>
            <span className="font-mono text-[#9A6B2F] font-semibold">STAR</span>
          </div>
          <p className="text-[11.5px] text-[#575163] leading-snug m-0">
            &ldquo;Walk through how you cut checkout p95 latency under peak load.&rdquo;
          </p>
        </div>
      );

    case "jobs":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-2 shadow-level-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#28252D]">Staff Product Engineer</span>
            <span className="text-[11px] font-mono text-[#0F766E] font-semibold">92% fit</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono pt-1">
            <div className="py-1 rounded bg-[#EAF1F8] text-[#2B5B84] border border-[#BED4EB]">Saved · 6</div>
            <div className="py-1 rounded bg-[#FEF8D4] text-[#9A6B2F] border border-[#E5D2B0] font-semibold">
              Interview · 2
            </div>
            <div className="py-1 rounded bg-[#E3F4EC] text-[#1E7A55] border border-[#B8DFCD]">Offer · 1</div>
          </div>
        </div>
      );

    case "learning":
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-2 shadow-level-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[#28252D] font-medium">Distributed Tracing</span>
            <span className="font-mono text-[#1E7A55] font-semibold tabular-nums">64%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E8DFF0] overflow-hidden">
            <div className="h-full w-[64%] rounded-full bg-[#1E7A55]" />
          </div>
          <div className="text-[10.5px] text-[#575163]">2 modules left to close JD gap</div>
        </div>
      );

    case "tools":
    default:
      return (
        <div className="rounded-[10px] bg-white border border-[#E6E1EC] p-3.5 space-y-1.5 text-[11px] shadow-level-1">
          <div className="text-[#B8563A] line-through font-mono text-[10.5px]">
            Worked on caching and fixed API bugs.
          </div>
          <div className="text-[#1E7A55] font-medium leading-snug">
            Cut API p99 latency by 42% via Redis read-through caching.
          </div>
        </div>
      );
  }
}

export function NavPreviewPanel({ pillarId, onNavigate }: NavPreviewPanelProps) {
  const meta = PANEL_DATA[pillarId] || PANEL_DATA.tools;

  return (
    <div className="h-full rounded-[12px] bg-[#F7F5F2] border border-[#E6E1EC] p-4 flex flex-col justify-between gap-4 text-left text-[#28252D]">
      <div className="space-y-3">
        <div className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#5F4A8B] font-semibold">
          {meta.eyebrow}
        </div>

        <PanelVisual pillarId={pillarId} />

        <div className="space-y-1">
          <div className="font-display text-sm font-bold text-[#28252D] leading-snug">
            {meta.title}
          </div>
          <p className="text-xs text-[#575163] leading-relaxed m-0">
            {meta.description}
          </p>
        </div>
      </div>

      <Link
        href={meta.ctaHref}
        onClick={onNavigate}
        className="inline-flex items-center justify-between w-full h-9 px-3.5 rounded-[8px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-colors no-underline group"
      >
        <span>{meta.ctaLabel}</span>
        <ArrowRight
          className="w-3.5 h-3.5 text-white transition-transform duration-150 group-hover:translate-x-0.5"
          strokeWidth={1.6}
        />
      </Link>
    </div>
  );
}

export default NavPreviewPanel;
