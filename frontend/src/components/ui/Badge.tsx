"use client";
import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "burgundy" | "gold" | "success" | "warning" | "error" | "info" | "outline";
  size?: "sm" | "md";
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className = "",
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full tracking-wide uppercase select-none";

  const variantMap: Record<string, string> = {
    default: "bg-surface-4 text-text-secondary border border-border-dark",
    burgundy: "bg-burgundy-muted text-burgundy-light border border-burgundy-glow",
    gold: "bg-gold-muted text-gold border border-gold-glow",
    success: "bg-success/10 text-success border border-success/20",
    warning: "bg-warning/10 text-warning border border-warning/20",
    error: "bg-error/10 text-error border border-error/20",
    info: "bg-info/10 text-info border border-info/20",
    outline: "bg-transparent text-text-secondary border border-border-dark",
  };

  const sizeMap: Record<string, string> = {
    sm: "px-2 py-0.5 text-nano gap-1",
    md: "px-3 py-1 text-micro gap-1.5",
  };

  const variantStyles = variantMap[variant] || variantMap.default;
  const sizeStyles = sizeMap[size] || sizeMap.md;

  return (
    <span className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`} {...props}>
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-breathe" />
      )}
      {children}
    </span>
  );
};

export default Badge;