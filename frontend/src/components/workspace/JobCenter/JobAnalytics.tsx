"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, CartesianGrid, Cell
} from "recharts";
import { TrendingUp, Target, Zap, BarChart3, ArrowUpRight } from "lucide-react";

const funnelData = [
  { stage: "Applied", count: 24, pct: 100, color: "#818CF8" },
  { stage: "Viewed",  count: 18, pct: 75,  color: "#38BDF8" },
  { stage: "Screened",count: 9,  pct: 37,  color: "#FBBF24" },
  { stage: "Interview",count: 5, pct: 21,  color: "#34D399" },
  { stage: "Offer",   count: 2,  pct: 8,   color: "#F472B6" },
];

const weeklyData = [
  { week: "Wk 1", applied: 3, responses: 1, interviews: 0 },
  { week: "Wk 2", applied: 5, responses: 3, interviews: 1 },
  { week: "Wk 3", applied: 8, responses: 4, interviews: 2 },
  { week: "Wk 4", applied: 8, responses: 10, interviews: 2 },
];

const salaryData = [
  { role: "Frontend Dev", avg: 120 },
  { role: "Full Stack", avg: 145 },
  { role: "Backend", avg: 135 },
  { role: "AI/ML", avg: 200 },
  { role: "DevOps", avg: 130 },
];

const CUSTOM_TOOLTIP_STYLE = {
  background: "#0C0C14",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 10,
  fontSize: 11,
  color: "#fff",
};

export function JobAnalytics() {
  const stats = [
    { label: "Applications",    value: "24",  change: "+8",  icon: Target,    color: "#818CF8" },
    { label: "Active Applications", value: "14", change: "+3", icon: BarChart3, color: "#34D399" },
    { label: "Interview Rate",  value: "21%", change: "+4%",  icon: TrendingUp,color: "#FBBF24" },
    { label: "Avg Match Score", value: "84%", change: "+3%",  icon: Zap,       color: "#3D66A8" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                >
                  <Icon size={14} style={{ color: s.color }} />
                </div>
                <div className="flex items-center gap-0.5 text-[10px] font-bold text-emerald-400">
                  <ArrowUpRight size={10} />
                  {s.change}
                </div>
              </div>
              <div className="text-[24px] font-black text-white leading-none">{s.value}</div>
              <div className="text-[10px] text-white/35 mt-1 font-medium">{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Application Funnel */}
        <div className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-5">
          <h3 className="text-[12px] font-bold text-white/70 mb-4 uppercase tracking-wider">Application Funnel</h3>
          <div className="space-y-2.5">
            {funnelData.map((item, i) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] text-white/50 font-medium">{item.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-white/70">{item.count}</span>
                    <span className="text-[9px] text-white/30">{item.pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly trend */}
        <div className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-5">
          <h3 className="text-[12px] font-bold text-white/70 mb-4 uppercase tracking-wider">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="appliedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818CF8" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#818CF8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="responseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34D399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="week" tick={{ fontSize: 9, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} cursor={{ stroke: "rgba(255,255,255,0.05)" }} />
              <Area type="monotone" dataKey="applied" stroke="#818CF8" strokeWidth={2} fill="url(#appliedGrad)" name="Applied" />
              <Area type="monotone" dataKey="responses" stroke="#34D399" strokeWidth={2} fill="url(#responseGrad)" name="Responses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Salary by role */}
      <div className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-5">
        <h3 className="text-[12px] font-bold text-white/70 mb-4 uppercase tracking-wider">Avg Salary by Target Role ($k)</h3>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={salaryData} barSize={32}>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis dataKey="role" tick={{ fontSize: 9, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} domain={[0, 250]} />
            <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.02)" }} />
            <Bar dataKey="avg" radius={[6, 6, 0, 0]}>
              {salaryData.map((_, i) => (
                <Cell key={i} fill={["#818CF8","#38BDF8","#34D399","#FBBF24","#F472B6"][i]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
