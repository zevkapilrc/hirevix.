"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NavDropdownSection } from "../types";
import { PremiumNavDropdown } from "./PremiumNavDropdown";

interface NavItemProps {
  section?: NavDropdownSection;
  href?: string;
  label: string;
  icon?: React.ElementType;
  isOpen?: boolean;
  isActive?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  badge?: string;
}

/**
 * Hirevix NavItem — Executive Top-Level Navigation Item
 * Supports luxury icon micro-containers, elevated active pill states, and smooth mega-dropdown toggles.
 */
export function NavItem({
  section,
  href,
  label,
  icon: Icon,
  isOpen = false,
  isActive = false,
  onOpen,
  onClose,
  badge,
}: NavItemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hoverOpenTimeRef = useRef<number>(0);

  const handleMouseEnter = () => {
    if (!section || !onOpen) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    hoverOpenTimeRef.current = Date.now();
    onOpen();
  };

  const handleMouseLeave = () => {
    if (!section || !onClose) return;
    timeoutRef.current = setTimeout(() => {
      onClose();
    }, 180);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!section) return;

    // If mouseEnter just opened this in the last 400ms, keep it open
    const elapsed = Date.now() - hoverOpenTimeRef.current;
    if (isOpen && elapsed < 400) {
      return;
    }

    if (isOpen) {
      onClose?.();
    } else {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      onOpen?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!section || !onOpen || !onClose) return;

    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    } else {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        containerRef.current?.querySelector("button")?.focus();
      }
    }
  };

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isOpen, onClose]);

  // Shared inner content: Icon + Label + Badge
  const innerContent = (
    <>
      {Icon && (
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-all shrink-0 ${
            isActive || isOpen
              ? "text-navy-900 bg-navy-50 dark:bg-navy-950/60 dark:text-navy-300"
              : "text-[var(--text-3)] group-hover:text-navy-900 group-hover:bg-navy-50/60"
          }`}
          aria-hidden="true"
        >
          <Icon size={14} strokeWidth={1.5} />
        </span>
      )}

      <span className="truncate">{label}</span>

      {badge && (
        <span
          className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-full leading-none transition-colors ${
            isActive || isOpen
              ? "bg-navy-900 text-white"
              : "bg-navy-50 text-navy-800 border border-navy-100 dark:bg-navy-950/40 dark:text-navy-300 dark:border-navy-900/30"
          }`}
        >
          {badge}
        </span>
      )}

      {/* Apple 2px active underline dot */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-navy-900 dark:bg-navy-400"
        />
      )}
    </>
  );

  // Common button classes: Apple refined navigation styling
  const pillClasses = `px-3.5 py-1.5 text-[13.5px] transition-all duration-150 inline-flex items-center gap-2 rounded-full select-none outline-none relative no-underline border cursor-pointer ${
    isActive
      ? "font-semibold text-navy-900 dark:text-navy-400 bg-navy-50/60 dark:bg-navy-950/40 border-navy-100/80 dark:border-navy-900/40 shadow-soft"
      : isOpen
      ? "font-semibold text-navy-900 dark:text-navy-400 bg-navy-50/60 dark:bg-navy-950/40 border-navy-100/80 dark:border-navy-900/40 shadow-soft"
      : "font-medium text-[var(--text-2)] hover:text-[var(--text)] bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border-transparent"
  }`;

  // If this is a direct link without dropdown (e.g. Pricing, About)
  if (!section) {
    return (
      <Link href={href || "#"} className={`group ${pillClasses}`}>
        {innerContent}
      </Link>
    );
  }

  // Dropdown Item
  return (
    <div
      ref={containerRef}
      data-nav-dropdown="true"
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        onClick={handleButtonClick}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`group ${pillClasses}`}
      >
        {innerContent}
        <ChevronDown
          size={13}
          strokeWidth={1.5}
          className={`transition-transform duration-200 shrink-0 ${
            isOpen
              ? "rotate-180 text-navy-900 dark:text-navy-400"
              : "text-[var(--text-3)] group-hover:text-[var(--text)]"
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Premium Unified Dropdown */}
      <PremiumNavDropdown
        section={section}
        isOpen={isOpen}
        onClose={() => onClose?.()}
      />
    </div>
  );
}

export default NavItem;
