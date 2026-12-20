"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Ensures any wide table scrolls smoothly inside mobile (< 640px) viewports without triggering document horizontal overflow.
 */
export function ResponsiveTableWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto rounded-[14px] border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(23,20,63,0.03)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export default ResponsiveTableWrapper;
