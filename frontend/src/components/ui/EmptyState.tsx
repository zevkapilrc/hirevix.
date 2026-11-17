"use client";

import React from "react";
import Link from "next/link";
import { LucideIcon, Inbox, ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: LucideIcon | React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  secondaryAction?: React.ReactNode;
  variant?: "card" | "plain";
  className?: string;
  badge?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * EMPTY STATE PRIMITIVE — Section 9 States
 * Product-UI motif + one clear CTA, no fake clipart or illustration.
 * ═══════════════════════════════════════════════════════════════
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  secondaryAction,
  variant = "card",
  className,
  badge,
}: EmptyStateProps) {
  const containerClasses =
    variant === "card"
      ? "card-crafted p-8 sm:p-12"
      : "p-6 sm:p-8";

  return (
    <div
      className={cn(
        "w-full flex flex-col items-center justify-center text-center select-none",
        containerClasses,
        className
      )}
      role="region"
      aria-label={title}
    >
      {badge && (
        <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#F3EFFF] text-[#5B3FD9] border border-[#E9E2FF] mb-4 uppercase tracking-wider">
          {badge}
        </span>
      )}

      {/* Product-UI Motif: 40px rounded-12 tinted tile */}
      <div className="w-14 h-14 rounded-2xl bg-[#F3EFFF] text-[#5B3FD9] border border-[#E9E2FF] flex items-center justify-center mb-5 shadow-2xs">
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>

      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1B1535] tracking-tight mb-2 max-w-md">
        {title}
      </h3>

      <p className="text-xs sm:text-sm text-[#6B6585] max-w-sm leading-relaxed mb-6 font-sans">
        {description}
      </p>

      {/* Primary Action Button */}
      {actionLabel && (
        <div className="flex items-center gap-3">
          {actionHref ? (
            <Link href={actionHref}>
              <Button variant="primary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                {actionLabel}
              </Button>
            </Link>
          ) : (
            <Button variant="primary" size="md" onClick={onAction} rightIcon={<ArrowRight className="w-4 h-4" />}>
              {actionLabel}
            </Button>
          )}

          {secondaryAction}
        </div>
      )}
    </div>
  );
}

export default EmptyState;
