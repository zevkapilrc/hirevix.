"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Star, Award, Zap, Shield, TrendingUp, Sparkles } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

const DIMENSIONS = [
  { key: "problemSolving", label: "Problem Solving", value: 92, desc: "Structured analytical thinking, root-cause diagnostics, and creative problem resolution." },
  { key: "leadership", label: "Leadership", value: 65, desc: "Team mentoring, project stewardship, and collaborative decision governance." },
  { key: "innovation", label: "Innovation", value: 84, desc: "Creative solution paradigms, research integration, and novel workflow design." },
  { key: "communication", label: "Communication", value: 81, desc: "Executive presentation, technical/domain clarity, and stakeholder alignment." },
  { key: "criticalThinking", label: "Critical Thinking", value: 88, desc: "Risk validation, strategic tradeoff evaluation, and evidence-based analysis." },
  { key: "learningAbility", label: "Learning Ability", value: 90, desc: "Rapid domain adoption, methodology mapping, and skill gap agility." },
  { key: "teamwork", label: "Teamwork", value: 78, desc: "Cross-functional collaboration, peer alignment, and collective goal execution." },
  { key: "execution", label: "Execution", value: 92, desc: "Delivery velocity, quality assurance, and high-fidelity project completion." },
  { key: "ownership", label: "Ownership", value: 85, desc: "End-to-end initiative management, accountability, and operational excellence." },
];

function polarToCartesian(cx: number, cy: number, r: number, angleRad: number) {
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

export function SkillDNAWorkspace() {
  const { resumeData } = useResume();
  const [selectedDim, setSelectedDim] = useState<string>("problemSolving");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  // Merge context data if available
  const skillDNA = resumeData?.skillDNA || {};
  const data = DIMENSIONS.map(dim => ({
    ...dim,
    value: (skillDNA as any)[dim.key] || dim.value
  }));

  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.4;
  const n = data.length;

  const angles = data.map((_, i) => -Math.PI / 2 + (2 * Math.PI * i) / n);

  // Outer labels positions
  const labelPositions = angles.map((a, i) => polarToCartesian(cx, cy, maxR + 25, a));

  // Grid polygons
  const gridLevels = [0.33, 0.66, 1.0];
  const gridPolygons = gridLevels.map(lvl =>
    angles.map(a => polarToCartesian(cx, cy, maxR * lvl, a))
  );

  // Actual data path
  const dataPoints = angles.map((a, i) =>
    polarToCartesian(cx, cy, maxR * (animated ? data[i].value / 100 : 0), a)
  );
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";

  const activeInfo = data.find(d => d.key === selectedDim) || data[0];

  return (
    <div className="p-8 max-w-[1720px] mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Competency Radar</span>
          <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Skill DNA Dashboard</h1>
          <p className="text-xs text-text-muted">9-dimensional leadership, problem-solving, and implementation matrix.</p>
        </div>
        <div className="px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-burgundy-light animate-pulse" />
          <span className="text-[11px] font-bold text-white uppercase font-mono tracking-wider">Helix Brain Synced</span>
        </div>
      </div>

      {/* Main DNA Panel Layout */}
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Radar Graphic Column */}
        <div className="lg:col-span-6 card-glass rounded-3xl p-8 border border-white/[0.05] flex flex-col items-center justify-center relative overflow-hidden bg-white/[0.01]">
          {/* Animated DNA background elements */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <path d="M 50 0 Q 75 100 50 200 T 50 400" fill="none" stroke="white" strokeWidth="3" />
              <path d="M 150 0 Q 125 100 150 200 T 150 400" fill="none" stroke="white" strokeWidth="3" />
            </svg>
          </div>

          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-6 self-start">Interactive Skill Matrix</h3>

          {/* SVG Radar */}
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="relative z-10">
            {/* Grid Rings */}
            {gridPolygons.map((pts, gi) => (
              <polygon
                key={gi}
                points={pts.map(p => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1.5"
              />
            ))}
            
            {/* Axis Lines */}
            {angles.map((a, i) => {
              const outer = polarToCartesian(cx, cy, maxR, a);
              return (
                <line
                  key={i}
                  x1={cx} y1={cy} x2={outer.x} y2={outer.y}
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              );
            })}

            {/* Data Area Polygon */}
            <motion.path
              d={dataPath}
              fill="rgba(196,72,110,0.14)"
              stroke="#5F4A8B"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Vertices Dots */}
            {dataPoints.map((pt, i) => {
              const item = data[i];
              const isSelected = selectedDim === item.key;
              return (
                <g key={item.key} className="cursor-pointer" onClick={() => setSelectedDim(item.key)}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6 : 4}
                    fill={isSelected ? "#5F4A8B" : "#ffffff"}
                    className="transition-all hover:r-6"
                  />
                </g>
              );
            })}

            {/* Outside Text Labels */}
            {labelPositions.map((p, i) => {
              const item = data[i];
              const isSelected = selectedDim === item.key;
              // offset adjustment
              let textAnchor = "middle";
              if (p.x < cx - 15) textAnchor = "end";
              else if (p.x > cx + 15) textAnchor = "start";

              return (
                <text
                  key={item.key}
                  x={p.x}
                  y={p.y + 4}
                  fill={isSelected ? "#5F4A8B" : "#8E8E93"}
                  fontSize="8.5"
                  fontWeight={isSelected ? "900" : "500"}
                  textAnchor={textAnchor}
                  className="font-mono uppercase tracking-wider cursor-pointer transition-colors hover:fill-white"
                  onClick={() => setSelectedDim(item.key)}
                >
                  {item.label.split(" ")[0]}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Dimension metrics & details list */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Detail card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeInfo.key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="card-glass rounded-3xl p-6 border border-white/[0.05]"
              style={{ background: "rgba(12,12,17,0.4)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-black text-lg text-white">{activeInfo.label}</h3>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-display font-black text-burgundy-light">{activeInfo.value}</span>
                  <span className="text-[10px] text-text-muted">/100</span>
                </div>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed mb-6">
                {activeInfo.desc}
              </p>

              {/* Progress bars / recommendations details */}
              <div className="space-y-4 pt-5 border-t border-white/[0.04]">
                <div>
                  <div className="flex justify-between text-[10px] text-text-muted mb-1 uppercase font-mono">
                    <span>Performance index</span>
                    <span className="text-white">{activeInfo.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.03] border border-white/[0.05] overflow-hidden">
                    <div className="h-full bg-burgundy-light rounded-full" style={{ width: `${activeInfo.value}%` }} />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.03] flex items-start gap-2.5">
                  <Sparkles size={14} className="text-burgundy-light mt-0.5 shrink-0" />
                  <div>
                    <span className="text-[11px] font-bold text-white">Helix Development Action</span>
                    <p className="text-[10.5px] text-text-muted leading-relaxed mt-1">
                      {activeInfo.value < 75 
                        ? `Focus on mentoring and scaling. Try leading team designs or documenting component architecture patterns in your experience matrices.`
                        : `Excellent capacity demonstrated. Quantify technical complexity outcomes further in resume updates to emphasize leadership authority.`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quick grid selector list */}
          <div className="grid grid-cols-3 gap-2.5">
            {data.map((dim) => {
              const isSelected = selectedDim === dim.key;
              return (
                <button
                  key={dim.key}
                  onClick={() => setSelectedDim(dim.key)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer bg-transparent ${
                    isSelected
                      ? "border-burgundy-light/45 bg-burgundy/15 text-white"
                      : "border-white/[0.04] bg-white/[0.01] text-text-muted hover:text-white hover:bg-white/[0.03]"
                  }`}
                >
                  <p className="text-[9px] uppercase font-mono tracking-wider truncate mb-1">{dim.label}</p>
                  <p className="text-[13px] font-display font-black leading-none">{dim.value}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
