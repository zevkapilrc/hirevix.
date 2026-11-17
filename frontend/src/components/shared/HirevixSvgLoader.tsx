"use client";

import React from "react";
import { motion } from "framer-motion";
import { HIREVIX_LOGO_PATH } from "@/src/components/ui/Loader";

interface HirevixSvgLoaderProps {
  size?: number;
  text?: string;
  fullScreen?: boolean;
  color?: string;
  dotColor?: string;
  speedSeconds?: number;
  dashSize?: number;
}

/**
 * Animated SVG Logo Loader inspired by Uiverse.io (by csozidev)
 * Uses the official Hirevix canonical logo SVG path with dynamic infinite stroke-dash animation
 */
export function HirevixSvgLoader({
  size = 120,
  text = "Loading Hirevix AI...",
  fullScreen = false,
  color = "#B42318",
  dotColor = "#650F27",
  speedSeconds = 12,
  dashSize = 24,
}: HirevixSvgLoaderProps) {
  const dashOffsetTotal = dashSize * 10;

  const content = (
    <div className="flex flex-col items-center justify-center space-y-4 p-6 select-none">
      {/* ── Logo Loader Container ── */}
      <div className="loader uiverse-loader relative flex items-center justify-center p-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            stroke: color,
            strokeWidth: "3px",
            strokeDasharray: `${dashSize}px`,
            animation: `uiverseLoadAnim ${speedSeconds}s infinite linear`,
          }}
          className="logo uiverse-logo overflow-visible"
        >
          {/* Official Hirevix Logo Animated Stroke */}
          <path
            d={HIREVIX_LOGO_PATH}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {text && (
        <div className="font-mono text-xs font-medium text-[var(--text-2)] tracking-wider flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-wine-600 animate-ping inline-block" />
          <span>{text}</span>
        </div>
      )}

      {/* Embedded CSS Keyframes for SVG stroke animation */}
      <style jsx global>{`
        @keyframes uiverseLoadAnim {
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

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)]/80 backdrop-blur-[20px] transition-all duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          className="p-8 rounded-[28px] bg-[var(--surface)] border border-[var(--hairline)] shadow-modal"
        >
          {content}
        </motion.div>
      </div>
    );
  }

  return content;
}

export default HirevixSvgLoader;
