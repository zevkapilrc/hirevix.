"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { GitFork, TrendingUp, Building2, Award, ArrowRight, Zap, ChevronRight, Star } from "lucide-react";
import Link from "next/link";
import CareerPathVisual from "@/src/components/visuals/CareerPathVisual";

const roadmapSteps = [
  { year: "2026", role: "AI Engineer", level: "Junior", salary: "$95K–$115K", probability: 92, company: ["Google", "Microsoft", "OpenAI"], skills: ["Python", "TensorFlow", "MLOps"], certs: ["AWS ML Specialty", "Google ML Engineer"], color: "#22c55e" },
  { year: "2027", role: "ML Engineer", level: "Mid", salary: "$130K–$155K", probability: 81, company: ["Meta", "Anthropic", "Cohere"], skills: ["PyTorch", "Kubernetes", "LLMs"], certs: ["GCP Professional Data Engineer"], color: "#0ea5e9" },
  { year: "2029", role: "Senior AI Engineer", level: "Senior", salary: "$170K–$210K", probability: 67, company: ["Apple", "DeepMind", "NVIDIA"], skills: ["RLHF", "Fine-tuning", "Distributed Training"], certs: ["Certified ML Professional"], color: "#8b5cf6" },
  { year: "2032", role: "Lead AI Engineer", level: "Lead", salary: "$220K–$280K", probability: 52, company: ["OpenAI", "Anthropic", "xAI"], skills: ["Team Leadership", "Research", "Product Strategy"], certs: ["Executive ML Certificate"], color: "#f59e0b" },
  { year: "2035", role: "AI Architect", level: "Principal", salary: "$300K–$420K", probability: 38, company: ["Any Top 10 Tech"], skills: ["AI Strategy", "Platform Design", "Org Building"], certs: ["Board Certification"], color: "#A22C5A" },
];

const industryDemand = [
  { year: "2024", demand: 45 },
  { year: "2025", demand: 62 },
  { year: "2026", demand: 78 },
  { year: "2027", demand: 89 },
  { year: "2028", demand: 94 },
  { year: "2030", demand: 98 },
];

function NoResumePlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
        <GitFork size={28} style={{ color: "var(--burgundy-light)" }} />
      </div>
      <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Your Career Roadmap is auto-generated from your resume data. Upload once and your 10-year plan appears instantly.</p>
      <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none", boxShadow: "0 0 20px rgba(107,18,56,0.4)" }}>
        <Zap size={14} /> Go to Resume Intelligence
      </Link>
    </div>
  );
}

export default function CareerRoadmapPage() {
  const { resumeData, isAnalyzed } = useResume();
  const [activeStep, setActiveStep] = useState(0);

  if (!isAnalyzed) return <NoResumePlaceholder />;

  const active = roadmapSteps[activeStep];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <GitFork size={12} style={{ color: "var(--burgundy-light)" }} />
          <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Career Roadmap</span>
        </div>
        <h1 className="font-heading font-black text-4xl leading-none mb-3">
          Your <span className="text-gradient">10-year</span> trajectory
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
          AI-projected career path for <strong style={{ color: "var(--text)" }}>{resumeData?.personalInfo?.name ?? "you"}</strong> based on current skills, market trends, and demand data.
        </p>
      </div>

      {/* Career Path Visualization */}
      <div className="flex justify-center mb-8">
        <CareerPathVisual className="w-full max-w-[520px]" />
      </div>

      {/* Timeline */}
      <div className="relative p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-start gap-0 relative">
          {/* Connecting line */}
          <div className="absolute top-6 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.06)", zIndex: 0, margin: "0 32px" }} />

          {roadmapSteps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className="flex-1 flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 relative z-10"
              style={{ background: "none", border: "none" }}
            >
              {/* Node */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  background: activeStep === i ? step.color : "rgba(255,255,255,0.05)",
                  border: `2px solid ${activeStep === i ? step.color : "rgba(255,255,255,0.1)"}`,
                  boxShadow: activeStep === i ? `0 0 24px ${step.color}44` : "none",
                  transform: activeStep === i ? "scale(1.15)" : "scale(1)",
                }}
              >
                <span className="text-xs font-black" style={{ color: activeStep === i ? "#fff" : "var(--text-muted)" }}>{step.year.slice(2)}</span>
              </div>

              {/* Label */}
              <div className="text-center">
                <div className="text-[10px] font-black" style={{ color: activeStep === i ? "#fff" : "var(--text-muted)" }}>{step.role}</div>
                <div className="text-[9px] font-bold" style={{ color: activeStep === i ? step.color : "var(--text-faint)" }}>{step.year}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active step detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main card */}
        <div className="lg:col-span-2 rounded-2xl p-6 space-y-5" style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${active.color}22` }}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: active.color }}>{active.year} · {active.level}</div>
              <h2 className="font-heading text-2xl font-black text-white">{active.role}</h2>
              <div className="text-lg font-black font-numbers mt-1" style={{ color: active.color }}>{active.salary}</div>
            </div>
            <div className="text-center px-4 py-3 rounded-xl" style={{ background: `${active.color}18`, border: `1px solid ${active.color}33` }}>
              <div className="text-2xl font-black font-numbers" style={{ color: active.color }}>{active.probability}%</div>
              <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Success Rate</div>
            </div>
          </div>

          {/* Probability bar */}
          <div>
            <div className="flex justify-between text-[10px] font-bold mb-1.5" style={{ color: "var(--text-muted)" }}>
              <span>Promotion Probability</span>
              <span style={{ color: active.color }}>{active.probability}%</span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-2 rounded-full transition-all duration-1000" style={{ width: `${active.probability}%`, background: `linear-gradient(90deg, ${active.color}, ${active.color}88)` }} />
            </div>
          </div>

          {/* Skills needed */}
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>Required Skills</div>
            <div className="flex flex-wrap gap-2">
              {active.skills.map(skill => (
                <span key={skill} className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: `${active.color}12`, border: `1px solid ${active.color}25`, color: active.color }}>{skill}</span>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>Target Certifications</div>
            <div className="space-y-1.5">
              {active.certs.map(cert => (
                <div key={cert} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                  <Award size={11} style={{ color: active.color }} />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          {/* Top Companies */}
          <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>Top Companies</div>
            <div className="space-y-2">
              {active.company.map((c, i) => (
                <div key={c} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Building2 size={11} style={{ color: "var(--burgundy-light)" }} />
                    <span style={{ color: "var(--text-secondary)" }}>{c}</span>
                  </div>
                  <div className="flex">
                    {Array.from({ length: 3 - i }).map((_, j) => <Star key={j} size={8} fill="currentColor" style={{ color: active.color }} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industry Demand */}
          <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={11} style={{ color: "#22c55e" }} />
              <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>AI Industry Demand</div>
            </div>
            <div className="space-y-2">
              {industryDemand.map(d => (
                <div key={d.year}>
                  <div className="flex justify-between text-[9px] font-bold mb-0.5" style={{ color: "var(--text-muted)" }}>
                    <span>{d.year}</span>
                    <span style={{ color: "#22c55e" }}>{d.demand}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${d.demand}%`, background: "linear-gradient(90deg, #22c55e88, #22c55e)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation */}
          <div className="rounded-2xl p-4" style={{ background: "rgba(107,18,56,0.08)", border: "1px solid rgba(107,18,56,0.15)" }}>
            <div className="flex items-center gap-2 mb-2">
              <Zap size={11} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>AI Recommendation</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Focus on Python + ML fundamentals now. The jump from current role to AI Engineer is achievable within 12 months given your existing engineering background.
            </p>
            <Link href="/features/learning-path" className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold" style={{ color: "var(--burgundy-light)", textDecoration: "none" }}>
              View Learning Path <ChevronRight size={10} />
            </Link>
          </div>
        </div>
      </div>

      {/* Salary growth timeline */}
      <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={14} style={{ color: "#22c55e" }} />
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Salary Growth Projection</span>
        </div>
        <div className="flex items-end gap-4 h-24">
          {roadmapSteps.map((s, i) => {
            const salMin = parseInt(s.salary.replace(/[^0-9]/g, "").slice(0, 3));
            const pct = (salMin / 420) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-lg transition-all duration-300 cursor-pointer" style={{ height: `${pct}%`, background: activeStep === i ? s.color : `${s.color}55`, minHeight: "8px" }} onClick={() => setActiveStep(i)} />
                <div className="text-[9px] font-bold" style={{ color: activeStep === i ? s.color : "var(--text-faint)" }}>{s.year}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
