"use client";

import React from "react";
import {
  CheckCircle2,
  XCircle,
  TrendingUp,
  FileText,
  AlertCircle,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface OverviewTabProps {
  strengths: { title: string; evidence: string }[];
  weaknesses: { title: string; evidence: string }[];
  scoreBreakdown: { category: string; score: number; benchmark: number }[];
  scoreTrend: { version: string; score: number }[];
  aiSummary: string;
}

/**
 * OverviewTab — Resume Analysis Diagnostic Dashboard (Spec §49)
 * Executive audit summary, verified strengths vs gaps, radar benchmarks, and progression trend.
 */
export function OverviewTab({
  strengths,
  weaknesses,
  scoreBreakdown,
  scoreTrend,
  aiSummary,
}: OverviewTabProps) {
  return (
    <div className="space-y-6 sm:space-y-8" role="tabpanel" id="tabpanel-overview">
      {/* Executive Summary */}
      <div className="p-5 sm:p-6 rounded-[var(--radius-card)] bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-xs">
        <div className="flex items-start gap-4">
          <div className="w-9 h-9 rounded-[var(--radius-btn)] bg-[var(--hx-primary)] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
            <FileText size={17} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[var(--hx-text)] m-0 mb-1.5 tracking-tight">
              Executive Audit Summary
            </h3>
            <p className="text-sm text-[var(--hx-text-2)] leading-relaxed m-0 font-normal">
              {aiSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Strengths vs Identified Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="p-5 sm:p-6 rounded-[var(--radius-card)] bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-xs">
          <h3 className="text-sm font-bold text-[var(--hx-success)] m-0 mb-4 flex items-center gap-2 tracking-tight">
            <CheckCircle2 size={16} />
            Verified Strengths
          </h3>
          <div className="space-y-3.5">
            {strengths.map((s, i) => (
              <div key={i} className="group">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--hx-success-bg)] text-[var(--hx-success)] flex items-center justify-center shrink-0 mt-0.5 border border-[var(--hx-success)]/20">
                    <CheckCircle2 size={12} />
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-[var(--hx-text)]">{s.title}</span>
                    <p className="text-[11px] text-[var(--hx-text-2)] mt-1 m-0 leading-relaxed font-mono bg-[var(--hx-bg-alt)] border border-[var(--hx-border-light)] rounded px-2 py-0.5 inline-block">
                      {s.evidence}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weaknesses / Gaps */}
        <div className="p-5 sm:p-6 rounded-[var(--radius-card)] bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-xs">
          <h3 className="text-sm font-bold text-[var(--hx-error)] m-0 mb-4 flex items-center gap-2 tracking-tight">
            <XCircle size={16} />
            Identified Remediation Points
          </h3>
          <div className="space-y-3.5">
            {weaknesses.map((w, i) => (
              <div key={i} className="group">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--hx-error-bg)] text-[var(--hx-error)] flex items-center justify-center shrink-0 mt-0.5 border border-[var(--hx-error)]/20">
                    <XCircle size={12} />
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-[var(--hx-text)]">{w.title}</span>
                    <p className="text-[11px] text-[var(--hx-text-2)] mt-1 m-0 leading-relaxed font-mono bg-[var(--hx-bg-alt)] border border-[var(--hx-border-light)] rounded px-2 py-0.5 inline-block">
                      {w.evidence}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart: Score Breakdown vs Benchmark */}
        <div className="p-5 sm:p-6 rounded-[var(--radius-card)] bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-xs">
          <h3 className="text-sm font-bold text-[var(--hx-text)] m-0 mb-4 tracking-tight">
            Score Breakdown vs Role Benchmark
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={scoreBreakdown}>
                <PolarGrid stroke="#E7DED8" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: "#6D6763", fontSize: 11, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: "#6B6585", fontSize: 10 }}
                />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#6941F5"
                  fill="#6941F5"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Radar
                  name="Benchmark"
                  dataKey="benchmark"
                  stroke="#16A34A"
                  fill="#16A34A"
                  fillOpacity={0.06}
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E7DED8",
                    borderRadius: "10px",
                    fontSize: "12px",
                    fontWeight: 600,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-2 text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#6941F5] rounded" />
              <span className="text-[var(--hx-text-2)] font-medium">Your Score</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#16A34A] rounded" style={{ borderTop: "1px dashed #16A34A" }} />
              <span className="text-[var(--hx-text-2)] font-medium">Role Benchmark</span>
            </span>
          </div>
        </div>

        {/* Line Chart: Score Trend across versions */}
        <div className="p-5 sm:p-6 rounded-[var(--radius-card)] bg-[var(--hx-card)] border border-[var(--hx-border)] shadow-xs">
          <h3 className="text-sm font-bold text-[var(--hx-text)] m-0 mb-4 flex items-center gap-2 tracking-tight">
            <TrendingUp size={16} className="text-[var(--hx-success)]" />
            Score Trend Across Iterations
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreTrend} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#FAF8FF" />
                <XAxis
                  dataKey="version"
                  tick={{ fill: "#6D6763", fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: "#E7DED8" }}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#6B6585", fontSize: 11 }}
                  axisLine={{ stroke: "#E7DED8" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E7DED8",
                    borderRadius: "10px",
                    fontSize: "12px",
                    fontWeight: 600,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#6941F5"
                  strokeWidth={2.5}
                  dot={{ fill: "#6941F5", r: 5, strokeWidth: 2, stroke: "#FFFFFF" }}
                  activeDot={{ r: 7, fill: "#6941F5", stroke: "#FFFFFF", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
