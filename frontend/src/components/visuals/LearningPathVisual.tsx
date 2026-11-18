"use client";
import React from "react";

interface LearningPathVisualProps {
  className?: string;
}

export default function LearningPathVisual({ className = "" }: LearningPathVisualProps) {
  const w = 420;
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
        <linearGradient id="lGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="100%" stopColor="#3D66A8" />
        </linearGradient>
        <linearGradient id="lGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#3D66A8" stopOpacity="0.03" />
        </linearGradient>
        <filter id="lShadow">
          <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#000" floodOpacity="0.3" />
        </filter>
      </defs>

      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" filter="url(#lShadow)" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#lGrad2)" />

      {/* Chrome */}
      <rect x="0" y="0" width={w} height="30" rx="16" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="30" x2={w} y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="14" cy="15" r="3.5" fill="#FF5F57" />
      <circle cx="25" cy="15" r="3.5" fill="#F59E0B" />
      <circle cx="36" cy="15" r="3.5" fill="#28C840" />
      <text x="48" y="19" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">Learning Roadmap</text>

      {/* Vertical timeline */}
      <line x1="28" y1="46" x2="28" y2={h - 24} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

      {/* Nodes */}
      {[
        { y: 50, label: "Python for AI", platform: "Coursera", done: true },
        { y: 88, label: "ML Basics", platform: "Fast.ai", done: false },
        { y: 126, label: "Deep Learning", platform: "Udemy", done: false },
        { y: 164, label: "LLMs", platform: "Hugging Face", done: false },
        { y: 202, label: "MLOps", platform: "AWS", done: false },
        { y: 240, label: "Certification", platform: "AWS", done: false },
        { y: 278, label: "Job Ready", platform: "Hirevix", done: false, milestone: true },
      ].map((node, i) => (
        <g key={i}>
          <circle cx="28" cy={node.y} r="7" fill={node.done ? "#22C55E" : node.milestone ? "#C9A96E" : "rgba(255,255,255,0.03)"} stroke={node.done ? "#22C55E" : node.milestone ? "#C9A96E" : "rgba(255,255,255,0.1)"} strokeWidth="1.5" />
          {node.done && <text x="28" y={node.y + 1} textAnchor="middle" fill="white" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">✓</text>}
          {node.milestone && <circle cx="28" cy={node.y} r="10" fill="none" stroke="#C9A96E" strokeWidth="1" strokeDasharray="3 2" />}

          <text x="48" y={node.y + 1} fill="white" fontSize="8" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{node.label}</text>
          <rect x="48" y={node.y + 8} width={i === 0 ? 48 : 45} height="12" rx="4" fill={node.done ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.03)"} stroke={node.done ? "rgba(34,197,94,0.2)" : "rgba(255,255,255,0.04)"} strokeWidth="0.5" />
          <text x="52" y={node.y + 16} fill={node.done ? "#22C55E" : "#6E6E78"} fontSize="5" fontFamily="var(--font-general-sans), sans-serif">{node.platform}</text>

          {node.milestone && (
            <rect x={w - 90} y={node.y - 8} width="68" height="16" rx="6" fill="rgba(201,169,110,0.1)" stroke="rgba(201,169,110,0.2)" strokeWidth="0.5" />
          )}
        </g>
      ))}

      <line x1="12" y1={h - 18} x2={w - 12} y2={h - 18} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="12" y={h - 6} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">AI-curated weekly learning plan</text>
    </svg>
  );
}
