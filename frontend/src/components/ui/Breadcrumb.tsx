"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Hirevix Breadcrumb
 * Compact navigation trail with chevron dividers.
 */
export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center space-x-1 text-xs text-[#6B6585] ${className}`}>
      <Link
        href="/"
        className="inline-flex items-center text-[#6B6585] hover:text-[#120D2B] transition-colors p-1 rounded-md"
        aria-label="Home"
      >
        <Home className="w-3.5 h-3.5" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-[#E5EAF1] shrink-0" aria-hidden="true" />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="font-medium text-[#6B6585] hover:text-[#120D2B] transition-colors truncate max-w-[150px] sm:max-w-xs"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="font-semibold text-[#120D2B] truncate max-w-[180px] sm:max-w-sm"
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;
