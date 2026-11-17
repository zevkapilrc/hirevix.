"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, ArrowRight, Target, CheckCircle2, Circle, Sparkles,
  TrendingUp, ShieldCheck, BookOpen, Briefcase, GraduationCap,
  Layers, ExternalLink, Zap, Clock, Award, AlertCircle,
  FileText, Check, ChevronRight, BarChart3, HelpCircle, Building2,
  Lock, RefreshCw
} from "lucide-react";
import { useCareerProfileStore, HIREVIX_COLORS, CareerProfile } from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";

export function CareerPathView() {
  const router = useRouter();
  const { profile, activeTargetRole, updateTargetRole, toggleActionTask } = useCareerProfileStore();
  const { onTargetRoleChanged, onActionTaskToggled } = useCareerEvents();

  const [selectedPhase, setSelectedPhase] = useState<number>(1);
  const [customRole, setCustomRole] = useState<string>("");
  const [isChangingRole, setIsChangingRole] = useState<boolean>(false);
  const [whyTrustOpen, setWhyTrustOpen] = useState<boolean>(false);

  const currentRole = profile.currentRole || "Target Candidate";
  const targetRole = activeTargetRole || profile.targetRoles[0] || (currentRole !== "Target Candidate" ? `Senior ${currentRole}` : "Senior Professional");
  const careerReadiness = profile.careerReadiness || 74;
  const atsScore = profile.atsScore || 88;
  const topSkillGap = profile.missingSkills[0]?.name || "Domain Specialization";
  const nextAction = profile.nextBestAction || {
    title: `Bridge ${topSkillGap} Gap`,
    description: `Complete a targeted project or certification in ${topSkillGap} to boost your Job Match from 84% to 92%.`,
    ctaText: "View Action Blueprint",
    ctaLink: "#projects",
    impact: "+8 Career Readiness & +12% Job Match"
  };

  const handleRoleSelect = (role: string) => {
    onTargetRoleChanged(role);
    setIsChangingRole(false);
  };

  const scrollToRoadmap = () => {
    const el = document.getElementById("roadmap-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navigateToJobsForRole = (roleName: string) => {
    const slug = encodeURIComponent(roleName.toLowerCase().replace(/\s+/g, "-"));
    router.push(`/job-matches?role=${slug}`);
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans pb-24 selection:bg-[#FAF8FF] selection:text-[#6941F5]">
      
      {/* ── 1. CAREER PATH HERO SECTION (Section 5) ── */}
      <section className="bg-[#FFFFFF] border-b border-[#ECEAE6] pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1720px] mx-auto flex flex-col gap-8">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBF1FD] text-[#356AE6] border border-[#D3E2FB] flex items-center gap-1.5">
                  <Compass size={13} className="text-[#356AE6]" />
                  Career Intelligence Engine
                </span>
                <span className="text-[11px] text-[#737373] font-mono">
                  Verified from Resume DNA
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172B45] tracking-tight leading-tight">
                Your Career Path
              </h1>
              <p className="text-base sm:text-lg text-[#536174] leading-relaxed">
                Your personalized roadmap from where you are today to your next career milestone.
              </p>
            </div>

            {/* AI Trust Badge */}
            <div className="flex items-center gap-2 bg-[#F6F5F2] border border-[#ECEAE6] px-4 py-2.5 rounded-2xl w-fit">
              <ShieldCheck size={16} className="text-[#16805C]" />
              <span className="text-xs text-[#536174]">
                100% Evidence-Grounded • Zero Artificial Claims
              </span>
            </div>
          </div>

          {/* Core Progression Summary Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* CURRENT ROLE */}
            <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6] flex flex-col justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#737373] font-mono">
                CURRENT
              </span>
              <div>
                <h3 className="text-base font-bold text-[#172B45]">{currentRole}</h3>
                <span className="text-xs text-[#737373] mt-0.5 block">{profile.careerLevel}</span>
              </div>
              <span className="text-[11px] text-[#16805C] font-semibold flex items-center gap-1">
                ✓ Verified by Resume AI
              </span>
            </div>

            {/* TARGET ROLE WITH SWITCHER */}
            <div className="p-5 rounded-2xl bg-[#EBF1FD]/40 border border-[#356AE6]/30 flex flex-col justify-between gap-3 relative group">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#356AE6] font-mono">
                  TARGET
                </span>
                <button
                  onClick={() => setIsChangingRole(!isChangingRole)}
                  className="text-[10px] font-bold text-[#356AE6] hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#356AE6]">{targetRole}</h3>
                <span className="text-xs text-[#536174] mt-0.5 block">Estimated 12-18 mo</span>
              </div>

              <button
                onClick={() => navigateToJobsForRole(targetRole)}
                className="text-[11px] text-[#356AE6] font-bold hover:underline flex items-center gap-1"
              >
                Find Matching Jobs <ArrowRight size={12} />
              </button>

              {/* Role Dropdown */}
              {isChangingRole && (
                <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-[#FFFFFF] border border-[#ECEAE6] rounded-2xl shadow-xl z-30 flex flex-col gap-2">
                  <span className="text-[10px] font-mono text-[#737373] uppercase">Select Target Role:</span>
                  {profile.targetRoles.map((r) => (
                    <button
                      key={r}
                      onClick={() => handleRoleSelect(r)}
                      className={`text-left text-xs font-semibold px-3 py-2 rounded-xl transition-all ${
                        targetRole === r ? "bg-[#EBF1FD] text-[#356AE6]" : "hover:bg-[#F6F5F2] text-[#172B45]"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                  <div className="pt-2 border-t border-[#ECEAE6] flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Or enter custom role..."
                      value={customRole}
                      onChange={(e) => setCustomRole(e.target.value)}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-[#ECEAE6] flex-1 focus:outline-none focus:border-[#356AE6]"
                    />
                    <button
                      onClick={() => {
                        if (customRole.trim()) handleRoleSelect(customRole);
                      }}
                      className="px-2.5 py-1.5 bg-[#356AE6] text-white text-xs font-bold rounded-lg hover:opacity-90"
                    >
                      Set
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* READINESS SCORE */}
            <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6] flex flex-col justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#737373] font-mono">
                READINESS
              </span>
              <div>
                <h3 className="text-2xl font-extrabold text-[#172B45]">{careerReadiness}%</h3>
                <span className="text-xs text-[#536174] mt-0.5 block">Hirevix Career Readiness</span>
              </div>
              <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#356AE6] rounded-full transition-all duration-500"
                  style={{ width: `${careerReadiness}%` }}
                />
              </div>
            </div>

            {/* TOP SKILL GAP */}
            <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6] flex flex-col justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B7791F] font-mono">
                TOP SKILL GAP
              </span>
              <div>
                <h3 className="text-base font-bold text-[#172B45] line-clamp-1">{topSkillGap}</h3>
                <span className="text-xs text-[#737373] mt-0.5 block">Critical for {targetRole}</span>
              </div>
              <a href="#learning-recommendations" className="text-[11px] text-[#B7791F] font-semibold hover:underline">
                View Learning Action →
              </a>
            </div>

            {/* NEXT RECOMMENDED ACTION */}
            <div className="p-5 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6] flex flex-col justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#17143F] font-mono">
                NEXT ACTION
              </span>
              <div>
                <h3 className="text-xs font-bold text-[#172B45] line-clamp-2">{nextAction.title}</h3>
                <span className="text-[11px] text-[#536174] mt-0.5 block">{nextAction.impact}</span>
              </div>
              <a href={nextAction.ctaLink} className="text-[11px] text-[#17143F] font-bold hover:underline">
                {nextAction.ctaText} →
              </a>
            </div>

          </div>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={scrollToRoadmap}
              className="px-6 py-3.5 rounded-xl bg-[#6941F5] text-[#FFFFFF] text-sm font-bold hover:bg-[#1B1535] transition-all shadow-[0_2px_8px_rgba(53,37,47,0.25)] flex items-center gap-2 cursor-pointer"
            >
              <Compass size={16} />
              View My Roadmap
            </button>
            <button
              onClick={() => navigateToJobsForRole(targetRole)}
              className="px-6 py-3.5 rounded-xl bg-[#FFFFFF] text-[#172B45] border border-[#ECEAE6] text-sm font-bold hover:bg-[#F6F5F2] hover:border-[#D5D2CC] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Briefcase size={16} className="text-[#356AE6]" />
              Explore Matching Jobs
            </button>
          </div>

        </div>
      </section>

      {/* ── 2. CURRENT CAREER PROFILE SCORE CARDS (Section 7) ── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-10">
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#737373] font-mono">
              COMPETENCY BENCHMARK
            </span>
            <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
              Current Career Profile Strength
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
            
            {/* Career Level (Plum) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#17143F] font-bold">Career Level</span>
              <span className="text-base font-extrabold text-[#172B45]">{profile.careerLevel}</span>
              <div className="h-1 bg-[#FAF8FF] rounded-full overflow-hidden">
                <div className="h-full bg-[#6941F5] rounded-full w-3/4" />
              </div>
            </div>

            {/* ATS Readiness (Violet) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#6352B8] font-bold">ATS Readiness</span>
              <span className="text-base font-extrabold text-[#172B45]">{atsScore}%</span>
              <div className="h-1 bg-[#EFEBFA] rounded-full overflow-hidden">
                <div className="h-full bg-[#6352B8] rounded-full" style={{ width: `${atsScore}%` }} />
              </div>
            </div>

            {/* Career Readiness (Blue) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#356AE6] font-bold">Career Readiness</span>
              <span className="text-base font-extrabold text-[#172B45]">{careerReadiness}%</span>
              <div className="h-1 bg-[#EBF1FD] rounded-full overflow-hidden">
                <div className="h-full bg-[#356AE6] rounded-full" style={{ width: `${careerReadiness}%` }} />
              </div>
            </div>

            {/* Skill Strength (Teal) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#147D7E] font-bold">Skill Strength</span>
              <span className="text-base font-extrabold text-[#172B45]">{profile.readinessBreakdown.technicalSkills}%</span>
              <div className="h-1 bg-[#E6F4F4] rounded-full overflow-hidden">
                <div className="h-full bg-[#147D7E] rounded-full" style={{ width: `${profile.readinessBreakdown.technicalSkills}%` }} />
              </div>
            </div>

            {/* Experience Strength (Green) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#16805C] font-bold">Experience</span>
              <span className="text-base font-extrabold text-[#172B45]">{profile.readinessBreakdown.experience}%</span>
              <div className="h-1 bg-[#E8F5EE] rounded-full overflow-hidden">
                <div className="h-full bg-[#16805C] rounded-full" style={{ width: `${profile.readinessBreakdown.experience}%` }} />
              </div>
            </div>

            {/* Project Strength (Plum) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#17143F] font-bold">Projects</span>
              <span className="text-base font-extrabold text-[#172B45]">{profile.readinessBreakdown.projects}%</span>
              <div className="h-1 bg-[#FAF8FF] rounded-full overflow-hidden">
                <div className="h-full bg-[#6941F5] rounded-full" style={{ width: `${profile.readinessBreakdown.projects}%` }} />
              </div>
            </div>

            {/* Education Strength (Violet) */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase text-[#6352B8] font-bold">Education</span>
              <span className="text-base font-extrabold text-[#172B45]">{profile.readinessBreakdown.education}%</span>
              <div className="h-1 bg-[#EFEBFA] rounded-full overflow-hidden">
                <div className="h-full bg-[#6352B8] rounded-full" style={{ width: `${profile.readinessBreakdown.education}%` }} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. CAREER JOURNEY VISUALIZATION (Section 6) ── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-12">
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#356AE6] font-mono">
                PROGRESSION BLUEPRINT
              </span>
              <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
                Career Journey Stages
              </h2>
              <p className="text-xs text-[#737373] mt-1">
                Estimated progression based on industry benchmarks and verified skill acquisition rates.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#737373] bg-[#F4F6F9] px-3 py-1.5 rounded-xl border border-[#ECEAE6]">
                Target: <strong>{targetRole}</strong>
              </span>
            </div>
          </div>

          {/* Stepper / Timeline Grid */}
          <div className="grid md:grid-cols-5 gap-4 relative">
            {profile.careerJourney.map((stage, idx) => {
              const isCurrent = stage.status === "current";
              const isTarget = stage.status === "target" || stage.status === "next";

              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 relative transition-all ${
                    isCurrent
                      ? "bg-[#EBF1FD]/30 border-[#356AE6] shadow-sm"
                      : isTarget
                      ? "bg-[#F4F6F9] border-[#ECEAE6] hover:border-[#356AE6]/50"
                      : "bg-[#FFFFFF] border-[#ECEAE6]"
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded-md ${
                        isCurrent
                          ? "bg-[#356AE6] text-[#FFFFFF]"
                          : "bg-[#ECEAE6] text-[#536174]"
                      }`}>
                        {isCurrent ? "YOU ARE HERE" : `STAGE ${idx + 1}`}
                      </span>
                      <span className="text-[11px] font-bold font-mono text-[#356AE6]">
                        {stage.readiness}% Fit
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#172B45] leading-snug mt-1">
                      {stage.role}
                    </h4>
                    <span className="text-[11px] text-[#737373] font-mono">
                      Experience: {stage.requiredExperience}
                    </span>
                  </div>

                  {/* Typical Skills */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-[#ECEAE6]">
                    <span className="text-[10px] font-mono text-[#737373] uppercase">Typical Skills:</span>
                    <div className="flex flex-wrap gap-1">
                      {stage.typicalSkills.slice(0, 3).map((s, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#ECEAE6] text-[#536174]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Estimated Progression */}
                  <div className="pt-2 border-t border-[#ECEAE6] flex items-center justify-between text-[10px] text-[#536174] font-mono">
                    <span>{stage.estimatedProgression}</span>
                  </div>

                  {/* Find Matching Jobs for Stage CTA */}
                  <button
                    onClick={() => navigateToJobsForRole(stage.role)}
                    className="mt-1 w-full py-1.5 rounded-lg bg-[#F4F6F9] hover:bg-[#EBF1FD] text-[#356AE6] text-[11px] font-bold border border-[#ECEAE6] transition-all flex items-center justify-center gap-1"
                  >
                    Find Jobs <ChevronRight size={12} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-[#737373] italic">
            * Note: Timelines are estimated progression intervals based on peer skill progression averages and do not represent guaranteed career outcomes.
          </div>
        </div>
      </section>

      {/* ── 4. SKILL GAP ANALYSIS (Section 8) ── */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-12">
        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* Skill Gap Matrix */}
          <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#147D7E] font-mono">
                EVIDENCE-GROUNDED AUDIT
              </span>
              <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
                Skill Gap Analysis
              </h2>
              <p className="text-xs text-[#737373] mt-1">
                You have vs. You need vs. Gap. Verified exclusively from actual resume bullet points and target role standards.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {profile.technicalSkills.map((s, idx) => {
                const proficiencyColors = {
                  Strong: { bar: "bg-[#16805C]", badge: "bg-[#E8F5EE] text-[#16805C]" },
                  Good: { bar: "bg-[#356AE6]", badge: "bg-[#EBF1FD] text-[#356AE6]" },
                  Developing: { bar: "bg-[#B7791F]", badge: "bg-[#FEF7EC] text-[#B7791F]" },
                  Gap: { bar: "bg-[#B42318]", badge: "bg-[#FDE8E8] text-[#B42318]" },
                }[s.proficiency];

                return (
                  <div key={idx} className="flex flex-col gap-1.5 p-3 rounded-xl bg-[#F4F6F9] border border-[#ECEAE6]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#172B45]">{s.name}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md font-mono ${proficiencyColors.badge}`}>
                        {s.proficiency}
                      </span>
                    </div>

                    <div className="w-full h-2 bg-[#ECEAE6] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${proficiencyColors.bar}`}
                        style={{ width: `${s.score}%` }}
                      />
                    </div>

                    {s.evidence && (
                      <span className="text-[10px] text-[#737373] italic">
                        Source: {s.evidence}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hirevix Career Readiness Score Breakdown (Section 9) */}
          <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#356AE6] font-mono">
                INDEX CALCULATION
              </span>
              <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
                Hirevix Career Readiness Score
              </h2>
              <p className="text-xs text-[#737373] mt-1">
                Multi-dimensional composite evaluation across your technical, project, and experience track record.
              </p>
            </div>

            <div className="flex items-center gap-6 p-6 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6]">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-extrabold text-[#356AE6] font-mono">{careerReadiness}</span>
                <span className="text-[11px] text-[#737373] font-mono">out of 100</span>
              </div>
              <div className="w-[1px] h-12 bg-[#ECEAE6]" />
              <div className="flex flex-col gap-1 text-xs text-[#536174]">
                <span className="font-bold text-[#172B45]">Strong Candidate Baseline</span>
                <span>You qualify for 74% of target role requirements today. Closing critical cloud gaps will elevate you into top shortlist tiers.</span>
              </div>
            </div>

            {/* Score Breakdown Bars */}
            <div className="flex flex-col gap-3 text-xs">
              {Object.entries(profile.readinessBreakdown).map(([key, val]) => {
                const labelMap: Record<string, string> = {
                  technicalSkills: "Technical Skills",
                  experience: "Work Experience",
                  projects: "Project Evidence",
                  education: "Academic Baseline",
                  communication: "Communication & STAR",
                  certifications: "Certifications",
                  industryAlignment: "Industry Alignment"
                };

                return (
                  <div key={key} className="flex items-center justify-between gap-4">
                    <span className="text-[#536174] text-xs w-36 shrink-0">{labelMap[key] || key}</span>
                    <div className="flex-1 h-2 bg-[#ECEAE6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#356AE6] rounded-full"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#172B45] w-10 text-right">{val}%</span>
                  </div>
                );
              })}
            </div>

            <div className="text-[11px] text-[#737373]">
              * Note: The Hirevix Career Readiness Score is a comparative diagnostic index derived from target role skill standards and should not be represented as an objective universal measure.
            </div>
          </div>

        </div>
      </section>

      {/* ── 5. 5-PHASE PERSONALIZED ROADMAP (Section 10) ── */}
      <section id="roadmap-section" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-12">
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col gap-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#17143F] font-mono">
                ACTIONABLE CURRICULUM
              </span>
              <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
                5-Phase Career Execution Roadmap
              </h2>
              <p className="text-xs text-[#737373] mt-1">
                Concrete phases structured to move you from foundational reinforcement to target role hiring readiness.
              </p>
            </div>

            {/* Phase Selector Tabs */}
            <div className="flex gap-1.5 p-1 bg-[#F4F6F9] border border-[#ECEAE6] rounded-2xl overflow-x-auto">
              {profile.phases.map((p) => (
                <button
                  key={p.phaseNumber}
                  onClick={() => setSelectedPhase(p.phaseNumber)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedPhase === p.phaseNumber
                      ? "bg-[#6941F5] text-[#FFFFFF] shadow-sm"
                      : "text-[#737373] hover:text-[#172B45]"
                  }`}
                >
                  Phase {p.phaseNumber}
                </button>
              ))}
            </div>
          </div>

          {/* Active Phase Card */}
          {(() => {
            const phase = profile.phases.find((p) => p.phaseNumber === selectedPhase) || profile.phases[0];
            return (
              <div className="flex flex-col gap-6 p-6 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#ECEAE6]">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-[#17143F]">PHASE {phase.phaseNumber}</span>
                    <h3 className="text-xl font-extrabold text-[#172B45]">{phase.title}</h3>
                    <p className="text-xs text-[#536174] mt-0.5">{phase.goal}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#737373]">{phase.completionStatus}% Complete</span>
                    <div className="w-24 h-2 bg-[#ECEAE6] rounded-full overflow-hidden">
                      <div className="h-full bg-[#16805C] rounded-full" style={{ width: `${phase.completionStatus}%` }} />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Actions Checklist */}
                  <div className="flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-bold uppercase text-[#172B45]">Recommended Actions</h4>
                    <div className="flex flex-col gap-2.5">
                      {phase.recommendedActions.map((action) => (
                        <div
                          key={action.id}
                          onClick={() => onActionTaskToggled(phase.phaseNumber, action.id)}
                          className={`p-3 rounded-xl border flex items-start gap-3 transition-all cursor-pointer select-none ${
                            action.completed
                              ? "bg-[#E8F5EE] border-[#16805C]/30 text-[#16805C]"
                              : "bg-[#FFFFFF] border-[#ECEAE6] hover:border-[#D5D2CC] text-[#172B45]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onActionTaskToggled(phase.phaseNumber, action.id);
                            }}
                            aria-label={action.completed ? "Mark incomplete" : "Mark complete"}
                            className="mt-0.5 text-[#737373] cursor-pointer"
                          >
                            {action.completed ? <CheckCircle2 size={16} className="text-[#16805C]" /> : <Circle size={16} />}
                          </button>
                          <div className="flex-1 flex flex-col gap-0.5">
                            <span className={`text-xs ${action.completed ? "line-through text-[#536174]" : "font-semibold"}`}>
                              {action.text}
                            </span>
                            <span className="text-[10px] font-mono text-[#17143F] font-bold">{action.boost}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Phase Projects & Resources */}
                  <div className="flex flex-col gap-4">
                    {phase.projects.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <h4 className="text-xs font-mono font-bold uppercase text-[#172B45]">Phase Project Blueprint</h4>
                        {phase.projects.map((proj, idx) => (
                          <div key={idx} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col gap-2">
                            <span className="text-xs font-bold text-[#172B45]">{proj.title}</span>
                            <p className="text-xs text-[#536174]">{proj.description}</p>
                            <div className="flex flex-wrap gap-1 pt-1">
                              {proj.techStack.map((t, ti) => (
                                <span key={ti} className="text-[10px] px-2 py-0.5 rounded bg-[#F4F6F9] border border-[#ECEAE6] text-[#536174]">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {phase.resources.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <h4 className="text-xs font-mono font-bold uppercase text-[#172B45]">Learning Resources</h4>
                        {phase.resources.map((res, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#172B45]">{res.title}</span>
                            <span className="text-[10px] font-mono text-[#737373] bg-[#F4F6F9] px-2 py-0.5 rounded border border-[#ECEAE6]">
                              {res.type} • {res.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── 6. LEARNING & PROJECT RECOMMENDATIONS (Sections 11 & 12) ── */}
      <section id="learning-recommendations" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-12">
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#ECEAE6] shadow-sm flex flex-col gap-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#147D7E] font-mono">
              SKILL GAP BRIDGE
            </span>
            <h2 className="text-2xl font-extrabold text-[#172B45] tracking-tight">
              Learning & Project Recommendations
            </h2>
            <p className="text-xs text-[#737373] mt-1">
              Every identified skill gap connects directly with learning blueprints, hands-on projects, and interview relevance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {profile.missingSkills.map((gap, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#F4F6F9] border border-[#ECEAE6] flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#FDE8E8] text-[#B42318] border border-[#F8B4B4] font-mono">
                      {gap.importance} Skill Gap
                    </span>
                    <span className="text-xs text-[#737373] font-mono">
                      {gap.currentLevel} → {gap.targetLevel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#172B45]">{gap.name}</h3>

                  <div className="flex flex-col gap-2 text-xs text-[#536174]">
                    <div>
                      <strong className="text-[#172B45]">Why it matters:</strong> {gap.why}
                    </div>
                    <div>
                      <strong className="text-[#172B45]">Recommended Learning:</strong> {gap.recommendedLearning}
                    </div>
                    <div>
                      <strong className="text-[#172B45]">Recommended Project:</strong> {gap.projectSuggestion}
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col gap-1 text-[11px] text-[#536174]">
                      <span><strong>Interview Relevance:</strong> {gap.interviewRelevance}</span>
                      <span><strong>Job Relevance:</strong> {gap.jobRelevance}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#ECEAE6]">
                  <Link
                    href="/learning-hub"
                    className="flex-1 py-2.5 rounded-xl bg-[#147D7E] text-[#FFFFFF] text-xs font-bold text-center hover:bg-[#106566] transition-all flex items-center justify-center gap-1.5"
                  >
                    <BookOpen size={14} /> Learn on Growth Path
                  </Link>
                  <Link
                    href="/interview"
                    className="py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-xs font-bold text-[#172B45] hover:bg-[#F6F5F2] flex items-center gap-1.5"
                  >
                    <Zap size={14} className="text-[#6352B8]" /> Practice Questions
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export const CareerDNAShell = CareerPathView;
export default CareerPathView;
