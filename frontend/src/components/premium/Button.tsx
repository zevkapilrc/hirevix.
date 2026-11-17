"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { buttonHover, buttonTap } from "@/src/lib/animations/framer-variants";

interface PremiumButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  children?: React.ReactNode;
}

const sizeStyles = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
  xl: "h-15 px-10 text-lg"
};

const variantStyles = {
  primary: `
    bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)]
    text-white
    border border-[var(--color-burgundy)]
    shadow-[var(--shadow-soft)]
    hover:shadow-[var(--shadow-soft-soft)]
  `,
  secondary: `
    bg-[var(--color-black-elevated)]
    text-[var(--color-white)]
    border border-[var(--glass-border)]
    hover:bg-[var(--color-black-soft)]
  `,
  outline: `
    bg-transparent
    text-[var(--color-burgundy)]
    border border-[var(--color-burgundy)]
    hover:bg-[var(--color-burgundy)]/10
  `,
  ghost: `
    bg-transparent
    text-[var(--color-white)]
    border border-transparent
    hover:bg-[var(--glass-bg)]
  `
};

export function PremiumButton({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  iconPosition = "right",
  fullWidth = false,
  children,
  className = "",
  disabled,
  ...props
}: PremiumButtonProps) {
  return (
    <motion.button
      variants={buttonHover}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      disabled={disabled || loading}
      className={`
        relative
        inline-flex
        items-center
        justify-center
        gap-2
        font-semibold
        rounded-[var(--radius-lg)]
        transition-all
        duration-[var(--transition-base)]
        ${fullWidth ? "w-full" : ""}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${disabled || loading ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <Loader2 className="w-4 h-4 animate-spin" />
      )}
      
      {!loading && icon && iconPosition === "left" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      
      <span className="relative z-10">{children}</span>
      
      {!loading && icon && iconPosition === "right" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      
      {/* Gradient shine effect */}
      <div className="absolute inset-0 rounded-[var(--radius-lg)] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.button>
  );
}
