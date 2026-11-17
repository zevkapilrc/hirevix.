"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2, Sparkles, TrendingUp, Target, Plus, CheckCircle2,
  ExternalLink, ArrowRight, Star, AlertTriangle, ShieldCheck, Play, Check
} from "lucide-react";

interface MiniProject {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  skillsGained: string[];
  description: string;
  reason: string;
  hours: number;
  xp: number;
  steps: string[];
}

const MOCK_PROJECTS: MiniProject[] = [
  {
    id: "p1",
    title: "Dockerized Node/Redis Microservice",
    difficulty: "Intermediate",
    skillsGained: ["Docker", "Redis", "Node.js", "Microservices"],
    description: "Build a modular Node.js API containerized with Docker, featuring cached operations utilizing a local Redis instance for high throughput.",
    reason: "Based on missing Docker and Redis skills on your profile compared to target Stripe & Vercel roles.",
    hours: 6,
    xp: 250,
    steps: [
      "Set up Node.js with TypeScript and Express.",
      "Initialize Dockerfile and Docker Compose with Redis backend.",
      "Write caching middleware for mock database requests.",
      "Optimize container build size using multi-stage builds."
    ]
  },
  {
    id: "p2",
    title: "Serverless Image Processing Pipeline",
    difficulty: "Advanced",
    skillsGained: ["AWS Lambda", "S3", "CloudFront", "Serverless Architecture"],
    description: "Architect a pipeline where S3 uploads trigger event-driven AWS Lambda functions to resize, generate thumbnails, and cache images using CloudFront CDN.",
    reason: "Targets your AWS skill gap for Senior Developer and DevOps-leaning positions.",
    hours: 12,
    xp: 450,
    steps: [
      "Configure AWS S3 bucket and upload permissions.",
      "Create serverless configurations using Serverless Framework or AWS SAM.",
      "Write Lambda handlers using Sharp image library.",
      "Attach CloudFront distribution for CDN caching."
    ]
  },
  {
    id: "p3",
    title: "Kubernetes Local Cluster Deployment",
    difficulty: "Advanced",
    skillsGained: ["Kubernetes", "Helm", "CI/CD Pipelines", "Minikube"],
    description: "Deploy a multi-tier web application into a local Minikube cluster using custom Helm charts, configuring load balancers, resource limits, and secrets.",
    reason: "Addresses critical Kubernetes exposure requirements highlighted in target company job listings.",
    hours: 15,
    xp: 500,
    steps: [
      "Install and initialize Minikube/K3s.",
      "Create Helm charts for a frontend client and backend API.",
      "Configure Ingress Controller for routing and SSL simulation.",
      "Test horizontal pod autoscaling (HPA) under simulated load."
    ]
  },
  {
    id: "p4",
    title: "Enterprise OAuth2 & JWT Security Gateway",
    difficulty: "Expert",
    skillsGained: ["OAuth2", "JWT", "Security Protocols", "FastAPI"],
    description: "Create an production-grade API gateway utilizing OAuth2 authentication and JWT token verification with Redis-based session token revocation.",
    reason: "Aligns with advanced security and system robustness requirements for Stripe backend roles.",
    hours: 20,
    xp: 750,
    steps: [
      "Implement FastAPI backend with security middleware.",
      "Set up auth flows (Authorization Code, Refresh token).",
      "Integrate asymmetric key signature verification (RS256).",
      "Stress test and write comprehensive security audit logging."
    ]
  }
];

const DIFFICULTY_STYLES: Record<string, { badge: string; border: string }> = {
  Beginner:     { badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", border: "border-emerald-500/20" },
  Intermediate: { badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", border: "border-cyan-500/20" },
  Advanced:     { badge: "bg-amber-500/10 text-amber-400 border-amber-500/20", border: "border-amber-500/20" },
  Expert:       { badge: "bg-rose-500/10 text-rose-400 border-rose-500/20", border: "border-rose-500/20" },
};

export function MiniProjectsView() {
  const [selectedProject, setSelectedProject] = useState<MiniProject | null>(MOCK_PROJECTS[0]);
  const [projectStates, setProjectStates] = useState<Record<string, "started" | "completed">>({});

  // Sync with localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hirevix_learning_projects");
      if (saved) {
        setProjectStates(JSON.parse(saved));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleToggleProject = (projId: string) => {
    setProjectStates(prev => {
      const current = prev[projId];
      const next: "started" | "completed" = current === "started" ? "completed" : "started";
      const updated: Record<string, "completed" | "started"> = { ...prev, [projId]: next };
      try {
        localStorage.setItem("hirevix_learning_projects", JSON.stringify(updated));
      } catch (e) {
        // ignore
      }
      return updated;
    });
  };

  const handleOpenExternal = (proj: MiniProject) => {
    const topic = proj.skillsGained[0] || "web-development";
    window.open(`https://github.com/topics/${encodeURIComponent(topic.toLowerCase().replace(/\s+/g, "-"))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Project list (Left 2 columns) */}
      <div className="lg:col-span-2 space-y-4">
        {/* Header callout */}
        <div className="rounded-2xl bg-gradient-to-r from-[#7C3AED]/10 to-[#8B5CF6]/5 border border-[#7C3AED]/20 p-4 flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#8B5CF6] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(124,58,237,0.4)]">
            <Sparkles size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-bold text-white/80 leading-snug">
              AI-generated projects mapping your skill gaps
            </p>
            <p className="text-[10px] text-white/35 mt-0.5">
              These projects build missing skills for target roles at Vercel, Stripe, and Google.
            </p>
          </div>
        </div>

        {/* Projects loop */}
        <div className="space-y-3">
          {MOCK_PROJECTS.map((proj) => {
            const isSelected = selectedProject?.id === proj.id;
            const diffStyle = DIFFICULTY_STYLES[proj.difficulty];

            return (
              <motion.div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className={`rounded-2xl border p-5 cursor-pointer transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isSelected
                    ? "border-[#7C3AED]/40 bg-[#7C3AED]/5 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                    : "border-white/[0.06] bg-[#0A0A12] hover:border-white/[0.12] hover:bg-[#0C0C14]"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${diffStyle.badge}`}>
                      {proj.difficulty}
                    </span>
                    <span className="text-[9px] font-mono text-white/30">{proj.hours} hours</span>
                    <span className="text-[9px] font-mono text-[#C9A96E]">+{proj.xp} XP</span>
                  </div>
                  <h3 className="text-[14px] font-bold text-white leading-snug">{proj.title}</h3>
                  <p className="text-[11.5px] text-white/45 mt-1.5 line-clamp-2 leading-relaxed">{proj.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <span className="text-[11px] font-bold text-[#A78BFA] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Details <ArrowRight size={12} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Selected Project Details Panel (Right 1 column) */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0A0A12] p-5 flex flex-col gap-4 self-start sticky top-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${DIFFICULTY_STYLES[selectedProject.difficulty].badge}`}>
                  {selectedProject.difficulty}
                </span>
                <span className="text-[9px] font-mono text-[#C9A96E]">+{selectedProject.xp} XP</span>
              </div>
              <h3 className="text-[15px] font-black text-white leading-snug">{selectedProject.title}</h3>
              <p className="text-[11.5px] text-white/50 mt-2 leading-relaxed">{selectedProject.description}</p>
            </div>

            {/* AI Insights (Why this project?) */}
            <div className="rounded-xl bg-[#7C3AED]/10 border border-[#8B5CF6]/20 p-3 flex gap-2">
              <Target size={14} className="text-[#A78BFA] shrink-0 mt-0.5" />
              <div className="text-[10.5px] text-[#A78BFA] leading-normal font-medium">
                <strong>Why suggest this:</strong> {selectedProject.reason}
              </div>
            </div>

            {/* Skills acquired */}
            <div>
              <div className="text-[9px] font-mono uppercase tracking-wider text-white/20 mb-2">Skills you build</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.skillsGained.map((sk) => (
                  <span key={sk} className="text-[9px] font-semibold px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-white/60">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps / Checklist */}
            <div>
              <div className="text-[9px] font-mono uppercase tracking-wider text-white/20 mb-2">Guided steps</div>
              <div className="space-y-2">
                {selectedProject.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <span className="w-4 h-4 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[9px] text-white/40 shrink-0 font-bold mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-[11px] text-white/50 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => handleToggleProject(selectedProject.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-[12px] font-black uppercase tracking-wider transition-all cursor-pointer border-none shadow-xs ${
                  projectStates[selectedProject.id] === "completed"
                    ? "bg-[#16A34A] hover:bg-[#15803D]"
                    : projectStates[selectedProject.id] === "started"
                    ? "bg-[#0891B2] hover:bg-[#0E7490]"
                    : "bg-[#5B3FD9] hover:bg-[#4A31B8]"
                }`}
              >
                {projectStates[selectedProject.id] === "completed" ? (
                  <>
                    <Check size={14} /> Completed (+{selectedProject.xp} XP)
                  </>
                ) : projectStates[selectedProject.id] === "started" ? (
                  <>
                    <Play size={14} /> In Progress (Mark Done)
                  </>
                ) : (
                  <>
                    <Play size={14} /> Start Project
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleOpenExternal(selectedProject)}
                title="View GitHub Starter Resources"
                className="px-3 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-white/55 hover:text-white transition-colors cursor-pointer"
              >
                <ExternalLink size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
