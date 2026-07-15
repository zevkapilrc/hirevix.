"use client";

import React from "react";
import { motion } from "framer-motion";
import { shimmer } from "@/src/lib/animations/framer-variants";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

const variantStyles = {
  text: "h-4 rounded",
  circular: "rounded-full",
  rectangular: "rounded-lg"
};

export function Skeleton({
  className = "",
  variant = "rectangular",
  width,
  height,
}: SkeletonProps) {
  return (
    <motion.div
      variants={shimmer}
      initial="initial"
      animate="animate"
      className={`
        bg-gradient-to-r from-[var(--color-gray-800)] via-[var(--color-gray-700)] to-[var(--color-gray-800)]
        ${variantStyles[variant]}
        ${className}
      `}
      style={{ width, height }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="p-6 rounded-2xl bg-[var(--color-black-elevated)] border border-[var(--glass-border)] space-y-4">
      <div className="flex items-start gap-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="flex-1 space-y-2">
          <Skeleton width="60%" height={20} />
          <Skeleton width="40%" height={16} />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton width="100%" height={16} />
        <Skeleton width="90%" height={16} />
        <Skeleton width="80%" height={16} />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
