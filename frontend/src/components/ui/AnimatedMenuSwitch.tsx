/* From Uiverse.io by Creatlydev - https://uiverse.io/Creatlydev/pretty-gecko-71 */
/* MIT License, Copyright (c) vinodjangid07, vinodjangid07 (Vinod Jangid), Creatlydev (Samir Yangua Ruiz) */

"use client";

import React, { useId } from "react";
import styles from "./AnimatedMenuSwitch.module.css";
import { cn } from "@/lib/utils";

export interface AnimatedMenuSwitchProps {
  /** Controlled open/closed state (true = X close icon, false = 3-bar menu icon) */
  checked: boolean;
  /** Called when the user toggles the switch */
  onChange: (next: boolean) => void;
  /** Accessible label for screen readers */
  ariaLabel?: string;
  /** Optional test ID on the outer button/label wrapper */
  testId?: string;
  /** Optional override for the 3-bar color (defaults to Uiverse #9941fc) */
  barColor?: string;
  /** Slightly tighter sizing for compact modal/sheet headers */
  compact?: boolean;
  /** Extra classes for the outer wrapper */
  className?: string;
}

/**
 * Animated 3-line hamburger ↔ X toggle adapted from Uiverse.io by Creatlydev.
 * Preserves the exact staggered top/bottom collapse + center scaleX + 45deg rotate animation.
 */
export function AnimatedMenuSwitch({
  checked,
  onChange,
  ariaLabel,
  testId,
  barColor = "#9941fc",
  compact = false,
  className,
}: AnimatedMenuSwitchProps) {
  const inputId = useId();
  const labelText =
    ariaLabel || (checked ? "Close navigation menu" : "Open navigation menu");

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
    >
      <input
        id={inputId}
        name={inputId}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={labelText}
        className={styles.hxCheckIcon}
      />
      <label
        htmlFor={inputId}
        data-testid={testId}
        style={{ "--hx-bar-color": barColor } as React.CSSProperties}
        className={cn(
          styles.hxIconMenu,
          compact && styles.hxIconMenuCompact,
          "select-none"
        )}
      >
        <span className={cn(styles.hxBar, styles.hxBarOne)} />
        <span className={cn(styles.hxBar, styles.hxBarTwo)} />
        <span className={cn(styles.hxBar, styles.hxBarThree)} />
      </label>
    </div>
  );
}

export default AnimatedMenuSwitch;
