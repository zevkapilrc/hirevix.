"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Compass,
  Briefcase,
  GraduationCap,
  Mic,
  ChevronRight,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

interface CareerIntelligenceBarProps {
  className?: string;
  variant?: "compact" | "full";
}

/**
 * CareerIntelligenceBar (Spec §01)
 * The central connective tissue of the Hirevix Career Intelligence Platform.
 * Connects Resume → Profile → Skills → Direction → Jobs → Learning → Interview.
 * Features luxury active gradient pills, glowing status indicators, and live metrics.
 */
export default function CareerIntelligenceBar({
  className = "",
  variant = "full",
}: CareerIntelligenceBarProps) {
  const pathname = usePathname();
  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);

  const targetRole =
    activeTargetRole ||
    profile?.targetRoles?.[0] ||
    (profile as any)?.currentRole ||
    "Full Stack Engineer";

  const readinessScore = profile?.careerReadiness || 74;
  const atsScore = profile?.atsScore || 88;

  const PIPELINE_NODES = [
    {
      id: "resume",
      label: "Resume",
      metric: `${atsScore}% ATS`,
      href: "/resume-ai",
      icon: FileText,
      active: pathname.startsWith("/resume"),
      status: "ready",
    },
    {
      id: "skills",
      label: "Skills & DNA",
      metric: "2 Gaps",
      href: "/skill-gap",
      icon: Compass,
      active: pathname.startsWith("/skill") || pathname.startsWith("/career"),
      status: "action",
    },
    {
      id: "jobs",
      label: "Job Matches",
      metric: "87% Fit",
      href: "/jobs",
      icon: Briefcase,
      active: pathname.startsWith("/job"),
      status: "ready",
    },
    {
      id: "learning",
      label: "Growth Path",
      metric: "2 Courses",
      href: "/learning-hub",
      icon: GraduationCap,
      active: pathname.startsWith("/learning"),
      status: "in-progress",
    },
    {
      id: "interview",
      label: "Interview",
      metric: "Ready to Test",
      href: "/interview",
      icon: Mic,
      active: pathname.startsWith("/interview"),
      status: "action",
    },
  ];

  if (variant === "compact") {
    return (
      <div
        className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-2xs text-xs ${className}`}
      >
        <span className="flex items-center gap-1.5 font-semibold text-[var(--hx-text)]">
          <span className="w-2 h-2 rounded-full bg-[var(--hx-primary)] animate-pulse" />
          <span>{targetRole}</span>
        </span>
        <span className="text-[var(--hx-border-strong)]">•</span>
        <span className="font-mono text-[11px] font-bold text-[var(--hx-primary)]">
          {readinessScore}% Ready
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full bg-[var(--hx-card)]/90 backdrop-blur-xs border-b border-[var(--hx-border)] px-4 sm:px-6 py-2 transition-all ${className}`}
      aria-label="Career Intelligence System Bar"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left: Active Career Identity & Target Role */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 px-3 py-1 rounded-[10px] bg-[#FAF8FF] border border-[#E7E3F5]/50 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#6B6585] shrink-0 animate-pulse" />
            <span className="text-xs font-bold text-[#6B6585] tracking-tight">
              Target: {targetRole}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#6B6585]">
            <span className="font-mono font-bold text-[#16A34A] tabular-nums text-xs">
              {readinessScore}%
            </span>
            <span>Market Readiness</span>
          </div>
        </div>

        {/* Center: Connective Pipeline Flow with Elevated Active States */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
          {PIPELINE_NODES.map((node, index) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={node.id}>
                <Link
                  href={node.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[10px] text-xs transition-all no-underline shrink-0 cursor-pointer ${
                    node.active
                      ? "bg-[#6941F5] text-white font-bold shadow-xs border border-[#6941F5]"
                      : "text-[var(--hx-text-2)] hover:text-[#6941F5] hover:bg-[#EEE9E0] border border-transparent hover:border-[#E7E3F5]"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      node.active ? "text-white" : "text-[#6B6585]"
                    }`}
                  />
                  <span>{node.label}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                      node.active
                        ? "bg-white/20 text-white font-bold"
                        : "bg-[var(--hx-bg-alt)] text-[#17143F] font-semibold border border-[var(--hx-border)]"
                    }`}
                  >
                    {node.metric}
                  </span>
                  {node.active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-2xs shrink-0 animate-pulse ml-0.5" />
                  )}
                </Link>
                {index < PIPELINE_NODES.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-[var(--hx-border-strong)] shrink-0 opacity-50" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Right: Primary Bottleneck Remediation Quick Link */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            href="/interview"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[10px] text-xs font-semibold text-white bg-[#6941F5] hover:bg-[#1B1535] transition-all no-underline shadow-xs hover:-translate-y-px"
          >
            <TrendingUp className="w-3.5 h-3.5 text-white" />
            <span>Next Priority: Project Defense (+6%)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
