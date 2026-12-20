"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  FileCode,
  Tag,
  Target,
  BarChart3,
  ListChecks,
  Cpu,
  Sparkles,
} from "lucide-react";
import type { PipelineStageId } from "../types";

interface StageDetailProps {
  stageId: PipelineStageId;
  progressPercent?: number;
}

export function StageDetail({ stageId }: StageDetailProps) {
  if (stageId === "extract") {
    return (
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] text-xs font-mono space-y-2 text-zinc-300 shadow-inner">
        <div className="flex items-center justify-between text-[11px] text-[#7E778B] pb-2 border-b border-white/[0.08]">
          <span className="flex items-center gap-1.5 text-zinc-200 font-semibold">
            <FileCode className="w-3.5 h-3.5 text-[var(--wine-400)]" />
            PDF Text Stream &amp; Font Geometry
          </span>
          <span className="text-[var(--wine-300)] font-bold bg-[var(--wine-950)] px-2 py-0.5 rounded border border-[var(--wine-700)]">
            Clean UTF-8 Glyphs
          </span>
        </div>
        <div className="text-[11px] text-[#7E778B] space-y-1">
          <p className="flex items-center gap-2 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--wine-400)]" />
            Native font glyph vector mapping: 100% parseable
          </p>
          <p className="flex items-center gap-2 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--wine-500)]" />
            Bounding grid initialized across document page layout
          </p>
        </div>
      </div>
    );
  }

  if (stageId === "validate") {
    return (
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] space-y-2 text-xs shadow-inner">
        <div className="flex items-center justify-between text-zinc-200 p-1.5 rounded-lg bg-zinc-950/70 border border-white/[0.04]">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
            <span>Single-column linear geometry</span>
          </span>
          <span className="text-[10px] font-mono text-[var(--success)] font-bold bg-[var(--success-bg)] px-2 py-0.5 rounded border border-[var(--success)]/30">
            Workday Compliant
          </span>
        </div>
        <div className="flex items-center justify-between text-zinc-200 p-1.5 rounded-lg bg-zinc-950/70 border border-white/[0.04]">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
            <span>Standard Chronological Date Format</span>
          </span>
          <span className="text-[10px] font-mono text-[var(--success)] font-bold bg-[var(--success-bg)] px-2 py-0.5 rounded border border-[var(--success)]/30">
            Taleo Compliant
          </span>
        </div>
      </div>
    );
  }

  if (stageId === "engine") {
    return (
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] space-y-2.5 shadow-inner">
        <div className="flex justify-between items-center text-xs text-zinc-200">
          <span className="font-bold">28-Point Deterministic Engine:</span>
          <span className="font-mono font-bold text-[var(--wine-300)] bg-[var(--wine-950)] px-2.5 py-0.5 rounded border border-[var(--wine-700)]">
            28 Rules Audited
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
          <span className="px-2.5 py-0.5 rounded-md bg-[var(--wine-950)] text-[var(--wine-300)] border border-[var(--wine-700)] font-semibold">
            ✓ Content
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-[var(--wine-950)] text-[var(--wine-300)] border border-[var(--wine-700)] font-semibold">
            ✓ Structure
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-[var(--wine-950)] text-[var(--wine-300)] border border-[var(--wine-700)] font-semibold">
            ✓ Readability
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-[var(--wine-950)] text-[var(--wine-300)] border border-[var(--wine-700)] font-semibold">
            ✓ Formatting
          </span>
        </div>
      </div>
    );
  }

  if (stageId === "recruiter") {
    return (
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] space-y-2.5 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-200 font-bold">Recruiter 6-Second Simulation:</span>
          <span className="text-xs font-semibold text-[var(--wine-300)] bg-[var(--wine-950)] px-2.5 py-0.5 rounded border border-[var(--wine-700)]">
            Strong First Impression
          </span>
        </div>
        <div className="text-[11px] text-[#7E778B]">
          Recent software engineering experience in primary eye-tracking zone.
        </div>
      </div>
    );
  }

  if (stageId === "insights") {
    return (
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.08] space-y-2 shadow-inner">
        <div className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
          <ListChecks className="w-3.5 h-3.5 text-[var(--wine-400)]" />
          <span>Priority Remediation Synthesis:</span>
        </div>
        <div className="space-y-1.5 text-[11px] font-mono text-zinc-300">
          <div className="p-2 rounded-lg bg-zinc-950/80 border border-white/[0.06] flex items-center justify-between">
            <span>1. STAR bullet metric rewrites</span>
            <span className="text-[var(--wine-300)] font-bold bg-[var(--wine-950)] px-2 py-0.5 rounded border border-[var(--wine-700)]">+8 pts</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
