"use client";
import React from "react";

interface CareerPathVisualProps {
  className?: string;
  compact?: boolean;
}

export default function CareerPathVisual({ className = "", compact = false }: CareerPathVisualProps) {
  const w = compact ? 320 : 520;
  const h = compact ? 220 : 320;

  const steps = [
    { year: "'24", label: "Current", cx: 0.08, color: "#102844" },
    { year: "'25", label: "Jr", cx: 0.25, color: "#A22C5A" },
    { year: "'26", label: "Mid", cx: 0.42, color: "#3D66A8" },
    { year: "'28", label: "Sr", cx: 0.59, color: "#8B5CF6" },
    { year: "'30", label: "Lead", cx: 0.76, color: "#F59E0B" },
    { year: "'32", label: "Arch", cx: 0.92, color: "#22C55E" },
  ];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="50%" stopColor="#3D66A8" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="cGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.05" />
        </linearGradient>
        <filter id="cShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="12" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Background card */}
      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" filter="url(#cShadow)" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#cGrad2)" />

      {/* Chrome */}
      <rect x="0" y="0" width={w} height="32" rx="16" fill="rgba(255,255,255,0.02)" />
      <rect x="0" y="14" width={w} height="18" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="32" x2={w} y2="32" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="14" cy="16" r="3.5" fill="#FF5F57" />
      <circle cx="25" cy="16" r="3.5" fill="#F59E0B" />
      <circle cx="36" cy="16" r="3.5" fill="#28C840" />

      <text x="48" y="20" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">10-Year Trajectory</text>

      {/* Growth curve */}
      <path
        d={`M ${w * 0.08} ${h * 0.68} Q ${w * 0.25} ${h * 0.62} ${w * 0.42} ${h * 0.50} T ${w * 0.59} ${h * 0.38} T ${w * 0.76} ${h * 0.28} T ${w * 0.92} ${h * 0.20}`}
        stroke="url(#cGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Area under curve */}
      <path
        d={`M ${w * 0.08} ${h * 0.68} Q ${w * 0.25} ${h * 0.62} ${w * 0.42} ${h * 0.50} T ${w * 0.59} ${h * 0.38} T ${w * 0.76} ${h * 0.28} T ${w * 0.92} ${h * 0.20} L ${w * 0.92} ${h * 0.82} L ${w * 0.08} ${h * 0.82} Z`}
        fill="url(#cGrad)"
        opacity="0.08"
      />

      {/* Dashed forecast line */}
      <path
        d={`M ${w * 0.92} ${h * 0.20} Q ${w * 0.97} ${h * 0.16} ${w} ${h * 0.14}`}
        stroke="#3D66A8"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Nodes */}
      {steps.map((step, i) => {
        const x = w * step.cx;
        const y = h * (0.68 - i * 0.09);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="6" fill="#0E0E12" stroke={step.color} strokeWidth="2" />
            <circle cx={x} cy={y} r="2.5" fill={step.color} />
            <text x={x} y={y + 20} textAnchor="middle" fill={step.color} fontSize="8" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{step.label}</text>
            <text x={x} y={y + 30} textAnchor="middle" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">{step.year}</text>
          </g>
        );
      })}

      {/* Salary brackets */}
      <text x={w * 0.08} y={h * 0.82 - 8} textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">$95K</text>
      <text x={w * 0.42} y="132" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">$145K</text>
      <text x={w * 0.92} y="68" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">$300K+</text>

      {/* Bottom bar */}
      <line x1="12" y1={h - 20} x2={w - 12} y2={h - 20} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="12" y={h - 7} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">AI-Powered Career Prediction • Salary adjusted for inflation</text>
    </svg>
  );
}
