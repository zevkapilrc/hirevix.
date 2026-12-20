"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
  Filter,
  Check,
  Wrench,
} from "lucide-react";
import type { FixPriority, FixCategory } from "../../data/mockAnalysis";

interface FixPlanItem {
  id: string;
  title: string;
  priority: FixPriority;
  pointsGain: number;
  timeMinutes: number;
  category: FixCategory;
  done: boolean;
}

interface FixPlanTabProps {
  items: FixPlanItem[];
  projectedScore: number;
  currentScore: number;
  onToggleItem: (id: string) => void;
}

export function FixPlanTab({
  items,
  projectedScore,
  currentScore,
  onToggleItem,
}: FixPlanTabProps) {
  const [filter, setFilter] = useState<"all" | "quick" | "content" | "formatting" | "keywords">("all");

  const completedCount = items.filter((i) => i.done).length;
  const totalPointsPotential = items.reduce((sum, i) => sum + i.pointsGain, 0);
  const earnedPoints = items.filter((i) => i.done).reduce((sum, i) => sum + i.pointsGain, 0);
  const potentialScore = Math.min(100, currentScore + totalPointsPotential);

  const filteredItems = items.filter((item) => {
    if (filter === "quick") return item.timeMinutes <= 3;
    if (filter === "content") return item.category === "content";
    if (filter === "formatting") return item.category === "formatting";
    if (filter === "keywords") return item.category === "keywords";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Remediation Impact Calculator Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[var(--hx-primary)]" />
              <h3 className="text-base font-bold text-[#28252D]">
                Remediation Impact Calculator
              </h3>
            </div>
            <p className="text-sm text-[#7E778B]">
              Implementing these prioritized recommendations can raise your candidate readiness score from{" "}
              <span className="font-bold text-[#28252D]">{currentScore}</span> up to{" "}
              <span className="font-bold text-emerald-600">{potentialScore} / 100</span>.
            </p>
          </div>

          <div className="flex items-center gap-6 bg-[#FFFFFF] px-5 py-3 rounded-xl border border-[#E6E1EC] shadow-2xs">
            <div className="text-center">
              <div className="text-xs text-[var(--hx-text-muted)] uppercase tracking-wider font-semibold">
                Current
              </div>
              <div className="text-2xl font-black text-[var(--hx-text)]">{currentScore}</div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-emerald-500">
                +{earnedPoints} earned
              </span>
              <ArrowRight className="w-5 h-5 text-[var(--hx-text-muted)] my-0.5" />
            </div>

            <div className="text-center">
              <div className="text-xs text-[var(--hx-text-muted)] uppercase tracking-wider font-semibold">
                Projected
              </div>
              <div className="text-2xl font-black text-emerald-500">{projectedScore}</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5 space-y-2">
          <div className="flex justify-between text-xs text-[var(--hx-text-muted)]">
            <span>
              {completedCount} of {items.length} fixes completed
            </span>
            <span className="font-medium text-[var(--hx-text)]">
              {Math.round((completedCount / items.length) * 100)}% progress
            </span>
          </div>
          <div className="h-2.5 w-full bg-[var(--hx-border)] rounded-full overflow-hidden flex">
            <div
              className="bg-emerald-500 h-full transition-all duration-500 rounded-full"
              style={{ width: `${(completedCount / items.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── Fix Plan Checklist Container ── */}
      <div className="rounded-2xl bg-[var(--hx-surface)] border border-[var(--hx-border)] overflow-hidden">
        {/* Filter bar */}
        <div className="p-4 sm:p-5 border-b border-[var(--hx-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-base font-bold text-[var(--hx-text)]">
              Prioritized Action Items
            </h4>
            <p className="text-xs text-[var(--hx-text-muted)] mt-0.5">
              Sorted by highest score gain per minute invested
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--hx-bg)] border border-[var(--hx-border)] flex-wrap">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "all"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-text)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              All ({items.length})
            </button>
            <button
              onClick={() => setFilter("quick")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "quick"
                  ? "bg-[var(--hx-surface)] text-amber-500 shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Quick Fixes (&le;3m)
            </button>
            <button
              onClick={() => setFilter("content")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "content"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-text)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Content
            </button>
            <button
              onClick={() => setFilter("keywords")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "keywords"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-text)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Keywords
            </button>
            <button
              onClick={() => setFilter("formatting")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === "formatting"
                  ? "bg-[var(--hx-surface)] text-[var(--hx-text)] shadow-sm"
                  : "text-[var(--hx-text-muted)] hover:text-[var(--hx-text)]"
              }`}
            >
              Format
            </button>
          </div>
        </div>

        {/* Action item rows */}
        <div className="divide-y divide-[var(--hx-border)]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 flex items-center justify-between gap-4 transition-colors ${
                item.done ? "bg-emerald-500/[0.03] opacity-75" : "hover:bg-[var(--hx-bg)]/40"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  onClick={() => onToggleItem(item.id)}
                  aria-label={item.done ? "Mark as uncompleted" : "Mark as completed"}
                  className="mt-0.5 text-[var(--hx-text-muted)] hover:text-emerald-500 transition-colors focus:outline-none"
                >
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-[var(--hx-text-muted)]" />
                  )}
                </button>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-sm font-semibold ${
                        item.done ? "line-through text-[var(--hx-text-muted)]" : "text-[var(--hx-text)]"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        item.priority === "high"
                          ? "bg-red-500/10 text-red-500 border border-red-500/20"
                          : item.priority === "medium"
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                          : "bg-slate-500/10 text-[#7E778B] border border-slate-500/20"
                      }`}
                    >
                      {item.priority}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--hx-bg)] text-[var(--hx-text-muted)] border border-[var(--hx-border)] capitalize">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[var(--hx-text-muted)]">
                    <span className="flex items-center gap-1 font-semibold text-emerald-500">
                      <Zap className="w-3 h-3" />
                      +{item.pointsGain} pts
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      ~{item.timeMinutes} min to fix
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <Link
                  href={`/resume/builder?fixId=${item.id}&category=${item.category}`}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--hx-primary-soft)] text-[var(--hx-primary)] hover:bg-[var(--hx-primary)] hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  Fix in Builder
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
