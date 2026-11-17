"use client";

import React from "react";
import { ArrowRight, ChevronRight, ArrowDown } from "lucide-react";

export interface DirectionalConnectorProps {
  direction?: "horizontal" | "vertical" | "curved" | "inline";
  label?: string;
  variant?: "solid" | "dashed" | "subtle";
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * DirectionalConnector
 * Intentional visual connector for multi-step workflows, career milestones, and process storytelling.
 * Respects reduced-motion and provides clean responsive collapsing.
 */
export function DirectionalConnector({
  direction = "horizontal",
  label,
  variant = "solid",
  className = "",
  size = "md",
}: DirectionalConnectorProps) {
  const strokeClass =
    variant === "dashed"
      ? "border-dashed border-[#CFD7E2]"
      : variant === "subtle"
      ? "border-[#E5EAF1]"
      : "border-[#6941F5]";

  if (direction === "inline") {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center text-[#17143F] transition-transform duration-200 group-hover:translate-x-1 ${className}`}
      >
        <ArrowRight className="w-4 h-4" />
      </span>
    );
  }

  if (direction === "vertical") {
    return (
      <div
        aria-hidden="true"
        className={`flex flex-col items-center justify-center my-2 text-[#758196] select-none ${className}`}
      >
        <div className={`w-px h-6 sm:h-8 ${strokeClass} border-l`} />
        <ArrowDown className="w-3.5 h-3.5 text-[#17143F] -mt-0.5" />
        {label && (
          <span className="font-mono text-[10px] text-[#758196] uppercase tracking-wider mt-1">
            {label}
          </span>
        )}
      </div>
    );
  }

  if (direction === "curved") {
    return (
      <div
        aria-hidden="true"
        className={`hidden md:flex items-center justify-center px-2 select-none ${className}`}
      >
        <svg
          className="w-16 h-8 text-[#90B0D5]"
          viewBox="0 0 64 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 4 28 C 24 28, 40 4, 60 4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeDasharray={variant === "dashed" ? "3 3" : undefined}
            strokeLinecap="round"
          />
          <polygon points="60,1 64,4 60,7" fill="currentColor" />
        </svg>
      </div>
    );
  }

  // Default: Horizontal Connector
  return (
    <div
      aria-hidden="true"
      className={`hidden lg:flex items-center justify-center px-1.5 select-none ${className}`}
    >
      <div className="flex items-center gap-1">
        <div className="w-8 xl:w-12 h-px bg-[#CFD7E2]" />
        <ArrowRight className="w-3.5 h-3.5 text-[#17143F] -ml-1 shrink-0" />
      </div>
      {label && (
        <span className="font-mono text-[9px] text-[#758196] uppercase tracking-wider ml-1">
          {label}
        </span>
      )}
    </div>
  );
}

export default DirectionalConnector;
