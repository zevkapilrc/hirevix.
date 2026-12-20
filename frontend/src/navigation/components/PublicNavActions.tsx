"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PUBLIC_NAVIGATION_ACTIONS } from "../config/navigation";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { cn } from "@/lib/utils";

export interface PublicNavActionsProps {
  layout?: "inline" | "stacked";
  onActionClick?: () => void;
  className?: string;
}

/**
 * Shared public navigation CTA pair: "Login" and "Get Started".
 * Enforces Inter 600 (type-button) and Hirevix Deep Emerald (#6D44B8).
 */
export function PublicNavActions({
  layout = "inline",
  onActionClick,
  className,
}: PublicNavActionsProps) {
  const loginAction = PUBLIC_NAVIGATION_ACTIONS[0];
  const getStartedAction = PUBLIC_NAVIGATION_ACTIONS[1];

  return (
    <div
      data-testid={
        layout === "stacked" ? "mobile-public-nav-actions" : "public-nav-actions"
      }
      className={cn(
        layout === "stacked"
          ? "grid grid-cols-2 gap-2.5 w-full"
          : "flex items-center gap-2 shrink-0",
        className
      )}
    >
      <Link
        href={loginAction.href}
        data-testid="nav-action-login"
        data-typography-role="button"
        onClick={onActionClick}
        className={cn(
          "type-button inline-flex items-center justify-center rounded-full text-[12px] sm:text-[13px] font-semibold text-[#28252D] hover:text-[#6D44B8] bg-white/85 hover:bg-[#EEE8FA] border border-[#E6E1EC] transition-all duration-150 no-underline whitespace-nowrap",
          layout === "stacked" ? "h-10 px-4" : "h-8 sm:h-9 px-3 sm:px-4"
        )}
      >
        {loginAction.label}
      </Link>

      <StarBorder
        as={Link}
        href={getStartedAction.href}
        data-testid="nav-action-get-started"
        data-typography-role="button"
        onClick={onActionClick}
        theme="dark"
        backgroundColor="#6D44B8"
        textColor="#FFFFFF"
        borderColor="rgba(255, 255, 255, 0.22)"
        color="#A7F3D0"
        trailColor="#E6C280"
        radius={999}
        thickness={1.2}
        glow={0.55}
        duration={4.2}
        hover="lap"
        clickPulse={true}
        className={cn(
          "type-button group inline-flex items-center justify-center gap-1.5 rounded-full hover:bg-[#5B34A3] active:scale-[0.98] text-white font-semibold text-[12px] sm:text-[13px] transition-all duration-150 shadow-[0_1px_2px_rgba(109,68,184,0.30)] no-underline whitespace-nowrap",
          layout === "stacked" ? "h-10 px-4" : "h-8 sm:h-9 px-3 sm:px-4"
        )}
      >
        <span>{getStartedAction.label}</span>
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
          strokeWidth={1.8}
        />
      </StarBorder>
    </div>
  );
}

export default PublicNavActions;
