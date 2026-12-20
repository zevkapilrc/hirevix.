"use client";

import React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChipTone = "neutral" | "primary" | "mint" | "amber" | "sky" | "rose";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ChipTone;
  selected?: boolean;
  onRemove?: () => void;
  leftIcon?: React.ReactNode;
  size?: "sm" | "md";
}

/**
 * Chip — Interactive or filter token pill following the Hirevix soft-accent system.
 */
export function Chip({
  tone = "neutral",
  selected = false,
  onRemove,
  leftIcon,
  size = "md",
  className,
  children,
  ...props
}: ChipProps) {
  const toneStyles: Record<ChipTone, string> = {
    neutral: selected
      ? "bg-ink-950 text-white border-ink-950"
      : "bg-subtle text-ink-700 border-line hover:border-border-strong",
    primary: selected
      ? "bg-primary-600 text-white border-primary-600"
      : "bg-primary-100 text-primary-700 border-primary-200 hover:bg-primary-200/70",
    mint: selected
      ? "bg-emerald-600 text-white border-emerald-600"
      : "bg-tint-mint text-[#287A55] border-[#CBE3D6]",
    amber: selected
      ? "bg-amber-600 text-white border-amber-600"
      : "bg-tint-amber text-[#5F4A8B] border-[#E6E1EC]/35",
    sky: selected
      ? "bg-sky-600 text-white border-sky-600"
      : "bg-tint-sky text-sky-800 border-[#E6E1EC]",
    rose: selected
      ? "bg-rose-600 text-white border-rose-600"
      : "bg-tint-rose text-[#B74747] border-[#F2D2D2]/50",
  };

  const sizeStyles = size === "sm" ? "text-xs px-2.5 py-1 gap-1.5" : "text-xs px-3 py-1.5 gap-2";

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border transition-colors duration-150 select-none whitespace-nowrap",
        toneStyles[tone],
        sizeStyles,
        className
      )}
      {...props}
    >
      {leftIcon && <span className="shrink-0 flex items-center [&_svg]:w-3.5 [&_svg]:h-3.5 [&_svg]:stroke-[1.5]">{leftIcon}</span>}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove"
          className="ml-0.5 rounded-full p-0.5 hover:bg-black/10 transition-colors cursor-pointer border-none bg-transparent inline-flex items-center justify-center"
        >
          <X className="w-3 h-3" strokeWidth={1.5} />
        </button>
      )}
    </span>
  );
}

export default Chip;
