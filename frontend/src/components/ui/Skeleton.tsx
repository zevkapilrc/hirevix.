"use client";
import React from "react";

export interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
  width,
  height,
}) => {
  const styles: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  const classes = `
    animate-shimmer bg-gradient-to-r from-surface-3 via-surface-4 to-surface-3 bg-[length:200%_100%]
    ${variant === "circular" ? "rounded-full" : variant === "text" ? "rounded-md h-3 w-3/4 mb-2" : "rounded-2xl"}
    ${className}
  `;

  return <div className={classes} style={styles} />;
};

export default Skeleton;
