"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NextBestActionCardProps {
  title?: string;
  reason: string;
  actionLabel: string;
  actionHref: string;
  impactBadge?: string;
  category?: "resume" | "career" | "interview" | "jobs" | "learning" | "tools";
  className?: string;
  dark?: boolean;
}

export function NextBestActionCard({
  title = "Next Best Action",
  reason,
  actionLabel,
  actionHref,
  impactBadge = "High Impact",
  category = "resume",
  className = "",
  dark = false,
}: NextBestActionCardProps) {
  const getCategoryTheme = () => {
    switch (category) {
      case "career":
        return {
          border: "border-indigo-200 dark:border-indigo-800",
          badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
          iconBg: "bg-indigo-500",
        };
      case "interview":
        return {
          border: "border-rose-200 dark:border-rose-800",
          badge: "bg-rose-50 text-rose-700 border-rose-200",
          iconBg: "bg-rose-500",
        };
      case "jobs":
        return {
          border: "border-teal-200 dark:border-teal-800",
          badge: "bg-teal-50 text-teal-700 border-teal-200",
          iconBg: "bg-teal-500",
        };
      case "learning":
        return {
          border: "border-amber-200 dark:border-amber-800",
          badge: "bg-amber-50 text-amber-700 border-amber-200",
          iconBg: "bg-amber-500",
        };
      case "tools":
        return {
          border: "border-sky-200 dark:border-sky-800",
          badge: "bg-sky-50 text-sky-700 border-sky-200",
          iconBg: "bg-sky-500",
        };
      case "resume":
      default:
        return {
          border: "border-violet-200 dark:border-violet-800",
          badge: "bg-lavender-100 text-violet-700 border-violet-200",
          iconBg: "bg-violet-600",
        };
    }
  };

  const theme = getCategoryTheme();

  if (dark) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br from-ink-950 to-violet-950 p-6 sm:p-8 border border-white/10 text-white shadow-xl text-left",
          className
        )}
      >
        <div
          className="absolute -top-12 -right-12 w-48 h-48 bg-violet-600/20 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 text-peach border border-white/10">
                <Sparkles className="w-3 h-3" />
                {title}
              </span>
              <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {impactBadge}
              </span>
            </div>

            <p className="text-sm sm:text-base text-ink-200 leading-relaxed font-medium">
              {reason}
            </p>
          </div>

          <Link
            href={actionHref}
            className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white text-xs font-semibold shadow-xs transition-all shrink-0 no-underline"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative rounded-2xl bg-white dark:bg-ink-950 p-6 sm:p-7 border transition-all duration-200 shadow-sm hover:shadow-md text-left",
        theme.border,
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2.5">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                theme.badge
              )}
            >
              <Sparkles className="w-3 h-3" />
              {title}
            </span>
            <span className="text-[11px] font-semibold text-ink-500">
              {impactBadge}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-ink-950 dark:text-white leading-relaxed font-semibold">
            {reason}
          </p>
        </div>

        <Link
          href={actionHref}
          className="btn-sheen inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white text-xs font-semibold shadow-xs transition-all shrink-0 no-underline"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default NextBestActionCard;

