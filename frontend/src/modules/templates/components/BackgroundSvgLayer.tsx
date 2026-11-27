"use client";

import React, { useId } from "react";
import { BackgroundPatternId } from "../types/template-types";
import { normalizeBackgroundPatternId } from "../registry/background-library";

interface BackgroundSvgLayerProps {
  pattern: BackgroundPatternId | string;
  primaryColor?: string;
}

/**
 * Shared vector/CSS background artwork rendered accurately at A4 (794x1123)
 * for live preview, multi-page continuations, HTML2Canvas PDF download,
 * print output, and proportional library thumbnails.
 */
export function BackgroundArtwork({
  pattern,
  primaryColor = "#6941F5",
  uid,
}: {
  pattern: BackgroundPatternId;
  primaryColor?: string;
  uid: string;
}) {
  switch (pattern) {
    // ── MINIMAL (4 FREE) ──
    case "plain":
      return <div className="w-full h-full bg-[#FFFFFF]" />;

    case "soft-ivory":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FAF7EE" />
          <rect x="20" y="20" width="754" height="1083" fill="none" stroke="#E6DEC8" strokeWidth="1.2" />
        </svg>
      );

    case "fine-grid":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id={`grid-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#CBD5E1" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect x="18" y="18" width="758" height="1087" fill={`url(#grid-${uid})`} opacity="0.65" />
          <rect x="18" y="18" width="758" height="1087" fill="none" stroke="#E2E8F0" strokeWidth="1" />
        </svg>
      );

    case "minimal-lines":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id={`lines-${uid}`} width="794" height="32" patternUnits="userSpaceOnUse">
              <line x1="28" y1="31" x2="766" y2="31" stroke="#CBD5E1" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect x="0" y="36" width="794" height="1050" fill={`url(#lines-${uid})`} opacity="0.6" />
        </svg>
      );

    // ── GEOMETRIC (4 PRO) ──
    case "hexagon-grid":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id={`hex-${uid}`} width="56" height="48.5" patternUnits="userSpaceOnUse">
              <path
                d="M14 0 L28 8.08 L28 24.25 L14 32.33 L0 24.25 L0 8.08 Z M42 24.25 L56 32.33 L56 48.5 L42 56.58 L28 48.5 L28 32.33 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="0.95"
              />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect width="794" height="1123" fill={`url(#hex-${uid})`} opacity="0.42" />
        </svg>
      );

    case "architectural-lines":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id={`arch-${uid}`} width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M0 28 L28 0 L56 28 M0 56 L28 28 L56 56 M28 0 L28 56"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="0.85"
              />
              <circle cx="28" cy="28" r="1.4" fill="#64748B" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect width="794" height="1123" fill={`url(#arch-${uid})`} opacity="0.38" />
        </svg>
      );

    case "diagonal-geometry":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern
              id={`diag-${uid}`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="20" stroke="#CBD5E1" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect width="794" height="1123" fill={`url(#diag-${uid})`} opacity="0.45" />
          <polygon points="794,0 654,0 794,140" fill="#6941F5" opacity="0.14" />
          <polygon points="0,1123 140,1123 0,983" fill="#17143F" opacity="0.1" />
        </svg>
      );

    case "abstract-shapes":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FFFFFF" />
          <circle cx="754" cy="40" r="145" fill="#E0E7FF" opacity="0.7" />
          <circle cx="670" cy="70" r="52" fill="none" stroke="#6941F5" strokeWidth="1.5" opacity="0.32" />
          <polygon points="0,1123 0,920 205,1123" fill="#DBEAFE" opacity="0.75" />
          <rect x="34" y="34" width="66" height="66" rx="12" fill="none" stroke="#94A3B8" strokeWidth="1.4" opacity="0.45" />
          <circle cx="712" cy="1048" r="36" fill="#FEF3C7" opacity="0.75" />
        </svg>
      );

    // ── CORPORATE (4 PRO) ──
    case "executive-navy":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#F8FAFC" />
          <rect x="0" y="0" width="794" height="16" fill="#17143F" />
          <rect x="0" y="16" width="794" height="150" fill="#EFF6FF" opacity="0.55" />
          <rect x="0" y="1113" width="794" height="10" fill="#17143F" />
          <rect x="18" y="30" width="758" height="1069" fill="none" stroke="#17143F" strokeWidth="1" opacity="0.18" />
        </svg>
      );

    case "corporate-blue":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={`cb-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.9" />
              <stop offset="38%" stopColor="#F8FAFC" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
          </defs>
          <rect width="794" height="1123" fill={`url(#cb-${uid})`} />
          <path d="M22 86 V22 H86" fill="none" stroke="#1D4ED8" strokeWidth="3.5" opacity="0.55" />
          <path d="M772 1037 V1101 H708" fill="none" stroke="#1D4ED8" strokeWidth="3.5" opacity="0.55" />
        </svg>
      );

    case "slate-structure":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#F8FAFC" />
          <rect x="0" y="0" width="12" height="1123" fill="#334155" opacity="0.85" />
          <line x1="28" y1="0" x2="28" y2="1123" stroke="#CBD5E1" strokeWidth="1" opacity="0.7" />
        </svg>
      );

    case "professional-grey":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#F1F5F9" />
          <rect x="20" y="20" width="754" height="1083" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
        </svg>
      );

    // ── ELEGANT (4 PRO) ──
    case "lavender-elegance":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={`lav-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="50%" stopColor="#FAF8FF" />
              <stop offset="100%" stopColor="#F3EEFF" />
            </linearGradient>
          </defs>
          <rect width="794" height="1123" fill={`url(#lav-${uid})`} />
          <circle cx="794" cy="0" r="260" fill="#EDE9FE" opacity="0.65" />
          <circle cx="794" cy="0" r="200" fill="none" stroke="#6941F5" strokeWidth="1.4" opacity="0.22" />
          <circle cx="0" cy="1123" r="240" fill="#EDE9FE" opacity="0.6" />
          <circle cx="0" cy="1123" r="180" fill="none" stroke="#6941F5" strokeWidth="1.4" opacity="0.2" />
        </svg>
      );

    case "rose-mist":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <radialGradient id={`rose1-${uid}`} cx="92%" cy="8%" r="42%">
              <stop offset="0%" stopColor="#FFE4E6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`rose2-${uid}`} cx="8%" cy="92%" r="42%">
              <stop offset="0%" stopColor="#FCE7F3" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect width="794" height="1123" fill={`url(#rose1-${uid})`} />
          <rect width="794" height="1123" fill={`url(#rose2-${uid})`} />
          <path d="M620 0 Q690 95 794 130" fill="none" stroke="#F43F5E" strokeWidth="1.4" opacity="0.28" />
          <path d="M0 980 Q110 1015 170 1123" fill="none" stroke="#F43F5E" strokeWidth="1.4" opacity="0.28" />
        </svg>
      );

    case "champagne":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FDF8EE" />
          <rect x="18" y="18" width="758" height="1087" fill="none" stroke="#D97706" strokeWidth="1.2" opacity="0.38" />
          <rect x="25" y="25" width="744" height="1073" fill="none" stroke="#D97706" strokeWidth="0.7" opacity="0.28" />
        </svg>
      );

    case "emerald-luxe":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect x="0" y="0" width="794" height="130" fill="#ECFDF5" opacity="0.7" />
          <polygon points="0,0 110,0 0,110" fill="#059669" opacity="0.16" />
          <polygon points="794,1123 684,1123 794,1013" fill="#059669" opacity="0.16" />
          <rect x="20" y="20" width="754" height="1083" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.3" />
        </svg>
      );

    // ── CREATIVE (4 PRO) ──
    case "ocean-flow":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FFFFFF" />
          <path d="M0 0 L794 0 L794 165 C580 215, 290 70, 0 135 Z" fill="#E0F2FE" opacity="0.78" />
          <path d="M0 115 C280 55, 560 190, 794 140" fill="none" stroke="#0284C7" strokeWidth="1.8" opacity="0.35" />
          <path d="M0 1123 L794 1123 L794 1005 C560 960, 260 1075, 0 1020 Z" fill="#E0F2FE" opacity="0.72" />
          <path d="M0 1030 C260 1085, 560 970, 794 1015" fill="none" stroke="#0EA5E9" strokeWidth="1.6" opacity="0.35" />
        </svg>
      );

    case "aurora":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <radialGradient id={`aur1-${uid}`} cx="88%" cy="12%" r="48%">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#DDD6FE" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`aur2-${uid}`} cx="12%" cy="88%" r="48%">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="794" height="1123" fill="#FFFFFF" />
          <rect width="794" height="1123" fill={`url(#aur1-${uid})`} />
          <rect width="794" height="1123" fill={`url(#aur2-${uid})`} />
        </svg>
      );

    case "soft-waves":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FFFFFF" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={`top-${i}`}
              d={`M0 ${48 + i * 22} Q 260 ${10 + i * 22}, 520 ${76 + i * 22} T 794 ${38 + i * 22}`}
              fill="none"
              stroke={primaryColor}
              strokeWidth="1.3"
              opacity={0.22 - i * 0.03}
            />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={`bot-${i}`}
              d={`M0 ${1010 + i * 22} Q 260 ${972 + i * 22}, 520 ${1038 + i * 22} T 794 ${1000 + i * 22}`}
              fill="none"
              stroke="#6366F1"
              strokeWidth="1.3"
              opacity={0.22 - i * 0.03}
            />
          ))}
        </svg>
      );

    case "pastel-spectrum":
      return (
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <rect width="794" height="1123" fill="#FFFFFF" />
          <g opacity="0.45">
            <polygon points="560,0 618,0 794,176 794,234" fill="#FDA4AF" />
            <polygon points="618,0 676,0 794,118 794,176" fill="#FCD34D" />
            <polygon points="676,0 734,0 794,60 794,118" fill="#6EE7B7" />
            <polygon points="734,0 794,0 794,60" fill="#93C5FD" />
          </g>
          <g opacity="0.38">
            <polygon points="0,920 0,978 145,1123 203,1123" fill="#C4B5FD" />
            <polygon points="0,978 0,1036 87,1123 145,1123" fill="#93C5FD" />
            <polygon points="0,1036 0,1123 87,1123" fill="#6EE7B7" />
          </g>
        </svg>
      );

    default:
      return <div className="w-full h-full bg-[#FFFFFF]" />;
  }
}

/**
 * Full-sheet A4 background layer rendered strictly inside A4 sheets behind content.
 */
export function BackgroundSvgLayer({
  pattern,
  primaryColor = "#6941F5",
}: BackgroundSvgLayerProps) {
  const reactId = useId();
  const uid = reactId.replace(/[^a-zA-Z0-9]/g, "");
  const normalized = normalizeBackgroundPatternId(pattern);

  if (normalized === "plain") return null;

  return (
    <div
      aria-hidden="true"
      data-testid="resume-background-layer"
      data-bg-id={normalized}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden print:block"
      style={{
        opacity: 0.85,
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      <BackgroundArtwork pattern={normalized} primaryColor={primaryColor} uid={uid} />
    </div>
  );
}

/**
 * Exact 1:1 thumbnail artwork using the exact same A4 vector coordinates.
 */
export function BackgroundThumbnail({
  pattern,
  primaryColor = "#6941F5",
}: {
  pattern: BackgroundPatternId;
  primaryColor?: string;
}) {
  const reactId = useId();
  const uid = reactId.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className="w-full h-full pointer-events-none select-none overflow-hidden bg-white">
      <BackgroundArtwork pattern={pattern} primaryColor={primaryColor} uid={`th${uid}`} />
    </div>
  );
}
