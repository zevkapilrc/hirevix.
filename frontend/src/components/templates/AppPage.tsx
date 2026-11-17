"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface AppPageProps {
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  accentWord?: string;
  description?: string;
  primaryAction?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  maxWidth?: "default" | "wide" | "full";
}

export function AppPage({
  breadcrumbs,
  title,
  accentWord,
  description,
  primaryAction,
  secondaryAction,
  children,
  className = "",
  maxWidth = "default",
}: AppPageProps) {
  let titleNode: React.ReactNode = title;
  if (accentWord && title.includes(accentWord)) {
    const parts = title.split(accentWord);
    titleNode = (
      <>
        {parts[0]}
        <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
          {accentWord}
        </span>
        {parts[1]}
      </>
    );
  }

  const maxWidthClass =
    maxWidth === "wide"
      ? "max-w-[1400px]"
      : maxWidth === "full"
      ? "max-w-full"
      : "max-w-7xl";

  return (
    <div className={cn("min-h-screen bg-lavender-50/50 dark:bg-ink-950 text-ink-950 dark:text-white pb-20", className)}>
      {/* ── Compact Header ── */}
      <header className="border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-ink-950/80 backdrop-blur-sm sticky top-[72px] z-20">
        <div className={cn("mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5", maxWidthClass)}>
          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav className="flex items-center gap-1.5 text-xs text-ink-500 mb-2 font-medium" aria-label="Breadcrumbs">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={crumb.label}>
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-ink-400 shrink-0" />}
                    {crumb.href && !isLast ? (
                      <Link href={crumb.href} className="hover:text-violet-600 transition-colors no-underline">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? "text-ink-950 dark:text-white font-semibold truncate" : ""}>
                        {crumb.label}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          {/* Title Row & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-tight m-0">
                {titleNode}
              </h1>
              {description && (
                <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 mt-1 leading-relaxed m-0">
                  {description}
                </p>
              )}
            </div>

            {(primaryAction || secondaryAction) && (
              <div className="flex items-center gap-2.5 shrink-0">
                {secondaryAction}
                {primaryAction}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Page Content ── */}
      <main className={cn("mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8", maxWidthClass)}>
        {children}
      </main>
    </div>
  );
}

export default AppPage;

