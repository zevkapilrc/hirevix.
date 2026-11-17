"use client";

import React from "react";
import "@/src/styles/loader.css";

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
 * Animated SVG Logo Loader inspired by Uiverse.io (by csozidev)
 * Uses the canonical Hirevix logo SVG with dynamic infinite stroke-dash animation
 */
export function HirevixLogoLoader({
  size = 110,
  color = "#102844",
  dotColor = "#1B1535",
  strokeWidth = 3,
  speedSeconds = 12,
  dashSize = 24,
  text,
  className = "",
}: HirevixLogoLoaderProps) {
  const dashOffsetTotal = dashSize * 10;
  const numSize = typeof size === "number" ? size : parseInt(size, 10) || 110;

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      {/* ── Uiverse.io style loader container ── */}
      <div className="loader uiverse-loader">
        <svg
          className="logo uiverse-logo"
          xmlns="http://www.w3.org/2000/svg"
          width={numSize}
          height={numSize}
          viewBox="0 0 100 100"
          style={{
            stroke: color,
            strokeWidth: `${strokeWidth}px`,
            strokeDasharray: `${dashSize}px`,
            animation: `uiverseLogoLoad ${speedSeconds}s infinite linear`,
          }}
        >
          <path
            d={HIREVIX_LOGO_PATH}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {text && (
        <p className="text-xs font-mono font-bold tracking-wider text-[#6B6585] uppercase animate-pulse text-center mt-1">
          {text}
        </p>
      )}

      <style jsx>{`
        @keyframes uiverseLogoLoad {
          0% {
            stroke-dashoffset: 0px;
          }
          100% {
            stroke-dashoffset: ${dashOffsetTotal}px;
          }
        }
      `}</style>
    </div>
  );
}

// Canonical alias
export const HvLogoLoader = HirevixLogoLoader;

export interface HvLoaderProps {
  variant?: "logo" | "circle" | "triangle" | "rect";
  className?: string;
  size?: number | string;
  color?: string;
}

/**
 * Universal platform loader: Defaults to the official animated Hirevix logo SVG loader,
 * with backwards-compatible support for legacy polygon/circle variants.
 */
export function HvLoader({
  variant = "logo",
  className = "",
  size = 54,
  color = "#102844",
}: HvLoaderProps) {
  if (variant === "logo") {
    return <HirevixLogoLoader size={size} color={color} className={className} />;
  }

  if (variant === "triangle") {
    return (
      <div className={`hv-loader triangle ${className}`}>
        <svg viewBox="0 0 86 80">
          <polygon points="43 8 79 72 7 72" />
        </svg>
      </div>
    );
  }

  if (variant === "rect") {
    return (
      <div className={`hv-loader ${className}`}>
        <svg viewBox="0 0 80 80">
          <rect height="64" width="64" y="8" x="8" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`hv-loader ${className}`}>
      <svg viewBox="0 0 80 80">
        <circle r="32" cy="40" cx="40" />
      </svg>
    </div>
  );
}

/** Full-page overlay loader shown during route transitions */
export function PageLoader({ text = "Loading Hirevix AI..." }: { text?: string }) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-[#F5F1E9]/95 backdrop-blur-md transition-all">
      {/* Subtle warm backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(45, 7, 21, 0.04), transparent 60%)",
        }}
      />

      {/* Official Animated Hirevix Logo SVG Loader */}
      <div className="relative z-10">
        <HirevixLogoLoader
          size={130}
          color="#102844"
          dotColor="#B39A72"
          strokeWidth={3}
          speedSeconds={10}
          dashSize={25}
          text={text}
        />
      </div>
    </div>
  );
}

export default HirevixLogoLoader;
