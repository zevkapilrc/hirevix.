"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { GitFork, TrendingUp, Building2, Award, ArrowRight, Zap, ChevronRight, Star, ScanLine } from "lucide-react";
import Link from "next/link";
import CareerPathVisual from "@/src/components/visuals/CareerPathVisual";

const roadmapSteps = [
  { year: "2026", role: "AI Systems Engineer", level: "Junior", salary: "₹18L - ₹24L", probability: 92, company: ["Google", "Microsoft", "Zeta"], skills: ["Python", "TensorFlow", "MLOps"], certs: ["AWS ML Specialty", "GCP Data Engineer"], color: "#18794E" },
  { year: "2027", role: "ML Engineer", level: "Mid", salary: "₹28L - ₹36L", probability: 81, company: ["Flipkart", "Razorpay", "Swiggy"], skills: ["PyTorch", "Kubernetes", "LLM Serving"], certs: ["GCP Professional Data Engineer"], color: "#245FA8" },
  { year: "2029", role: "Senior AI Engineer", level: "Senior", salary: "₹42L - ₹58L", probability: 67, company: ["Apple", "DeepMind", "NVIDIA"], skills: ["RLHF", "Fine-tuning", "Distributed Training"], certs: ["Certified ML Professional"], color: "#000000" },
  { year: "2032", role: "Lead AI Systems Architect", level: "Lead", salary: "₹65L - ₹85L", probability: 52, company: ["OpenAI", "Anthropic", "Cohere"], skills: ["Team Leadership", "Research", "System Design"], certs: ["Executive ML Architecture"], color: "#5F4A8B" },
  { year: "2035", role: "Principal AI Architect", level: "Principal", salary: "₹1Cr+", probability: 38, company: ["Top Tier Tech"], skills: ["AI Strategy", "Platform Design", "Org Building"], certs: ["Fellowship"], color: "#28252D" },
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
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
        <GitFork className="w-8 h-8 text-[#28252D]" />
      </div>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
        <span>CAREER TRAJECTORY RADAR</span>
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
        Upload your resume first
      </h2>
      <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
        Your 10-year career trajectory and role milestone models are synthesized directly from your verified engineering background.
      </p>
      <Link
        href="/resume/analyze"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
      >
        <ScanLine className="w-4 h-4" />
        <span>Start Free Resume Analysis</span>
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
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Header */}
      <div className="pb-6 border-b border-[#E6E1EC]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <GitFork className="w-3.5 h-3.5 text-[#28252D]" />
          <span>CAREER TRAJECTORY & PROJECTION</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
          Your <span className="text-[#28252D] italic font-serif">10-year</span> trajectory
        </h1>
        <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
          AI-projected career roadmap for <strong className="text-[#28252D]">{resumeData?.personalInfo?.name ?? "you"}</strong> based on current skill velocity, industry demand, and placement data.
        </p>
      </div>

      {/* Career Path Visual */}
      <div className="flex justify-center mb-8">
        <CareerPathVisual className="w-full max-w-[520px]" />
      </div>

      {/* Timeline Ribbon */}
      <div className="relative p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
        <div className="flex items-start gap-0 relative">
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-[#E8DFF0] z-0 mx-8" />

          {roadmapSteps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className="flex-1 flex flex-col items-center gap-3 cursor-pointer transition-all duration-200 relative z-10 bg-transparent border-none p-0"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: activeStep === i ? step.color : "#FFFFFF",
                  border: `2px solid ${activeStep === i ? step.color : "#E6E1EC"}`,
                  boxShadow: activeStep === i ? `0 2px 10px ${step.color}33` : "none",
                  transform: activeStep === i ? "scale(1.1)" : "scale(1)",
                }}
              >
                <span
                  className="text-xs font-bold font-mono"
                  style={{ color: activeStep === i ? "#FFFFFF" : "#536174" }}
                >
                  {step.year.slice(2)}
                </span>
              </div>

              <div className="text-center">
                <div
                  className="text-[11px] font-bold truncate max-w-[100px]"
                  style={{ color: activeStep === i ? "#000000" : "#758196" }}
                >
                  {step.role}
                </div>
                <div className="text-[10px] font-mono font-semibold" style={{ color: step.color }}>
                  {step.year}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Step Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Card */}
        <div className="lg:col-span-2 rounded-2xl p-6 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-5">
          <div className="flex items-start justify-between pb-4 border-b border-[#E6E1EC]">
            <div>
              <div className="text-[11px] font-mono uppercase font-bold tracking-wider mb-1" style={{ color: active.color }}>
                {active.year} · {active.level} Tier
              </div>
              <h2 className="font-display text-2xl font-bold text-[#28252D] m-0">{active.role}</h2>
              <div className="text-base font-extrabold font-mono mt-1 text-[#18794E]">{active.salary}</div>
            </div>
            <div className="text-center px-4 py-2.5 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
              <div className="text-2xl font-black font-numbers text-[#28252D]">{active.probability}%</div>
              <div className="text-[10px] font-mono uppercase font-bold text-[#758196]">Success Rate</div>
            </div>
          </div>

          {/* Probability Bar */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-[#536174] mb-1.5">
              <span>Promotion Probability</span>
              <span className="font-mono" style={{ color: active.color }}>{active.probability}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#FFFFFF]">
              <div
                className="h-2 rounded-full transition-all duration-700"
                style={{ width: `${active.probability}%`, background: active.color }}
              />
            </div>
          </div>

          {/* Skills Needed */}
          <div>
            <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#758196] mb-2">
              Required Core Competencies
            </div>
            <div className="flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Target Certifications */}
          <div>
            <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#758196] mb-2">
              Target Certifications & Credentials
            </div>
            <div className="space-y-2">
              {active.certs.map((cert) => (
                <div key={cert} className="flex items-center gap-2 text-xs text-[#536174]">
                  <Award size={14} className="text-[#28252D] shrink-0" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panels */}
        <div className="space-y-5">
          {/* Top Companies */}
          <div className="rounded-2xl p-5 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#758196] mb-3">
              Target Hiring Companies
            </div>
            <div className="space-y-2.5">
              {active.company.map((c, i) => (
                <div key={c} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Building2 size={13} className="text-[#28252D]" />
                    <span className="font-semibold text-[#28252D]">{c}</span>
                  </div>
                  <div className="flex text-[#28252D]">
                    {Array.from({ length: 3 - i }).map((_, j) => (
                      <Star key={j} size={10} fill="currentColor" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industry Demand */}
          <div className="rounded-2xl p-5 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-[#18794E]" />
              <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#28252D]">
                AI Market Requisition Index
              </div>
            </div>
            <div className="space-y-2">
              {industryDemand.map((d) => (
                <div key={d.year}>
                  <div className="flex justify-between text-[10px] font-mono font-semibold text-[#758196] mb-0.5">
                    <span>{d.year}</span>
                    <span className="text-[#18794E]">{d.demand}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#FFFFFF]">
                    <div className="h-1.5 rounded-full bg-[#18794E]" style={{ width: `${d.demand}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation Box */}
          <div className="rounded-2xl p-5 bg-[#F7F5F2] border border-[#E6E1EC]">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-[#28252D]" />
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#28252D]">
                Next Best Step
              </span>
            </div>
            <p className="text-xs text-[#536174] leading-relaxed m-0">
              Focus on distributed systems and container orchestration now. Accelerate your jump to Senior Engineer with hands-on cluster drills.
            </p>
            <Link
              href="/learning-roadmap"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#28252D] hover:underline no-underline"
            >
              <span>View Learning Modules</span>
              <ChevronRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
