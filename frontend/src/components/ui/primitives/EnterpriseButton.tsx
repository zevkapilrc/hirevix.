"use client";

import React from "react";

export interface EnterpriseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const EnterpriseButton: React.FC<EnterpriseButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-bold tracking-tight rounded-xl transition-all duration-150 cursor-pointer select-none outline-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  const variantStyles = {
    primary: "bg-[#5F4A8B] hover:bg-[#5E0C1C] text-white shadow-xs",
    secondary: "bg-[#FAF0F2] hover:bg-[#F3DEE3] text-[#28252D] border border-[#5F4A8B]/20",
    outline: "bg-[#FFFFFF] hover:bg-[#FAF8F8] text-[#171717] border border-[#E5D5D8] shadow-2xs",
    ghost: "bg-transparent hover:bg-[#FAF0F2] text-[#4A3E42] hover:text-[#5F4A8B]",
    danger: "bg-[#DC2626] hover:bg-[#9F1239] text-white shadow-xs",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-[13px] gap-2",
    lg: "px-6 py-3 text-[14.5px] gap-2.5",
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};

export default EnterpriseButton;
