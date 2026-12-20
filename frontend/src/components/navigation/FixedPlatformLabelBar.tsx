"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const SECOND_NAV_ALLOWED_PREFIXES = [
  "/career",
  "/interview",
  "/jobs",
  "/learning",
] as const;

export function isSecondNavAllowedPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return SECOND_NAV_ALLOWED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export interface PlatformLabelItem {
  id: string;
  label: string;
  shortLabel?: string;
  href?: string;
  icon?: React.ElementType;
  count?: number | string;
  badge?: string;
  description?: string;
}

export interface FixedPlatformLabelBarProps {
  items: PlatformLabelItem[];
  activeId: string;
  ariaLabel: string;
  /**
   * Provide onSelect for instant client-side tab switching (like CareerPlatformShell).
   * Omit onSelect to render semantic Next.js <Link> navigation using item.href.
   */
  onSelect?: (id: string) => void;
  /**
   * Set true when mounted inside HirevixAppShell's padded <main> (py-4 sm:py-5)
   * so vertical spacing stays crisp below the fixed 56px bar without an oversized gap.
   */
  inAppShell?: boolean;
  /**
   * Optional desktop-only contextual chip rendered on the right edge (lg+).
   */
  rightSlot?: React.ReactNode;
  /**
   * Prefix for data-testid attributes (e.g. "career", "jobs", "interview").
   */
  testIdPrefix?: string;
  /**
   * Optional badge or title chip shown before the scrollable pills on md+.
   */
  prefixBadge?: React.ReactNode;
}

export function FixedPlatformLabelBar({
  items,
  activeId,
  ariaLabel,
  onSelect,
  inAppShell = false,
  rightSlot,
  testIdPrefix = "platform",
  prefixBadge,
}: FixedPlatformLabelBarProps) {
  const pathname = usePathname();
  const isAllowed = isSecondNavAllowedPath(pathname);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!isAllowed) return;
    const activeEl = itemRefs.current[activeId];
    if (!activeEl) return;
    try {
      activeEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    } catch {
      // Ignore in non-DOM test environments
    }
  }, [activeId, isAllowed]);

  if (!isAllowed) {
    return null;
  }

  const setItemRef = (id: string) => (el: HTMLElement | null) => {
    itemRefs.current[id] = el;
  };

  return (
    <div
      className="relative lg:sticky lg:top-[64px] z-30 w-full h-[56px] bg-[#F7F5F2]/95 backdrop-blur-md border-b border-[#E6E1EC] shadow-[0_6px_18px_-8px_rgba(109,68,184,0.12)]"
      data-testid={`${testIdPrefix}-label-bar-wrapper`}
    >
      {/* ── RESPONSIVE LABEL BAR (Normal flow on mobile so it never overlaps content/footer; sticky inside container on desktop) ── */}
      <div
        data-testid={`${testIdPrefix}-fixed-label-bar`}
        className="w-full h-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 overflow-hidden"
      >
        {prefixBadge && (
          <div className="hidden xl:flex items-center shrink-0">
            {prefixBadge}
          </div>
        )}

        <div
          role={onSelect ? "tablist" : "navigation"}
          aria-label={ariaLabel}
          className="flex items-center gap-1.5 w-full overflow-x-auto no-scrollbar snap-x snap-mandatory py-1 min-w-0 flex-1 overscroll-x-contain"
        >
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            const commonClass = cn(
              "inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0 snap-center border transition-all duration-150 no-underline",
              isActive
                ? "bg-[#6D44B8] border-[#6D44B8] text-white shadow-[0_4px_12px_-4px_rgba(109,68,184,0.45)]"
                : "bg-white border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:border-[#CBBCE2] hover:bg-[#FAF8FD]"
            );

            const content = (
              <>
                {Icon && (
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 shrink-0 transition-colors",
                      isActive ? "text-[#FEF8D4]" : "text-[#6D44B8]"
                    )}
                    strokeWidth={2}
                  />
                )}
                {item.shortLabel ? (
                  <>
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  <span>{item.label}</span>
                )}
                {(item.count !== undefined || item.badge) && (
                  <span
                    className={cn(
                      "ml-0.5 px-1.5 py-0.5 rounded-full font-mono text-[10px] leading-none tabular-nums font-bold",
                      isActive
                        ? "bg-[#FEF8D4] text-[#49376F]"
                        : "bg-[#EEE8FA] text-[#6D44B8]"
                    )}
                  >
                    {item.badge ?? item.count}
                  </span>
                )}
              </>
            );

            if (onSelect) {
              return (
                <button
                  key={item.id}
                  ref={setItemRef(item.id)}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`${testIdPrefix}-tab-${item.id}`}
                  title={item.description}
                  onClick={() => onSelect(item.id)}
                  className={cn(commonClass, "cursor-pointer")}
                >
                  {content}
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                ref={setItemRef(item.id)}
                href={item.href || "#"}
                data-testid={`${testIdPrefix}-tab-${item.id}`}
                aria-current={isActive ? "page" : undefined}
                title={item.description}
                className={commonClass}
              >
                {content}
              </Link>
            );
          })}
        </div>

        {rightSlot && (
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}

export default FixedPlatformLabelBar;
