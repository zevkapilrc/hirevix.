"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Brain, FileText, Target, Mic, Briefcase, Award, TrendingUp,
  Sparkles, CheckCircle2, ArrowRight, Zap, Trophy, Shield
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import Link from "next/link";

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

export function CareerDashboard() {
  const { resumeData } = useResume();
  const { user } = useFirebaseAuth();

  const displayName = user?.displayName || "Kapil";

  // Base mock stats matching prompt defaults if not parsed
  const scores = resumeData?.scores || {};
  const careerScoreVal = scores.careerReadiness || 92;
  const atsScoreVal = scores.ats || 89;
  const interviewReadyVal = scores.recruiter || 74;
  const jobReadyVal = scores.resume || 81;
  const salaryPotentialVal = "₹14.8 LPA";
  const confidenceVal = scores.aiConfidence || 96;

  // Animating values
  const careerScore = useCountUp(careerScoreVal);
  const atsScore = useCountUp(atsScoreVal);
  const interviewReady = useCountUp(interviewReadyVal);
  const jobReady = useCountUp(jobReadyVal);
  const confidence = useCountUp(confidenceVal);

  const CARDS = [
    {
      title: "Overall Career Score",
      value: `${careerScore}/100`,
      icon: Trophy,
      desc: "Holistic evaluation of skill stack, experience, and profile authority.",
      color: "from-amber-400 to-orange-500",
      accent: "#E2CFA0",
      link: "/skill-dna"
    },
    {
      title: "ATS Compatibility",
      value: `${atsScore}%`,
      icon: Target,
      desc: "Formatting parse success, matching keyword density, and heading indexing.",
      color: "from-sky-400 to-blue-500",
      accent: "#0EA5E9",
      link: "/resume-ai"
    },
    {
      title: "Interview Readiness",
      value: `${interviewReady}%`,
      icon: Mic,
      desc: "Adherence to STAR structure, behavioral answer alignment, and technical vocabulary.",
      color: "from-pink-400 to-rose-500",
      accent: "#C4486E",
      link: "/interview"
    },
    {
      title: "Job Market Fit",
      value: `${jobReady}%`,
      icon: Briefcase,
      desc: "Profile overlap with current target postings, tech stacks, and domain demands.",
      color: "from-emerald-400 to-teal-500",
      accent: "#10B981",
      link: "/job-match"
    },
    {
      title: "Salary Potential",
      value: salaryPotentialVal,
      icon: TrendingUp,
      desc: "3-year projected trajectory based on skill optimization and negotiation bandwidth.",
      color: "from-violet-400 to-purple-500",
      accent: "#8B5CF6",
      link: "/career-path"
    },
    {
      title: "AI Confidence Engine",
      value: `${confidence}%`,
      icon: Brain,
      desc: "Helix engine confidence index based on data density and validation points.",
      color: "from-cyan-400 to-indigo-500",
      accent: "#06B6D4",
      link: "/skill-dna"
    },
    {
      title: "Hiring Probability",
      value: "High",
      icon: Sparkles,
      desc: "Recruiter screening pass probability calculated across target local listings.",
      color: "from-emerald-500 to-emerald-400",
      accent: "#34D399",
      link: "/job-match"
    },
    {
      title: "Resume Health Index",
      value: "Excellent",
      icon: FileText,
      desc: "Layout clarity, spelling grammar validation, and achievement quantification density.",
      color: "from-amber-500 to-yellow-400",
      accent: "#FBBF24",
      link: "/resume-ai"
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-10">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.04]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-2"
          >
            <span className="tag-burgundy text-[9px] font-black tracking-widest uppercase">System Initialized</span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Helix Engine Synced
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl md:text-4xl text-white mb-2 leading-none"
          >
            Welcome Back, <span className="text-gradient">{displayName}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-text-muted font-medium"
          >
            Your AI Career Brain is fully parsed and online.
          </motion.p>
        </div>

        {/* Quick actions strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="flex items-center gap-3.5"
        >
          <Link href="/resume-ai" className="btn-secondary flex items-center gap-2 text-xs no-underline !px-4 !py-2.5">
            <FileText size={13} />
            Optimize Resume
          </Link>
          <Link href="/interview" className="btn-primary flex items-center gap-2 text-xs no-underline !px-4 !py-2.5">
            <Mic size={13} />
            Practice Interview
          </Link>
        </motion.div>
      </div>

      {/* Grid of 8 metric cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={card.link} className="no-underline group block h-full">
                <div
                  className="card-glass rounded-2xl p-5 border border-white/[0.05] hover:border-white/10 flex flex-col justify-between h-full transition-all duration-300 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
                  style={{
                    background: "rgba(12,12,17,0.4)"
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-[48px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: card.accent + "18" }}
                  />

                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[11px] font-bold text-text-muted group-hover:text-text-secondary transition-colors uppercase tracking-wider">
                        {card.title}
                      </span>
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/[0.04] transition-colors group-hover:border-white/10"
                        style={{ background: "rgba(255,255,255,0.01)" }}
                      >
                        <Icon size={14} className="text-text-muted group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    {/* Value */}
                    <div className="font-display font-black text-2xl mb-2 text-white">
                      {card.value}
                    </div>
                  </div>

                  {/* Expand on hover detail text */}
                  <div className="mt-4 pt-3 border-t border-white/[0.03] text-[10.5px] leading-relaxed text-text-muted group-hover:text-text-secondary transition-colors">
                    {card.desc}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Narrative AI Summary Section */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Helix Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="lg:col-span-8 card-glass rounded-2xl p-6 border border-white/[0.05] relative overflow-hidden"
          style={{ background: "rgba(12,12,17,0.4)" }}
        >
          {/* Subtle orb */}
          <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(122,27,62,0.05)_0%,transparent_70%)] blur-[40px] pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-xl bg-burgundy/10 border border-burgundy-light/20 flex items-center justify-center text-burgundy-light">
              <Brain size={16} className="animate-pulse" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-white leading-none mb-1">Helix Executive Summary</h3>
              <p className="text-[9px] uppercase tracking-wider text-text-muted font-mono">synthesized global roadmap analysis</p>
            </div>
          </div>

          <div className="text-xs leading-relaxed text-text-secondary space-y-4">
            <p>
              {resumeData?.aiInsights?.summary ||
                "Based on the parsed Career Intelligence Object, you demonstrate exceptional coding architecture credentials with 92% scoring in Problem Solving. Your current skill DNA holds high-level certifications, but highlights critical gap parameters in System Design and team execution timelines."}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6 pt-5 border-t border-white/[0.03]">
              <div>
                <h4 className="font-bold text-[11px] text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-emerald-400" />
                  Key Strengths
                </h4>
                <ul className="space-y-1.5 pl-4 list-disc text-text-muted text-[11px]">
                  {(resumeData?.aiInsights?.strengths?.slice(0, 3) || [
                    "Strong component design patterns using modern React Hooks",
                    "Advanced query optimization techniques with SQL schemas",
                    "Excellent Git pipeline documentation and flow"
                  ]).map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[11px] text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Zap size={12} className="text-burgundy-light" />
                  Immediate Gaps
                </h4>
                <ul className="space-y-1.5 pl-4 list-disc text-text-muted text-[11px]">
                  {(resumeData?.aiInsights?.weaknesses?.slice(0, 3) || [
                    "Missing core deployment paradigms in CI/CD pipelines",
                    "Lower density of state container libraries (Redux Toolkit)",
                    "Weak quantification metrics in previous bullet points"
                  ]).map((wk, i) => (
                    <li key={i}>{wk}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Side Panel: Recent activity / quick tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-4 flex flex-col gap-5"
        >
          {/* Action item block */}
          <div className="card-glass rounded-2xl p-5 border border-white/[0.05] bg-[#0A0A0F]/50">
            <h3 className="font-heading font-bold text-xs text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap size={14} className="text-burgundy-light" />
              Immediate Strategy
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { label: "Target Skills GAP", desc: "Unlock 3 AWS nodes in Learning Roadmap", action: "/learning-roadmap" },
                { label: "Mock Interview Simulation", desc: "Attempt Frontend behavior loop #3", action: "/interview" },
                { label: "Quantify Bullet Points", desc: "Rewrite experience metrics with AI helper", action: "/resume-ai" }
              ].map((item, idx) => (
                <Link key={idx} href={item.action} className="no-underline group">
                  <div className="p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/[0.04] flex items-center justify-between transition-all cursor-pointer">
                    <div className="min-w-0 pr-3">
                      <p className="text-[11px] font-bold text-white leading-none mb-1 group-hover:text-burgundy-light transition-colors">{item.label}</p>
                      <p className="text-[10px] text-text-muted truncate leading-tight">{item.desc}</p>
                    </div>
                    <ArrowRight size={12} className="text-text-faint group-hover:text-white transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
