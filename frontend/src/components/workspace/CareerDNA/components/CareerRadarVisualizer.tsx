"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Target,
  Sparkles,
  Award,
  ChevronRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface RadarNode {
  path: PersonalizedCareerPath;
  matchScore: number;
  ring: "INNER" | "SECOND" | "THIRD" | "OUTER";
  angle: number; // in degrees
  distancePercent: number; // 0 (center) to 1 (outer edge)
}

interface CareerRadarVisualizerProps {
  paths: PersonalizedCareerPath[];
  activeTargetRole: string;
  onSelectPath: (path: PersonalizedCareerPath) => void;
  onInspectPath: (path: PersonalizedCareerPath) => void;
}

export function CareerRadarVisualizer({
  paths,
  activeTargetRole,
  onSelectPath,
  onInspectPath,
}: CareerRadarVisualizerProps) {
  const [hoveredNode, setHoveredNode] = useState<RadarNode | null>(null);

  // Map paths to concentric radar positions based on match scores
  const radarNodes: RadarNode[] = paths.map((path, idx) => {
    const score = path.matchScore;
    let ring: RadarNode["ring"] = "INNER";
    let distancePercent = 0.28; // Ring 1

    if (score >= 85) {
      ring = "INNER";
      distancePercent = 0.26 + (idx % 2) * 0.04;
    } else if (score >= 75) {
      ring = "SECOND";
      distancePercent = 0.50 + (idx % 2) * 0.05;
    } else if (score >= 65) {
      ring = "THIRD";
      distancePercent = 0.72 + (idx % 2) * 0.04;
    } else {
      ring = "OUTER";
      distancePercent = 0.90;
    }

    // Spread angles evenly across 360 degrees
    const total = Math.max(paths.length, 4);
    const angle = (idx * (360 / total) + 30) % 360;

    return {
      path,
      matchScore: score,
      ring,
      angle,
      distancePercent,
    };
  });

  const svgSize = 580;
  const center = svgSize / 2;
  const maxRadius = center - 45;

  const getCoordinates = (angleDeg: number, distPercent: number) => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180;
    const r = distPercent * maxRadius;
    const x = center + r * Math.cos(angleRad);
    const y = center + r * Math.sin(angleRad);
    return { x, y };
  };

  return (
    <section className="bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_1px_3px_rgba(34,26,28,0.04)] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#28252D] mb-1">
            <Compass size={13} />
            <span>Interactive Proximity Map</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#28252D] tracking-tight m-0">
            Career Direction Opportunity Radar
          </h2>
          <p className="text-xs text-[#7E778B] mt-1 m-0">
            Concentric rings indicate career distance and compatibility relative to your verified profile.
          </p>
        </div>

        {/* Ring Proximity Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#7E778B]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#111827]" />
            <span>Inner: Best-Fit (85%+)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5F4A8B]" />
            <span>2nd: Strong Alt (75-84%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B39A72]" />
            <span>3rd: Adjacent (65-74%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B7280]" />
            <span>Outer: Exploration</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left: SVG Radar Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative bg-[#F7F5F2] rounded-[12px] border border-[#E6E1EC] p-4 sm:p-8 overflow-hidden min-h-[460px]">
          
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="w-full max-w-[500px] h-auto overflow-visible select-none"
          >
            {/* Concentric Radar Rings */}
            {[0.28, 0.52, 0.74, 0.94].map((dist, i) => (
              <circle
                key={i}
                cx={center}
                cy={center}
                r={dist * maxRadius}
                fill="none"
                stroke={i === 0 ? "#111827" : i === 1 ? "#000000" : i === 2 ? "#B39A72" : "#E5E7EB"}
                strokeWidth={i === 0 ? "1.5" : "1"}
                strokeDasharray={i === 3 ? "4 4" : undefined}
                opacity={i === 0 ? 0.35 : i === 1 ? 0.25 : i === 2 ? 0.35 : 0.6}
              />
            ))}

            {/* Radar Crosshair Axes */}
            <line
              x1={center}
              y1={center - maxRadius * 0.95}
              x2={center}
              y2={center + maxRadius * 0.95}
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1={center - maxRadius * 0.95}
              y1={center}
              x2={center + maxRadius * 0.95}
              y2={center}
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray="2 2"
            />

            {/* Center Node: YOU */}
            <g>
              <circle
                cx={center}
                cy={center}
                r={24}
                fill="#111827"
                className="transition-all duration-300"
              />
              <circle
                cx={center}
                cy={center}
                r={32}
                fill="none"
                stroke="#000000"
                strokeWidth="1.5"
                opacity="0.3"
                className="animate-ping"
              />
              <text
                x={center}
                y={center + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="600"
              >
                YOU
              </text>
            </g>

            {/* Render Career Direction Nodes */}
            {radarNodes.map((node, i) => {
              const { x, y } = getCoordinates(node.angle, node.distancePercent);
              const isSelected = node.path.title.toLowerCase() === activeTargetRole.toLowerCase();
              const isHovered = hoveredNode?.path.id === node.path.id;

              const nodeColor =
                node.ring === "INNER"
                  ? "#111827"
                  : node.ring === "SECOND"
                  ? "#000000"
                  : node.ring === "THIRD"
                  ? "#B39A72"
                  : "#6B7280";

              return (
                <g
                  key={node.path.id || i}
                  className="cursor-pointer transition-transform duration-200"
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => {
                    onSelectPath(node.path);
                    onInspectPath(node.path);
                  }}
                >
                  <line
                    x1={center}
                    y1={center}
                    x2={x}
                    y2={y}
                    stroke={nodeColor}
                    strokeWidth={isSelected ? "1.5" : "1"}
                    opacity={isSelected ? 0.6 : 0.2}
                  />

                  {(isSelected || isHovered) && (
                    <circle
                      cx={x}
                      cy={y}
                      r={22}
                      fill={nodeColor}
                      opacity={0.12}
                    />
                  )}

                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 17 : 14}
                    fill="#FFFFFF"
                    stroke={nodeColor}
                    strokeWidth={isSelected ? "2.5" : "1.5"}
                  />

                  <text
                    x={x}
                    y={y + 3.5}
                    textAnchor="middle"
                    fill={nodeColor}
                    fontSize={isSelected ? "9.5" : "8.5"}
                    fontWeight="600"
                  >
                    {node.matchScore}%
                  </text>

                  <text
                    x={x}
                    y={y + (y > center ? 24 : -18)}
                    textAnchor="middle"
                    fill="#111827"
                    fontSize="11"
                    fontWeight={isSelected ? "600" : "400"}
                    className="select-none pointer-events-none"
                  >
                    {node.path.title}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="text-[11px] text-[#7E778B] text-center mt-2 font-medium">
            Select any career node to inspect alignment analysis and required skills.
          </div>
        </div>

        {/* Right: Active Node Detail / Inspection Spotlight */}
        <div className="lg:col-span-5 space-y-5">
          {(() => {
            const activeNodeData =
              hoveredNode ||
              radarNodes.find((n) => n.path.title.toLowerCase() === activeTargetRole.toLowerCase()) ||
              radarNodes[0];

            if (!activeNodeData) return null;
            const p = activeNodeData.path;

            return (
              <div className="p-6 rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_1px_3px_rgba(34,26,28,0.04)] space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#F4F7FC] text-[#28252D] border border-[#E6E1EC] text-[10px] font-medium">
                      {activeNodeData.ring === "INNER" ? "Primary Best Fit" : `${activeNodeData.ring} Proximity`}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-[#28252D] mt-2 m-0 leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#7E778B] mt-1 m-0">
                      Domain: <strong className="text-[#28252D] font-medium">{p.domain}</strong>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-3xl font-serif font-medium text-[#28252D]">{p.matchScore}%</div>
                    <div className="text-[10px] font-medium text-[#7E778B]">Career Fit</div>
                  </div>
                </div>

                <div className="space-y-1.5 p-3.5 rounded-[6px] bg-[#F7F5F2] border border-[#E6E1EC] text-xs">
                  <div className="font-medium text-[#28252D] flex items-center gap-1.5">
                    <Award size={13} className="text-[#28252D]" />
                    <span>Evidence-Backed Fit Rationale:</span>
                  </div>
                  <p className="text-[#7E778B] leading-relaxed m-0 mt-1 text-[11.5px]">
                    {p.whyItMatches[0] || "Strong synergy with your core competencies and verified coursework."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-[6px] bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                    <span className="text-[10px] font-medium text-[#3F6B4A]">Verified Skills:</span>
                    <div className="text-xs font-medium text-[#28252D] truncate">
                      {p.skillsYouHave.slice(0, 3).join(", ")}
                    </div>
                  </div>

                  <div className="p-3 rounded-[6px] bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                    <span className="text-[10px] font-medium text-[#B39A72]">Priority Gap:</span>
                    <div className="text-xs font-medium text-[#28252D] truncate">
                      {p.skillsToDevelop[0]?.name || "Specialized Frameworks"}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onInspectPath(p)}
                    className="flex-1 py-2.5 rounded-[6px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5 shadow-xs border-none cursor-pointer"
                  >
                    <span>Open Career Intelligence</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPath(p)}
                    className="px-3.5 py-2.5 rounded-[6px] bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Target size={13} className="text-[#28252D]" />
                    <span>Set Focus</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>

      </div>
    </section>
  );
}
