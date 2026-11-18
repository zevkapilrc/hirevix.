"use client";
import React from "react";

interface ResumeDashboardVisualProps {
  className?: string;
  compact?: boolean;
}

export default function ResumeDashboardVisual({ className = "", compact = false }: ResumeDashboardVisualProps) {
  const w = compact ? 320 : 480;
  const h = compact ? 240 : 360;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="100%" stopColor="#3D66A8" />
        </linearGradient>
        <linearGradient id="rGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3D66A8" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="rGrad3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C9A96E" />
          <stop offset="100%" stopColor="#D4BA85" />
        </linearGradient>
        <filter id="rGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="rShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="12" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Background card */}
      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" filter="url(#rShadow)" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#rGrad2)" />

      {/* Window chrome */}
      <rect x="0" y="0" width={w} height="36" rx="16" fill="rgba(255,255,255,0.02)" />
      <rect x="0" y="16" width={w} height="20" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="36" x2={w} y2="36" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

      <circle cx="16" cy="18" r="4" fill="#FF5F57" />
      <circle cx="28" cy="18" r="4" fill="#F59E0B" />
      <circle cx="40" cy="18" r="4" fill="#28C840" />

      {/* Resume icon */}
      <rect x="20" y="52" width="28" height="36" rx="4" fill="url(#rGrad)" opacity="0.8" />
      <rect x="24" y="58" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
      <rect x="24" y="63" width="16" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
      <rect x="24" y="68" width="18" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x="24" y="73" width="12" height="2" rx="1" fill="rgba(255,255,255,0.1)" />

      {/* ATS Score ring */}
      <circle cx="110" cy="80" r="28" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none" />
      <circle cx="110" cy="80" r="28" stroke="url(#rGrad)" strokeWidth="4" fill="none" strokeDasharray={`${2 * Math.PI * 28 * 0.87} ${2 * Math.PI * 28 * 0.13}`} strokeLinecap="round" transform="rotate(-90 110 80)" />
      <text x="110" y="76" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">87</text>
      <text x="110" y="90" textAnchor="middle" fill="#6E6E78" fontSize="7" fontWeight="600" fontFamily="var(--font-general-sans), sans-serif">ATS</text>

      {/* Bars */}
      <rect x="160" y="56" width="120" height="4" rx="2" fill="rgba(255,255,255,0.04)" />
      <rect x="160" y="56" width="96" height="4" rx="2" fill="url(#rGrad)" />
      <text x="284" y="59" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">92%</text>

      <rect x="160" y="68" width="120" height="4" rx="2" fill="rgba(255,255,255,0.04)" />
      <rect x="160" y="68" width="84" height="4" rx="2" fill="#8B5CF6" />
      <text x="284" y="71" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">78%</text>

      <rect x="160" y="80" width="120" height="4" rx="2" fill="rgba(255,255,255,0.04)" />
      <rect x="160" y="80" width="108" height="4" rx="2" fill="#0EA5E9" />
      <text x="284" y="83" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">94%</text>

      <text x="160" y="50" fill="#6E6E78" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">SCORE BREAKDOWN</text>

      {/* Bottom metrics */}
      <line x1="20" y1="110" x2={w - 20} y2="110" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

      <text x="20" y="130" fill="#6E6E78" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">SKILL PROFICIENCY</text>

      <text x="20" y="148" fill="#B8B8BF" fontSize="8" fontFamily="var(--font-general-sans), sans-serif">TypeScript</text>
      <rect x="20" y="152" width={compact ? 130 : 200} height="3" rx="1.5" fill="rgba(255,255,255,0.04)" />
      <rect x="20" y="152" width={compact ? 117 : 180} height="3" rx="1.5" fill="url(#rGrad)" />

      <text x="20" y="168" fill="#B8B8BF" fontSize="8" fontFamily="var(--font-general-sans), sans-serif">React</text>
      <rect x="20" y="172" width={compact ? 130 : 200} height="3" rx="1.5" fill="rgba(255,255,255,0.04)" />
      <rect x="20" y="172" width={compact ? 104 : 160} height="3" rx="1.5" fill="#8B5CF6" />

      <text x="20" y="188" fill="#B8B8BF" fontSize="8" fontFamily="var(--font-general-sans), sans-serif">Python</text>
      <rect x="20" y="192" width={compact ? 130 : 200} height="3" rx="1.5" fill="rgba(255,255,255,0.04)" />
      <rect x="20" y="192" width={compact ? 85 : 130} height="3" rx="1.5" fill="#10B981" />

      {/* Right side indicators */}
      <circle cx={w - 50} cy="140" r="20" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.2)" strokeWidth="1" />
      <text x={w - 50} y="136" textAnchor="middle" fill="#22C55E" fontSize="14" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">A+</text>
      <text x={w - 50} y="148" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Grade</text>

      <line x1="20" y1={h - 30} x2={w - 20} y2={h - 30} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="20" y={h - 14} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">AI Career Intelligence • Hirevix Neural Engine</text>
      <circle cx={w - 40} cy={h - 18} r="3" fill="#22C55E" />
      <text x={w - 34} y={h - 15} fill="#22C55E" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Synced</text>
    </svg>
  );
}
