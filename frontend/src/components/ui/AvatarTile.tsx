"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface AvatarTileProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
};

/**
 * ═══════════════════════════════════════════════════════════════
 * AVATAR TILE — Section 3 No-Image Mode
 * Initials on tinted circle for user profiles without fake stock photos.
 * ═══════════════════════════════════════════════════════════════
 */
export function AvatarTile({
  name,
  size = "md",
  className,
  ...props
}: AvatarTileProps) {
  const parts = name.trim().split(/\s+/);
  const initials = (
    parts.length >= 2
      ? `${parts[0].charAt(0)}${parts[1].charAt(0)}`
      : name.slice(0, 2)
  ).toUpperCase() || "UX";

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] font-sans font-bold select-none shrink-0 shadow-2xs",
        SIZE_MAP[size],
        className
      )}
      title={name}
      {...props}
    >
      <span>{initials}</span>
    </div>
  );
}

export default AvatarTile;

