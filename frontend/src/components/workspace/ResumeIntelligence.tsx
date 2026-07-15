"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, ShieldAlert, Sparkles, LayoutGrid, Eye, CheckCircle2,
  TrendingUp, Award, BarChart3, Edit3, ArrowRight, AlertTriangle, Play
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

// Simple polar helper for mini-radar in project intelligence
function polarToCartesian(cx: number, cy: number, r: number, angleRad: number) {
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

export function ResumeIntelligence() {
  const { resumeData } = useResume();
  const [activeTab, setActiveTab] = useState<"ats" | "heatmap" | "grammar" | "keywords" | "projects" | "recruiter">("ats");

  // Mock structures matching defaults if Gemini parse is not populated yet
  const personalInfo = resumeData?.personalInfo || { name: "Kapil Kumar", title: "Fullstack Architect" };
  const experience = resumeData?.experience || [
    { company: "Vercel", role: "Senior Frontend Engineer", duration: "2023 - Present", bullets: ["Pioneered architecture for high-concurrency client builds", "Integrated edge caching mechanisms across deployment matrices"] }
  ];
  const projects = resumeData?.projects || [
    { name: "Helix Engine", description: "AI parser running Gemini OCR integrations", technologies: ["Next.js", "Gemini", "Tailwind"] }
  ];
  const skills = resumeData?.skills || {
    technical: ["React", "TypeScript", "Next.js", "Docker", "Node.js"],
    tools: ["Webpack", "Git", "Figma"]
  };

  const atsScore = resumeData?.scores?.ats || 89;

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Module Synced</span>
          <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Resume Intelligence</h1>
          <p className="text-xs text-text-muted">Interactive parser metrics, formatting validations, and keyword indexing.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex flex-col items-center">
            <span className="text-[10px] text-text-muted uppercase font-mono tracking-wider mb-0.5">ATS Index</span>
            <span className="text-xl font-display font-black text-sky-400">{atsScore}%</span>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex flex-col items-center">
            <span className="text-[10px] text-text-muted uppercase font-mono tracking-wider mb-0.5">Parse Confidence</span>
            <span className="text-xl font-display font-black text-burgundy-light">96%</span>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-white/[0.04] p-1.5 bg-white/[0.01] rounded-2xl gap-2 select-none overflow-x-auto">
        {[
          { id: "ats", label: "ATS Analysis", icon: ShieldAlert },
          { id: "heatmap", label: "Eye-tracking Heatmap", icon: Eye },
          { id: "grammar", label: "Grammar & Rewrite", icon: Edit3 },
          { id: "keywords", label: "Keywords Match", icon: Award },
          { id: "projects", label: "Project DNA", icon: BarChart3 },
          { id: "recruiter", label: "Recruiter Sim", icon: Sparkles }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all border-none bg-transparent cursor-pointer whitespace-nowrap ${
                isSelected ? "bg-burgundy text-white font-bold" : "text-text-muted hover:text-white"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel Content */}
      <div className="min-h-[450px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {/* ATS Analysis Tab */}
            {activeTab === "ats" && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Score gauge and stats */}
                <div className="lg:col-span-4 card-glass rounded-2xl p-6 border border-white/[0.05] flex flex-col items-center gap-6">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider self-start">Compatibility Gauge</h3>
                  
                  {/* Gauge representation */}
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                      <circle cx="88" cy="88" r="76" fill="transparent" stroke="rgba(255,255,255,0.02)" strokeWidth="8" />
                      <circle
                        cx="88"
                        cy="88"
                        r="76"
                        fill="transparent"
                        stroke="#0EA5E9"
                        strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 76}`}
                        strokeDashoffset={`${2 * Math.PI * 76 * (1 - atsScore / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="flex flex-col items-center">
                      <span className="font-display font-black text-4xl text-white leading-none mb-1">{atsScore}</span>
                      <span className="text-[10px] text-text-muted uppercase tracking-widest font-mono">ATS score</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-text-muted text-center leading-relaxed">
                    Your layout parses correctly with 96% parser validation. Refine bullet structure to hit top rank.
                  </p>
                </div>

                {/* ATS missing elements */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  {/* Suggestion list */}
                  <div className="card-glass rounded-2xl p-6 border border-white/[0.05]">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">ATS Priority Items</h3>
                    <div className="flex flex-col gap-4">
                      {[
                        { title: "Formatting Cleanliness", status: "Pass", desc: "Standard single column flow correctly parsed without vertical table margins." },
                        { title: "Quantified Bullet Points", status: "Action Required", desc: "Inject raw metric outcomes in 2 project summaries." },
                        { title: "Standard Header Indexing", status: "Pass", desc: "Correctly indexed 'Education', 'Projects', and 'Experience' sections." }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                          <div className={`w-2 h-2 rounded-full mt-1.5 ${item.status === "Pass" ? "bg-emerald-400" : "bg-burgundy-light animate-pulse"}`} />
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[12px] font-bold text-white leading-none">{item.title}</span>
                              <span className={`text-[8px] uppercase font-mono px-1.5 py-0.5 rounded ${item.status === "Pass" ? "bg-emerald-500/10 text-emerald-400" : "bg-burgundy/15 text-burgundy-light"}`}>{item.status}</span>
                            </div>
                            <p className="text-[11px] text-text-muted leading-relaxed mt-1">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recruiter Heatmap simulation Tab */}
            {activeTab === "heatmap" && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 card-glass rounded-2xl p-6 border border-white/[0.05] relative overflow-hidden flex flex-col gap-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Visual Eye-Tracking Simulation</h3>
                  
                  {/* Heatmap mock wrapper */}
                  <div className="relative w-full h-[520px] bg-[#0E0E13] rounded-xl border border-white/[0.03] p-6 text-[10px] text-text-faint font-mono leading-relaxed overflow-hidden">
                    {/* Simulated Heat Overlay dots */}
                    <div className="absolute top-10 left-12 w-32 h-32 rounded-full bg-red-600/25 blur-[35px] pointer-events-none" />
                    <div className="absolute top-36 left-48 w-40 h-40 rounded-full bg-yellow-500/20 blur-[40px] pointer-events-none" />
                    <div className="absolute bottom-40 left-20 w-36 h-36 rounded-full bg-red-600/15 blur-[45px] pointer-events-none" />

                    {/* Resume lines */}
                    <div className="space-y-4 max-w-md relative z-10 select-none">
                      <div className="border-b border-white/[0.06] pb-3 mb-6">
                        <div className="h-4 bg-white/20 w-1/3 rounded mb-2" />
                        <div className="h-2 bg-white/10 w-2/3 rounded" />
                      </div>

                      <div className="h-3 bg-white/20 w-1/4 rounded mb-2" />
                      <div className="space-y-2">
                        <div className="h-2 bg-white/10 w-full rounded" />
                        <div className="h-2 bg-white/10 w-5/6 rounded" />
                        <div className="h-2 bg-white/10 w-4/5 rounded" />
                      </div>

                      <div className="h-3 bg-white/20 w-1/3 rounded mb-2 mt-8" />
                      <div className="space-y-2">
                        <div className="h-2 bg-white/10 w-full rounded" />
                        <div className="h-2 bg-white/10 w-11/12 rounded" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="card-glass rounded-2xl p-5 border border-white/[0.05]">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Heatmap Statistics</h3>
                    <div className="space-y-4">
                      {[
                        { label: "High Attention Areas", value: "Header, Summary Block, First Experience Title", color: "text-red-400" },
                        { label: "Ignored Sections", value: "Extraneous certifications, outdated secondary skills", color: "text-text-muted" },
                        { label: "Expected Scan Time", value: "6.2 Seconds", color: "text-amber-400" },
                        { label: "Reading Flow Quality", value: "Z-Pattern, Clean distribution", color: "text-emerald-400" }
                      ].map((item, idx) => (
                        <div key={idx} className="pb-3 border-b border-white/[0.03] last:border-0 last:pb-0">
                          <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1 font-mono">{item.label}</p>
                          <p className={`text-[12px] font-bold ${item.color}`}>{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Grammar Analysis and AI Editor Tab */}
            {activeTab === "grammar" && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 card-glass rounded-2xl p-6 border border-white/[0.05] flex flex-col gap-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Grammar & Syntax Matrix</h3>
                  
                  {/* Interactive editor overlay representation */}
                  <div className="p-5 bg-white/[0.01] border border-white/[0.04] rounded-xl text-xs leading-relaxed text-text-secondary">
                    <p className="mb-4">
                      Summary: Dedicated engineer with a track record of <span className="border-b border-dashed border-burgundy-light bg-burgundy/10 text-burgundy-light cursor-help" title="Weak verb context. Suggest 'pioneered' or 'architected'.">managing</span> deployment platforms.
                    </p>
                    <p>
                      Experience Bullets:<br />
                      • <span className="border-b border-dashed border-amber-400 bg-amber-400/10 text-amber-300 cursor-help" title="Passive phrasing context. Quantify outcomes to increase value.">Helped to develop the React routing package</span> which increased speed.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 card-glass rounded-2xl p-5 border border-white/[0.05] flex flex-col gap-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Helix AI Rewrite suggestions</h3>
                  <div className="flex flex-col gap-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col gap-2">
                      <span className="text-[9px] uppercase tracking-wider text-text-faint font-mono">Original summary clause</span>
                      <p className="text-[11px] text-text-muted italic">&quot;managing deployment platforms&quot;</p>
                      <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-mono">Helix Recommendation</span>
                      <p className="text-[11px] text-white font-medium">&quot;orchestrating continuous integration matrices&quot;</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Keyword Intelligence Tab */}
            {activeTab === "keywords" && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 card-glass rounded-2xl p-5 border border-white/[0.05]">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Detected Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.technical?.map((t: string) => (
                      <span key={t} className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 card-glass rounded-2xl p-5 border border-white/[0.05]">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Missing Priority Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Kubernetes", "GraphQL", "CI/CD", "AWS", "Prometheus"].map((k) => (
                      <span key={k} className="px-3 py-1.5 rounded-xl bg-burgundy/15 border border-burgundy-light/20 text-burgundy-light text-xs font-semibold">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Project Score Radar / DNA Tab */}
            {activeTab === "projects" && (
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {projects.map((proj, idx) => {
                  const size = 180;
                  const cx = size / 2;
                  const cy = size / 2;
                  const r = size * 0.4;
                  const angles = [0, 1.25, 2.5, 3.75, 5];
                  const pts = angles.map((a, i) => polarToCartesian(cx, cy, r * (0.6 + i * 0.08), a));
                  const dataPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";

                  return (
                    <div key={proj.name} className="card-glass rounded-2xl p-6 border border-white/[0.05] flex flex-col sm:flex-row items-center gap-6">
                      <div className="shrink-0 flex flex-col items-center">
                        <span className="text-[10px] font-bold text-text-muted mb-2 uppercase font-mono">DNA Radar</span>
                        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                          <circle cx={cx} cy={cy} r={r * 0.66} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                          <path d={dataPath} fill="rgba(122,27,62,0.18)" stroke="#C4486E" strokeWidth="2" />
                        </svg>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-bold text-white">{proj.name}</span>
                          <span className="px-1.5 py-0.5 rounded text-[8px] bg-sky-500/10 text-sky-400 font-mono">V90</span>
                        </div>
                        <p className="text-[11px] text-text-muted leading-relaxed mb-4">{proj.description}</p>
                        
                        {/* Bullet indicators */}
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-text-secondary">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-burgundy-light" />
                            Complexity: High
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Business Impact: 84%
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Recruiter Simulation Tab */}
            {activeTab === "recruiter" && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 card-glass rounded-2xl p-6 border border-white/[0.05] relative overflow-hidden flex flex-col gap-4">
                  <div className="flex items-center gap-3 border-b border-white/[0.04] pb-4 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-burgundy to-burgundy-light flex items-center justify-center text-white font-bold text-xs shadow-lg">
                      R
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white leading-none mb-1">Recruiter Panel Feedback</h3>
                      <p className="text-[9px] uppercase tracking-wider text-text-muted font-mono">automated target screening audit</p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-text-secondary">
                    {resumeData?.recruiterSim?.feedback ||
                      "Shortlist status verified for mid-tier targets. Primary concerns center around shorter tenure bounds at startup modules. Candidate holds deep frontend fundamentals but lacks standard fullstack ownership data in bullet statements."}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/[0.04]">
                    <div>
                      <h4 className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 mb-2 font-bold">Strong Points</h4>
                      <ul className="space-y-1.5 text-[11px] text-text-muted list-disc pl-4">
                        {(resumeData?.recruiterSim?.strongAreas || [
                          "Demonstrated production ownership in premium teams",
                          "High framework efficiency in Next.js/React configurations",
                          "Quantifiable accomplishments in client speed matrices"
                        ]).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-mono tracking-wider text-burgundy-light mb-2 font-bold">Concerns</h4>
                      <ul className="space-y-1.5 text-[11px] text-text-muted list-disc pl-4">
                        {(resumeData?.recruiterSim?.concerns || [
                          "Brief tenures across small startup projects",
                          "Low architectural database bullet details",
                          "Missing explicit AWS/GCP cloud parameters"
                        ]).map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 card-glass rounded-2xl p-5 border border-white/[0.05] flex flex-col items-center gap-5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider self-start">Shortlist probability</h3>
                  <div className="relative w-32 h-32 flex items-center justify-center bg-white/[0.01] border border-white/[0.04] rounded-full">
                    <span className="font-display font-black text-3xl text-emerald-400">88%</span>
                  </div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-text-muted">Probability Index</span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
