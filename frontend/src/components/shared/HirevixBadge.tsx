"use client";

import React from "react";

export type BadgeVariant =
  | "ai"
  | "brand"
  | "verified"
  | "growth"
  | "premium"
  | "elite"
  | "analytics"
  | "match"
  | "strong"
  | "neutral"
  | "warning"
  | "error";

export interface HirevixBadgeProps {
  variant?: BadgeVariant;
  label?: string;
  className?: string;
}

export default function HirevixBadge({
  variant = "brand",
  label,
  className = "",
}: HirevixBadgeProps) {
  switch (variant) {
    case "ai":
    case "brand":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded border border-[#E6E1EC] bg-[#F4F7FC] px-2 py-0.5 text-xs font-medium text-[#28252D] ${className}`}
        >
          <span>{label || "Career Intelligence"}</span>
        </span>
      );

    case "verified":
    case "growth":
    case "match":
    case "strong":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded border border-[#D2E4D8] bg-[#EDF5F0] px-2 py-0.5 text-xs font-medium text-[#3F6B4A] ${className}`}
        >
          <span className="text-[11px] leading-none">✓</span>
          <span>{label || "Verified"}</span>
        </span>
      );

    case "premium":
    case "elite":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded border border-[#EADCBF] bg-[#F7F2E9] px-2 py-0.5 text-xs font-medium text-[#A9812F] ${className}`}
        >
          <span>{label || "Executive"}</span>
        </span>
      );

    case "analytics":
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded border border-[#E6E1EC] bg-[#F3F4F6] px-2 py-0.5 text-xs font-medium text-[#28252D] ${className}`}
        >
          <span>{label || "Intelligence"}</span>
        </span>
      );

    case "warning":
      return (
        <span
          className={`inline-flex items-center gap-1 rounded border border-[#EEDBC4] bg-[#FBF3E8] px-2 py-0.5 text-xs font-medium text-[#A9722F] ${className}`}
        >
          <span>{label || "Review Required"}</span>
        </span>
      );

    case "error":
      return (
        <span
          className={`inline-flex items-center gap-1 rounded border border-[#EFC8CD] bg-[#FAEAEC] px-2 py-0.5 text-xs font-medium text-[#A1303A] ${className}`}
        >
          <span>{label || "Action Needed"}</span>
        </span>
      );

    case "neutral":
    default:
      return (
        <span
          className={`inline-flex items-center gap-1 rounded border border-[#E6E1EC] bg-[#FFFFFF] px-2 py-0.5 text-xs font-medium text-[#7E778B] ${className}`}
        >
          <span>{label}</span>
        </span>
      );
  }
}
