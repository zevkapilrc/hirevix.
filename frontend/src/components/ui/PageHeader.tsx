"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BreadcrumbItem } from "./Breadcrumb";

export interface PageHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-4 pb-6 border-b border-[#E6E1F6] mb-8 text-left", className)}>
      {/* Breadcrumb Navigation */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-2 text-xs text-[#625D7E] font-medium">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B3A0FF]" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-[#5B3DF5] transition-colors no-underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#5B3DF5] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      {/* Main Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          {eyebrow && (
            <div className="type-tech-label font-mono inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1F6] text-[#5F4A8B] text-[11px] font-normal uppercase tracking-wider">
              {eyebrow}
            </div>
          )}

          <h1
            data-typography-role="page-heading"
            className="type-page-heading text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#1A1535] tracking-tight leading-[1.12] m-0"
          >
            {title}
          </h1>

          {subtitle && (
            <p className="type-body text-sm sm:text-base text-[#625D7E] font-normal leading-relaxed max-w-[65ch] m-0 pt-1">
              {subtitle}
            </p>
          )}
        </div>

        {action && <div className="shrink-0 flex items-center gap-3">{action}</div>}
      </div>
    </div>
  );
}

export default PageHeader;

