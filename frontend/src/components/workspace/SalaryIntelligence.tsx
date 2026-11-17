"use client";

import React, { useState } from "react";
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TrendingUp, Globe, Sparkles, DollarSign, Target } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

const MOCK_SALARY_HISTORY = [
  { year: "2022", current: 700000, market: 850000, optimized: 850000 },
  { year: "2023", current: 950000, market: 1100000, optimized: 1200000 },
  { year: "2024", current: 1200000, market: 1400000, optimized: 1550000 },
  { year: "2025", current: 1480000, market: 1700000, optimized: 1950000 },
  { year: "2026", current: 1720000, market: 2000000, optimized: 2400000 },
];

const REGIONAL_MARKET = [
  { city: "Bangalore", value: "₹18.2 LPA", comparison: "+23% avg" },
  { city: "Mumbai", value: "₹16.5 LPA", comparison: "+11% avg" },
  { city: "Delhi NCR", value: "₹15.8 LPA", comparison: "+6% avg" },
  { city: "San Francisco (Remote)", value: "$145,000", comparison: "+320% local" },
];

const SKILL_IMPACTS = [
  { skill: "AWS Cloud Governance", value: 180000, active: false },
  { skill: "System Architecture Design", value: 240000, active: false },
  { skill: "Kubernetes & Orchestration", value: 160000, active: false },
  { skill: "GraphQL Integration", value: 90000, active: false },
];

export function SalaryIntelligence() {
  const { resumeData } = useResume();
  const [skillsSelected, setSkillsSelected] = useState<string[]>([]);

  // Calculate dynamic salary based on active skills selection
  const baseSalary = resumeData?.salaryIntelligence?.current || 1480000;
  const currentExpected = resumeData?.salaryIntelligence?.expected || 1800000;

  const toggleSkill = (skill: string) => {
    setSkillsSelected(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const addedValue = skillsSelected.reduce((acc, skill) => {
    const found = SKILL_IMPACTS.find(s => s.skill === skill);
    return acc + (found ? found.value : 0);
  }, 0);

  const formattedBase = (baseSalary / 100000).toFixed(1) + " LPA";
  const formattedExpected = (currentExpected / 100000).toFixed(1) + " LPA";
  const formattedOptimized = ((baseSalary + addedValue) / 100000).toFixed(1) + " LPA";

  const chartData = MOCK_SALARY_HISTORY.map(item => ({
    ...item,
    optimized: item.optimized + (skillsSelected.length > 0 ? addedValue * (parseInt(item.year) - 2021) * 0.25 : 0)
  }));

  return (
    <div className="p-8 max-w-[1720px] mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-1.5 inline-flex items-center gap-1.5 bg-violet-500/10 text-violet-300 border border-violet-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Sample Benchmark Model (Indicative)
          </span>
          <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Salary Intelligence</h1>
          <p className="text-xs text-text-muted">Projections, localized market standards, remote evaluations, and skill boost scenarios.</p>
        </div>
      </div>

      {/* Honest Sample Model Disclaimer */}
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-violet-500/20 bg-violet-500/05 text-[11px] text-violet-200/90">
        <Sparkles size={15} className="shrink-0 text-violet-400" />
        <span>
          <strong className="font-semibold text-white">Sample Benchmark Model:</strong> Percentiles and skill premiums shown are computed benchmark estimates. Actual offers depend on candidate interview tier and company band.
        </span>
      </div>

      {/* Salary Overview cards */}
      <div className="grid sm:grid-cols-3 gap-5">
        <div className="card-glass rounded-2xl p-5 border border-white/[0.05] bg-[#120D2B]/35">
          <span className="text-[10px] text-text-muted font-mono uppercase tracking-wider block mb-1">Current Base</span>
          <h3 className="text-2xl font-display font-black text-white">{formattedBase}</h3>
        </div>
        <div className="card-glass rounded-2xl p-5 border border-white/[0.05] bg-[#120D2B]/35">
          <span className="text-[10px] text-text-muted font-mono uppercase tracking-wider block mb-1">Market Standard</span>
          <h3 className="text-2xl font-display font-black text-sky-400">{formattedExpected}</h3>
        </div>
        <div className="card-glass rounded-2xl p-5 border border-white/[0.05] bg-[#120D2B]/35 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[radial-gradient(circle,rgba(196,72,110,0.1)_0%,transparent_70%)] blur-[20px]" />
          <span className="text-[10px] text-burgundy-light font-mono uppercase tracking-wider block mb-1 flex items-center gap-1">
            <Sparkles size={11} className="animate-pulse" />
            Optimized Value
          </span>
          <h3 className="text-2xl font-display font-black text-burgundy-light">{formattedOptimized}</h3>
        </div>
      </div>

      {/* Trajectory chart and localized breakdown */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Recharts Area Trajectory */}
        <div className="lg:col-span-8 card-glass rounded-3xl p-6 border border-white/[0.05]">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-6 font-mono">Trajectory Projection</h3>
          
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3D66A8" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3D66A8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" tick={{ fill: "#6E6E78", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: "#6E6E78", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              />
              <Tooltip
                contentStyle={{ background: "#120D2B", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, fontSize: 11 }}
                formatter={(val: number) => [`₹${(val / 100000).toFixed(1)} LPA`, ""]}
              />
              <Area type="monotone" dataKey="market" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} fill="none" />
              <Area type="monotone" dataKey="optimized" stroke="#3D66A8" strokeWidth={2.5} fill="url(#salaryGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Localized lists */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="card-glass rounded-2xl p-5 border border-white/[0.05]">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Globe size={14} className="text-sky-400" />
              Regional Market Index
            </h3>
            <div className="space-y-3">
              {REGIONAL_MARKET.map((reg) => (
                <div key={reg.city} className="flex justify-between items-center pb-2 border-b border-white/[0.03] last:border-0 last:pb-0">
                  <div>
                    <span className="text-[11.5px] font-bold text-white">{reg.city}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[11.5px] font-bold text-white leading-none">{reg.value}</p>
                    <span className="text-[9px] text-emerald-400 font-mono mt-0.5 inline-block">{reg.comparison}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Skill impact checklist (What-if scenario) */}
      <div className="card-glass rounded-3xl p-6 border border-white/[0.05]">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
          <Target size={14} className="text-burgundy-light" />
          Skill Optimization Slider Scenario
        </h3>
        <p className="text-xs text-text-muted mb-6">
          Select target technologies below to simulate how adding certification nodes to your Skill DNA alters your optimized LPA value.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {SKILL_IMPACTS.map((node) => {
            const isSelected = skillsSelected.includes(node.skill);
            return (
              <button
                key={node.skill}
                onClick={() => toggleSkill(node.skill)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer bg-transparent ${
                  isSelected
                    ? "border-burgundy-light/45 bg-burgundy/15"
                    : "border-white/[0.04] bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02]"
                }`}
              >
                <p className="text-xs font-bold text-white leading-snug mb-1">{node.skill}</p>
                <p className="text-[10px] text-emerald-400 font-mono font-bold">+₹{(node.value / 100000).toFixed(1)} LPA Boost</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
