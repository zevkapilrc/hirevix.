"use client";

import React from "react";
import { BackgroundPatternId } from "../types/template-types";

interface BackgroundSvgLayerProps {
  pattern: BackgroundPatternId;
  primaryColor?: string;
}

/**
 * Shared 50%-opacity SVG & surface pattern layer rendered strictly inside A4 sheets
 * behind all document text and boxes (never leaking onto the studio canvas).
 */
export function BackgroundSvgLayer({
  pattern,
  primaryColor = "#4F46E5",
}: BackgroundSvgLayerProps) {
  if (!pattern || pattern === "plain") return null;

  const wrap = (children: React.ReactNode) => (
    <div
      aria-hidden="true"
      data-testid="resume-background-layer"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.5 }}
    >
      {children}
    </div>
  );

  switch (pattern) {
    case "geometric":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-hex" width="44" height="38" patternUnits="userSpaceOnUse">
              <path
                d="M11 0 L22 6.5 L22 19 L11 25.5 L0 19 L0 6.5 Z M33 19 L44 25.5 L44 38 L33 44.5 L22 38 L22 25.5 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-hex)" />
        </svg>
      );
    case "corporate-waves":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M0 ${140 + i * 145} Q 260 ${70 + i * 145}, 520 ${170 + i * 145} T 794 ${130 + i * 145}`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.4"
            />
          ))}
        </svg>
      );
    case "architectural":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-iso" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M0 24 L24 0 L48 24 M0 48 L24 24 L48 48 M24 0 L24 48" fill="none" stroke="#94A3B8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-iso)" />
        </svg>
      );
    case "diagonal":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-diag" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="16" stroke="#94A3B8" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-diag)" />
        </svg>
      );
    case "grid":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#94A3B8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-grid)" />
        </svg>
      );
    case "subtle-dots":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.4" fill="#64748B" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-dots)" />
        </svg>
      );
    case "tech-matrix":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-ticks" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M6 12 L12 6 M18 22 L24 16" stroke="#64748B" strokeWidth="1.3" strokeLinecap="round" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-ticks)" />
        </svg>
      );
    case "linen":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${860 + i * 24} Q 340 ${720 + i * 24}, 794 ${820 + i * 24}`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      );
    case "blueprint":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-bp" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="11" r="1.5" fill="#2563EB" opacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="#EFF6FF" />
          <rect width="100%" height="100%" fill="url(#hyv-bp)" />
        </svg>
      );
    case "minimal-accent":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <polygon points="0,0 280,0 0,280" fill={primaryColor} opacity="0.18" />
          <polygon points="794,1123 520,1123 794,850" fill={primaryColor} opacity="0.14" />
        </svg>
      );
    case "clean-border":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <circle cx="0" cy="1123" r="320" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="0" cy="1123" r="460" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
          <circle cx="794" cy="0" r="260" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        </svg>
      );
    case "blue-circuit":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <path d="M540 0 Q640 160 794 210" fill="none" stroke="#0284C7" strokeWidth="3" />
          <circle cx="645" cy="128" r="8" fill="#38BDF8" />
          <path d="M0 900 Q170 960 250 1123" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="145" cy="990" r="7" fill="#38BDF8" />
        </svg>
      );
    case "blue-brackets":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <path d="M36 36 V110 H110 M62 62 V136 H136" fill="none" stroke="#38BDF8" strokeWidth="5" />
          <path d="M758 1087 V1013 H684 M732 1061 V987 H658" fill="none" stroke="#7DD3FC" strokeWidth="5" />
        </svg>
      );
    case "blue-chevrons":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <path d="M620 40 l18 18 l18 -18 M675 78 l18 18 l18 -18 M80 980 l18 18 l18 -18" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case "rainbow-stripes":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(244,63,94,0.34) 0%, rgba(245,158,11,0.34) 28%, rgba(16,185,129,0.34) 55%, rgba(59,130,246,0.34) 82%, transparent 100%)",
          }}
        />
      );
    case "executive-band":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(180deg, ${primaryColor}45 0px, ${primaryColor}45 14px, transparent 14px), linear-gradient(0deg, ${primaryColor}30 0px, ${primaryColor}30 8px, transparent 8px)`,
          }}
        />
      );
    case "header-tint":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(203,213,225,0.75) 0px, rgba(203,213,225,0.75) 170px, transparent 170px)",
          }}
        />
      );
    case "sidebar-tint":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, transparent 62%, rgba(203,213,225,0.65) 62%)",
          }}
        />
      );
    case "soft-gradient":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(209,250,229,0.85) 0%, rgba(224,242,254,0.85) 55%, rgba(253,230,138,0.85) 100%)",
          }}
        />
      );
    case "cream-tint":
      return wrap(<div className="w-full h-full bg-[#FDE68A]" />);
    case "aurora-ribbon":
      return wrap(
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(167,139,250,0.45) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(56,189,248,0.4) 0%, transparent 48%), linear-gradient(135deg, rgba(245,243,255,0.6) 0%, transparent 100%)",
          }}
        />
      );
    case "terrazzo":
      return wrap(
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hyv-terr" width="120" height="120" patternUnits="userSpaceOnUse">
              <polygon points="18,22 30,14 26,32" fill="#FDA4AF" opacity="0.65" />
              <polygon points="74,18 90,26 78,36" fill="#93C5FD" opacity="0.65" />
              <polygon points="44,68 62,62 56,82" fill="#6EE7B7" opacity="0.6" />
              <polygon points="92,84 108,78 102,98" fill="#FCD34D" opacity="0.65" />
              <circle cx="24" cy="96" r="6" fill="#C4B5FD" opacity="0.65" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hyv-terr)" />
        </svg>
      );
    case "silk-mesh":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              d={`M0 ${80 + i * 120} C 220 ${10 + i * 120}, 520 ${210 + i * 120}, 794 ${60 + i * 120}`}
              fill="none"
              stroke="#818CF8"
              strokeWidth="1.6"
              opacity="0.55"
            />
          ))}
        </svg>
      );
    case "bauhaus-geo":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <circle cx="710" cy="110" r="115" fill="#FDE68A" opacity="0.7" />
          <polygon points="0,1123 0,840 280,1123" fill="#BFDBFE" opacity="0.65" />
          <rect x="46" y="46" width="120" height="120" rx="18" fill="none" stroke="#94A3B8" strokeWidth="2.5" opacity="0.55" />
        </svg>
      );
    case "prism-arcs":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <circle cx="794" cy="1123" r="380" fill="none" stroke="#C4B5FD" strokeWidth="28" opacity="0.5" />
          <circle cx="794" cy="1123" r="290" fill="none" stroke="#7DD3FC" strokeWidth="24" opacity="0.5" />
          <circle cx="794" cy="1123" r="205" fill="none" stroke="#A7F3D0" strokeWidth="20" opacity="0.5" />
          <circle cx="0" cy="0" r="190" fill="none" stroke="#FBCFE8" strokeWidth="18" opacity="0.45" />
        </svg>
      );
    case "botanical-line":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <path d="M40 1123 Q180 780 620 420 M160 880 Q290 830 340 700 M260 720 Q170 670 195 540" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <path d="M740 0 Q640 220 460 360 M630 180 Q540 160 510 80" fill="none" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
        </svg>
      );
    case "glass-facets":
      return wrap(
        <svg viewBox="0 0 794 1123" preserveAspectRatio="none" className="w-full h-full">
          <polygon points="0,0 440,0 260,340 0,240" fill="#E0E7FF" opacity="0.55" />
          <polygon points="440,0 794,0 794,410 260,340" fill="#FCE7F3" opacity="0.5" />
          <polygon points="0,240 260,340 520,1123 0,1123" fill="#ECFDF5" opacity="0.5" />
        </svg>
      );
    default:
      return null;
  }
}
