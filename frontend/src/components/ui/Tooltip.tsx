"use client";

import React, { useState, useRef, useId } from "react";

export interface TooltipProps {
  content: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Hirevix. Tooltip Component (Spec §8.12)
 * Restrained, keyboard accessible metadata popover with WCAG AA compliance.
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = "top",
  children,
  delayMs = 150,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tooltipId = useId();

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delayMs);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  const positionClasses: Record<string, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      <div aria-describedby={isVisible ? tooltipId : undefined}>
        {children}
      </div>

      {isVisible && content && (
        <div
          id={tooltipId}
          role="tooltip"
          className={`absolute ${positionClasses[position]} z-50 px-2.5 py-1 rounded-[8px] bg-[#28252D] text-white text-[11px] font-sans font-medium leading-tight shadow-navy-sm whitespace-nowrap pointer-events-none animate-fade-in ${className}`}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
