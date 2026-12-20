"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/src/lib/utils";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "white" | "neutral" | "lavender" | "cream";
  spotlightColor?: string;
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "12" | "16" | "20" | "24";
  interactive?: boolean;
}

/**
 * 21st.dev-inspired editorial container with subtle pointer-tracked
 * Royal Purple sheen and crisp hairline framing.
 */
export function SpotlightCard({
  children,
  className,
  tone = "white",
  spotlightColor = "rgba(95, 74, 139, 0.085)",
  padding = "md",
  radius = "16",
  interactive = false,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const toneStyles = {
    white: "bg-[#FFFFFF] border-[#E6E1EC]",
    neutral: "bg-[#F7F5F2] border-[#E6E1EC]",
    lavender: "bg-[#F3EEF8] border-[#D9CEE6]",
    cream: "bg-[#FEF8D4]/60 border-[#EDE3AE]",
  }[tone];

  const paddingStyles = {
    none: "p-0",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  }[padding];

  const radiusStyles = {
    "12": "rounded-[12px]",
    "16": "rounded-[16px]",
    "20": "rounded-[20px]",
    "24": "rounded-[24px]",
  }[radius];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords(null)}
      className={cn(
        "group relative overflow-hidden border transition-all duration-200 ease-out",
        "shadow-[0_1px_2px_rgba(40,37,45,0.04)] hover:border-[#CFC7DC] hover:shadow-[0_10px_28px_-10px_rgba(95,74,139,0.14)]",
        interactive && "cursor-pointer hover:-translate-y-0.5",
        toneStyles,
        paddingStyles,
        radiusStyles,
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`
            : undefined,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 2 | 3 | 4;
}

export function BentoGrid({
  children,
  cols = 3,
  className,
  ...props
}: BentoGridProps) {
  const colClass = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  }[cols];

  return (
    <div className={cn("grid gap-4 sm:gap-5", colClass, className)} {...props}>
      {children}
    </div>
  );
}

export default SpotlightCard;
