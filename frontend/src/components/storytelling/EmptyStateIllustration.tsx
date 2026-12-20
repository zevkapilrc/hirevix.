"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Plus, RefreshCw, type LucideIcon } from "lucide-react";

export type IllustrationType =
  | "resume"
  | "evidence"
  | "missions"
  | "twin"
  | "jobs"
  | "interview"
  | "search";

export interface EmptyStateIllustrationProps {
  type?: IllustrationType;
  title: string;
  description: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void | Promise<void>;
  };
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  className?: string;
}

/**
 * EmptyStateIllustration
 * Reusable empty, onboarding, and zero-data state visual component.
 * Uses lightweight, crafted vector illustration primitives matching Hirevix.'s Deep Navy palette.
 */
export function EmptyStateIllustration({
  type = "resume",
  title,
  description,
  action,
  actionLabel,
  actionHref,
  onActionClick,
  secondaryActionLabel,
  secondaryActionHref,
  className = "",
}: EmptyStateIllustrationProps) {
  // SVG Graphic depending on type
  const renderGraphic = () => {
    switch (type) {
      case "evidence":
        return (
          <svg className="w-24 h-24 text-[#17143F]" viewBox="0 0 96 96" fill="none">
            <rect x="16" y="20" width="64" height="56" rx="12" fill="#F7F5F2" stroke="#E6E1EC" strokeWidth="2" />
            <path d="M32 36H64" stroke="#E6E1EC" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M32 46H52" stroke="#E6E1EC" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="62" cy="56" r="14" fill="#EBF7F0" stroke="#18794E" strokeWidth="2" />
            <path d="M57 56L61 60L68 53" stroke="#18794E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "missions":
        return (
          <svg className="w-24 h-24 text-[#17143F]" viewBox="0 0 96 96" fill="none">
            <circle cx="48" cy="48" r="34" fill="#F7F5F2" stroke="#E6E1EC" strokeWidth="2" />
            <circle cx="48" cy="48" r="22" stroke="#E6E1EC" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="48" cy="48" r="10" fill="#FAF8FF" stroke="#000000" strokeWidth="2" />
            <path d="M48 24V28M48 68V72M24 48H28M68 48H72" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case "twin":
        return (
          <svg className="w-24 h-24 text-[#17143F]" viewBox="0 0 96 96" fill="none">
            <rect x="20" y="24" width="56" height="48" rx="10" fill="#F7F5F2" stroke="#E6E1EC" strokeWidth="2" />
            <circle cx="48" cy="44" r="12" fill="#FAF8FF" stroke="#000000" strokeWidth="2" />
            <path d="M36 62C36 56 41 53 48 53C55 53 60 56 60 62" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
            <circle cx="70" cy="28" r="4" fill="#18794E" />
          </svg>
        );
      case "jobs":
        return (
          <svg className="w-24 h-24 text-[#17143F]" viewBox="0 0 96 96" fill="none">
            <rect x="22" y="32" width="52" height="42" rx="8" fill="#F7F5F2" stroke="#E6E1EC" strokeWidth="2" />
            <path d="M36 32V26C36 23.8 37.8 22 40 22H56C58.2 22 60 23.8 60 26V32" stroke="#000000" strokeWidth="2" />
            <circle cx="48" cy="53" r="6" fill="#FAF8FF" stroke="#000000" strokeWidth="2" />
          </svg>
        );
      default:
        // Resume
        return (
          <svg className="w-24 h-24 text-[#17143F]" viewBox="0 0 96 96" fill="none">
            <rect x="26" y="16" width="44" height="64" rx="8" fill="#F7F5F2" stroke="#E6E1EC" strokeWidth="2" />
            <path d="M36 28H52" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M36 38H60" stroke="#E6E1EC" strokeWidth="2" strokeLinecap="round" />
            <path d="M36 46H56" stroke="#E6E1EC" strokeWidth="2" strokeLinecap="round" />
            <path d="M36 54H48" stroke="#E6E1EC" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="62" r="10" fill="#FAF8FF" stroke="#000000" strokeWidth="2" />
            <path d="M60 58V66M56 62H64" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`p-8 sm:p-12 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col items-center justify-center text-center max-w-xl mx-auto shadow-2xs ${className}`}
    >
      <div className="mb-4">{renderGraphic()}</div>

      <h3 className="font-bold text-lg sm:text-xl text-[#28252D] tracking-tight m-0">
        {title}
      </h3>
      <p className="font-sans text-xs sm:text-sm text-[#536174] leading-relaxed max-w-md mt-1.5 mb-6 m-0">
        {description}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {action && (
          action.href ? (
            <Link
              href={action.href}
              onClick={action.onClick}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-semibold no-underline shadow-xs transition-colors"
            >
              <span>{action.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-semibold no-underline shadow-xs transition-colors cursor-pointer"
            >
              <span>{action.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )
        )}

        {!action && actionHref && actionLabel && (
          <Link
            href={actionHref}
            onClick={onActionClick}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#28252D] text-white text-xs font-semibold no-underline shadow-xs transition-colors"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}

        {secondaryActionHref && secondaryActionLabel && (
          <Link
            href={secondaryActionHref}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-xs font-semibold border border-[#E6E1EC] hover:border-[#5F4A8B] no-underline transition-colors"
          >
            <span>{secondaryActionLabel}</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export default EmptyStateIllustration;
