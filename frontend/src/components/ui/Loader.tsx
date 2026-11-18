"use client";

import React from "react";
import "@/src/styles/loader.css";
import { BookLoader, BookLoaderProps } from "./BookLoader";

import { HIREVIX_LOGO_PATH } from "@/src/components/shared/HirevixLogo";
export { HIREVIX_LOGO_PATH };

export interface HirevixLogoLoaderProps {
  size?: number | string;
  color?: string;
  dotColor?: string;
  strokeWidth?: number;
  speedSeconds?: number;
  dashSize?: number;
  text?: string;
  className?: string;
}

/**
 * 3D Flipping Book Loading Animation
 * From Uiverse.io by anand_4957
 */
export function HirevixLogoLoader({
  size = 16,
  text,
  className = "",
}: HirevixLogoLoaderProps) {
  // Normalize size for em-based book scaling
  const fontSize = typeof size === "number" && size > 40 ? Math.round(size / 7.5) : Number(size) || 16;

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      {/* ── 3D Flipping Book Geometry ── */}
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
        <p className="text-xs font-mono font-bold tracking-wider text-ink-600 dark:text-ink-300 uppercase animate-pulse text-center mt-6">
          {text}
        </p>
      )}
    </div>
  );
}

// Canonical alias
export const HvLogoLoader = HirevixLogoLoader;

export interface HvLoaderProps {
  variant?: "logo" | "book" | "circle" | "triangle" | "rect";
  className?: string;
  size?: number | string;
  color?: string;
  text?: string;
}

/**
 * Universal platform loader: Defaults to the 3D flipping book loading animation
 * From Uiverse.io by anand_4957
 */
export function HvLoader({
  variant = "book",
  className = "",
  size = 16,
  text,
}: HvLoaderProps) {
  if (variant === "book" || variant === "logo") {
    return <HirevixLogoLoader size={size} text={text} className={className} />;
  }

  return <BookLoader size={size} text={text} className={className} />;
}

/** Full-page overlay loader shown during route transitions */
export function PageLoader({ text = "Loading Hirevix AI..." }: { text?: string }) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-white/90 dark:bg-ink-950/90 backdrop-blur-md transition-all">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(91, 63, 217, 0.08), transparent 60%)",
        }}
      />
      <div className="relative z-10 p-8 rounded-3xl bg-white/95 dark:bg-ink-900/95 border border-border-light dark:border-border-dark shadow-2xl">
        <HirevixLogoLoader size={18} text={text} />
      </div>
    </div>
  );
}

export default HirevixLogoLoader;
