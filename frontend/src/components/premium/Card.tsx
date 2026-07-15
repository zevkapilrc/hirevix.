"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cardHover, cardTap } from "@/src/lib/animations/framer-variants";

interface PremiumCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "glass" | "elevated" | "bordered";
  hover?: boolean;
  children: React.ReactNode;
}

const variantStyles = {
  default: `
    bg-[var(--color-black-elevated)]
    border border-[var(--glass-border)]
    shadow-[var(--shadow-lg)]
  `,
  glass: `
    bg-[var(--glass-bg)]
    backdrop-blur-[var(--glass-blur)]
    border border-[var(--glass-border)]
    shadow-[var(--shadow-glass)]
  `,
  elevated: `
    bg-[var(--color-black-elevated)]
    border border-[var(--glass-border)]
    shadow-[var(--shadow-xl)]
  `,
  bordered: `
    bg-transparent
    border border-[var(--glass-border)]
    shadow-none
  `
};

export function PremiumCard({
  variant = "default",
  hover = true,
  children,
  className = "",
  ...props
}: PremiumCardProps) {
  return (
    <motion.div
      variants={hover ? cardHover : undefined}
      initial="rest"
      whileHover={hover ? "hover" : undefined}
      whileTap={hover ? "tap" : undefined}
      className={`
        relative
        rounded-[var(--radius-xl)]
        overflow-hidden
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Subtle gradient border on hover */}
      {hover && (
        <motion.div
          className="absolute inset-0 rounded-[var(--radius-xl)] opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background: "linear-gradient(135deg, rgba(122, 23, 48, 0.3) 0%, transparent 50%, rgba(122, 23, 48, 0.3) 100%)",
            padding: "1px"
          }}
        >
          <div className="w-full h-full rounded-[var(--radius-xl)] bg-[var(--color-black-elevated)]" />
        </motion.div>
      )}
      
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
