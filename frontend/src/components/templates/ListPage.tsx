"use client";

import React from "react";
import { FilterBar, FilterBarProps } from "./FilterBar";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { cn } from "@/lib/utils";

export interface ListPageProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  filterProps?: FilterBarProps;
  children: React.ReactNode;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  pagination?: React.ReactNode;
  detailDrawer?: React.ReactNode;
  className?: string;
}

export function ListPage({
  eyebrow,
  title,
  accentWord,
  description,
  filterProps,
  children,
  isEmpty = false,
  emptyTitle = "No matching items found",
  emptyDescription = "Try adjusting your search query or selected category filters.",
  emptyActionLabel,
  onEmptyAction,
  pagination,
  detailDrawer,
  className = "",
}: ListPageProps) {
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

  return (
    <div className={cn("min-h-screen bg-lavender-50/50 dark:bg-ink-950 text-ink-950 dark:text-white pb-24", className)}>
      {/* ── Page Header ── */}
      <div className="border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-ink-950/80 backdrop-blur-sm pt-8 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {eyebrow && (
            <div className="text-[11px] font-bold uppercase tracking-wider text-violet-600 mb-1.5">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-tight m-0">
            {titleNode}
          </h1>
          {description && (
            <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 mt-1 max-w-2xl leading-relaxed m-0">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* ── Sticky Filter Bar ── */}
      {filterProps && <FilterBar {...filterProps} sticky={true} />}

      {/* ── Main Content Area ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {isEmpty ? (
          <div className="py-16">
            <EmptyState
              title={emptyTitle}
              description={emptyDescription}
              actionLabel={emptyActionLabel}
              onAction={onEmptyAction}
            />
          </div>
        ) : (
          <>
            {children}
            {pagination && <div className="mt-10 flex justify-center">{pagination}</div>}
          </>
        )}
      </main>

      {/* Detail Drawer (if opened) */}
      {detailDrawer}
    </div>
  );
}

export default ListPage;

