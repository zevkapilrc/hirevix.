"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award, CheckCircle2, AlertCircle, Clock, ShieldCheck,
  TrendingUp, ExternalLink, Play, Search, Filter, Sparkles
} from "lucide-react";

interface Certificate {
  id: string;
  name: string;
  issuer: string;
  status: "Completed" | "In Progress" | "Recommended" | "Expired";
  progress?: number; // only for in progress
  difficulty: "Easy" | "Medium" | "Hard";
  industryValue: "High" | "Medium" | "Critical";
  relevancePct: number;
  cost: "Free" | "Premium";
  badgeColor: string;
}

const MOCK_CERTS: Certificate[] = [
  {
    id: "c1",
    name: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services (AWS)",
    status: "In Progress",
    progress: 65,
    difficulty: "Medium",
    industryValue: "Critical",
    relevancePct: 94,
    cost: "Premium",
    badgeColor: "#FF9900"
  },
  {
    id: "c2",
    name: "Docker Certified Associate (DCA)",
    issuer: "Docker",
    status: "Recommended",
    difficulty: "Medium",
    industryValue: "High",
    relevancePct: 88,
    cost: "Premium",
    badgeColor: "#2496ED"
  },
  {
    id: "c3",
    name: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    status: "Recommended",
    difficulty: "Hard",
    industryValue: "Critical",
    relevancePct: 78,
    cost: "Premium",
    badgeColor: "#6941F5"
  },
  {
    id: "c4",
    name: "Meta Front-End Developer Professional",
    issuer: "Meta",
    status: "Completed",
    difficulty: "Medium",
    industryValue: "Medium",
    relevancePct: 91,
    cost: "Free",
    badgeColor: "#0668E1"
  },
  {
    id: "c5",
    name: "Kubernetes Certified Administrator (CKA)",
    issuer: "CNCF",
    status: "Recommended",
    difficulty: "Hard",
    industryValue: "Critical",
    relevancePct: 85,
    cost: "Premium",
    badgeColor: "#326CE5"
  }
];

const STATUS_CONFIG = {
  Completed:   { icon: CheckCircle2, color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  "In Progress": { icon: Clock,        color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" },
  Recommended: { icon: Award,        color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
  Expired:     { icon: AlertCircle,  color: "text-rose-400 bg-rose-400/10 border-rose-400/20" }
};

export function CertificationTracker() {
  const [certs, setCerts] = useState<Certificate[]>(MOCK_CERTS);
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filterOptions = ["All", "Recommended", "In Progress", "Completed"];

  const handleCycleFilter = () => {
    const nextIdx = (filterOptions.indexOf(statusFilter) + 1) % filterOptions.length;
    setStatusFilter(filterOptions[nextIdx]);
  };

  const handleStartPrep = (certId: string) => {
    setCerts(prev => prev.map(c => c.id === certId ? { ...c, status: "In Progress", progress: 15 } : c));
  };

  const handleContinuePrep = (certId: string) => {
    setCerts(prev => prev.map(c => {
      if (c.id === certId) {
        const nextProgress = (c.progress || 0) + 20;
        if (nextProgress >= 100) {
          return { ...c, status: "Completed", progress: 100 };
        }
        return { ...c, progress: nextProgress };
      }
      return c;
    }));
  };

  const filteredCerts = certs.filter(c => {
    if (statusFilter === "All") return true;
    return c.status === statusFilter;
  });

  const completedCount = certs.filter(c => c.status === "Completed").length;
  const inProgressCount = certs.filter(c => c.status === "In Progress").length;
  const recommendedCount = certs.filter(c => c.status === "Recommended").length;

  return (
    <div className="p-6 space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Completed Certs", value: completedCount.toString(), sub: "Verified Credentials", color: "#34D399" },
          { label: "Active Prep",      value: inProgressCount.toString(), sub: "In Progress", color: "#38BDF8" },
          { label: "Recommended",      value: recommendedCount.toString(), sub: "High Market Fit", color: "#FBBF24" },
          { label: "Avg Relevance",    value: "87%", sub: "Matched to goals", color: "#5B3FD9" }
        ].map((s, idx) => (
          <div key={s.label} className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-4">
            <div className="text-[20px] font-black text-white">{s.value}</div>
            <div className="text-[9px] text-white/30">{s.sub}</div>
            <div className="text-[9px] text-white/20 font-medium mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main List */}
      <div className="rounded-2xl border border-white/[0.07] bg-[#0A0A12] overflow-hidden">
        {/* Table/List Header */}
        <div className="px-5 py-4 border-b border-white/[0.04] flex items-center justify-between">
          <div>
            <h3 className="text-[14px] font-bold text-white">AI-Recommended Certifications</h3>
            <p className="text-[10px] text-white/35 mt-0.5">Industry-validated certificates matching your target career tracks</p>
          </div>
          <button
            type="button"
            onClick={handleCycleFilter}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[10px] font-bold text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <Filter size={11} /> Filter: <span className="text-[#5B3FD9] font-mono">{statusFilter}</span>
          </button>
        </div>

        {/* List items */}
        <div className="divide-y divide-white/[0.03]">
          {filteredCerts.map((cert) => {
            const statusConfig = STATUS_CONFIG[cert.status];
            const StatusIcon = statusConfig.icon;

            return (
              <div key={cert.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.01] transition-all">
                {/* Cert info */}
                <div className="flex-1 min-w-0 flex items-start gap-4">
                  {/* Visual logo avatar */}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white font-black text-[10px] border border-white/[0.05]"
                       style={{ background: `radial-gradient(circle at 50% 50%, ${cert.badgeColor}22, transparent 80%)`, borderColor: `${cert.badgeColor}33` }}>
                    <Award size={18} style={{ color: cert.badgeColor }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${statusConfig.color} flex items-center gap-1`}>
                        <StatusIcon size={9} />
                        {cert.status}
                      </span>
                      <span className="text-[8px] font-bold text-white/20 bg-white/[0.03] border border-white/[0.06] px-1.5 py-0.5 rounded">
                        {cert.cost}
                      </span>
                      <span className="text-[8px] font-bold text-white/30">Relevance: {cert.relevancePct}%</span>
                    </div>

                    <h4 className="text-[13px] font-bold text-white leading-snug">{cert.name}</h4>
                    <p className="text-[11px] text-white/40 font-medium">{cert.issuer}</p>

                    {/* Progress indicator (in progress only) */}
                    {cert.status === "In Progress" && cert.progress !== undefined && (
                      <div className="mt-3 flex items-center gap-3 max-w-xs">
                        <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#0891B2] to-[#38BDF8] rounded-full" style={{ width: `${cert.progress}%` }} />
                        </div>
                        <span className="text-[9px] font-mono text-cyan-400 font-bold">{cert.progress}% done</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right metadata / Actions */}
                <div className="flex flex-wrap items-center gap-4 shrink-0 md:self-center">
                  <div className="text-right">
                    <span className="text-[8px] text-white/20 font-mono block uppercase">Difficulty</span>
                    <span className="text-[11px] font-semibold text-white/60">{cert.difficulty}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[8px] text-white/20 font-mono block uppercase">Industry Value</span>
                    <span className={`text-[11px] font-bold ${cert.industryValue === "Critical" ? "text-[#C9A96E]" : "text-white/60"}`}>
                      {cert.industryValue}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pl-2">
                    {cert.status === "Recommended" && (
                      <button
                        type="button"
                        onClick={() => handleStartPrep(cert.id)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5B3FD9]/20 border border-[#5B3FD9]/40 text-[11px] font-bold text-[#D9CEFF] hover:bg-[#5B3FD9]/30 transition-all cursor-pointer"
                      >
                        <Play size={11} /> Start Prep
                      </button>
                    )}
                    {cert.status === "In Progress" && (
                      <button
                        type="button"
                        onClick={() => handleContinuePrep(cert.id)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0891B2]/20 border border-[#0891B2]/30 text-[11px] font-bold text-cyan-400 hover:bg-[#0891B2]/30 transition-all cursor-pointer"
                      >
                        Continue (+20%)
                      </button>
                    )}
                    {cert.status === "Completed" && (
                      <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                        <CheckCircle2 size={11} /> Earned
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
