"use client";

import React from "react";

export interface EnterpriseBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "success" | "warning" | "danger" | "neutral";
  size?: "sm" | "md";
}

export const EnterpriseBadge: React.FC<EnterpriseBadgeProps> = ({
  children,
  variant = "brand",
  size = "md",
  className = "",
  ...props
}) => {
  const variantStyles = {
    brand: "bg-[#6941F5]/10 text-[#17143F] border border-[#6941F5]/20",
    success: "bg-[#16805C]/10 text-[#16805C] border border-[#16805C]/20",
    warning: "bg-[#B7791F]/10 text-[#B7791F] border border-[#B7791F]/20",
    danger: "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/20",
    neutral: "bg-[#FAF8F8] text-[#555555] border border-[#E5D5D8]",
  };

  const sizeStyles = {
    sm: "px-1.5 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-[11.5px]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono font-bold uppercase tracking-wider rounded-md ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default EnterpriseBadge;
