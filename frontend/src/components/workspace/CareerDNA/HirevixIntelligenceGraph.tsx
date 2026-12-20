"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  ArrowRight,
  Target,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  BookOpen,
  Briefcase,
  GraduationCap,
  Layers,
  ExternalLink,
  Zap,
  Award,
  Code2,
  FileText,
  Activity,
  ArrowDown,
  BrainCircuit,
  Workflow
} from "lucide-react";

interface IntelligenceGraphProps {
  careerDNA?: any;
  onSelectAction?: (action: any) => void;
}

export function HirevixIntelligenceGraph({ careerDNA, onSelectAction }: IntelligenceGraphProps) {
  const [activeNode, setActiveNode] = useState<string>("intelligence_engine");

  const dna = careerDNA || {
    academicIdentity: { streamName: "Electronics & Communication Engineering", degree: "B.Tech" },
    professionalIdentity: { name: "Candidate", currentRole: "3rd Year Student / Fresher" },
    careerIntent: { intentRole: "Embedded Systems Engineer", isTransition: false },
    careerReadiness: { compositeScore: 78 },
    nextBestAction: {
      title: "Add deployment evidence (FreeRTOS / Docker) to your strongest project",
      why: "It is currently your biggest gap for competitive Embedded / AI Engineer positions.",
      category: "Project Improvement",
      impact: "+7% Career Readiness & +14% Recruiter Shortlist Rate",
      ctaText: "Fix in Resume Forge",
      ctaLink: "/resume-ai",
    },
  };

  const intent = dna.careerIntent || {};
  const targetRole = intent.intentRole || "Embedded Systems Engineer";
  const streamName = dna.academicIdentity?.streamName || "Engineering";
  const isTransition = intent.isTransition || false;

  const nodeDetails: Record<string, { title: string; subtitle: string; desc: string; metrics: string[]; link?: string; linkText?: string }> = {
    user_profile: {
      title: "Universal Career Profile",
      subtitle: "The persistent professional identity layer",
      desc: "Single source of truth containing verified academic credentials, verified skills, quantified projects, and career intent.",
      metrics: [`Domain: ${streamName}`, `Target: ${targetRole}`, `Evidence Confidence: 94%`],
      link: "/profile",
      linkText: "View Full Profile",
    },
    entity_education: {
      title: "Education Identity",
      subtitle: "Academic track & specialization",
      desc: dna.academicIdentity?.degree + " in " + streamName + " · Rigor evaluation calibrated to accredited branch standards.",
      metrics: ["Accredited Syllabus", "Discipline Calibration", "Graduation 2026"],
    },
    entity_skills: {
      title: "Skills Inventory",
      subtitle: "Verified competencies & taxonomy",
      desc: "Continuous multi-level skill evaluation: Strong, Developing, Emerging, and Missing for target role.",
      metrics: ["Verified Skills: 12", "Missing Target Skills: 4", "Proficiency Grounded"],
      link: "/resume-ai",
      linkText: "Inspect Skill Map",
    },
    entity_projects: {
      title: "Project Architecture",
      subtitle: "Technical depth & deployment evidence",
      desc: "AST and content-level inspection of projects checking for measurable scale, performance latency, and live deployment links.",
      metrics: ["Avg Depth: 84%", "Scale Metrics: 2", "Deployment: 1"],
      link: "/resume-ai",
      linkText: "View Project Audit",
    },
    entity_experience: {
      title: "Experience Evidence",
      subtitle: "Tenure & operational ownership",
      desc: "Quantifies responsibilities, cross-functional collaboration, and verified industry tenure.",
      metrics: ["Stage: Student / Fresher", "Verified Ownership", "Zero Hallucination"],
    },
    entity_goals: {
      title: "Career Goals & Intent",
      subtitle: "Target roles & transition status",
      desc: `Active trajectory targeting ${targetRole}. ${isTransition ? "Seamless transition active - historical context preserved." : "Direct branch pathway."}`,
      metrics: [`Target: ${targetRole}`, `Mode: ${isTransition ? "Active Transition" : "Direct Alignment"}`],
    },
    intelligence_engine: {
      title: "Hirevix. Intelligence Engine",
      subtitle: "Multi-vector calibration layer",
      desc: `Understands how your ${streamName} background maps directly to ${targetRole} requirements without generic ATS matching.`,
      metrics: ["Deterministic 28-Point Audit", "Branch Calibration", "9-Vector Health Scoring"],
    },
    module_resume_forge: {
      title: "Resume Forge",
      subtitle: "Tailored for " + targetRole,
      desc: "Live resume builder with context preloaded from your target role. Generates STAR bullet enhancements without overwriting original content.",
      metrics: ["ATS Optimized: 88/100", "STAR Grounded", "Role-Tailored"],
      link: "/resume-ai",
      linkText: "Open Resume Forge",
    },
    module_career_path: {
      title: "Career Path",
      subtitle: streamName + " → " + targetRole,
      desc: "Visual step-by-step roadmap from current academic standing to entry-level hire, senior role, and 5-year leadership horizon.",
      metrics: ["4-Stage Roadmap", "Skill Progression", "Milestones"],
      link: "/career-path",
      linkText: "Explore Career Path",
    },
    module_jobs: {
      title: "Jobs Matching",
      subtitle: "Live roles for " + targetRole,
      desc: "Personalized match scoring explaining why you match and pinpointing exact gaps so you can apply with confidence.",
      metrics: ["14 Matched Roles", "Top Fit: 87%", "Eligibility Grounded"],
      link: "/jobs",
      linkText: "Browse Matched Jobs",
    },
    module_interview: {
      title: "Interview Arena",
      subtitle: targetRole + " Domain Arena",
      desc: "AI mock interviewer simulating technical, project-depth, and HR rounds calibrated to your branch and target company.",
      metrics: ["Domain Specific", "Real-Time Scoring", "Weakness Feedback"],
      link: "/interview",
      linkText: "Practice in Arena",
    },
    module_career_radar: {
      title: "Career Radar",
      subtitle: "Emerging Market Signals",
      desc: `Analyzes hiring velocity, emerging tools, and salary trends for ${targetRole} to keep your skills ahead of the curve.`,
      metrics: ["High Market Demand", "Emerging Tech Signals", "Compensation Intel"],
      link: "/career-radar",
      linkText: "View Radar Intel",
    },
    next_best_action: {
      title: "Next Best Action",
      subtitle: "Convergence of all intelligence modules",
      desc: dna.nextBestAction?.why || "Single highest ROI activity calculated from your current gaps.",
      metrics: [dna.nextBestAction?.category || "Project Improvement", dna.nextBestAction?.impact || "+7% Readiness"],
      link: dna.nextBestAction?.ctaLink || "/resume-ai",
      linkText: dna.nextBestAction?.ctaText || "Fix in Resume Forge",
    },
  };

  const currentDetail = nodeDetails[activeNode] || nodeDetails.intelligence_engine;

  return (
    <div className="space-y-8">
      
      {/* ── HEADER EXPLANATION ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6E1EC] pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold mb-2">
              <BrainCircuit size={13} className="text-[#28252D]" />
              <span>Hirevix. Career Intelligence Architecture</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#28252D] tracking-tight">
              The Hirevix. Intelligence Graph
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-[#FFFFFF] px-3.5 py-1.5 rounded-xl border border-[#ECEAE6] text-xs">
            <ShieldCheck size={14} className="text-[#3F6B4A]" />
            <span className="text-[#374151] font-medium">Persistent Context · Never Resets</span>
          </div>
        </div>

        <p className="text-sm text-[#4B5563] leading-relaxed max-w-4xl">
          Hirevix. doesn&apos;t simply offer isolated tools. Every module reads from your <strong>Universal Career Profile</strong>, processes your verified evidence through our branch-calibrated <strong>Intelligence Engine</strong>, dynamically adapts all 5 operational suites, and continuously calculates your single <strong>Next Best Action</strong>.
        </p>
      </div>

      {/* ── INTERACTIVE GRAPH CANVAS (3-TIER HIERARCHY) ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#ECEAE6] p-6 sm:p-10 space-y-8 relative overflow-hidden">
        
        {/* TIER 1: USER / CAREER PROFILE ROOT */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setActiveNode("user_profile")}
            className={`p-4 sm:p-5 rounded-2xl border transition-all text-center max-w-md w-full shadow-xs cursor-pointer ${
              activeNode === "user_profile"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-md ring-4 ring-[#5F4A8B]/15"
                : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
            }`}
          >
            <span className={`text-[10.5px] font-mono font-bold uppercase tracking-wider block ${
              activeNode === "user_profile" ? "text-white/80" : "text-[#28252D]"
            }`}>
              Central Intelligence Source
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-normal mt-0.5">
              USER / CAREER PROFILE
            </h3>
            <p className={`text-xs mt-1 truncate ${
              activeNode === "user_profile" ? "text-white/80" : "text-[#7E778B]"
            }`}>
              {dna.professionalIdentity?.name} · {streamName}
            </p>
          </button>

          {/* Downward Connector Arrow */}
          <div className="flex flex-col items-center py-2 text-[#9CA3AF]">
            <div className="w-0.5 h-6 bg-[#D1D5DB]" />
            <ArrowDown size={14} className="-mt-1" />
          </div>
        </div>

        {/* TIER 2: 5 ENTITIES (Education, Skills, Projects, Experience, Goals) */}
        <div className="space-y-2">
          <div className="text-center">
            <span className="text-[11px] font-mono uppercase font-bold text-[#7E778B] tracking-wider">
              Profile Evidence Entities
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {[
              { id: "entity_education", label: "EDUCATION", icon: GraduationCap, sub: dna.academicIdentity?.degree || "Degree" },
              { id: "entity_skills", label: "SKILLS", icon: Award, sub: "12 Verified" },
              { id: "entity_projects", label: "PROJECTS", icon: Code2, sub: "Depth 84%" },
              { id: "entity_experience", label: "EXPERIENCE", icon: Briefcase, sub: "Tenure & Level" },
              { id: "entity_goals", label: "GOALS", icon: Target, sub: targetRole },
            ].map((ent) => {
              const Icon = ent.icon;
              const isSelected = activeNode === ent.id;
              return (
                <button
                  key={ent.id}
                  onClick={() => setActiveNode(ent.id)}
                  className={`p-3.5 rounded-xl border transition-all text-center flex flex-col items-center justify-between gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-[#111827] text-white border-[#111827] shadow-sm ring-2 ring-[#111827]/20"
                      : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  <Icon size={16} className={isSelected ? "text-white" : "text-[#28252D]"} />
                  <span className="text-xs font-bold font-mono tracking-tight">{ent.label}</span>
                  <span className={`text-[10px] truncate max-w-full ${
                    isSelected ? "text-white/80" : "text-[#7E778B]"
                  }`}>
                    {ent.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Converging Downward Connector */}
          <div className="flex flex-col items-center py-2 text-[#9CA3AF]">
            <div className="w-0.5 h-6 bg-[#D1D5DB]" />
            <ArrowDown size={14} className="-mt-1" />
          </div>
        </div>

        {/* TIER 3: INTELLIGENCE ENGINE */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setActiveNode("intelligence_engine")}
            className={`p-4 sm:p-5 rounded-2xl border transition-all text-center max-w-lg w-full shadow-xs cursor-pointer ${
              activeNode === "intelligence_engine"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-md ring-4 ring-[#5F4A8B]/15"
                : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Sparkles size={16} className={activeNode === "intelligence_engine" ? "text-white" : "text-[#28252D]"} />
              <h3 className="font-serif text-lg sm:text-xl font-normal">
                INTELLIGENCE ENGINE
              </h3>
            </div>
            <p className={`text-xs mt-1 ${
              activeNode === "intelligence_engine" ? "text-white/80" : "text-[#7E778B]"
            }`}>
              Calibrating {streamName} &rarr; {targetRole} ({isTransition ? "Seamless Transition" : "Direct Match"})
            </p>
          </button>

          {/* Downward Fan-out Connector */}
          <div className="flex flex-col items-center py-2 text-[#9CA3AF]">
            <div className="w-0.5 h-6 bg-[#D1D5DB]" />
            <ArrowDown size={14} className="-mt-1" />
          </div>
        </div>

        {/* TIER 4: 5 ADAPTIVE OUTPUT MODULES */}
        <div className="space-y-2">
          <div className="text-center">
            <span className="text-[11px] font-mono uppercase font-bold text-[#7E778B] tracking-wider">
              Connected Operational Suites (All adapt to context)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {[
              { id: "module_resume_forge", label: "RESUME FORGE", icon: FileText, sub: "STAR Optimizer", href: "/resume-ai" },
              { id: "module_career_path", label: "CAREER PATH", icon: Compass, sub: "Roadmap 4-Stage", href: "/career-path" },
              { id: "module_jobs", label: "JOBS", icon: Briefcase, sub: "14 Matches", href: "/jobs" },
              { id: "module_interview", label: "INTERVIEW ARENA", icon: Code2, sub: "Domain Mock", href: "/interview" },
              { id: "module_career_radar", label: "CAREER RADAR", icon: TrendingUp, sub: "Trends & Signals", href: "/career-radar" },
            ].map((mod) => {
              const Icon = mod.icon;
              const isSelected = activeNode === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveNode(mod.id)}
                  className={`p-3.5 rounded-xl border transition-all text-center flex flex-col items-center justify-between gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-[#111827] text-white border-[#111827] shadow-sm ring-2 ring-[#111827]/20"
                      : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  <Icon size={16} className={isSelected ? "text-white" : "text-[#28252D]"} />
                  <span className="text-xs font-bold font-mono tracking-tight">{mod.label}</span>
                  <span className={`text-[10px] truncate max-w-full ${
                    isSelected ? "text-white/80" : "text-[#7E778B]"
                  }`}>
                    {mod.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Final Convergence Downward Connector */}
          <div className="flex flex-col items-center py-2 text-[#9CA3AF]">
            <div className="w-0.5 h-6 bg-[#D1D5DB]" />
            <ArrowDown size={14} className="-mt-1" />
          </div>
        </div>

        {/* TIER 5: CONVERGENCE NODE - NEXT BEST ACTION */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setActiveNode("next_best_action")}
            className={`p-5 rounded-2xl border transition-all text-center max-w-lg w-full shadow-md cursor-pointer ${
              activeNode === "next_best_action"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] ring-4 ring-[#5F4A8B]/20"
                : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <Zap size={16} className={activeNode === "next_best_action" ? "text-amber-300" : "text-[#28252D]"} />
              <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                activeNode === "next_best_action" ? "text-white/90" : "text-[#28252D]"
              }`}>
                Action Convergence
              </span>
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-normal mt-1">
              NEXT BEST ACTION
            </h3>
            <p className={`text-xs mt-1 font-semibold ${
              activeNode === "next_best_action" ? "text-white/95" : "text-[#28252D]"
            }`}>
              {dna.nextBestAction?.title || "Add deployment evidence to your strongest project"}
            </p>
          </button>
        </div>

      </div>

      {/* ── INSPECTION PANEL (Shows details of whichever node is clicked) ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6E1EC] pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
              Graph Node Inspection
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
              {currentDetail.title}
            </h3>
            <p className="text-xs text-[#7E778B]">
              {currentDetail.subtitle}
            </p>
          </div>

          {currentDetail.link && (
            <Link
              href={currentDetail.link}
              className="hirevix-btn-primary h-[36px] px-4 text-xs font-medium self-start sm:self-auto flex items-center gap-1.5"
            >
              <span>{currentDetail.linkText || "Open Module"}</span>
              <ArrowRight size={13} />
            </Link>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#374151] leading-relaxed max-w-3xl">
          {currentDetail.desc}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {currentDetail.metrics.map((m, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-md bg-[#FFFFFF] text-[#28252D] font-medium border border-[#ECEAE6]"
            >
              {m}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
