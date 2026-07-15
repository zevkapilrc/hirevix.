"use client";
import React, { forwardRef } from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "elevated";
  hoverEffect?: boolean;
  glow?: boolean;
  goldAccent?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", variant = "default", hoverEffect = true, glow = false, goldAccent = false, children, ...props }, ref) => {
    const baseStyles = "rounded-2xl border transition-all duration-300 overflow-hidden relative";

    const variantMap: Record<string, string> = {
      default: "bg-surface-2 border-border-dark",
      glass: "glass",
      elevated: "bg-surface-3 border-border-dark shadow-card",
    };

    const hoverStyles = hoverEffect
      ? "hover:border-border-hover hover:-translate-y-1 hover:shadow-card-hover"
      : "";

    const glowStyles = glow
      ? "hover:shadow-glow hover:border-burgundy/20"
      : "";

    const goldStyles = goldAccent
      ? "hover:shadow-glow-gold hover:border-gold/20"
      : "";

    // Inner top-edge light reflex
    const innerHighlight = "after:content-[''] after:absolute after:top-0 after:left-[10%] after:right-[10%] after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/[0.04] after:to-transparent after:pointer-events-none";

    const variantStyles = variantMap[variant] || variantMap.default;

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${hoverStyles} ${glowStyles} ${goldStyles} ${innerHighlight} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
export default Card;