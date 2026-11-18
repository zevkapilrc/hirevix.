"use client";
import React from "react";

interface InterviewVisualProps {
  className?: string;
  compact?: boolean;
}

export default function InterviewVisual({ className = "", compact = false }: InterviewVisualProps) {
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
        <linearGradient id="iGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="100%" stopColor="#3D66A8" />
        </linearGradient>
        <linearGradient id="iGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#3D66A8" stopOpacity="0.05" />
        </linearGradient>
        <filter id="iShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="12" floodColor="#000" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Background card */}
      <rect x="0" y="0" width={w} height={h} rx="16" fill="#0E0E12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" filter="url(#iShadow)" />
      <rect x="0" y="0" width={w} height={h} rx="16" fill="url(#iGrad2)" />

      {/* Top chrome */}
      <rect x="0" y="0" width={w} height="36" rx="16" fill="rgba(255,255,255,0.02)" />
      <rect x="0" y="16" width={w} height="20" fill="rgba(255,255,255,0.02)" />
      <line x1="0" y1="36" x2={w} y2="36" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <circle cx="16" cy="18" r="4" fill="#FF5F57" />
      <circle cx="28" cy="18" r="4" fill="#F59E0B" />
      <circle cx="40" cy="18" r="4" fill="#28C840" />

      {/* Two panes */}
      {/* AI Recruiter Pane */}
      <rect x="20" y="52" width={(w - 52) / 2} height="110" rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <rect x="28" y="58" width="60" height="14" rx="4" fill="rgba(196,72,110,0.1)" />
      <text x="32" y="68" fill="#3D66A8" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">AI RECRUITER</text>

      {/* AI Avatar */}
      <circle cx={(w - 52) / 4 + 20} cy="105" r="22" fill="rgba(196,72,110,0.12)" stroke="rgba(196,72,110,0.3)" strokeWidth="1.5" />
      <circle cx={(w - 52) / 4 + 20} cy="105" r="8" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <circle cx={(w - 52) / 4 + 14} cy="101" r="2" fill="rgba(255,255,255,0.4)" />
      <circle cx={(w - 52) / 4 + 26} cy="101" r="2" fill="rgba(255,255,255,0.4)" />
      <path d={`M ${(w - 52) / 4 + 14} 110 Q ${(w - 52) / 4 + 20} 115 ${(w - 52) / 4 + 26} 110`} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      <text x={(w - 52) / 4 + 20} y="138" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">AI Interviewer</text>
      <text x={(w - 52) / 4 + 20} y="148" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">System Design</text>

      {/* Voice waveform (Simulated Preview) */}
      <text x="24" y="166" fill="#6E6E78" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">SIMULATED VOICE WAVEFORM</text>
      <rect x="20" y="170" width={(w - 52) / 2} height="36" rx="8" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      {[3, 8, 4, 10, 5, 12, 6, 9, 4, 11, 3].map((h, i) => (
        <rect key={i} x={24 + i * 12} y={188 - h} width="3" height={h * 2} rx="1.5" fill="url(#iGrad)" opacity={0.6 + 0.4 * (h / 12)} />
      ))}

      {/* Candidate Pane */}
      <rect x={(w - 52) / 2 + 32} y="52" width={(w - 52) / 2} height="110" rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <rect x={(w - 52) / 2 + 40} y="58" width="60" height="14" rx="4" fill="rgba(16,185,129,0.1)" />
      <text x={(w - 52) / 2 + 44} y="68" fill="#10B981" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">CANDIDATE</text>

      {/* Video feed mock */}
      <circle cx={(w - 52) / 2 + 32 + (w - 52) / 4} cy="105" r="22" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
      <rect x={(w - 52) / 2 + 32 + (w - 52) / 4 - 16} y="101" width="12" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x={(w - 52) / 2 + 32 + (w - 52) / 4 - 16} y="106" width="16" height="2" rx="1" fill="rgba(255,255,255,0.1)" />
      <rect x={(w - 52) / 2 + 32 + (w - 52) / 4 - 16} y="111" width="10" height="2" rx="1" fill="rgba(255,255,255,0.08)" />

      <text x={(w - 52) / 2 + 32 + (w - 52) / 4} y="138" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">You</text>
      <rect x={(w - 52) / 2 + 32 + (w - 52) / 4 - 14} y="143" width="28" height="12" rx="4" fill="rgba(34,197,94,0.1)" stroke="rgba(34,197,94,0.2)" strokeWidth="1" />
      <text x={(w - 52) / 2 + 32 + (w - 52) / 4} y="152" textAnchor="middle" fill="#22C55E" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">LIVE</text>

      {/* Bottom metrics */}
      <line x1="20" y1="214" x2={w - 20} y2="214" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

      <text x="20" y="234" fill="#6E6E78" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">REAL-TIME METRICS</text>

      {/* Eye contact */}
      <rect x="20" y="244" width={(w - 64) / 3} height="50" rx="8" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x={20 + (w - 64) / 6} y="258" textAnchor="middle" fill="#3D66A8" fontSize="18" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">92%</text>
      <text x={20 + (w - 64) / 6} y="272" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Eye Contact</text>

      {/* Speaking speed */}
      <rect x={32 + (w - 64) / 3} y="244" width={(w - 64) / 3} height="50" rx="8" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x={32 + (w - 64) / 3 + (w - 64) / 6} y="258" textAnchor="middle" fill="#8B5CF6" fontSize="18" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">130</text>
      <text x={32 + (w - 64) / 3 + (w - 64) / 6} y="272" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">WPM</text>

      {/* Filler words */}
      <rect x={44 + 2 * (w - 64) / 3} y="244" width={(w - 64) / 3} height="50" rx="8" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x={44 + 2 * (w - 64) / 3 + (w - 64) / 6} y="258" textAnchor="middle" fill="#F59E0B" fontSize="18" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">2</text>
      <text x={44 + 2 * (w - 64) / 3 + (w - 64) / 6} y="272" textAnchor="middle" fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Fillers</text>

      <line x1="20" y1={h - 24} x2={w - 20} y2={h - 24} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="20" y={h - 10} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Voice Interview Simulation • Real-Time AI Streaming</text>
    </svg>
  );
}
