"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Sparkles, Eye, CheckCircle2, ShieldCheck, Zap,
  Wand2, Search, Sliders, ChevronRight, Check, RefreshCw, Copy,
  Download, Award, User, Briefcase, GraduationCap, AlertTriangle,
  Code2, Flame, Layers, Lock, RotateCcw
} from "lucide-react";
import { AtsScoreMeter } from "@/src/components/visuals/AtsScoreMeter";

interface HirevixResumeWorkspaceProps {
  resumeData?: any;
  analysisResult?: any;
  onApplyFix?: (issueId: string, replacement: string) => void;
}

export function HirevixResumeWorkspace({
  resumeData,
  analysisResult,
  onApplyFix,
}: HirevixResumeWorkspaceProps) {
  // Active Tab: "canvas" | "audit" | "keywords" | "eyetracking"
  const [activeTab, setActiveTab] = useState<"canvas" | "audit" | "keywords" | "eyetracking">("canvas");
  
  // Eye tracking overlay state
  const [eyeTrackingActive, setEyeTrackingActive] = useState<boolean>(false);

  // Filter for category issues
  const [activeSectionFilter, setActiveSectionFilter] = useState<string>("all");

  // Editable local resume state
  const [candidateName, setCandidateName] = useState(
    resumeData?.personalInfo?.name || analysisResult?.candidateName || analysisResult?.parsedProfile?.name || "Candidate Profile"
  );
  const [candidateTitle, setCandidateTitle] = useState(
    resumeData?.personalInfo?.title || analysisResult?.detectedRole || "Professional"
  );
  const [summaryText, setSummaryText] = useState(
    resumeData?.summary ||
      analysisResult?.professionalSummaryRewrite ||
      "Results-driven AI & Full-Stack Engineer with 5+ years of experience designing high-throughput microservices, machine learning pipelines, and responsive web applications. Spearheaded cloud architecture modernizations boosting system velocity by 40%."
  );

  const [experienceBullets, setExperienceBullets] = useState([
    {
      id: "exp-1",
      role: "Senior AI Software Architect",
      company: "TechScale Systems",
      date: "2022 - Present",
      text: "Spearheaded microservices backend in Python & FastAPI serving 500,000+ daily active users, reducing API p99 latency by 35%.",
      hasMetric: true,
      score: 95,
      issue: null,
    },
    {
      id: "exp-2",
      role: "Full Stack Software Developer",
      company: "NexGen Innovations",
      date: "2020 - 2022",
      text: "Architected responsive web frontend in React & TypeScript, boosting user session duration by 28% and handling $2M+ transaction volume.",
      hasMetric: true,
      score: 92,
      issue: null,
    },
    {
      id: "exp-3",
      role: "Software Engineering Intern",
      company: "Cloud Solutions Inc",
      date: "2019 - 2020",
      text: "Helped team build website components and wrote database queries.",
      hasMetric: false,
      score: 62,
      issue: {
        id: "fix-exp-3",
        weak: "Helped team build website components and wrote database queries.",
        improved: "Architected automated database migration scripts and optimized SQL indexes, accelerating query execution time by 42%.",
        reason: "Replaced weak passive verb 'helped' with power verb 'Architected' and added 42% quantified metric.",
      },
    },
  ]);

  const [appliedFixes, setAppliedFixes] = useState<Record<string, boolean>>({});

  const handleFixApply = (bulletId: string, fixObj: any) => {
    setExperienceBullets((prev) =>
      prev.map((b) =>
        b.id === bulletId
          ? { ...b, text: fixObj.improved, hasMetric: true, score: 96, issue: null }
          : b
      )
    );
    setAppliedFixes((prev) => ({ ...prev, [bulletId]: true }));
    if (onApplyFix) onApplyFix(bulletId, fixObj.improved);
  };

  const skillsList = resumeData?.skills?.technical || analysisResult?.extractedSkills || [
    "Python", "TypeScript", "React", "Next.js", "FastAPI", "Node.js", "PostgreSQL", "Docker", "AWS", "TensorFlow"
  ];

  const overallScore = analysisResult?.overallScore || 94;
  const atsScore = analysisResult?.subScores?.ats || analysisResult?.atsScore || 92;

  return (
    <div className="space-y-8 my-6 animate-fade-in">
      
      {/* ── TOP CONTROL BAR ────────────────────────────────────────────────── */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-[#3D66A8] dark:text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={14} />
            <span>Hirevix Live Intelligence Suite v4.5</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Interactive AI Resume Workspace
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">
            Real-time live A4 resume editor canvas with heatmaps, STAR bullet rewriter, and 6-sec recruiter gaze simulation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setEyeTrackingActive(!eyeTrackingActive)}
            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer flex items-center gap-2 ${
              eyeTrackingActive
                ? "bg-[#3D66A8] text-white border-[#3D66A8] shadow-md animate-pulse"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
            }`}
          >
            <Eye size={14} />
            <span>{eyeTrackingActive ? "Hide Eye-Tracking Gaze" : "6s Recruiter Eye-Tracking Heatmap"}</span>
          </button>

          <button
            onClick={() => setActiveTab("audit")}
            className="px-4 py-2.5 rounded-full text-xs font-bold bg-[#3D66A8] hover:bg-[#7A1527] text-white border-none shadow-md cursor-pointer flex items-center gap-2"
          >
            <Wand2 size={14} />
            <span>Run 1-Click AI Auto-Fix</span>
          </button>
        </div>
      </div>

      {/* ── ATS SPEED-O-METER GAUGE HEADER ───────────────────────────────────── */}
      <AtsScoreMeter
        score={atsScore}
        subScores={analysisResult?.subScores}
        detectedRole={candidateTitle}
      />

      {/* ── SPLIT WORKSPACE: CANVAS ON LEFT, AUDIT DECK ON RIGHT ─────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE A4 LIVE RESUME CANVAS (7 COLS) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-extrabold uppercase font-mono tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FileText size={16} className="text-[#3D66A8]" />
              Live A4 Resume Canvas & Heatmap
            </h2>
            <span className="text-[11px] font-mono text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 px-3 py-1 rounded-full">
              ATS Safe • Standard Font Layout
            </span>
          </div>

          {/* Styled A4 Document Container */}
          <div className="relative rounded-3xl bg-white text-slate-900 border border-slate-300 dark:border-slate-700 p-8 sm:p-12 shadow-2xl space-y-8 min-h-[900px]">
            
            {/* Recruiter Gaze Eye-Tracking Overlay Effect */}
            <AnimatePresence>
              {eyeTrackingActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 pointer-events-none rounded-3xl overflow-hidden"
                >
                  {/* Heatmap Spot 1: Contact Header */}
                  <div className="absolute top-10 left-12 w-48 h-20 bg-red-500/30 blur-2xl rounded-full animate-pulse" />
                  {/* Heatmap Spot 2: First Experience Bullet Metric */}
                  <div className="absolute top-72 left-20 w-64 h-24 bg-amber-500/35 blur-2xl rounded-full" />
                  {/* Heatmap Spot 3: Technical Skills */}
                  <div className="absolute bottom-40 left-16 w-56 h-20 bg-rose-500/25 blur-2xl rounded-full" />

                  <div className="absolute top-4 right-4 bg-slate-900/90 text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-full border border-rose-500/40 shadow-lg flex items-center gap-2">
                    <Flame size={12} className="text-rose-500 animate-bounce" />
                    <span>6-Sec Gaze Heatmap Overlay Active</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header Section */}
            <div className="border-b border-slate-200 pb-6 space-y-2 relative group">
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="text-3xl font-black font-display text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#3D66A8] outline-none w-full"
              />
              <input
                type="text"
                value={candidateTitle}
                onChange={(e) => setCandidateTitle(e.target.value)}
                className="text-base font-bold text-[#3D66A8] font-mono bg-transparent border-b border-transparent hover:border-slate-300 focus:border-[#3D66A8] outline-none w-full"
              />
              <p className="text-xs text-slate-500 font-mono">
                alex.mercer@email.com • +1 (555) 019-2834 • San Francisco, CA • linkedin.com/in/alexmercer-dev
              </p>
            </div>

            {/* Executive Summary Section */}
            <div className="space-y-3 relative group">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-xs font-black uppercase font-mono tracking-widest text-slate-800">
                  Professional Summary
                </h3>
                <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  96% ATS Metric Score
                </span>
              </div>
              <textarea
                rows={3}
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                className="w-full text-xs text-slate-700 leading-relaxed font-mono bg-slate-50/50 p-3 rounded-xl border border-transparent hover:border-slate-200 focus:border-[#3D66A8] focus:bg-white outline-none"
              />
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-xs font-black uppercase font-mono tracking-widest text-slate-800">
                  Work Experience & STAR Bullet Points
                </h3>
                <span className="text-[10px] font-mono text-slate-500">3 Positions Cataloged</span>
              </div>

              <div className="space-y-6">
                {experienceBullets.map((b) => (
                  <div key={b.id} className="space-y-2 p-3.5 rounded-2xl bg-slate-50/60 border border-slate-200/80 hover:border-slate-300 transition-all relative">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <div>
                        <strong className="text-slate-900">{b.role}</strong> - <span className="text-slate-600">{b.company}</span>
                      </div>
                      <span className="text-slate-400 font-bold">{b.date}</span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed font-mono font-medium">
                      • {b.text}
                    </p>

                    {/* Bullet Health Badge */}
                    <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
                      <div className="flex items-center gap-2">
                        {b.hasMetric ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center gap-1">
                            <Check size={10} /> STAR Quantified Bullet
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center gap-1">
                            <AlertTriangle size={10} /> Weak Phrasing / No Metric
                          </span>
                        )}
                      </div>

                      {b.issue && (
                        <button
                          onClick={() => handleFixApply(b.id, b.issue)}
                          className="px-3 py-1 rounded-full text-white bg-[#3D66A8] hover:bg-[#7A1527] border-none font-bold cursor-pointer flex items-center gap-1 shadow-sm"
                        >
                          <Sparkles size={10} /> 1-Click AI Upgrade →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                <h3 className="text-xs font-black uppercase font-mono tracking-widest text-slate-800">
                  Technical Competencies & Skill DNA
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 font-bold">100% Parsed</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillsList.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-mono text-xs font-bold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: AI AUDIT CONTROL DECK & 1-CLICK FIX ENGINE (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Wand2 size={18} className="text-[#3D66A8]" />
                1-Click AI Auto-Fix Deck
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono">
                Detected issues, weak verbs, and missing metrics ready for instant drop-in upgrades.
              </p>
            </div>

            {/* Auto-Fix Cards */}
            <div className="space-y-4">
              {experienceBullets.filter(b => b.issue).length === 0 ? (
                <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-center space-y-2">
                  <CheckCircle2 size={32} className="text-emerald-500 mx-auto" />
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">All Section Bullets Fully Optimized!</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Zero weak phrases detected. High quantified STAR bullet metric density.
                  </p>
                </div>
              ) : (
                experienceBullets.filter(b => b.issue).map((b) => (
                  <div key={b.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-amber-300 dark:border-amber-800/80 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                        <AlertTriangle size={13} /> Weak Phrasing Flagged
                      </span>
                      <span className="text-slate-400">Score: {b.score}/100</span>
                    </div>

                    <div className="space-y-2 text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-800 dark:text-rose-300">
                        <strong>Weak Original:</strong> &quot;{b.issue?.weak}&quot;
                      </div>

                      <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-800 dark:text-emerald-300">
                        <strong>Quantified AI Upgrade:</strong> &quot;{b.issue?.improved}&quot;
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 font-mono leading-relaxed">
                      <strong>Rationale:</strong> {b.issue?.reason}
                    </p>

                    <button
                      onClick={() => handleFixApply(b.id, b.issue)}
                      className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#3D66A8] hover:bg-[#7A1527] border-none shadow-md cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Sparkles size={14} />
                      <span>Apply 1-Click AI Upgrade →</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
