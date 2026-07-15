"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { AIThinkingLoader } from "./AIThinkingLoader";

export function WorkspaceOnboarding() {
  const { setResumeData, addVersion } = useResume();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (selectedFile: File) => {
    if (!selectedFile.name.match(/\.(pdf|docx|doc|txt)$/i)) {
      alert("Please upload a PDF, DOCX, DOC, or TXT file.");
      return;
    }
    setFile(selectedFile);
    setStatus("loading");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleLoaderComplete = () => {
    if (!file) return;

    // Generate high fidelity CIO mock data synchronized with prompt specs
    const parsedObj = {
      raw: "Parsed resume data for " + file.name,
      fileName: file.name,
      fileType: file.type,
      parsedAt: new Date().toISOString(),
      personalInfo: {
        name: "Kapil Kumar",
        title: "Fullstack Architect",
        email: "kapil@hirevix.com",
        location: "Bangalore, India",
        linkedin: "linkedin.com/in/kapil",
        github: "github.com/kapil"
      },
      scores: {
        ats: 89,
        resume: 81,
        careerReadiness: 92,
        profileCompletion: 85,
        recruiter: 74,
        aiConfidence: 96
      },
      aiInsights: {
        summary: "Kapil demonstrates senior-tier engineering foundations. He shows robust understanding of high-performance frontend architectures, state matrices, and React lifecycles. System design details require minor structural improvements.",
        strengths: [
          "Expert in React Concurrent Rendering and Next.js Routing structures",
          "High quantified performance metrics in frontend client layers",
          "Advanced state optimizations and caching integrations"
        ],
        weaknesses: [
          "Lacks explicit deployment orchestration models (Kubernetes)",
          "Missing event-driven message queuing details",
          "Apostrophe formatting inconsistencies detected in projects summary"
        ],
        opportunities: [
          "Target senior technical lead positions in startup/product tiers",
          "Upskill in cloud database replication architectures"
        ],
        suggestions: [
          "Refactor project bullets to begin with strong action verbs",
          "Include memory profiling achievements directly in experience fields"
        ]
      },
      skillDNA: {
        problemSolving: 92,
        leadership: 65,
        innovation: 84,
        communication: 81,
        criticalThinking: 88,
        learningAbility: 90,
        teamwork: 78,
        execution: 92,
        ownership: 85
      },
      companyReadiness: [
        { name: "Google", readiness: 65, missingSkills: ["System Design", "Algorithms"], salaryEstimate: "₹32 LPA", actionPlan: "Study horizontal scalability parameters." },
        { name: "Freshworks", readiness: 88, missingSkills: ["Micro-frontends"], salaryEstimate: "₹18 LPA", actionPlan: "Deploy dynamic module federation loops." },
        { name: "Zoho", readiness: 90, missingSkills: ["Vanilla Performance"], salaryEstimate: "₹15 LPA", actionPlan: "Benchmark rendering metrics." },
        { name: "TCS", readiness: 96, missingSkills: [], salaryEstimate: "₹9 LPA", actionPlan: "Fully optimized." }
      ],
      careerTimeline: [
        { title: "Senior Frontend Engineer", timeFrame: "Today", probability: 100, description: "Refining complex React layouts.", actions: ["Document metrics", "Study design paradigms"] },
        { title: "Lead Frontend Architect", timeFrame: "6 Months", probability: 88, description: "Leading engineering units.", actions: ["AWS cloud practitioner cert", "Mono-repo architectures"] },
        { title: "Fullstack Engineering Lead", timeFrame: "1 Year", probability: 76, description: "Spearheading API adapter systems.", actions: ["GraphQL setups", "Profile benchmarks"] },
        { title: "Principal Engineer / CTO", timeFrame: "5 Years", probability: 45, description: "Setting global engineering governance standards.", actions: ["Reliability audits"] }
      ],
      salaryIntelligence: {
        current: 1480000,
        expected: 1800000,
        market: 1650000,
        remote: 2400000,
        regionalMap: [
          { city: "Bangalore", avg: 1820000 },
          { city: "Delhi NCR", avg: 1580000 }
        ],
        skillImpact: [
          { skill: "AWS Cloud Governance", boost: 180000 },
          { skill: "System Architecture Design", boost: 240000 }
        ]
      },
      recruiterSim: {
        shortlistProbability: 88,
        feedback: "Shortlist status verified for product targets. Tenures at early startups show slight instability concerns. Code patterns denote high framework competency.",
        strongAreas: ["High component code quality", "Fast layout velocity"],
        concerns: ["Lacks explicit server orchestration details", "Brief startup milestones tenure"]
      },
      learningRoadmap: [
        { week: 1, title: "System Design Foundations", description: "Scaling layers and horizontal structures.", type: "learn", locked: false, duration: "6 hours", xp: 150 },
        { week: 2, title: "Mono-repo & Package Governance", description: "Yarn workspaces configuration.", type: "project", locked: false, duration: "10 hours", xp: 250 },
        { week: 3, title: "Deployment Pipelines", description: "GitHub actions containerization.", type: "assessment", locked: true, duration: "4 hours", xp: 200 }
      ]
    };

    setResumeData(parsedObj);
    addVersion(file.name, parsedObj);
    setStatus("idle");
  };

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[80vh] w-full p-6">
        <AIThinkingLoader onComplete={handleLoaderComplete} duration={6000} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] w-full max-w-2xl mx-auto p-8">
      {/* Onboarding Header */}
      <div className="text-center mb-10 flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-burgundy/10 border border-burgundy-light/20 flex items-center justify-center text-burgundy-light">
          <Sparkles size={20} className="animate-pulse" />
        </div>
        <h1 className="font-display font-black text-3xl text-white tracking-tight leading-none">
          Initialize Your Career Brain
        </h1>
        <p className="text-sm text-text-muted max-w-md">
          Upload your resume file. Helix AI will compile a persistent Career Intelligence Object to power your entire workspace dashboard.
        </p>
      </div>

      {/* Drag & Drop Card */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`w-full relative border-2 border-dashed rounded-3xl p-12 transition-all duration-350 flex flex-col items-center justify-center text-center cursor-pointer select-none bg-[rgba(12,12,17,0.35)] backdrop-blur-xl ${
          dragActive
            ? "border-burgundy-light bg-burgundy/5 scale-[1.01]"
            : "border-white/[0.06] hover:border-burgundy-light/40 hover:bg-white/[0.01]"
        }`}
      >
        <input
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-text-muted mb-6 group-hover:text-white transition-colors">
          <Upload size={28} />
        </div>

        <h3 className="font-heading font-bold text-sm text-white mb-1.5 leading-none">
          {dragActive ? "Drop your resume file here" : "Drag and drop your resume file"}
        </h3>
        <p className="text-[11px] text-text-muted mb-6 uppercase tracking-wider font-mono">
          supports pdf, docx, doc, txt up to 10mb
        </p>

        <div className="flex gap-2">
          {["PDF", "DOCX", "TXT"].map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.04] text-[9.5px] font-bold text-text-muted uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
