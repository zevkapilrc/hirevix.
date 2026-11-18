"use client";
import React from "react";

interface PricingVisualProps {
  className?: string;
}

export default function PricingVisual({ className = "" }: PricingVisualProps) {
  const w = 520;
  const h = 240;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={{ width: "100%", maxWidth: w, height: "auto" }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="pGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#102844" />
          <stop offset="100%" stopColor="#3D66A8" />
        </linearGradient>
        <linearGradient id="pGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C9A96E" />
          <stop offset="100%" stopColor="#D4BA85" />
        </linearGradient>
        <filter id="pGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect x="0" y="0" width={w} height={h} rx="20" fill="rgba(14,14,18,0.6)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

      {/* Three tier cards */}
      {[
        { x: 12, w: 152, label: "Free", price: "$0", accent: "#6E6E78", items: 4 },
        { x: 180, w: 160, label: "Pro", price: "$49", accent: "#3D66A8", items: 6, featured: true },
        { x: 356, w: 152, label: "Premium", price: "$99", accent: "#C9A96E", items: 8 },
      ].map((tier, i) => (
        <g key={i}>
          <rect x={tier.x} y="30" width={tier.w} height={h - 52} rx="12" fill="rgba(255,255,255,0.01)" stroke={tier.featured ? "rgba(196,72,110,0.3)" : "rgba(255,255,255,0.04)"} strokeWidth="1" />
          {tier.featured && (
            <>
              <rect x={tier.x} y="30" width={tier.w} height={h - 52} rx="12" fill="url(#pGrad)" opacity="0.04" />
              <rect x={tier.x - 1} y="29" width={tier.w + 2} height="16" rx="8" fill="url(#pGrad)" opacity="0.9" />
              <text x={tier.x + tier.w / 2} y="40" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">MOST POPULAR</text>
            </>
          )}
          <text x={tier.x + tier.w / 2} y={tier.featured ? 62 : 56} textAnchor="middle" fill="white" fontSize="13" fontWeight="bold" fontFamily="Manrope">{tier.label}</text>
          <text x={tier.x + tier.w / 2} y={tier.featured ? 82 : 76} textAnchor="middle" fill={tier.accent} fontSize="18" fontWeight="black" fontFamily="var(--font-general-sans), sans-serif">{tier.price}</text>
          {tier.price !== "$0" && <text x={tier.x + tier.w / 2} y={tier.featured ? 94 : 88} textAnchor="middle" fill="#6E6E78" fontSize="7" fontFamily="var(--font-general-sans), sans-serif">per month</text>}

          {/* Feature dots */}
          {Array.from({ length: tier.items }).map((_, j) => (
            <circle key={j} cx={tier.x + 20} cy={110 + j * 14} r="3" fill={tier.accent} opacity="0.5" />
          ))}
          {Array.from({ length: tier.items }).map((_, j) => (
            <text key={j} x={tier.x + 30} y={113 + j * 14} fill="#B8B8BF" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">Feature {j + 1}</text>
          ))}

          {/* CTA button */}
          <rect x={tier.x + 16} y={h - 48} width={tier.w - 32} height="24" rx="12" fill={tier.featured ? "url(#pGrad)" : "rgba(255,255,255,0.04)"} stroke={tier.featured ? "none" : "rgba(255,255,255,0.06)"} strokeWidth="1" />
          <text x={tier.x + tier.w / 2} y={h - 33} textAnchor="middle" fill="white" fontSize="7" fontWeight="bold" fontFamily="var(--font-general-sans), sans-serif">
            {tier.featured ? "Upgrade" : tier.label === "Free" ? "Get Started" : "Subscribe"}
          </text>
        </g>
      ))}

      {/* Bottom */}
      <line x1="12" y1={h - 18} x2={w - 12} y2={h - 18} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
      <text x="12" y={h - 6} fill="#6E6E78" fontSize="6" fontFamily="var(--font-general-sans), sans-serif">All plans include 7-day free trial • Cancel anytime</text>
    </svg>
  );
}
