"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DataStatePanelProps {
  mode: "loading" | "empty" | "error";
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * Reusable accessible Empty / Loading Skeleton / Error state panel.
 */
export function DataStatePanel({
  mode,
  title,
  description,
  icon,
  actionLabel,
  actionHref,
  onAction,
  className,
}: DataStatePanelProps) {
  if (mode === "loading") {
    return (
      <div
        role="status"
        aria-label="Loading workspace data"
        className={cn(
          "rounded-[14px] border border-[#E6E1EC] bg-[#FFFFFF] p-5 space-y-3 animate-pulse",
          className
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="h-4 w-44 rounded bg-[#F1F0F7]" />
          <div className="h-6 w-20 rounded-full bg-[#E8DFF0]" />
        </div>
        <div className="h-3 w-full max-w-md rounded bg-[#FFFFFF]" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="h-16 rounded-xl bg-[#FFFFFF] border border-[#F1F0F7]" />
          <div className="h-16 rounded-xl bg-[#FFFFFF] border border-[#F1F0F7]" />
          <div className="h-16 rounded-xl bg-[#FFFFFF] border border-[#F1F0F7]" />
        </div>
      </div>
    );
  }

  const isError = mode === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "rounded-[14px] border bg-[#FFFFFF] p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3",
        isError ? "border-[#F2D2D2]/50 bg-rose-50/30" : "border-[#E6E1EC]",
        className
      )}
    >
      <div
        className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center border",
          isError
            ? "bg-[#FDF0F0] text-[#DC2626] border-[#F2D2D2]/50"
            : "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]"
        )}
      >
        {icon || (isError ? <AlertCircle className="w-5 h-5" /> : null)}
      </div>

      <div className="space-y-1 max-w-md">
        <h3 className="text-[15px] font-bold text-[#28252D] m-0">
          {title || (isError ? "Unable to load data right now" : "Nothing here yet")}
        </h3>
        {description && (
          <p className="text-[13px] text-[#7E778B] m-0 leading-relaxed">{description}</p>
        )}
      </div>

      {actionLabel && (
        actionHref ? (
          <Link
            href={actionHref}
            className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline transition-colors"
          >
            <span>{actionLabel}</span>
          </Link>
        ) : onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold border-none cursor-pointer transition-colors"
          >
            {isError && <RefreshCw className="w-3.5 h-3.5" />}
            <span>{actionLabel}</span>
          </button>
        ) : null
      )}
    </div>
  );
}

export default DataStatePanel;
