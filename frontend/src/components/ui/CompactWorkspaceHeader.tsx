"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbSegment {
  label: string;
  href?: string;
}

export interface CompactTabItem {
  id: string;
  label: string;
  href?: string;
  count?: string | number;
  icon?: React.ReactNode;
}

export interface CompactWorkspaceHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbSegment[];
  badge?: string;
  actions?: React.ReactNode;
  tabs?: CompactTabItem[];
  activeTabId?: string;
  onTabChange?: (id: string) => void;
  className?: string;
}

/**
 * CompactWorkspaceHeader — Linear/Stripe-inspired compact app header.
 * Keeps title + actions + horizontal tabs crisp and scannable without oversized marketing hero bloat.
 */
export function CompactWorkspaceHeader({
  title,
  subtitle,
  breadcrumbs,
  badge,
  actions,
  tabs,
  activeTabId,
  onTabChange,
  className,
}: CompactWorkspaceHeaderProps) {
  return (
    <section
      className={cn(
        "bg-[#FFFFFF] border border-[#E6E1EC] rounded-[14px] px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_1px_2px_rgba(23,20,63,0.03)]",
        className
      )}
    >
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] font-medium text-[#7E778B] mb-1.5 flex-wrap">
          {breadcrumbs.map((seg, idx) => (
            <React.Fragment key={`${seg.label}-${idx}`}>
              {idx > 0 && <ChevronRight className="w-3 h-3 text-[#9E9EB5] shrink-0" />}
              {seg.href ? (
                <Link href={seg.href} className="hover:text-[#28252D] transition-colors no-underline text-[#7E778B]">
                  {seg.label}
                </Link>
              ) : (
                <span className="text-[#28252D] font-semibold">{seg.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-[20px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#28252D] leading-tight m-0">
              {title}
            </h1>
            {badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-[11px] font-semibold">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-[13px] text-[#7E778B] mt-1 mb-0 leading-snug max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {actions}
          </div>
        )}
      </div>

      {tabs && tabs.length > 0 && (
        <div className="mt-3.5 pt-2.5 border-t border-[#F1F0F7] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            const classes = cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[12.5px] font-semibold whitespace-nowrap transition-colors shrink-0 no-underline",
              isActive
                ? "bg-[#5F4A8B] text-white"
                : "text-[#4A4964] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-transparent"
            );

            const content = (
              <>
                {tab.icon}
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={cn(
                      "px-1.5 py-0.2 rounded-full text-[10px] font-mono",
                      isActive ? "bg-[#5F4A8B] text-white" : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]"
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </>
            );

            if (tab.href) {
              return (
                <Link key={tab.id} href={tab.href} className={classes}>
                  {content}
                </Link>
              );
            }

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange?.(tab.id)}
                className={cn(classes, "cursor-pointer border-none")}
              >
                {content}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CompactWorkspaceHeader;
