"use client";

import React, { useState, useMemo } from "react";
import {
  ArrowRight,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Sparkles,
  Zap,
  CheckCircle2,
  PieChart,
  BarChart3,
  Layers,
  Info,
} from "lucide-react";
import {
  RESUME_HEALTH_DIMENSIONS,
  TOP_OPPORTUNITY_DATA,
  HealthDimension,
} from "../../data/mockReportData";

interface ResumeHealthSectionProps {
  onReviewTopBullets: () => void;
}

export function ResumeHealthSection({ onReviewTopBullets }: ResumeHealthSectionProps) {
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);
  const [showOpportunityWhy, setShowOpportunityWhy] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 5-Axis Spider Radar Chart Mathematical Setup
  const centerX = 160;
  const centerY = 160;
  const radius = 100;
  const numAxes = RESUME_HEALTH_DIMENSIONS.length;

  // Compute coordinates for concentric polygons (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getCoordinates = (index: number, valueFactor: number) => {
    // Start from top (-PI / 2) and distribute evenly
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / numAxes;
    const x = centerX + radius * valueFactor * Math.cos(angle);
    const y = centerY + radius * valueFactor * Math.sin(angle);
    return { x, y, angle };
  };

  // Candidate polygon points
  const candidatePolygonPoints = useMemo(() => {
    return RESUME_HEALTH_DIMENSIONS.map((dim, idx) => {
      const factor = Math.min(Math.max(dim.score / 100, 0.1), 1.0);
      const { x, y } = getCoordinates(idx, factor);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  }, []);

  // Benchmark polygon points (calibrated at 95% target)
  const benchmarkPolygonPoints = useMemo(() => {
    return RESUME_HEALTH_DIMENSIONS.map((_, idx) => {
      const { x, y } = getCoordinates(idx, 0.95);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  }, []);

  return (
    <section id="overview" className="scroll-mt-28 py-8 space-y-8">
      {/* Resume Health Overview Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
              Section 00
            </span>
            <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">
              Executive Resume Health & Radar Spider
            </h2>
            <p className="text-xs text-[#6B6585] font-medium">
              Five-dimensional holistic evaluation calibrated against 500,000+ hired Tier-1 profiles
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#6B6585] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
            <span>Interactive 5-Axis Spider Radar</span>
          </div>
        </div>

        {/* Radar & Dimension Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left: Interactive 5-Axis SVG Radar Spider Chart */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                <PieChart className="w-4 h-4 text-[#6941F5]" />
                5-Axis Calibration Matrix
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                Calibrated vs Top 5% Hired
              </span>
            </div>

            {/* SVG Visualizer Canvas */}
            <div className="relative w-full aspect-square max-w-[320px] mx-auto py-2 flex items-center justify-center">
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full overflow-visible select-none drop-shadow-xs"
              >
                <defs>
                  {/* Candidate Polygon Gradient */}
                  <linearGradient id="candidateGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6941F5" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#5B3FD9" stopOpacity="0.10" />
                  </linearGradient>

                  {/* Benchmark Polygon Gradient */}
                  <radialGradient id="benchmarkGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
                  </radialGradient>
                </defs>

                {/* Concentric Web Grid Levels */}
                {gridLevels.map((lvl, lIdx) => {
                  const pts = RESUME_HEALTH_DIMENSIONS.map((_, idx) => {
                    const { x, y } = getCoordinates(idx, lvl);
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                  }).join(" ");

                  return (
                    <polygon
                      key={lIdx}
                      points={pts}
                      fill="none"
                      stroke="#E7E3F5"
                      strokeWidth={lIdx === 4 ? "1.5" : "1"}
                      strokeDasharray={lIdx === 4 ? "none" : "2,2"}
                    />
                  );
                })}

                {/* Radial Spokes from Center */}
                {RESUME_HEALTH_DIMENSIONS.map((dim, idx) => {
                  const { x, y } = getCoordinates(idx, 1.0);
                  const isHovered = hoveredIndex === idx;

                  return (
                    <g key={dim.id}>
                      <line
                        x1={centerX}
                        y1={centerY}
                        x2={x}
                        y2={y}
                        stroke={isHovered ? "#6941F5" : "#E7E3F5"}
                        strokeWidth={isHovered ? "2" : "1"}
                        className="transition-colors duration-200"
                      />
                    </g>
                  );
                })}

                {/* 95% Calibrated Target Polygon (Green Dashed) */}
                <polygon
                  points={benchmarkPolygonPoints}
                  fill="url(#benchmarkGradient)"
                  stroke="#10B981"
                  strokeWidth="1.5"
                  strokeDasharray="4,3"
                  className="opacity-70"
                />

                {/* Candidate Actual Score Polygon (Rich Burgundy Solid) */}
                <polygon
                  points={candidatePolygonPoints}
                  fill="url(#candidateGradient)"
                  stroke="#6941F5"
                  strokeWidth="2.5"
                  className="transition-all duration-300 filter drop-shadow-sm"
                />

                {/* Vertex Dots & Interactivity */}
                {RESUME_HEALTH_DIMENSIONS.map((dim, idx) => {
                  const factor = Math.min(Math.max(dim.score / 100, 0.1), 1.0);
                  const { x, y } = getCoordinates(idx, factor);
                  const isHovered = hoveredIndex === idx;

                  return (
                    <g
                      key={`dot-${dim.id}`}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setSelectedDimension(dim.id)}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isHovered ? 7 : 5}
                        fill="#FFFFFF"
                        stroke="#6941F5"
                        strokeWidth={isHovered ? 3 : 2}
                        className="transition-all duration-200"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={isHovered ? 3 : 2}
                        fill="#6941F5"
                      />
                    </g>
                  );
                })}

                {/* Label Badges around Polygon Vertices */}
                {RESUME_HEALTH_DIMENSIONS.map((dim, idx) => {
                  const { x, y } = getCoordinates(idx, 1.25);
                  const isHovered = hoveredIndex === idx;

                  // Text positioning adjustments based on angle
                  let textAnchor: "start" | "middle" | "end" = "middle";
                  if (x < centerX - 20) textAnchor = "end";
                  else if (x > centerX + 20) textAnchor = "start";

                  return (
                    <text
                      key={`lbl-${dim.id}`}
                      x={x}
                      y={y + 4}
                      textAnchor={textAnchor}
                      className={`text-[9.5px] font-bold transition-all cursor-pointer ${
                        isHovered ? "fill-[#6941F5] font-black scale-105" : "fill-[#6B6585] font-semibold"
                      }`}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setSelectedDimension(dim.id)}
                    >
                      {dim.name.split(" ")[0]} ({dim.score}%)
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Radar Legend & Active Inspector */}
            <div className="w-full pt-3 border-t border-slate-200 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6941F5]" />
                  <span className="font-semibold text-navy-900">Your Resume</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 border-t-2 border-dashed border-emerald-500" />
                  <span className="font-semibold text-emerald-700">Target Benchmark (95%)</span>
                </div>
              </div>

              {hoveredIndex !== null && (
                <span className="text-[10px] font-bold text-[#6941F5] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#DBEAFE]">
                  {RESUME_HEALTH_DIMENSIONS[hoveredIndex].name}: {RESUME_HEALTH_DIMENSIONS[hoveredIndex].score}%
                </span>
              )}
            </div>
          </div>

          {/* Right: 5 Expandable Dimension Benchmark Rows */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-100 shadow-2xs overflow-hidden flex flex-col justify-between">
            {RESUME_HEALTH_DIMENSIONS.map((dim: HealthDimension, idx: number) => {
              const isExpanded = selectedDimension === dim.id;
              const isHigh = dim.score >= 88;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={dim.id}
                  className={`transition-colors ${isHovered ? "bg-rose-50/40" : ""}`}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <button
                    onClick={() => setSelectedDimension(isExpanded ? null : dim.id)}
                    className="w-full text-left p-4 sm:p-4.5 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <div className="w-36 sm:w-48 shrink-0">
                      <div className="text-xs font-black text-slate-900">{dim.name}</div>
                      <div className="text-[10.5px] font-medium text-slate-400 mt-0.5 truncate">{dim.benchmark}</div>
                    </div>

                    {/* Horizontal Animated Visual Bar */}
                    <div className="flex-1 max-w-xs hidden sm:flex items-center gap-2.5">
                      <div className="h-2 flex-1 rounded-full bg-[#FAF8FF] border border-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            isHigh
                              ? "bg-[#10B981]"
                              : "bg-[#0D9488]"
                          }`}
                          style={{ width: `${dim.score}%` }}
                        />
                      </div>
                    </div>

                    {/* Score & chevron */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                          isHigh
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-teal-50 text-teal-800 border border-teal-200"
                        }`}
                      >
                        {dim.score}%
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#6B6585]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#6B6585]" />
                      )}
                    </div>
                  </button>

                  {/* Inline explanation */}
                  {isExpanded && (
                    <div className="px-5 pb-4 pt-1 bg-[#FAF8FF] text-xs text-[#6B6585] space-y-2 border-t border-slate-200 animate-fade-in">
                      <p className="leading-relaxed font-medium">{dim.description}</p>
                      <div className="inline-flex items-center gap-1.5 text-[11px] text-[#6941F5] font-bold bg-[#FAF8FF] px-2.5 py-1 rounded-md border border-[#DBEAFE]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Calibration Target: {dim.benchmark}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Top Opportunity Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#6941F5]" />
            Your Single Biggest Opportunity
          </span>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-full border border-emerald-300 shadow-2xs">
            +{TOP_OPPORTUNITY_DATA.potentialGain} points potential
          </span>
        </div>

        <h3 className="text-sm sm:text-base font-bold text-navy-900">
          {TOP_OPPORTUNITY_DATA.title}
        </h3>

        <p className="text-xs text-[#6B6585] leading-relaxed font-medium">
          {TOP_OPPORTUNITY_DATA.foundSummary}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={onReviewTopBullets}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6941F5] hover:bg-[#5B3FD9] text-white rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Review & Fix 3 Bullets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setShowOpportunityWhy(!showOpportunityWhy)}
            className="text-xs font-bold text-[#6B6585] hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-[#FAF8FF] transition-colors cursor-pointer"
          >
            Why does this matter?
          </button>
        </div>

        {showOpportunityWhy && (
          <div className="p-3.5 bg-[#FAF8FF] rounded-xl border border-slate-200 text-xs text-navy-900 flex items-start gap-2.5 mt-2 leading-relaxed shadow-2xs animate-fade-in">
            <AlertCircle className="w-4 h-4 text-[#6941F5] shrink-0 mt-0.5" />
            <span className="font-medium">{TOP_OPPORTUNITY_DATA.whyItMatters}</span>
          </div>
        )}
      </div>
    </section>
  );
}
