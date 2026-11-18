"use client";
import React from "react";

interface JobMatchVisualProps {
  className?: string;
  compact?: boolean;
}

export default function JobMatchVisual({ className = "", compact = false }: JobMatchVisualProps) {
  const w = compact ? 320 : 480;
  const h = compact ? 240 : 340;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="jGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="100%" stopColor="#3D66A8" />
        </linearGradient>
        <linearGradient id="jGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#3D66A8" stopOpacity="0.03" />
        </linearGradient>
        <filter id="jShadow">
          <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" filter="url(#jShadow)" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#jGrad2)" />

      {/* Chrome */}
      <rect x="0" y="0" width={w} height="30" rx="16" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="30" x2={w} y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="14" cy="15" r="3.5" fill="#FF5F57" />
      <circle cx="25" cy="15" r="3.5" fill="#F59E0B" />
      <circle cx="36" cy="15" r="3.5" fill="#28C840" />
      <text x="48" y="19" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">AI Job Matches</text>

      {/* Three job cards */}
      {[
        { y: 42, role: "Senior AI Engineer", company: "Stripe", match: 94, salary: "$180K-$220K", color: "#3D66A8" },
        { y: 124, role: "ML Platform Lead", company: "Vercel", match: 89, salary: "$190K-$240K", color: "#8B5CF6" },
        { y: 206, role: "Staff Engineer", company: "Linear", match: 91, salary: "$175K-$210K", color: "#0EA5E9" },
      ].map((job, i) => (
        <g key={i}>
          <rect x="16" y={job.y} width={w - 32} height={72} rx="10" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

          {/* Company icon */}
          <rect x="26" y={job.y + 12} width="20" height="20" rx="6" fill={`${job.color}15`} stroke={`${job.color}30`} strokeWidth="1" />
          <text x="36" y={job.y + 25} textAnchor="middle" fill={job.color} fontSize="8" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{job.company[0]}</text>

          <text x="56" y={job.y + 24} fill="white" fontSize="9" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{job.role}</text>
          <text x="56" y={job.y + 38} fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">{job.company}</text>
          <text x="56" y={job.y + 52} fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">{job.salary}</text>

          {/* Match badge */}
          <rect x={w - 70} y={job.y + 14} width="46" height="22" rx="8" fill={`${job.color}15`} stroke={`${job.color}25`} strokeWidth="1" />
          <text x={w - 47} y={job.y + 29} textAnchor="middle" fill={job.color} fontSize="12" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">{job.match}%</text>
          <text x={w - 47} y={job.y + 46} textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Match</text>

          {/* Apply button */}
          <rect x={w - 76} y={job.y + 50} width="56" height="16" rx="8" fill="url(#jGrad)" opacity="0.8" />
          <text x={w - 48} y={job.y + 61} textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">Apply</text>
        </g>
      ))}

      <line x1="12" y1={h - 18} x2={w - 12} y2={h - 18} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="12" y={h - 6} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">AI-matched opportunities • Updated daily</text>
    </svg>
  );
}
