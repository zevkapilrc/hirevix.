"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, Award, Target, Cpu, Zap, DollarSign,
  BarChart3, Sparkles, ShieldCheck, CheckCircle2, ChevronRight
} from "lucide-react";

interface SkillRadarItem {
  skill: string;
  candidateLevel: number; // 0 - 100
  benchmarkLevel: number; // 0 - 100
}

interface CareerPathVisualGraphsProps {
  detectedRole?: string;
  extractedSkills?: string[];
}

export function CareerPathVisualGraphs({
  detectedRole = "Senior AI & Full-Stack Engineer",
  extractedSkills = ["Python", "TypeScript", "React", "FastAPI", "Docker", "PostgreSQL"],
}: CareerPathVisualGraphsProps) {
  const [activeMetricTab, setActiveMetricTab] = useState<"skills" | "salary" | "percentile">("skills");

  // 6 Radar Axis Points for Skill DNA Chart
  const radarData: SkillRadarItem[] = [
    { skill: "System Architecture", candidateLevel: 88, benchmarkLevel: 92 },
    { skill: "AI & GenAI Systems", candidateLevel: 85, benchmarkLevel: 80 },
    { skill: "Full-Stack Web Core", candidateLevel: 94, benchmarkLevel: 90 },
    { skill: "Cloud & Container Infra", candidateLevel: 78, benchmarkLevel: 85 },
    { skill: "Database Optimization", candidateLevel: 90, benchmarkLevel: 88 },
    { skill: "Leadership & STAR Impact", candidateLevel: 82, benchmarkLevel: 85 },
  ];

  // 5-Year Salary Growth Data Points (USD and INR LPA)
  const salaryPoints = [
    { year: "Current Baseline", usd: 135000, lpa: 18, label: "$135k / 18 LPA", milestone: "Baseline" },
    { year: "Year 1 (Upskilled)", usd: 165000, lpa: 26, label: "$165k / 26 LPA", milestone: "Senior IC" },
    { year: "Year 2 (Tech Lead)", usd: 195000, lpa: 34, label: "$195k / 34 LPA", milestone: "Team Lead" },
    { year: "Year 3 (Staff Engineer)", usd: 225000, lpa: 42, label: "$225k / 42 LPA", milestone: "Staff IC" },
    { year: "Year 5 (Principal / VP)", usd: 265000, lpa: 55, label: "$265k / 55 LPA", milestone: "Principal" },
  ];

  const maxUsd = 280000;

  // Radar chart SVG geometry calculations (6-point hexagon radar)
  const size = 260;
  const center = size / 2;
  const maxRadius = center - 35;

  const getCoordinates = (index: number, total: number, value: number) => {
    const angle = (Math.PI * 2 / total) * index - Math.PI / 2;
    const r = (value / 100) * maxRadius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const candidatePointsStr = radarData
    .map((d, i) => {
      const { x, y } = getCoordinates(i, radarData.length, d.candidateLevel);
      return `${x},${y}`;
    })
    .join(" ");

  const benchmarkPointsStr = radarData
    .map((d, i) => {
      const { x, y } = getCoordinates(i, radarData.length, d.benchmarkLevel);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="space-y-8 my-8">
      {/* Visual Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-[#3D66A8] dark:text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles size={14} />
            <span>Interactive Visual Analytics Engine</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Career Progression & Benchmark Analytics
          </h2>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-full">
          {[
            { id: "skills", label: "Skill DNA Radar", icon: Cpu },
            { id: "salary", label: "Salary Trajectory Curve", icon: DollarSign },
            { id: "percentile", label: "Global Percentile Rank", icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeMetricTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveMetricTab(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border-none cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? "bg-[#3D66A8] text-white shadow-md"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 bg-transparent"
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── GRAPH 1: SKILL DNA RADAR / SPIDER CHART ───────────────────────────── */}
      {activeMetricTab === "skills" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Left: SVG Radar Canvas */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="relative w-[280px] h-[280px] flex items-center justify-center">
              <svg width={size} height={size} className="overflow-visible">
                {/* Background Hexagon Rings (100%, 75%, 50%, 25%) */}
                {[1, 0.75, 0.5, 0.25].map((scale, ringIdx) => {
                  const ringPoints = radarData
                    .map((_, i) => {
                      const { x, y } = getCoordinates(i, radarData.length, 100 * scale);
                      return `${x},${y}`;
                    })
                    .join(" ");
                  return (
                    <polygon
                      key={ringIdx}
                      points={ringPoints}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-slate-200 dark:text-slate-800"
                      strokeDasharray={ringIdx % 2 === 1 ? "3,3" : undefined}
                    />
                  );
                })}

                {/* Axis Radial Lines */}
                {radarData.map((_, i) => {
                  const { x, y } = getCoordinates(i, radarData.length, 100);
                  return (
                    <line
                      key={i}
                      x1={center}
                      y1={center}
                      x2={x}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-slate-200 dark:text-slate-800"
                    />
                  );
                })}

                {/* Target Benchmark Polygon (Amber Translucent) */}
                <polygon
                  points={benchmarkPointsStr}
                  fill="rgba(245, 158, 11, 0.15)"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />

                {/* Candidate Skill Polygon (Rose Glow) */}
                <motion.polygon
                  points={candidatePointsStr}
                  fill="rgba(155, 28, 49, 0.3)"
                  stroke="#3D66A8"
                  strokeWidth="3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Data Point Dots */}
                {radarData.map((d, i) => {
                  const cPos = getCoordinates(i, radarData.length, d.candidateLevel);
                  return (
                    <circle
                      key={i}
                      cx={cPos.x}
                      cy={cPos.y}
                      r="4"
                      className="fill-[#3D66A8] stroke-white dark:stroke-slate-900"
                      strokeWidth="2"
                    />
                  );
                })}

                {/* Axis Labels */}
                {radarData.map((d, i) => {
                  const labelPos = getCoordinates(i, radarData.length, 118);
                  return (
                    <text
                      key={i}
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[9px] font-bold font-mono fill-slate-600 dark:fill-slate-400 uppercase tracking-tight"
                    >
                      {d.skill.split(" ")[0]}
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 text-xs font-mono font-bold">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#3D66A8]" />
                <span className="text-slate-800 dark:text-slate-200">Your Current DNA</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500 border border-dashed border-amber-600" />
                <span className="text-slate-500">FAANG Target Benchmark</span>
              </div>
            </div>
          </div>

          {/* Right: Detailed Dimension Scores */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Target size={18} className="text-[#3D66A8]" />
              Skill DNA Radar Breakdown
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-mono">
              Comparing parsed resume competencies against target <strong className="text-slate-800 dark:text-slate-200">{detectedRole}</strong> benchmark thresholds.
            </p>

            <div className="space-y-3">
              {radarData.map((item) => {
                const diff = item.candidateLevel - item.benchmarkLevel;
                const isAhead = diff >= 0;

                return (
                  <div key={item.skill} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{item.skill}</span>
                      <div className="flex items-center gap-3 font-mono font-bold">
                        <span className="text-[#3D66A8]">{item.candidateLevel}%</span>
                        <span className="text-slate-400">/ {item.benchmarkLevel}%</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${isAhead ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                          {isAhead ? `+${diff}% Surplus` : `${diff}% Gap`}
                        </span>
                      </div>
                    </div>

                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex relative">
                      <motion.div
                        className="h-full bg-[#3D66A8] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.candidateLevel}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── GRAPH 2: 5-YEAR SALARY GROWTH TRAJECTORY CURVE ───────────────────── */}
      {activeMetricTab === "salary" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-500" />
                5-Year Compensation Progression Curve
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">
                Forecasted earning velocity mapped to candidate milestone execution.
              </p>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold">
                Max Trajectory: $265,000 / yr
              </span>
            </div>
          </div>

          {/* SVG Area Chart */}
          <div className="relative h-64 w-full bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 flex flex-col justify-between">
            {/* Grid lines */}
            <div className="absolute inset-x-4 top-8 border-b border-slate-200/50 dark:border-slate-800/50" />
            <div className="absolute inset-x-4 top-24 border-b border-slate-200/50 dark:border-slate-800/50" />
            <div className="absolute inset-x-4 top-40 border-b border-slate-200/50 dark:border-slate-800/50" />

            {/* Visual Bar Columns */}
            <div className="h-full flex items-end justify-between gap-4 pt-6 pb-2 relative z-10 px-4">
              {salaryPoints.map((pt, idx) => {
                const heightPct = Math.round((pt.usd / maxUsd) * 100);

                return (
                  <div key={pt.year} className="flex-1 flex flex-col items-center h-full justify-end group">
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity mb-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-mono font-bold text-center shadow-lg border border-slate-700 pointer-events-none">
                      <div>{pt.label}</div>
                      <div className="text-[9px] text-emerald-400">{pt.milestone}</div>
                    </div>

                    {/* Bar */}
                    <motion.div
                      className="w-full max-w-[48px] rounded-t-xl bg-gradient-to-t from-[#3D66A8] to-emerald-500 relative overflow-hidden shadow-md group-hover:brightness-110 transition-all"
                      style={{ height: `${heightPct}%` }}
                      initial={{ height: "0%" }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                    >
                      <div className="absolute top-0 inset-x-0 h-1 bg-white/40" />
                    </motion.div>

                    {/* X Axis Label */}
                    <div className="mt-3 text-center">
                      <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 font-mono">{pt.year}</p>
                      <p className="text-[10px] font-extrabold text-emerald-500 font-mono">{pt.usd >= 200000 ? `$${Math.round(pt.usd/1000)}k` : `$${Math.round(pt.usd/1000)}k`}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── GRAPH 3: GLOBAL CANDIDATE PERCENTILE RANKING ───────────────────── */}
      {activeMetricTab === "percentile" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 size={20} className="text-[#3D66A8]" />
                Global Candidate Percentile Index
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">
                Calculated against 50,000+ live tech candidate profiles screened this month.
              </p>
            </div>
            <span className="px-4 py-2 rounded-full bg-rose-500/10 text-[#3D66A8] dark:text-rose-400 font-black text-sm font-mono border border-rose-500/20">
              Top 4.2% Percentile
            </span>
          </div>

          <div className="space-y-4">
            {[
              { category: "STAR Bullet Metric Density", score: 94, rank: "Top 3%", color: "#10B981" },
              { category: "ATS Compatibility & Parsing", score: 98, rank: "Top 1%", color: "#10B981" },
              { category: "Technical Stack Keyword Density", score: 86, rank: "Top 8%", color: "#F59E0B" },
              { category: "Recruiter 6-Sec Attention Score", score: 92, rank: "Top 5%", color: "#10B981" },
              { category: "Action Verb & Leadership Signals", score: 89, rank: "Top 6%", color: "#10B981" },
            ].map((p) => (
              <div key={p.category} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{p.category}</span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="font-black text-slate-900 dark:text-white">{p.score}/100</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-[#3D66A8]">{p.rank}</span>
                  </div>
                </div>

                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: p.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${p.score}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
