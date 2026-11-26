"use client";

import React from "react";
import { motion } from "framer-motion";
import "@/src/styles/loader.css";

export interface HirevixSvgLoaderProps {
  size?: number | string;
  text?: string;
  fullScreen?: boolean;
  color?: string;
  dotColor?: string;
  speedSeconds?: number;
  dashSize?: number;
  className?: string;
}

/**
 * 3D Flipping Book Loading Animation
 * From Uiverse.io by anand_4957
 */
export function HirevixSvgLoader({
  size = 16,
  text = "Loading Hyrevix AI...",
  fullScreen = false,
  className = "",
}: HirevixSvgLoaderProps) {
  // Normalize size for em-based book scaling: if size > 40, treat as pixel dimension and scale font size appropriately (e.g. 120 -> 16px)
  const fontSize = typeof size === "number" && size > 40 ? Math.round(size / 7.5) : Number(size) || 16;

  const content = (
    <div className={`flex flex-col items-center justify-center space-y-4 p-6 select-none ${className}`}>
      {/* ── 3D Flipping Book Loader from Uiverse.io by anand_4957 ── */}
      <div
        className="book"
        style={{ fontSize: `${fontSize}px` }}
        role="status"
        aria-label="Loading..."
      >
        <div className="book__pg-shadow" />
        <div className="book__pg" />
        <div className="book__pg book__pg--2" />
        <div className="book__pg book__pg--3" />
        <div className="book__pg book__pg--4" />
        <div className="book__pg book__pg--5" />
      </div>

      {text && (
        <div className="font-mono text-xs font-semibold text-ink-600 dark:text-ink-300 tracking-wider flex items-center gap-2 mt-6">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-ping inline-block" />
          <span>{text}</span>
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-ink-950/80 backdrop-blur-[20px] transition-all duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          className="p-8 rounded-[28px] bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-2xl"
        >
          {content}
        </motion.div>
      </div>
    );
  }

  return content;
}

export default HirevixSvgLoader;
