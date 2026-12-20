"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Target, CheckCircle2, Circle, ArrowRight,
  TrendingUp, ShieldCheck, DollarSign, Clock, Zap,
  Briefcase, BarChart3, AlertCircle, Compass
} from "lucide-react";

export interface BranchOption {
  id: string;
  role: string;
  tagline: string;
  fitScore: number;
  initialReadiness: number;
  postUpskillReadiness: number;
  timeToReady: string;
  salaryRangeIndia: string;
  salaryRangeUS: string;
  hiringDemand: "Extreme" | "Very High" | "High";
  automationRisk: "Low (5%)" | "Very Low (2%)" | "Moderate (12%)";
  matchedSkills: string[];
  missingSkills: string[];
  recommendedProject: string;
  primaryAdvantage: string;
}

const BRANCHES: BranchOption[] = [
  {
    id: "ai-engineer",
    role: "AI Engineer",
    tagline: "Build enterprise LLM RAG agents, context caching, and intelligent automation systems.",
    fitScore: 96,
    initialReadiness: 82,
    postUpskillReadiness: 96,
    timeToReady: "4-6 Weeks",
    salaryRangeIndia: "₹14-22 LPA",
    salaryRangeUS: "$135k-$190k",
    hiringDemand: "Extreme",
    automationRisk: "Very Low (2%)",
    matchedSkills: ["Python", "FastAPI", "REST APIs", "Git", "Prompt Engineering"],
    missingSkills: ["Docker", "Qdrant Vector DB", "LangChain / LlamaIndex", "AWS Bedrock"],
    recommendedProject: "Enterprise RAG Assistant with Hybrid Search & Citations",
    primaryAdvantage: "Directly aligns with your verified Python backend and AI coursework.",
  },
  {
    id: "ml-engineer",
    role: "Machine Learning Engineer",
    tagline: "Fine-tune open weights, optimize CUDA kernels, and train deep transformer models.",
    fitScore: 94,
    initialReadiness: 74,
    postUpskillReadiness: 94,
    timeToReady: "8-10 Weeks",
    salaryRangeIndia: "₹16-26 LPA",
    salaryRangeUS: "$145k-$205k",
    hiringDemand: "Extreme",
    automationRisk: "Very Low (2%)",
    matchedSkills: ["Python", "Scikit-Learn", "Data Preprocessing", "Linear Algebra"],
    missingSkills: ["PyTorch / Transformers", "LoRA / PEFT Fine-Tuning", "vLLM Inference", "CUDA"],
    recommendedProject: "Fine-Tuned LLaMA 3.3 Domain Model with LoRA & vLLM Serving",
    primaryAdvantage: "Higher starting compensation tier with heavy demand for transformer optimization.",
  },
  {
    id: "data-scientist",
    role: "Data Scientist",
    tagline: "Uncover predictive insights, design A/B experimentation engines, and build statistical models.",
    fitScore: 91,
    initialReadiness: 79,
    postUpskillReadiness: 93,
    timeToReady: "6-8 Weeks",
    salaryRangeIndia: "₹12-18 LPA",
    salaryRangeUS: "$125k-$175k",
    hiringDemand: "High",
    automationRisk: "Low (5%)",
    matchedSkills: ["Python", "Pandas", "Statistical Analysis", "Data Visualization"],
    missingSkills: ["Advanced SQL Windowing", "Causal Inference", "BigQuery / Snowflake", "Tableau / PowerBI"],
    recommendedProject: "Predictive Customer Churn & Lifetime Value Forecaster with Streamlit Dashboard",
    primaryAdvantage: "Fastest entry ramp into analytics and high product decision influence.",
  },
  {
    id: "mlops-engineer",
    role: "MLOps & AI Platform Architect",
    tagline: "Kubernetes clustering, model registry automation, drift monitoring, and zero-downtime CI/CD.",
    fitScore: 88,
    initialReadiness: 68,
    postUpskillReadiness: 92,
    timeToReady: "10-12 Weeks",
    salaryRangeIndia: "₹18-30 LPA",
    salaryRangeUS: "$155k-$215k",
    hiringDemand: "Very High",
    automationRisk: "Very Low (2%)",
    matchedSkills: ["Python", "Git", "Linux Basics", "API Integration"],
    missingSkills: ["Kubernetes (EKS/GKE)", "MLflow / Kubeflow", "Terraform IAC", "Prometheus & Grafana"],
    recommendedProject: "Automated End-to-End MLOps Pipeline with Continuous Model Retraining & Drift Alerts",
    primaryAdvantage: "Extremely low talent competition with highest recruiter compensation premiums.",
  },
  {
    id: "backend-ai",
    role: "Backend AI Systems Engineer",
    tagline: "High-throughput microservices, vector caching, distributed queues, and resilient API gateways.",
    fitScore: 89,
    initialReadiness: 76,
    postUpskillReadiness: 92,
    timeToReady: "5-7 Weeks",
    salaryRangeIndia: "₹14-22 LPA",
    salaryRangeUS: "$130k-$180k",
    hiringDemand: "High",
    automationRisk: "Low (5%)",
    matchedSkills: ["Python", "FastAPI", "Database Design", "REST APIs"],
    missingSkills: ["Redis Token Bucket Rate Limiting", "Apache Kafka / RabbitMQ", "Docker Compose", "gRPC Microservices"],
    recommendedProject: "Distributed AI Gateway with Redis Token Bucket Rate Limiter & Fallback Queues",
    primaryAdvantage: "Maximizes your core software architecture skills with direct enterprise applicability.",
  },
];

interface CareerBranchSimulatorProps {
  activeRole: string;
  onSelectRole: (role: string) => void;
}

export function CareerBranchSimulator({
  activeRole,
  onSelectRole,
}: CareerBranchSimulatorProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>("ai-engineer");
  const branch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  return (
    <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 text-[#28252D] overflow-hidden shadow-md space-y-8">
      
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>Hirevix. SIGNATURE ENGINE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#28252D]">
            Career Branch Simulator
          </h2>
          <p className="text-xs sm:text-sm text-[#7E778B] mt-1 max-w-2xl">
            Simulate and compare multiple alternative futures in real-time. See how your roadmap, skill requirements, compensation, and readiness scores instantly recalibrate for each direction.
          </p>
        </div>

        <div className="text-right font-mono text-xs text-[#7E778B] hidden md:block">
          Select a branch to test:
        </div>
      </div>

      {/* Branch Selector Cards */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {BRANCHES.map((b) => {
          const isSelected = b.id === selectedBranchId;
          return (
            <button
              key={b.id}
              onClick={() => setSelectedBranchId(b.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? "bg-rose-50/90 border-2 border-[#5F4A8B] shadow-md scale-[1.02]"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:bg-[#FFFFFF] hover:border-[#E6E1EC]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className={isSelected ? "text-[#28252D] font-bold" : "text-[#7E778B]"}>
                  {b.fitScore}% Fit
                </span>
                {isSelected && <span className="h-2 w-2 rounded-full bg-[#5F4A8B] animate-pulse"></span>}
              </div>
              <div className="font-bold text-sm text-[#28252D]">{b.role}</div>
              <div className="text-[10px] font-mono text-[#287A55] font-bold">
                {b.salaryRangeIndia}
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Simulated Branch Panel */}
      <div className="relative z-10 p-6 sm:p-8 rounded-3xl bg-slate-50/70 border border-[#E6E1EC] space-y-6">
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E6E1EC] pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#FDF0F0] text-[#28252D] border border-[#F2D2D2]/50">
                SIMULATED TRAJECTORY
              </span>
              <span className="text-xs font-mono text-[#7E778B]">{branch.hiringDemand} Demand</span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#28252D]">{branch.role}</h3>
            <p className="text-xs text-[#7E778B] max-w-2xl">{branch.tagline}</p>
          </div>

          {/* Readiness Shift Gauge */}
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-4 shrink-0 font-mono shadow-xs">
            <div>
              <span className="text-[10px] text-[#7E778B] uppercase block font-bold">Job Readiness Shift</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg text-[#7E778B] font-bold">{branch.initialReadiness}%</span>
                <span className="text-[#287A55] font-extrabold">→ {branch.postUpskillReadiness}%</span>
              </div>
            </div>
            <div className="w-[1px] h-10 bg-[#E6E1EC]" />
            <div>
              <span className="text-[10px] text-[#7E778B] uppercase block font-bold">Est. Upskill Time</span>
              <span className="text-sm font-bold text-[#28252D] block mt-0.5">{branch.timeToReady}</span>
            </div>
          </div>
        </div>

        {/* 4-Column Metric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-2xs">
            <span className="text-[10px] text-[#7E778B] uppercase font-bold">India Compensation</span>
            <div className="text-base font-extrabold text-[#287A55]">{branch.salaryRangeIndia}</div>
            <span className="text-[10px] text-[#7E778B]">US: {branch.salaryRangeUS}</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-2xs">
            <span className="text-[10px] text-[#7E778B] uppercase font-bold">Market Competition</span>
            <div className="text-base font-extrabold text-[#28252D]">Moderate (42%)</div>
            <span className="text-[10px] text-[#287A55] font-bold">High hiring velocity</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-2xs">
            <span className="text-[10px] text-[#7E778B] uppercase font-bold">AI Automation Risk</span>
            <div className="text-base font-extrabold text-[#5F4A8B]">{branch.automationRisk}</div>
            <span className="text-[10px] text-[#7E778B]">Core architectural role</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-2xs">
            <span className="text-[10px] text-[#7E778B] uppercase font-bold">Candidate Advantage</span>
            <div className="text-xs font-bold text-[#28252D] leading-snug">{branch.primaryAdvantage}</div>
          </div>
        </div>

        {/* Skills Needed (Matched vs Missing Gaps) */}
        <div className="grid md:grid-cols-2 gap-6 pt-2 font-mono text-xs">
          
          {/* Matched Skills */}
          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-[#CBE3D6] space-y-3">
            <div className="flex items-center justify-between text-[#287A55] font-bold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} /> Skills You Already Have ({branch.matchedSkills.length})
              </span>
              <span className="text-[10px] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">Verified</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {branch.matchedSkills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#CBE3D6] text-[#287A55] text-[11px] font-bold shadow-2xs">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="p-5 rounded-2xl bg-rose-50/70 border border-[#F2D2D2]/50 space-y-3">
            <div className="flex items-center justify-between text-[#B74747] font-bold">
              <span className="flex items-center gap-1.5">
                <Circle size={15} /> Skills You Need to Acquire ({branch.missingSkills.length})
              </span>
              <span className="text-[10px] bg-[#FDF0F0] px-2 py-0.5 rounded border border-[#F2D2D2]/50">Required</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {branch.missingSkills.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#F2D2D2]/50 text-[#B74747] text-[11px] font-bold shadow-2xs">
                  ○ {s}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Project to Build for this branch */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 text-xs">
            <span className="text-[10px] font-mono text-[#5F4A8B] uppercase font-bold">Recommended Keystone Project</span>
            <div className="font-bold text-[#28252D] text-sm">{branch.recommendedProject}</div>
            <p className="text-[#7E778B] text-[11px]">Building this single project validates all {branch.missingSkills.length} missing skill gaps simultaneously on your resume.</p>
          </div>

          {/* Action to adopt this direction */}
          <button
            onClick={() => onSelectRole(branch.role)}
            className="px-6 py-3 rounded-xl text-xs font-mono font-bold text-white bg-gradient-to-r from-[#000000] to-[#DC2626] hover:from-[#B42318] hover:to-[#F43F5E] shadow-md shadow-rose-900/20 cursor-pointer flex items-center justify-center gap-2 shrink-0 transition-all"
          >
            <Target size={14} />
            <span>Adopt {branch.role} Path →</span>
          </button>
        </div>

      </div>

    </div>
  );
}
