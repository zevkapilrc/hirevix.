"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Briefcase, DollarSign, Target, Star, Bookmark, ExternalLink, ShieldAlert, CheckCircle2, Zap } from "lucide-react";
import Link from "next/link";
import JobMatchVisual from "@/src/components/visuals/JobMatchVisual";

const mockJobs = [
  { id: 1, role: "Senior AI Product Architect", company: "Stripe", location: "San Francisco, CA (Hybrid)", salary: "$180K – $220K", match: 94, missing: ["RLHF Models", "NextJS AppRouter"], type: "Full-Time", remote: false },
  { id: 2, role: "Principal Machine Learning Engineer", company: "Vercel", location: "Remote (Global)", salary: "$190K – $240K", match: 89, missing: ["Rust Core Engine", "WASM Core Bindings"], type: "Full-Time", remote: true },
  { id: 3, role: "Staff Frontend Systems Architect", company: "Linear", location: "Remote (US)", salary: "$175K – $210K", match: 91, missing: ["WASM Core Bindings"], type: "Full-Time", remote: true },
];

export default function JobCenterPage() {
  const { isAnalyzed, resumeData } = useResume();
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [currentSalary, setCurrentSalary] = useState(140000);
  const [expectedSalary, setExpectedSalary] = useState(185000);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <Briefcase size={28} style={{ color: "var(--burgundy-light)" }} />
        </div>
        <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Job Center uses your parsed resume data to match opportunities and compute salary projections.</p>
        <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold animate-pulse" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none", boxShadow: "0 0 20px rgba(107,18,56,0.4)" }}>
          <Zap size={14} /> Go to Resume Intelligence
        </Link>
      </div>
    );
  }

  const toggleSave = (id: number) => {
    setSavedJobs((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleApply = (id: number) => {
    if (!appliedJobs.includes(id)) setAppliedJobs((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Title */}
      <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
            <Briefcase size={12} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Job Center Portal</span>
          </div>
          <h1 className="font-heading font-black text-4xl leading-none mb-3">
            AI-Driven <span className="text-gradient">Job Matchmaker</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
            Targeted matches, salary prediction models, and applications tracking built from your profile context.
          </p>
        </div>
        <div className="flex justify-center">
          <JobMatchVisual compact />
        </div>
      </div>

      {/* Stats Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Recommended", val: `${mockJobs.length}`, color: "#A22C5A" },
          { label: "Saved Roles", val: `${savedJobs.length}`, color: "#F59E0B" },
          { label: "Applied Stage", val: `${appliedJobs.length}`, color: "#22c55e" },
          { label: "Offers Pending", val: "0", color: "#EC4899" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="text-2xl font-black font-numbers mb-1" style={{ color: s.color }}>{s.val}</div>
            <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle: Matches */}
        <div className="lg:col-span-2 space-y-6">
          <span className="text-xs font-black uppercase tracking-widest text-text-muted">Top Matches For You</span>
          
          <div className="space-y-4">
            {mockJobs.map((job) => (
              <div key={job.id} className="p-6 rounded-2xl relative overflow-hidden transition-all duration-200" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-heading text-lg font-black text-white">{job.role}</h3>
                    <div className="text-xs text-text-muted mt-1">{job.company} · {job.location}</div>
                  </div>
                  
                  {/* Match Ring */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl font-black font-numbers" style={{ color: "var(--burgundy-light)" }}>{job.match}%</span>
                    <span className="text-[9px] uppercase font-bold text-text-faint">Match Fit</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-text-secondary pb-4 border-b border-white/[0.04]">
                  <span>Predicted Salary: <strong className="text-white">{job.salary}</strong></span>
                  {job.remote && <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Remote</span>}
                </div>

                {/* Gaps */}
                <div className="py-4">
                  <div className="text-[9px] uppercase font-black text-text-faint mb-2">Missing Skills Target</div>
                  <div className="flex flex-wrap gap-2">
                    {job.missing.map((m) => (
                      <span key={m} className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-[#ef4444]/10 text-red-400 border border-[#ef4444]/20">{m}</span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => toggleSave(job.id)}
                    className="p-2 rounded-xl cursor-pointer transition-all duration-200"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <Bookmark size={14} style={{ color: savedJobs.includes(job.id) ? "var(--burgundy-light)" : "var(--text-muted)" }} fill={savedJobs.includes(job.id) ? "currentColor" : "none"} />
                  </button>

                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={appliedJobs.includes(job.id)}
                    className="px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                    style={{
                      background: appliedJobs.includes(job.id) ? "rgba(255,255,255,0.04)" : "var(--burgundy)",
                      color: appliedJobs.includes(job.id) ? "var(--text-faint)" : "white",
                      boxShadow: appliedJobs.includes(job.id) ? "none" : "0 0 16px rgba(107,18,56,0.3)"
                    }}
                  >
                    {appliedJobs.includes(job.id) ? "Applied Stage" : "Instant Apply"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Salary Predictor Panel */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl space-y-6 sticky top-24" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <span className="text-xs font-black uppercase tracking-widest text-text-muted">Salary Prediction Panel</span>
            
            {/* Input sliders */}
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-white">Current Compensation</span>
                  <span className="font-bold font-numbers">${(currentSalary / 1000).toFixed(0)}K</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="300000"
                  step="5000"
                  value={currentSalary}
                  onChange={(e) => setCurrentSalary(Number(e.target.value))}
                  className="w-full accent-burgundy-light cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-white">Expected Compensation</span>
                  <span className="font-bold font-numbers">${(expectedSalary / 1000).toFixed(0)}K</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="350000"
                  step="5000"
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(Number(e.target.value))}
                  className="w-full accent-burgundy-light cursor-pointer"
                />
              </div>
            </div>

            {/* Projections */}
            <div className="space-y-3 pt-4 border-t border-white/[0.04]">
              <div className="text-[9px] uppercase font-black text-text-faint">AI Comp Projections</div>
              
              {[
                { label: "Expected Next Jump", val: `$${(expectedSalary/1000).toFixed(0)}K` },
                { label: "3-Year Cumulative Proj", val: `$${((expectedSalary * 1.25) / 1000).toFixed(0)}K` },
                { label: "5-Year Cumulative Proj", val: `$${((expectedSalary * 1.55) / 1000).toFixed(0)}K` },
              ].map((p, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="text-text-secondary">{p.label}</span>
                  <span className="font-black font-numbers text-white">{p.val}</span>
                </div>
              ))}
            </div>

            {/* Market Comparison Index */}
            <div className="p-4 rounded-xl space-y-2.5" style={{ background: "rgba(107,18,56,0.08)", border: "1px solid rgba(107,18,56,0.15)" }}>
              <div className="text-[9px] uppercase font-black text-burgundy-light">Market Comparison Index</div>
              {[
                { label: "Software Engineers (SF)", diff: "+12% vs average" },
                { label: "Silicon Valley Average", diff: "+24% vs average" },
              ].map((m, i) => (
                <div key={i} className="text-xs">
                  <div className="font-bold text-white">{m.label}</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">{m.diff}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
