"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface PremiumInputProps extends Omit<HTMLMotionProps<"input">, "ref"> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function PremiumInput({
  label,
  error,
  icon,
  iconPosition = "left",
  className = "",
  ...props
}: PremiumInputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-semibold text-[var(--color-white-muted)] uppercase tracking-wider">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && iconPosition === "left" && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray-500)]">
            {icon}
          </div>
        )}
        
        <motion.input
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className={`
            w-full
            h-11
            px-4
            bg-[var(--color-black-soft)]
            border border-[var(--glass-border)]
            rounded-[var(--radius-lg)]
            text-[var(--color-white)]
            placeholder:text-[var(--color-gray-500)]
            font-medium
            transition-all
            duration-[var(--transition-base)]
            focus:outline-none
            focus:border-[var(--color-burgundy)]
            focus:ring-2
            focus:ring-[var(--color-burgundy)]/20
            ${icon && iconPosition === "left" ? "pl-10" : ""}
            ${icon && iconPosition === "right" ? "pr-10" : ""}
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}
            ${className}
          `}
          {...props}
        />
        
        {icon && iconPosition === "right" && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-gray-500)]">
            {icon}
          </div>
        )}
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-400 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
