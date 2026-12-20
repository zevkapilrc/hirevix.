"use client";

import React, { useId } from "react";
import { BackgroundPatternId, CustomBackgroundConfig } from "../types/template-types";
import { normalizeBackgroundPatternId, getBackgroundMeta } from "../registry/background-library";

interface BackgroundSvgLayerProps {
  pattern: BackgroundPatternId | string;
  primaryColor?: string;
  customConfig?: CustomBackgroundConfig;
  atsSafeMode?: boolean;
}

/**
 * Shared crisp A4 document background renderer (794x1123).
 * Renders clean, subtle, readable paper treatments calibrated for preview,
 * HTML2Canvas selectable PDF export, print, and miniature picker thumbnails.
 */
export function BackgroundArtwork({
  pattern,
  primaryColor = "#174C3C",
  customConfig,
  uid,
}: {
  pattern: BackgroundPatternId;
  primaryColor?: string;
  customConfig?: CustomBackgroundConfig;
  uid: string;
}) {
  const pageBg = customConfig?.pageBg;
  const borderCol = customConfig?.borderColor;
  const headerBg = customConfig?.headerBg;
  const sidebarBg = customConfig?.sidebarBg;

  switch (pattern) {
    // ── FREE CURATED BACKGROUNDS (11) ──
    case "plain":
      return <div className="w-full h-full" style={{ backgroundColor: pageBg || "#FFFFFF" }} />;

    case "soft-ivory":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FAF7EE"} />
          <rect x="18" y="18" width="758" height="1087" fill="none" stroke={borderCol || "#E6DEC8"} strokeWidth="1" />
        </svg>
      );

    case "off-white":
      return <div className="w-full h-full" style={{ backgroundColor: pageBg || "#FAF9F6" }} />;

    case "light-grey":
      return <div className="w-full h-full" style={{ backgroundColor: pageBg || "#F4F5F7" }} />;

    case "cool-grey":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#F1F5F9"} />
          <line x1="0" y1="4" x2="794" y2="4" stroke={borderCol || "#CBD5E1"} strokeWidth="2" />
        </svg>
      );

    case "warm-beige":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#F7F3EE"} />
          <rect x="0" y="0" width="7" height="1123" fill={borderCol || "#C7BBA8"} />
        </svg>
      );

    case "sandstone":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#F6F2EA"} />
          <line x1="28" y1="22" x2="766" y2="22" stroke={borderCol || "#BFA98A"} strokeWidth="1.5" />
          <line x1="28" y1="1101" x2="766" y2="1101" stroke={borderCol || "#BFA98A"} strokeWidth="1" />
        </svg>
      );

    case "minimal-header":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="794" height="6" fill={headerBg || primaryColor || "#174C3C"} />
        </svg>
      );

    case "academic-classic":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <line x1="36" y1="24" x2="758" y2="24" stroke={borderCol || "#334155"} strokeWidth="1.6" />
          <line x1="36" y1="28" x2="758" y2="28" stroke={borderCol || "#334155"} strokeWidth="0.6" />
          <line x1="36" y1="1099" x2="758" y2="1099" stroke={borderCol || "#94A3B8"} strokeWidth="0.8" />
        </svg>
      );

    case "executive-navy":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="794" height="10" fill={headerBg || "#1E3A5F"} />
          <rect x="0" y="1117" width="794" height="6" fill={headerBg || "#1E3A5F"} opacity="0.2" />
        </svg>
      );

    case "slate-blue":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="8" height="1123" fill={borderCol || "#3B5978"} />
        </svg>
      );

    // ── PRO CURATED BACKGROUNDS (17) ──
    case "deep-emerald":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#F9FBFA"} />
          <rect x="0" y="0" width="794" height="11" fill={headerBg || "#174C3C"} />
          <rect x="18" y="20" width="758" height="1085" fill="none" stroke={borderCol || "#174C3C"} strokeWidth="0.6" opacity="0.24" />
        </svg>
      );

    case "forest-green":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="9" height="1123" fill={sidebarBg || "#1B4332"} />
          <line x1="28" y1="22" x2="766" y2="22" stroke="#1B4332" strokeWidth="1" opacity="0.25" />
        </svg>
      );

    case "charcoal-accent":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="794" height="12" fill={headerBg || "#1F2937"} />
          <rect x="24" y="24" width="746" height="1075" fill="none" stroke={borderCol || "#E5E7EB"} strokeWidth="1" />
        </svg>
      );

    case "midnight-blue":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="794" height="14" fill={headerBg || "#0F172A"} />
          <line x1="28" y1="1102" x2="766" y2="1102" stroke={borderCol || "#0F172A"} strokeWidth="1.5" opacity="0.45" />
        </svg>
      );

    case "burgundy-accent":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="8" height="1123" fill={borderCol || "#6D001A"} />
          <line x1="24" y1="20" x2="768" y2="20" stroke="#6D001A" strokeWidth="1.2" opacity="0.28" />
        </svg>
      );

    case "muted-teal":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#F9FCFC"} />
          <rect x="0" y="0" width="794" height="7" fill={headerBg || "#0F766E"} />
          <path d="M 754 22 L 774 22 L 774 42" fill="none" stroke={borderCol || "#0F766E"} strokeWidth="1.6" opacity="0.45" />
          <path d="M 20 1081 L 20 1101 L 40 1101" fill="none" stroke={borderCol || "#0F766E"} strokeWidth="1.6" opacity="0.45" />
        </svg>
      );

    case "minimal-grid":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id={`min-grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.65" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect width="794" height="1123" fill={`url(#min-grid-${uid})`} opacity="0.52" />
          <rect x="0" y="0" width="794" height="4" fill={borderCol || "#334155"} />
        </svg>
      );

    case "subtle-geometric":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <polygon points="0,0 74,0 0,74" fill="#E2E8F0" opacity="0.45" />
          <polygon points="794,1123 720,1123 794,1049" fill="#E2E8F0" opacity="0.45" />
          <rect x="20" y="20" width="754" height="1083" fill="none" stroke={borderCol || "#E2E8F0"} strokeWidth="1" />
        </svg>
      );

    case "elegant-editorial":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FAF8F4"} />
          <rect x="20" y="20" width="754" height="1083" fill="none" stroke={borderCol || "#C2B299"} strokeWidth="1.2" />
          <rect x="26" y="26" width="742" height="1071" fill="none" stroke={borderCol || "#DFD5C3"} strokeWidth="0.6" />
        </svg>
      );

    case "professional-sidebar":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="268" height="1123" fill={sidebarBg || "#F5F6F8"} />
          <line x1="268" y1="0" x2="268" y2="1123" stroke={borderCol || "#E5E7EB"} strokeWidth="1" />
        </svg>
      );

    case "executive-contrast":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="794" height="16" fill={headerBg || "#18181B"} />
          <rect x="0" y="16" width="794" height="3" fill="#174C3C" />
          <line x1="28" y1="1102" x2="766" y2="1102" stroke="#18181B" strokeWidth="1.2" opacity="0.3" />
        </svg>
      );

    case "modern-corporate":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="280" height="8" fill={headerBg || "#174C3C"} />
          <rect x="280" y="0" width="514" height="8" fill="#1F2937" opacity="0.16" />
          <rect x="0" y="8" width="5" height="1115" fill="#174C3C" opacity="0.22" />
        </svg>
      );

    case "technical-minimal":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FAFAFB"} />
          <line x1="20" y1="0" x2="20" y2="1123" stroke={borderCol || "#E2E8F0"} strokeWidth="1" />
          <line x1="14" y1="120" x2="26" y2="120" stroke="#475569" strokeWidth="1.2" />
          <line x1="14" y1="560" x2="26" y2="560" stroke="#475569" strokeWidth="1.2" />
          <line x1="14" y1="980" x2="26" y2="980" stroke="#475569" strokeWidth="1.2" />
        </svg>
      );

    case "premium-monochrome":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="18" y="18" width="758" height="1087" fill="none" stroke="#111827" strokeWidth="1" opacity="0.22" />
          <rect x="18" y="18" width="60" height="4" fill="#111827" />
          <rect x="716" y="1101" width="60" height="4" fill="#111827" />
        </svg>
      );

    case "emerald-sidebar":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <rect x="0" y="0" width="260" height="1123" fill={sidebarBg || "#F2F7F5"} />
          <rect x="0" y="0" width="6" height="1123" fill="#174C3C" />
        </svg>
      );

    case "ivory-ledger":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FAF7F0"} />
          <line x1="32" y1="22" x2="762" y2="22" stroke="#A18A5C" strokeWidth="1.5" />
          <line x1="32" y1="1101" x2="762" y2="1101" stroke="#A18A5C" strokeWidth="1.2" />
          <line x1="22" y1="32" x2="22" y2="1091" stroke="#DFD5C0" strokeWidth="0.9" />
        </svg>
      );

    case "slate-corner-frame":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill={pageBg || "#FFFFFF"} />
          <path d="M 20 56 L 20 20 L 56 20" fill="none" stroke={borderCol || "#334155"} strokeWidth="1.8" />
          <path d="M 738 20 L 774 20 L 774 56" fill="none" stroke={borderCol || "#334155"} strokeWidth="1.8" />
          <path d="M 20 1067 L 20 1103 L 56 1103" fill="none" stroke={borderCol || "#334155"} strokeWidth="1.8" />
          <path d="M 738 1103 L 774 1103 L 774 1067" fill="none" stroke={borderCol || "#334155"} strokeWidth="1.8" />
        </svg>
      );

    default:
      return <div className="w-full h-full" style={{ backgroundColor: pageBg || "#FFFFFF" }} />;
  }
}

export function BackgroundSvgLayer({
  pattern,
  primaryColor,
  customConfig,
  atsSafeMode = false,
}: BackgroundSvgLayerProps) {
  const uid = useId().replace(/:/g, "");
  const effectivePattern = atsSafeMode ? "plain" : normalizeBackgroundPatternId(pattern);
  const intensity = Math.max(20, Math.min(100, customConfig?.intensity ?? 100));

  return (
    <div
      data-testid="resume-background-layer"
      data-bg-id={effectivePattern}
      aria-hidden="true"
      style={{ opacity: effectivePattern === "plain" ? 1 : intensity / 100 }}
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 print:opacity-100"
    >
      <BackgroundArtwork
        pattern={effectivePattern}
        primaryColor={primaryColor}
        customConfig={customConfig}
        uid={uid}
      />
    </div>
  );
}

/**
 * Miniature proportional preview card used inside the Background Library Grid.
 */
export function BackgroundThumbnail({
  pattern,
  primaryColor = "#174C3C",
}: {
  pattern: BackgroundPatternId;
  primaryColor?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const meta = getBackgroundMeta(pattern);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-[7px] bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <BackgroundArtwork pattern={meta.id} primaryColor={primaryColor} uid={`thumb-${uid}`} />
      </div>
      {/* Miniature typographic document lines simulating real contrast over paper surface */}
      <div className="relative z-10 w-full h-full p-2 flex flex-col justify-between pointer-events-none opacity-85">
        <div className="space-y-1">
          <div className="h-1.5 w-10 rounded-full bg-slate-800/75" />
          <div className="h-1 w-14 rounded-full bg-slate-400/75" />
        </div>
        <div className="space-y-1">
          <div className="h-[3px] w-full rounded-full bg-slate-300/80" />
          <div className="h-[3px] w-5/6 rounded-full bg-slate-300/70" />
          <div className="h-[3px] w-2/3 rounded-full bg-slate-300/65" />
        </div>
        <div className="space-y-1">
          <div className="h-[3px] w-11/12 rounded-full bg-slate-300/75" />
          <div className="h-[3px] w-3/4 rounded-full bg-slate-300/65" />
        </div>
      </div>
    </div>
  );
}
