"use client";
import React from "react";

interface MissionVisualProps {
  className?: string;
}

export default function MissionVisual({ className = "" }: MissionVisualProps) {
  const w = 480;
  const h = 360;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="50%" stopColor="#3D66A8" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="mGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3D66A8" stopOpacity="0.04" />
        </linearGradient>
        <filter id="mGlow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width={w} height={h} rx="20" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

      {/* Ambient glow */}
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.4} ry={h * 0.35} fill="url(#mGrad2)" />

      {/* Central globe / orbit */}
      <circle cx={w / 2} cy={h / 2} r={60} stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none" />
      <circle cx={w / 2} cy={h / 2} r={90} stroke="rgba(255,255,255,0.025)" strokeWidth="1" fill="none" strokeDasharray="4 6" />
      <circle cx={w / 2} cy={h / 2} r={120} stroke="rgba(255,255,255,0.015)" strokeWidth="1" fill="none" strokeDasharray="2 8" />

      {/* Center AI core */}
      <circle cx={w / 2} cy={h / 2} r="28" fill="url(#mGrad)" opacity="0.3" filter="url(#mGlow)" />
      <circle cx={w / 2} cy={h / 2} r="18" fill="#102844" stroke="#3D66A8" strokeWidth="1.5" />
      <text x={w / 2} y={h / 2 + 4} textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">AI</text>

      {/* Orbiting nodes */}
      {[
        { angle: 0, label: "Resume", icon: "◈", cx: w / 2 + 120, cy: h / 2 },
        { angle: 72, label: "Career", icon: "◆", cx: w / 2 + 37, cy: h / 2 - 114 },
        { angle: 144, label: "Skills", icon: "▲", cx: w / 2 - 97, cy: h / 2 - 70 },
        { angle: 216, label: "Interview", icon: "●", cx: w / 2 - 97, cy: h / 2 + 70 },
        { angle: 288, label: "Growth", icon: "■", cx: w / 2 + 37, cy: h / 2 + 114 },
      ].map((node, i) => (
        <g key={i}>
          {/* Connection lines */}
          <line x1={w / 2} y1={h / 2} x2={node.cx} y2={node.cy} stroke="rgba(196,72,110,0.08)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Node */}
          <circle cx={node.cx} cy={node.cy} r="22" fill="rgba(16, 40, 68,0.08)" stroke="rgba(196,72,110,0.2)" strokeWidth="1" />
          <text x={node.cx} y={node.cy + 1} textAnchor="middle" fill="#3D66A8" fontSize="12" fontFamily="var(--font-general-sans), sans-serif">{node.icon}</text>
          <text x={node.cx} y={node.cy + 18} textAnchor="middle" fill="#B8B8BF" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{node.label}</text>
        </g>
      ))}

      {/* Data flow particles */}
      <circle cx={w / 2 + 80} cy={h / 2 - 40} r="2" fill="#3D66A8" opacity="0.6" />

      {/* Bottom text */}
      <line x1="20" y1={h - 30} x2={w - 20} y2={h - 30} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="20" y={h - 14} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">AI-powered career intelligence ecosystem</text>
      <circle cx={w - 40} cy={h - 18} r="3" fill="#22C55E" />
      <text x={w - 34} y={h - 15} fill="#22C55E" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Operating</text>
    </svg>
  );
}
