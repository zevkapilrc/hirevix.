"use client";

import React from "react";
import "@/src/styles/loader.css";

export interface BookLoaderProps {
  /** Font size in px used to scale em-based book geometry (default: 16) */
  size?: number | string;
  /** Optional loading status text shown underneath */
  text?: string;
  /** Whether to render as a full-screen fixed backdrop */
  fullScreen?: boolean;
  className?: string;
}

/**
 * 3D Flipping Book Loading Animation
 * From Uiverse.io by anand_4957
 */
export function BookLoader({
  size = 16,
  text,
  fullScreen = false,
  className = "",
}: BookLoaderProps) {
  const numSize = typeof size === "number" ? size : parseInt(size, 10) || 16;

  const content = (
    <div className={`flex flex-col items-center justify-center p-6 select-none ${className}`}>
      {/* ── 3D Book Geometry from Uiverse.io by anand_4957 ── */}
      <div
        className="book"
        style={{ fontSize: `${numSize}px` }}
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
        <div className="font-mono text-xs font-semibold text-ink-600 dark:text-ink-300 tracking-wider flex items-center gap-2 mt-8 animate-pulse text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-600 inline-block animate-ping" />
          <span>{text}</span>
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/85 dark:bg-ink-950/85 backdrop-blur-md transition-all duration-300">
        <div className="p-8 rounded-3xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-2xl">
          {content}
        </div>
      </div>
    );
  }

  return content;
}

export default BookLoader;
