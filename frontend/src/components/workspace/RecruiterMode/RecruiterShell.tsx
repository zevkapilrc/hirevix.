"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Search, BarChart3, Star, Building2, Briefcase,
  Filter, ChevronDown, Download, Eye, CheckCircle2,
  Mail, Phone, MapPin, TrendingUp, Zap, Brain, SlidersHorizontal
} from "lucide-react";

const MOCK_CANDIDATES = [
  {
    id: 1, name: "Sarah Chen",         role: "Senior React Engineer",
    location: "San Francisco, CA", yoe: 7, atsScore: 94, aiScore: 91,
    skills: ["React", "TypeScript", "GraphQL", "AWS"],
    status: "shortlisted", company: "Stripe",
  },
  {
    id: 2, name: "Marcus Johnson",     role: "Fullstack Developer",
    location: "New York, NY",     yoe: 5, atsScore: 88, aiScore: 87,
    skills: ["Node.js", "React", "PostgreSQL", "Docker"],
    status: "new", company: "Twilio",
  },
  {
    id: 3, name: "Priya Patel",        role: "Software Architect",
    location: "Seattle, WA",      yoe: 9, atsScore: 96, aiScore: 95,
    skills: ["System Design", "Kubernetes", "Go", "TypeScript"],
    status: "shortlisted", company: "Amazon",
  },
  {
    id: 4, name: "James Rodriguez",    role: "Backend Engineer",
    location: "Austin, TX",       yoe: 4, atsScore: 82, aiScore: 79,
    skills: ["Python", "FastAPI", "Redis", "PostgreSQL"],
    status: "new", company: "Dropbox",
  },
  {
    id: 5, name: "Aisha Thompson",     role: "Platform Engineer",
    location: "Remote",           yoe: 6, atsScore: 90, aiScore: 88,
    skills: ["Kubernetes", "Terraform", "AWS", "Go"],
    status: "reviewed", company: "Cloudflare",
  },
];

const STATUS_COLORS = {
  new:         { bg: "rgba(14,165,233,0.12)", text: "#0EA5E9", border: "rgba(14,165,233,0.2)" },
  shortlisted: { bg: "rgba(16,185,129,0.12)", text: "#10B981", border: "rgba(16,185,129,0.2)" },
  reviewed:    { bg: "rgba(245,158,11,0.12)", text: "#F59E0B", border: "rgba(245,158,11,0.2)" },
  rejected:    { bg: "rgba(239,68,68,0.12)",  text: "#EF4444", border: "rgba(239,68,68,0.2)"  },
};

export function RecruiterShell() {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"candidates" | "pipeline" | "analytics">("candidates");

  const selected = MOCK_CANDIDATES.find(c => c.id === selectedId);
  const filtered = MOCK_CANDIDATES.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-[1720px] mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.05]">
        <div>
          <span className="text-[9px] font-black uppercase tracking-widest text-amber-400 border border-amber-500/20 bg-amber-500/08 px-3 py-1 rounded-full inline-block mb-2">
            Enterprise · Pro
          </span>
          <h1 className="font-display font-black text-3xl text-white mb-1 leading-none">Recruiter Mode</h1>
          <p className="text-text-muted text-sm">AI-powered candidate search, ranking, and hiring pipeline management.</p>
        </div>
        {/* Stats */}
        <div className="flex items-center gap-5">
          {[
            { label: "Total Candidates", val: "128", color: "#0EA5E9" },
            { label: "Shortlisted",      val: "24",  color: "#10B981" },
            { label: "AI Score Avg",     val: "87%", color: "#B39A72" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display font-black text-xl mb-0.5" style={{ color: s.color }}>{s.val}</div>
              <div className="text-[9px] text-white/25 font-mono uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-white/[0.02] rounded-2xl border border-white/[0.04] w-fit">
        {[
          { id: "candidates", label: "Candidates",   icon: Users },
          { id: "pipeline",   label: "Hire Pipeline",icon: TrendingUp },
          { id: "analytics",  label: "Analytics",    icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-amber-500/15 text-white border border-amber-500/20"
                  : "text-white/40 hover:text-white"
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "candidates" && (
        <div className="grid lg:grid-cols-[320px_1fr] gap-5">
          {/* Candidate List */}
          <div className="flex flex-col gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
              <Search size={13} className="text-white/30" />
              <input
                type="text"
                placeholder="Search candidates…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent flex-1 text-[12px] text-white placeholder:text-white/25 focus:outline-none"
              />
              <SlidersHorizontal size={13} className="text-white/30 cursor-pointer hover:text-white transition-colors" />
            </div>

            {/* Candidate cards */}
            <div className="flex flex-col gap-2">
              {filtered.map((candidate) => {
                const isSelected = selectedId === candidate.id;
                const statusStyle = STATUS_COLORS[candidate.status as keyof typeof STATUS_COLORS];
                return (
                  <motion.button
                    key={candidate.id}
                    whileHover={{ x: 2 }}
                    onClick={() => setSelectedId(candidate.id)}
                    className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "border-[#B39A72]/20 bg-[#6941F5]/15"
                        : "border-white/[0.05] bg-white/[0.02] hover:border-white/[0.09]"
                    }`}
                  >
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-black text-white shrink-0"
                      style={{ background: `linear-gradient(135deg, ${isSelected ? "#102844" : "#1a1a2e"}, ${isSelected ? "#1B1535" : "#2d2d4a"})` }}>
                      {candidate.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-0.5">
                        <span className="font-bold text-[12px] text-white truncate">{candidate.name}</span>
                        <span className="text-[8px] font-black px-1.5 py-0.5 rounded-full shrink-0"
                          style={{ background: statusStyle.bg, color: statusStyle.text, border: `1px solid ${statusStyle.border}` }}>
                          {candidate.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-white/40 truncate">{candidate.role}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[9px] text-white/20">{candidate.yoe}y exp</span>
                        <span className="text-[9px] font-bold text-[#B39A72]">AI: {candidate.aiScore}%</span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Candidate Detail */}
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden"
            >
              {/* Candidate header */}
              <div className="p-6 border-b border-white/[0.05]">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black text-white"
                      style={{ background: "linear-gradient(135deg, #102844, #1B1535)" }}>
                      {selected.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h2 className="font-bold text-white text-xl mb-0.5">{selected.name}</h2>
                      <p className="text-text-muted text-[12px]">{selected.role}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin size={10} className="text-white/30" />
                        <span className="text-[10px] text-white/30">{selected.location}</span>
                        <span className="text-white/15">·</span>
                        <Building2 size={10} className="text-white/30" />
                        <span className="text-[10px] text-white/30">Ex-{selected.company}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 rounded-xl border border-white/[0.07] bg-white/[0.03] text-[11px] font-bold text-white/60 hover:text-white transition-all flex items-center gap-1.5">
                      <Mail size={12} />
                      Contact
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 rounded-xl font-bold text-white text-[11px] flex items-center gap-1.5"
                      style={{ background: "linear-gradient(135deg, #102844, #1B1535)" }}>
                      <CheckCircle2 size={12} />
                      Shortlist
                    </motion.button>
                  </div>
                </div>

                {/* AI Scores */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "AI Match Score", val: selected.aiScore, color: "#B39A72" },
                    { label: "ATS Score",       val: selected.atsScore, color: "#10B981" },
                    { label: "Experience",      val: `${selected.yoe}yr`, color: "#0EA5E9", isText: true },
                  ].map((m) => (
                    <div key={m.label} className="p-3 rounded-xl border border-white/[0.05] bg-black/20 text-center">
                      <div className="font-display font-black text-xl mb-0.5" style={{ color: m.color }}>
                        {m.isText ? m.val : `${m.val}%`}
                      </div>
                      <div className="text-[9px] text-white/25">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="p-5">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-3">Skills Matrix</h4>
                <div className="flex flex-wrap gap-2 mb-5">
                  {selected.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-[11px] font-bold text-white/70">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* AI Recommendation */}
                <div className="rounded-xl border border-[#B39A72]/20 bg-[#6941F5]/15 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain size={13} className="text-[#B39A72]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#B39A72]">AI Recommendation</span>
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    <strong className="text-white">{selected.name}</strong> is a strong candidate with exceptional technical depth 
                    in {selected.skills.slice(0, 2).join(" and ")}. Their {selected.yoe} years of experience at {selected.company} 
                    demonstrates exposure to scale. Recommend for technical interview - likely to perform well in system design rounds.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {activeTab === "pipeline" && (
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Applied",       count: 128, color: "#6E6E78" },
            { label: "Screening",     count: 42,  color: "#0EA5E9" },
            { label: "Interviewing",  count: 18,  color: "#F59E0B" },
            { label: "Offer Sent",    count: 5,   color: "#10B981" },
          ].map((stage) => (
            <div key={stage.label} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: stage.color }}>{stage.label}</span>
                <span className="font-display font-black text-xl" style={{ color: stage.color }}>{stage.count}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-10 rounded-xl border border-white/[0.04] bg-white/[0.02] flex items-center px-3">
                    <div className="w-5 h-5 rounded-full bg-white/05 mr-2" />
                    <div className="h-2 flex-1 rounded bg-white/06" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "analytics" && (
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { label: "Time to Hire",          val: "18 days",   sub: "Industry avg: 28 days",   color: "#10B981", icon: TrendingUp },
            { label: "Offer Acceptance Rate",  val: "82%",       sub: "+12% above benchmark",    color: "#B39A72", icon: CheckCircle2 },
            { label: "Quality of Hire Score",  val: "94/100",    sub: "Based on 90-day perf",    color: "#0EA5E9", icon: Star },
            { label: "Candidate Satisfaction", val: "4.8/5.0",   sub: "Post-process survey",     color: "#F59E0B", icon: Users },
          ].map((metric) => (
            <motion.div
              key={metric.label}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: metric.color + "15", border: `1px solid ${metric.color}25` }}>
                <metric.icon size={20} style={{ color: metric.color }} />
              </div>
              <div>
                <div className="font-display font-black text-2xl mb-0.5" style={{ color: metric.color }}>{metric.val}</div>
                <div className="font-bold text-white text-[12px] mb-0.5">{metric.label}</div>
                <div className="text-[10px] text-white/30">{metric.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
