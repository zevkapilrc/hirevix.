"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, Sparkles, ArrowDown, ArrowRight, CheckCircle2,
  TrendingUp, Award, Zap, Shield, Target, ChevronRight,
  Briefcase, DollarSign, Layers, Star, Info
} from "lucide-react";

export interface CareerNode {
  id: string;
  title: string;
  role: string;
  level: "Current" | "Entry" | "Mid-Level" | "Senior" | "Lead" | "Executive";
  category: "ai" | "ml" | "ds" | "mlops" | "lead";
  experience: string;
  salaryIndia: string;
  salaryUS: string;
  fitScore: number;
  readinessScore: number;
  description: string;
  skills: string[];
  keyMilestone: string;
  isCurrent?: boolean;
}

interface CareerMapTreeProps {
  activeRole: string;
  onSelectRole: (role: string) => void;
}

const TREE_NODES: {
  current: CareerNode;
  tier1: CareerNode[];
  tier2: CareerNode[];
  tier3: CareerNode;
  tier4: CareerNode;
  tier5: CareerNode;
} = {
  current: {
    id: "current-node",
    title: "Current Baseline",
    role: "AI / DS Student",
    level: "Current",
    category: "ai",
    experience: "0-1 Year",
    salaryIndia: "₹4-6 LPA",
    salaryUS: "$45,000 - $65,000",
    fitScore: 100,
    readinessScore: 100,
    description: "Foundational mastery of Python, Machine Learning basics, and Web APIs.",
    skills: ["Python", "Pandas", "Scikit-Learn", "FastAPI", "Git"],
    keyMilestone: "Resume Verified & Career DNA Initialized",
    isCurrent: true,
  },
  tier1: [
    {
      id: "ai-engineer",
      title: "Branch A: Enterprise AI",
      role: "AI Engineer",
      level: "Mid-Level",
      category: "ai",
      experience: "1-3 Years",
      salaryIndia: "₹12-18 LPA",
      salaryUS: "$130,000 - $165,000",
      fitScore: 96,
      readinessScore: 82,
      description: "Builds production LLM RAG pipelines, Vector DB retrieval, and high-throughput agent systems.",
      skills: ["LangChain", "Qdrant", "FastAPI", "Docker", "Prompt Eval"],
      keyMilestone: "Deploy Enterprise RAG Assistant on AWS/Vercel",
    },
    {
      id: "data-scientist",
      title: "Branch B: Predictive Modeling",
      role: "Data Scientist",
      level: "Mid-Level",
      category: "ds",
      experience: "1-3 Years",
      salaryIndia: "₹10-16 LPA",
      salaryUS: "$120,000 - $155,000",
      fitScore: 91,
      readinessScore: 78,
      description: "Statistical inference, feature engineering, and predictive modeling for business intelligence.",
      skills: ["Statistical Modeling", "PyTorch", "SQL Windowing", "Tableau"],
      keyMilestone: "Ship End-to-End Churn & Revenue Forecaster",
    },
    {
      id: "ml-engineer",
      title: "Branch C: Applied Machine Learning",
      role: "ML Engineer",
      level: "Mid-Level",
      category: "ml",
      experience: "1-3 Years",
      salaryIndia: "₹14-20 LPA",
      salaryUS: "$140,000 - $175,000",
      fitScore: 94,
      readinessScore: 74,
      description: "Develops, trains, fine-tunes, and serves deep neural networks and transformer architectures.",
      skills: ["PyTorch", "Transformers", "CUDA / Triton", "ONNX", "Ray"],
      keyMilestone: "Fine-tune Open LLM (Llama 3.3) with LoRA & vLLM",
    },
  ],
  tier2: [
    {
      id: "mlops-engineer",
      title: "Platform Track",
      role: "MLOps Engineer",
      level: "Senior",
      category: "mlops",
      experience: "3-5 Years",
      salaryIndia: "₹18-28 LPA",
      salaryUS: "$160,000 - $200,000",
      fitScore: 88,
      readinessScore: 68,
      description: "Kubernetes orchestration, automated model registries, monitoring drift, and CI/CD pipelines.",
      skills: ["Kubernetes", "MLflow", "Terraform", "Docker", "Prometheus"],
      keyMilestone: "Automate Continuous Model Training & Canary Deployments",
    },
    {
      id: "senior-ds",
      title: "Analytics Track",
      role: "Senior Data Scientist",
      level: "Senior",
      category: "ds",
      experience: "3-5 Years",
      salaryIndia: "₹18-26 LPA",
      salaryUS: "$155,000 - $195,000",
      fitScore: 89,
      readinessScore: 72,
      description: "Leads experimental design, causal inference, and algorithmic strategy for core product engines.",
      skills: ["Causal Inference", "BigQuery / Snowflake", "A/B Testing", "Spark"],
      keyMilestone: "Design Multi-Armed Bandit Experimentation Engine",
    },
    {
      id: "senior-ai-engineer",
      title: "Systems Track",
      role: "Senior AI Engineer",
      level: "Senior",
      category: "ai",
      experience: "3-5 Years",
      salaryIndia: "₹22-32 LPA",
      salaryUS: "$175,000 - $225,000",
      fitScore: 95,
      readinessScore: 84,
      description: "Architects autonomous multi-agent swarms, distributed vector caches, and enterprise safety firewalls.",
      skills: ["LangGraph", "Multi-Agent Systems", "vLLM", "Distributed Cache", "gRPC"],
      keyMilestone: "Production Multi-Agent Autonomous Workflow Cluster",
    },
  ],
  tier3: {
    id: "ai-architect",
    title: "Consolidated Milestone",
    role: "AI Systems Architect",
    level: "Lead",
    category: "ai",
    experience: "5-8 Years",
    salaryIndia: "₹35-50 LPA",
    salaryUS: "$220,000 - $310,000",
    fitScore: 92,
    readinessScore: 60,
    description: "Sets architectural strategy, multi-cloud LLM infrastructure, data governance, and high-scale inference cost economics.",
    skills: ["Enterprise Cloud Infra", "Inference Cost Optimization", "System Architecture", "Security & Governance"],
    keyMilestone: "Architect $5M+ Enterprise Cloud AI Migration & Tier-1 Governance",
  },
  tier4: {
    id: "ai-lead",
    title: "Leadership Horizon",
    role: "Head of AI / VP of Engineering",
    level: "Executive",
    category: "lead",
    experience: "8+ Years",
    salaryIndia: "₹60-90 LPA+",
    salaryUS: "$320,000 - $480,000+",
    fitScore: 88,
    readinessScore: 50,
    description: "Executive technical leadership, executive board strategy, talent hiring, and organizational AI transformation.",
    skills: ["Executive Strategy", "P&L Management", "Team Scaling", "R&D Roadmapping"],
    keyMilestone: "Scale 40+ Person AI & Engineering Organization to Unicorn Valuation",
  },
  tier5: {
    id: "chief-ai-officer",
    title: "Peak Executive",
    role: "Chief AI Officer (CAIO)",
    level: "Executive",
    category: "lead",
    experience: "10+ Years",
    salaryIndia: "₹1 Cr+",
    salaryUS: "$500,000+",
    fitScore: 85,
    readinessScore: 40,
    description: "C-suite executive defining corporate AI strategy, intellectual property, and global market positioning.",
    skills: ["Corporate Strategy", "AI Governance", "M&A", "Enterprise Vision"],
    keyMilestone: "Lead Global Corporate AI Transformation Strategy",
  },
};

export function CareerMapTree({ activeRole, onSelectRole }: CareerMapTreeProps) {
  const [hoveredNode, setHoveredNode] = useState<CareerNode | null>(null);

  const isRoleActive = (roleName: string) => {
    return activeRole.toLowerCase().includes(roleName.toLowerCase()) || roleName.toLowerCase().includes(activeRole.toLowerCase());
  };

  const renderNodeCard = (node: CareerNode, isFeatured?: boolean) => {
    const active = isRoleActive(node.role);
    const isCurrent = node.isCurrent;

    return (
      <div
        key={node.id}
        onMouseEnter={() => setHoveredNode(node)}
        onMouseLeave={() => setHoveredNode(null)}
        onClick={() => {
          if (!isCurrent) onSelectRole(node.role);
        }}
        className={`group relative rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer border ${
          isCurrent
            ? "bg-indigo-50/80 border-2 border-[#E6E1EC] shadow-md"
            : active
            ? "bg-rose-50/90 border-2 border-[#5F4A8B] shadow-lg ring-2 ring-[#5F4A8B]/20 scale-[1.02]"
            : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#F2D2D2]/50 hover:bg-rose-50/30 hover:shadow-md"
        }`}
      >
        {/* Glow pill badge */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            {isCurrent ? (
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-forest-900"></span>
              </span>
            ) : active ? (
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5F4A8B]"></span>
              </span>
            ) : (
              <span className="h-2 w-2 rounded-full bg-slate-300"></span>
            )}
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
              isCurrent ? "text-[#5F4A8B] font-extrabold" : active ? "text-[#28252D] font-extrabold" : "text-[#7E778B]"
            }`}>
              {isCurrent ? "YOU ARE HERE" : node.level}
            </span>
          </div>

          <div className="flex items-center gap-1 font-mono text-[11px] font-bold">
            <span className={active ? "text-[#28252D]" : isCurrent ? "text-[#5F4A8B]" : "text-[#287A55]"}>
              {node.fitScore}% Fit
            </span>
          </div>
        </div>

        {/* Role Title */}
        <h4 className="text-base sm:text-lg font-bold text-[#28252D] tracking-tight group-hover:text-[#5F4A8B] transition-colors">
          {node.role}
        </h4>
        <p className="text-xs text-[#7E778B] line-clamp-2 mt-1 leading-relaxed">
          {node.description}
        </p>

        {/* Compensation & Experience Row */}
        <div className="mt-3 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-1 text-[#575163] font-bold">
            <DollarSign size={13} className="text-emerald-600 shrink-0" />
            <span>{node.salaryIndia}</span>
          </div>
          <span className="text-[#7E778B] text-[11px]">{node.experience}</span>
        </div>

        {/* Skills pill summary */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {node.skills.slice(0, 3).map((s) => (
            <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
              {s}
            </span>
          ))}
          {node.skills.length > 3 && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 text-[#7E778B]">
              +{node.skills.length - 3}
            </span>
          )}
        </div>

        {/* Active Selection Indicator */}
        {active && (
          <div className="mt-3 py-1.5 px-3 rounded-lg bg-gradient-to-r from-rose-100 to-amber-100 border border-[#F2D2D2]/50 text-center text-[11px] font-mono font-bold text-[#28252D] flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-[#28252D]" />
            <span>ACTIVE PATH TARGET</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 text-[#28252D] overflow-hidden shadow-md space-y-8">
      
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Compass size={13} className="text-[#28252D] animate-spin" style={{ animationDuration: "12s" }} />
            <span>FLAGSHIP CAREER PROGRESSION RADAR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#28252D]">
            “You Are Here” Interactive Career Map
          </h2>
          <p className="text-xs sm:text-sm text-[#7E778B] mt-1 max-w-2xl">
            Live interactive tree showing your current verified coordinates and multi-branch trajectories into executive AI leadership. Click any node to recalibrate the entire page.
          </p>
        </div>

        {/* Selected target indicator */}
        <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#FDF0F0] border border-[#F2D2D2]/50 flex items-center justify-center text-[#28252D]">
            <Target size={18} />
          </div>
          <div>
            <span className="text-[10px] text-[#7E778B] uppercase font-mono tracking-wider block">Active Selection</span>
            <strong className="text-sm font-bold text-[#28252D]">{activeRole}</strong>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          THE MULTI-TIER TREE GRAPH
          ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto space-y-8 pt-2">

        {/* ROOT: YOU ARE HERE */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-md">
            {renderNodeCard(TREE_NODES.current)}
          </div>
          
          {/* Animated Connecting SVG Stem */}
          <div className="flex flex-col items-center my-2">
            <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-500 via-rose-500 to-[#5F4A8B] relative">
              <span className="absolute top-1/2 -left-1 w-2.5 h-2.5 rounded-full bg-[#5F4A8B] animate-ping opacity-75"></span>
            </div>
            <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC] font-bold">
              3 HIGH-GROWTH PATHWAYS AVAILABLE
            </span>
            <div className="w-0.5 h-6 bg-gradient-to-b from-[#5F4A8B] to-slate-300"></div>
          </div>
        </div>

        {/* TIER 1: 3 PRIMARY BRANCHES */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TREE_NODES.tier1.map((n) => renderNodeCard(n))}
          </div>

          {/* Connecting Branching Grid */}
          <div className="flex justify-around my-2 text-[#575163]">
            <div className="w-0.5 h-8 bg-slate-300"></div>
            <div className="w-0.5 h-8 bg-slate-300"></div>
            <div className="w-0.5 h-8 bg-slate-300"></div>
          </div>
        </div>

        {/* TIER 2: SENIOR SPECIALIZATIONS */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TREE_NODES.tier2.map((n) => renderNodeCard(n))}
          </div>

          {/* Convergence Stem */}
          <div className="flex flex-col items-center my-4">
            <div className="w-full max-w-md h-0.5 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <div className="w-0.5 h-8 bg-gradient-to-b from-slate-300 to-[#5F4A8B]"></div>
            <span className="text-[10px] font-mono text-[#28252D] font-bold uppercase tracking-wider bg-[#FDF0F0] px-3 py-1 rounded-full border border-[#F2D2D2]/50">
              CONVERGES TO ARCHITECT LEVEL
            </span>
            <div className="w-0.5 h-6 bg-gradient-to-b from-[#5F4A8B] to-rose-400"></div>
          </div>
        </div>

        {/* TIER 3: AI SYSTEMS ARCHITECT */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-lg">
            {renderNodeCard(TREE_NODES.tier3, true)}
          </div>
          <div className="w-0.5 h-8 bg-gradient-to-b from-[#5F4A8B] to-amber-500 my-2"></div>
        </div>

        {/* TIER 4: HEAD OF AI / VP OF ENGINEERING */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-lg">
            {renderNodeCard(TREE_NODES.tier4, true)}
          </div>
        </div>

      </div>

      {/* Floating Hover Details Box */}
      <AnimatePresence>
        {hoveredNode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xl text-[#28252D]  space-y-2 pointer-events-none"
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#28252D] font-bold">{hoveredNode.title}</span>
              <span className="text-[#287A55] font-bold">{hoveredNode.fitScore}% Match</span>
            </div>
            <div className="text-sm font-bold text-[#28252D]">{hoveredNode.role}</div>
            <p className="text-xs text-[#7E778B]">{hoveredNode.description}</p>
            <div className="text-[11px] font-mono text-[#5F4A8B] font-semibold pt-1">
              Key Milestone: {hoveredNode.keyMilestone}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
