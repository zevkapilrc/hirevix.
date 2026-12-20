"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type DeckCardVariant =
  | "cobalt"
  | "light"
  | "dark"
  | "teal"
  | "amber"
  | "green"
  | "purple";

export interface DeckCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: DeckCardVariant;
  contentClassName?: string;
  children: React.ReactNode;
}

/**
 * Hirevix. DeckCard Component
 * Implements the signature Uiverse tactile 3D card-deck stack interaction:
 * - Resting: 2 underlay card layers peek out (-4% and -8% from top)
 * - Hover: Primary card lifts up (translateY(-14px)), while underlay layers
 *   fan out smoothly with -8deg and +8deg rotation using 0.48s cubic-bezier(0.23, 1, 0.32, 1).
 */
export const DeckCard = forwardRef<HTMLDivElement, DeckCardProps>(
  (
    {
      variant = "light",
      className = "",
      contentClassName = "",
      children,
      ...props
    },
    ref
  ) => {
    const variantClassMap: Record<DeckCardVariant, string> = {
      cobalt: "hx-deck-cobalt",
      light: "hx-deck-light",
      dark: "hx-deck-dark",
      teal: "hx-deck-light hx-deck-teal",
      amber: "hx-deck-light hx-deck-amber",
      green: "hx-deck-light hx-deck-green",
      purple: "hx-deck-light hx-deck-purple",
    };

    return (
      <div
        ref={ref}
        className={cn("hx-deck-card group", variantClassMap[variant], className)}
        {...props}
      >
        <div className={cn("hx-deck-content", contentClassName)}>
          {children}
        </div>
      </div>
    );
  }
);

DeckCard.displayName = "DeckCard";

export default DeckCard;
