"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

export interface HotspotPinProps {
  id: string;
  number: number;
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  isActive?: boolean;
  onActivate?: () => void;
  isAutoTour?: boolean;
}

export function HotspotPin({
  id,
  number,
  title,
  description,
  linkText,
  linkHref,
  position = "top-right",
  className = "",
  isActive: controlledActive,
  onActivate,
  isAutoTour = false,
}: HotspotPinProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledActive !== undefined ? controlledActive : internalOpen;
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setInternalOpen(false);
        buttonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleToggle = () => {
    if (onActivate) {
      onActivate();
    } else {
      setInternalOpen(!isOpen);
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "bottom-full right-0 mb-3";
      case "bottom-left":
        return "top-full right-0 mt-3";
      case "bottom-right":
        return "top-full left-0 mt-3";
      case "top-right":
      default:
        return "bottom-full left-0 mb-3";
    }
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* ── Pulse animation ring: Amber #FFC857 every 4s ── */}
      <span
        className="absolute w-7 h-7 rounded-full bg-[#FFC857]/30 animate-pulse-amber pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Real accessible button: 28px navy #000000 ── */}
      <button
        ref={buttonRef}
        type="button"
        id={`pin-btn-${id}`}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? `pin-popover-${id}` : undefined}
        aria-label={`Hotspot ${number}: ${title}`}
        onClick={handleToggle}
        onMouseEnter={() => !isAutoTour && setInternalOpen(true)}
        className="relative z-10 w-7 h-7 rounded-full bg-[#5F4A8B] text-white text-xs font-mono font-bold flex items-center justify-center border border-white/20 shadow-subtle hover:bg-[#1A3A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] focus-visible:ring-offset-2 transition-transform hover:scale-105 active:scale-95"
      >
        <span>{number}</span>
      </button>

      {/* ── Popover card (White, radius 20, border #DDE4EE, 2-line copy, azure link) ── */}
      {isOpen && (
        <div
          ref={popoverRef}
          id={`pin-popover-${id}`}
          role="tooltip"
          className={`absolute ${getPositionClasses()} z-50 w-72 p-4 bg-[#FFFFFF] rounded-[20px] border border-[#DDE4EE] shadow-panel text-left animate-fade-up`}
          onMouseLeave={() => !isAutoTour && setInternalOpen(false)}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
              Signal {number}
            </span>
            <button
              type="button"
              onClick={() => setInternalOpen(false)}
              className="text-[#575163] hover:text-[#0E1B2C] p-0.5 rounded focus-visible:ring-1 focus-visible:ring-[#5F4A8B]"
              aria-label="Close signal popover"
            >
              <X size={14} />
            </button>
          </div>

          <h4 className="font-heading font-bold text-sm text-[#0E1B2C] leading-snug mb-1">
            {title}
          </h4>

          <p className="text-xs text-[#575163] leading-relaxed mb-2.5">
            {description}
          </p>

          {linkHref && linkText && (
            <Link
              href={linkHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:text-[#1558C0] transition-colors focus-visible:ring-1 focus-visible:ring-[#5F4A8B] outline-none"
            >
              <span>{linkText}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          )}

          {isAutoTour && (
            <div className="mt-2.5 w-full bg-[#DDE4EE] h-0.5 rounded-full overflow-hidden">
              <div className="bg-[#5F4A8B] h-full w-full animate-[progress_4s_linear_infinite]" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function HotspotInlineChip({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 p-3 bg-[#FFFFFF] rounded-card border border-[#DDE4EE] shadow-subtle text-left">
      <span className="w-6 h-6 shrink-0 rounded-full bg-[#5F4A8B] text-white text-xs font-mono font-bold flex items-center justify-center">
        {number}
      </span>
      <div>
        <h5 className="font-heading font-bold text-xs text-[#0E1B2C]">{title}</h5>
        <p className="text-[11px] text-[#575163] mt-0.5 leading-normal">{description}</p>
      </div>
    </div>
  );
}

