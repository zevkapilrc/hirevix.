"use client";
import React from "react";

interface SkillDNAVisualProps {
  className?: string;
}

export default function SkillDNAVisual({ className = "" }: SkillDNAVisualProps) {
  const w = 400;
  const h = 320;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="50%" stopColor="#3D66A8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="sGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.04" />
        </linearGradient>
        <filter id="sGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#sGrad2)" />

      {/* Chrome */}
      <rect x="0" y="0" width={w} height="30" rx="16" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="30" x2={w} y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="14" cy="15" r="3.5" fill="#FF5F57" />
      <circle cx="25" cy="15" r="3.5" fill="#F59E0B" />
      <circle cx="36" cy="15" r="3.5" fill="#28C840" />
      <text x="48" y="19" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">Cognitive Blueprint</text>

      {/* DNA helix */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const y = 50 + i * 32;
        const phase = i * 0.8;
        return (
          <g key={i}>
            {/* Strand 1 */}
            <ellipse cx={w / 2 + 40 * Math.sin(phase)} cy={y} rx="8" ry="10" fill={`rgba(196,72,110,${0.15 + 0.1 * Math.sin(phase)})`} stroke="rgba(196,72,110,0.3)" strokeWidth="1" />
            {/* Strand 2 */}
            <ellipse cx={w / 2 - 40 * Math.sin(phase)} cy={y} rx="8" ry="10" fill={`rgba(139,92,246,${0.15 - 0.1 * Math.sin(phase)})`} stroke="rgba(139,92,246,0.3)" strokeWidth="1" />
            {/* Cross connector */}
            <line x1={w / 2 + 32 * Math.sin(phase)} y1={y} x2={w / 2 - 32 * Math.sin(phase)} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          </g>
        );
      })}

      {/* Trait labels */}
      <text x={w / 2 - 70} y="52" textAnchor="end" fill="#3D66A8" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Leadership</text>
      <text x={w / 2 + 70} y="52" textAnchor="start" fill="#8B5CF6" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Analytical</text>
      <text x={w / 2 - 65} y="84" textAnchor="end" fill="#0EA5E9" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Communication</text>
      <text x={w / 2 + 72} y="84" textAnchor="start" fill="#10B981" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Problem Solving</text>
      <text x={w / 2 - 75} y="116" textAnchor="end" fill="#F59E0B" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Creativity</text>
      <text x={w / 2 + 68} y="116" textAnchor="start" fill="#EC4899" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Team Work</text>
      <text x={w / 2 - 72} y="148" textAnchor="end" fill="#6366F1" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Adaptability</text>
      <text x={w / 2 + 65} y="148" textAnchor="start" fill="#14B8A6" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Critical Thinking</text>
      <text x={w / 2 - 68} y="180" textAnchor="end" fill="#22C55E" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Coding</text>
      <text x={w / 2 + 70} y="180" textAnchor="start" fill="#F97316" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Confidence</text>

      {/* Score indicators */}
      <text x={w / 2 - 30} y="240" textAnchor="middle" fill="#6E6E78" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">CAREER PERSONALITY</text>
      <rect x={w / 2 - 60} y="250" width="120" height="26" rx="8" fill="rgba(196,72,110,0.08)" stroke="rgba(196,72,110,0.2)" strokeWidth="1" />
      <text x={w / 2} y="266" textAnchor="middle" fill="#3D66A8" fontSize="10" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Builder · 88%</text>

      <line x1="12" y1={h - 20} x2={w - 12} y2={h - 20} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="12" y={h - 7} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Multi-dimensional trait analysis • Hirevix AI</text>
    </svg>
  );
}
