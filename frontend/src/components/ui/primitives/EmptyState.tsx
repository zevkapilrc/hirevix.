"use client";

import React from "react";
import Link from "next/link";
import { FolderSearch, AlertTriangle, ArrowRight, RefreshCw } from "lucide-react";
import EnterpriseButton from "./EnterpriseButton";

export function EmptyState({
  title = "No records found",
  description = "Get started by taking action or setting your preferences.",
  actionLabel,
  actionHref,
  onAction,
  icon: Icon = FolderSearch,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  icon?: React.ElementType;
}) {
  return (
    <div className="py-14 px-6 text-center rounded-2xl bg-[#FFFFFF] border border-[#E5D5D8] flex flex-col items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-[#FAF0F2] text-[#28252D] flex items-center justify-center">
        <Icon size={24} strokeWidth={1.8} />
      </div>
      <h3 className="text-base font-black text-[#171717]">{title}</h3>
      <p className="text-xs text-[#666666] max-w-sm leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="no-underline mt-2">
          <EnterpriseButton size="sm" rightIcon={<ArrowRight size={14} />}>
            {actionLabel}
          </EnterpriseButton>
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <EnterpriseButton size="sm" onClick={onAction} className="mt-2">
          {actionLabel}
        </EnterpriseButton>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Unable to load data",
  description = "An error occurred while fetching information. Your data is safe.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="py-12 px-6 text-center rounded-2xl bg-[#FFF5F5] border border-[#FCA5A5] flex flex-col items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center">
        <AlertTriangle size={24} strokeWidth={1.8} />
      </div>
      <h3 className="text-base font-black text-[#DC2626]">{title}</h3>
      <p className="text-xs text-[#666666] max-w-sm leading-relaxed">{description}</p>
      {onRetry && (
        <EnterpriseButton
          variant="danger"
          size="sm"
          onClick={onRetry}
          leftIcon={<RefreshCw size={13} />}
          className="mt-2"
        >
          Try Again
        </EnterpriseButton>
      )}
    </div>
  );
}

export function LoadingSkeleton({
  rows = 3,
  className = "",
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-3 animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 bg-[#EFECE8] rounded-xl w-full" />
      ))}
    </div>
  );
}

export function ProgressBar({
  value,
  max = 100,
  variant = "brand",
  height = "h-2",
  showLabel = false,
  label,
}: {
  value: number;
  max?: number;
  variant?: "brand" | "success" | "warning";
  height?: string;
  showLabel?: boolean;
  label?: string;
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const gradientStyles = {
    brand: "bg-gradient-to-r from-[#5F4A8B] to-[#000000]",
    success: "bg-gradient-to-r from-[#16805C] to-[#22C55E]",
    warning: "bg-gradient-to-r from-[#B7791F] to-[#F59E0B]",
  };

  return (
    <div className="space-y-1">
      {showLabel && (
        <div className="flex justify-between text-xs font-mono text-[#666666]">
          <span>{label || "Progress"}</span>
          <strong className="text-[#171717]">{percentage}%</strong>
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-[#FAF0F2] overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${gradientStyles[variant]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
