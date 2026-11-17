"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Copy, Check, RotateCcw } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

export interface RelatedTool {
  title: string;
  description: string;
  href: string;
  category: string;
  icon?: React.ElementType;
}

export interface ToolPageProps {
  categoryName?: string;
  categoryHref?: string;
  toolName: string;
  toolDescription: string;
  badge?: string;
  inputSection: React.ReactNode;
  outputSection: React.ReactNode;
  relatedTools?: RelatedTool[];
  className?: string;
}

export function ToolPage({
  categoryName = "Career Tools",
  categoryHref = "/tools",
  toolName,
  toolDescription,
  badge = "Instant Telemetry",
  inputSection,
  outputSection,
  relatedTools = [],
  className = "",
}: ToolPageProps) {
  return (
    <div className={cn("min-h-screen bg-lavender-50/50 dark:bg-ink-950 text-ink-950 dark:text-white pb-24", className)}>
      {/* ── Tool Header ── */}
      <div className="border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-ink-950/80 backdrop-blur-sm sticky top-[72px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Link
                  href={categoryHref}
                  className="text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors no-underline"
                >
                  {categoryName}
                </Link>
                <span className="text-ink-400 text-xs">/</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-lavender-100 text-violet-700 border border-violet-200 uppercase tracking-wider">
                  {badge}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-tight m-0">
                {toolName}
              </h1>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 mt-1 leading-relaxed m-0">
                {toolDescription}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2-Column Interactive Workspace ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Input Form (5-6 cols) */}
          <div className="lg:col-span-6 bg-white dark:bg-ink-950 rounded-2xl border border-border-light dark:border-border-dark p-6 shadow-xs">
            {inputSection}
          </div>

          {/* Right Column: Output / Result (6-7 cols) */}
          <div className="lg:col-span-6 bg-white dark:bg-ink-950 rounded-2xl border border-border-light dark:border-border-dark p-6 shadow-xs sticky top-[160px]">
            {outputSection}
          </div>
        </div>

        {/* ── Related Career Tools Row ── */}
        {relatedTools.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-ink-950 dark:text-white m-0">
                  Related Career Tools
                </h3>
                <p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5 m-0">
                  Combine specialized micro-tools to enhance your applications.
                </p>
              </div>
              <Link
                href="/tools"
                className="text-xs font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-1 transition-colors no-underline"
              >
                <span>All tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedTools.map((t) => {
                const IconComponent = t.icon || Sparkles;
                return (
                  <Link
                    key={t.title}
                    href={t.href}
                    className="p-4 rounded-xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark hover:border-violet-300 dark:hover:border-violet-700 hover:shadow-xs transition-all no-underline group flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-lavender-100 dark:bg-ink-900 text-violet-600 flex items-center justify-center shrink-0 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-ink-950 dark:text-white group-hover:text-violet-600 transition-colors">
                        {t.title}
                      </div>
                      <p className="text-[11px] text-ink-500 dark:text-ink-400 mt-0.5 line-clamp-2 leading-relaxed">
                        {t.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default ToolPage;

