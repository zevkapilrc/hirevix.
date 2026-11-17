"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet, TrendingUp, MapPin, Zap, ArrowUpRight,
  Building2, Globe, Target, Info, ChevronDown,
  BarChart3, Star, Sparkles, Download
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar, CartesianGrid
} from "recharts";

const PROJECTION_DATA = [
  { year: "Now",   base: 95,  optimized: 108 },
  { year: "2026",  base: 108, optimized: 128 },
  { year: "2027",  base: 118, optimized: 148 },
  { year: "2028",  base: 132, optimized: 168 },
  { year: "2029",  base: 148, optimized: 192 },
  { year: "2030",  base: 165, optimized: 220 },
];

const SKILL_PREMIUM = [
  { skill: "System Design",    premium: 28, color: "#B39A72" },
  { skill: "ML / AI",          premium: 35, color: "#8B5CF6" },
  { skill: "Cloud (AWS/GCP)",  premium: 22, color: "#0EA5E9" },
  { skill: "Leadership",       premium: 40, color: "#10B981" },
  { skill: "TypeScript",       premium: 12, color: "#F59E0B" },
  { skill: "Kubernetes",       premium: 18, color: "#EC4899" },
];

const LOCATION_DATA = [
  { city: "San Francisco, CA", multiplier: 1.45, salary: 165 },
  { city: "New York, NY",      multiplier: 1.35, salary: 153 },
  { city: "Seattle, WA",       multiplier: 1.28, salary: 145 },
  { city: "Austin, TX",        multiplier: 1.10, salary: 125 },
  { city: "Remote (US)",       multiplier: 1.15, salary: 130 },
  { city: "London, UK",        multiplier: 1.08, salary: 122 },
  { city: "Bangalore, IN",     multiplier: 0.35, salary: 40  },
];

export function SalaryIntelligenceShell() {
  const { resumeData } = useResume();
  const [activeTab, setActiveTab] = useState<"projection" | "skills" | "location" | "tips">("projection");
  const [experience, setExperience] = useState(5);
  const [location, setLocation] = useState("San Francisco, CA");

  const baseSalary = 108;
  const marketSalary = 128;
  const optimizedSalary = 148;

  const TABS = [
    { id: "projection", label: "Projection",      icon: TrendingUp },
    { id: "skills",     label: "Skill Premium",   icon: Zap },
    { id: "location",   label: "Location Factor", icon: MapPin },
    { id: "tips",       label: "Negotiation",     icon: Target },
  ] as const;

  return (
    <div className="p-4 sm:p-6 max-w-[1720px] w-full mx-auto flex flex-col gap-6 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.05]">
        <div>
          <span className="text-[9px] font-black uppercase tracking-widest text-amber-400 border border-amber-500/20 bg-amber-500/08 px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Sample Benchmark Model (Indicative)
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-white mb-1 leading-none">Salary Intelligence</h1>
          <p className="text-text-muted text-xs sm:text-sm">AI-powered salary predictions, 5-year projections, and negotiation intelligence.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[12px] font-bold text-white border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.05] transition-all self-start md:self-auto cursor-pointer"
        >
          <Download size={13} />
          Export Report
        </motion.button>
      </div>

      {/* Honest Sample Model Disclaimer Banner */}
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-500/20 bg-amber-500/05 text-[11px] text-amber-200/90">
        <Info size={15} className="shrink-0 text-amber-400" />
        <span>
          <strong className="font-semibold text-amber-300">Sample Benchmark Model:</strong> Compensation figures and percentile ranges are modeled baseline estimates for career planning demonstration. Actual offers vary based on employer tier, equity structures, candidate interview performance, and regional adjustments.
        </span>
      </div>

      {/* Salary Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Your Current Market Value",    val: `$${baseSalary}K`,      sub: "Based on current resume profile",         color: "#6E6E78",   glow: false },
          { label: "Market Median (Your Role)",    val: `$${marketSalary}K`,    sub: "Senior Software Engineer, US",            color: "#F59E0B",   glow: false },
          { label: "Optimized Potential",          val: `$${optimizedSalary}K`, sub: "With Hirevix skill upgrades",             color: "#B39A72",   glow: true  },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -3 }}
            className="rounded-2xl border p-5 flex flex-col gap-3"
            style={{
              borderColor: item.glow ? `${item.color}25` : "rgba(255,255,255,0.06)",
              background: item.glow ? `${item.color}08` : "rgba(255,255,255,0.02)",
              boxShadow: item.glow ? `0 0 30px ${item.color}10` : "none",
            }}
          >
            <div className="text-[10px] text-white/35 font-mono uppercase tracking-wider">{item.label}</div>
            <div className="font-display font-black text-3xl" style={{ color: item.color }}>
              {item.val}
            </div>
            <div className="text-[10px] text-white/25">{item.sub}</div>
            {i === 2 && (
              <div className="flex items-center gap-1 text-emerald-400 text-[11px] font-bold">
                <ArrowUpRight size={12} />
                +${optimizedSalary - baseSalary}K opportunity
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-white/[0.02] rounded-2xl border border-white/[0.04] overflow-x-auto max-w-full no-scrollbar">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#6941F5]/20 text-white border border-[#B39A72]/25"
                  : "text-white/40 hover:text-white"
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "projection" && (
          <motion.div
            key="projection"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-white text-[14px]">5-Year Salary Trajectory</h3>
                <p className="text-text-muted text-[11px] mt-0.5">With vs without skill optimization</p>
              </div>
              <div className="flex items-center gap-4 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-px bg-white/30" />
                  <span className="text-white/30">Market Rate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-px bg-[#B39A72]" />
                  <span className="text-[#B39A72]">Optimized Path</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={PROJECTION_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="salaryOptGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B39A72" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#B39A72" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="salaryBaseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.08)" stopOpacity={1} />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" tick={{ fill: "#44444E", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#44444E", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}K`} />
                <Tooltip
                  contentStyle={{ background: "rgba(14,14,19,0.96)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, fontSize: 11, color: "#F5F5F7" }}
                  formatter={(value: number, name: string) => [`$${value}K`, name === "optimized" ? "Optimized" : "Market"]}
                />
                <Area type="monotone" dataKey="base" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} fill="url(#salaryBaseGrad)" />
                <Area type="monotone" dataKey="optimized" stroke="#B39A72" strokeWidth={2} fill="url(#salaryOptGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {activeTab === "skills" && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <h3 className="font-bold text-white text-[14px] mb-1">Skill Salary Premium</h3>
            <p className="text-text-muted text-[11px] mb-6">Average salary increase per skill added to your profile</p>
            <div className="flex flex-col gap-3">
              {SKILL_PREMIUM.sort((a, b) => b.premium - a.premium).map((s, i) => (
                <div key={s.skill} className="flex items-center gap-4">
                  <div className="w-36 text-[11px] font-semibold text-text-muted">{s.skill}</div>
                  <div className="flex-1 h-7 rounded-xl bg-white/[0.03] border border-white/[0.04] relative overflow-hidden">
                    <motion.div
                      className="h-full rounded-xl"
                      style={{ background: s.color + "30" }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(s.premium / 40) * 100}%` }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.08 }}
                    />
                    <div className="absolute inset-0 flex items-center px-3">
                      <span className="text-[11px] font-black" style={{ color: s.color }}>+${s.premium}K avg</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 w-16 justify-end">
                    <ArrowUpRight size={10} />
                    Add Skill
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "location" && (
          <motion.div
            key="location"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
          >
            <h3 className="font-bold text-white text-[14px] mb-1">Location Salary Adjustment</h3>
            <p className="text-text-muted text-[11px] mb-6">How location impacts your salary potential for {resumeData?.personalInfo?.title || "Software Engineer"}</p>
            <div className="flex flex-col gap-2">
              {LOCATION_DATA.map((loc, i) => (
                <motion.div
                  key={loc.city}
                  whileHover={{ x: 3 }}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-all ${
                    loc.city === "San Francisco, CA"
                      ? "border-[#B39A72]/20 bg-[#6941F5]/15"
                      : "border-transparent hover:border-white/[0.06] hover:bg-white/[0.02]"
                  }`}
                >
                  <MapPin size={13} className="text-white/30 shrink-0" />
                  <span className="text-[12px] font-semibold text-white/70 flex-1">{loc.city}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-white/25 font-mono">{loc.multiplier}×</span>
                    <span className="font-display font-black text-[14px]" style={{ color: loc.multiplier >= 1.3 ? "#B39A72" : loc.multiplier >= 1.0 ? "#F59E0B" : "#6E6E78" }}>
                      ${loc.salary}K
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "tips" && (
          <motion.div
            key="tips"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-5"
          >
            {[
              {
                title: "Anchor High",
                desc: "Start with your target number 20-25% above your minimum acceptable salary. Anchoring high shifts the entire negotiation in your favor.",
                icon: Target, color: "#B39A72",
              },
              {
                title: "Quantify Your Impact",
                desc: "Before negotiating, prepare 3 specific examples of measurable business impact. Revenue generated, costs reduced, efficiency improved.",
                icon: BarChart3, color: "#0EA5E9",
              },
              {
                title: "Total Compensation",
                desc: "Negotiate the full package: base, equity (RSUs/options), signing bonus, PTO, remote work. Sometimes equity is 2-3× your base.",
                icon: Sparkles, color: "#8B5CF6",
              },
              {
                title: "Use Competing Offers",
                desc: "Having a competing offer increases your leverage dramatically. Even if you prefer this company, a real offer forces them to compete.",
                icon: Zap, color: "#10B981",
              },
              {
                title: "Silence is Power",
                desc: "After stating your number, stop talking. The first person to speak after an offer is made often loses negotiation power.",
                icon: Star, color: "#F59E0B",
              },
              {
                title: "Get It in Writing",
                desc: "Never accept verbal offers. Always wait for the written offer letter before giving notice. Verify every number matches what was discussed.",
                icon: Info, color: "#EC4899",
              },
            ].map((tip) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.title}
                  whileHover={{ y: -2 }}
                  className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 flex flex-col gap-3"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: tip.color + "15", border: `1px solid ${tip.color}25` }}
                  >
                    <Icon size={16} style={{ color: tip.color }} />
                  </div>
                  <div className="font-bold text-white text-[13px]">{tip.title}</div>
                  <p className="text-[11px] text-text-muted leading-relaxed">{tip.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
