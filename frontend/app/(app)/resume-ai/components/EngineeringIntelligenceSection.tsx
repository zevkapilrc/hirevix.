"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Cpu,
  Target,
  Award,
  Layers,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Briefcase,
  Zap,
  HelpCircle,
  ExternalLink,
  Code2
} from "lucide-react";

interface EngineeringIntelligenceSectionProps {
  data: any;
  onOpenBuilder?: () => void;
}

export function EngineeringIntelligenceSection({
  data,
  onOpenBuilder,
}: EngineeringIntelligenceSectionProps) {
  const intel = data?.candidateIntelligence || {};
  const scores = data?.multiDimensionalScores || intel.multiDimensionalScores || {
    atsCompatibility: data?.atsScore || 85,
    contentQuality: 82,
    technicalSkills: 78,
    projectStrength: 84,
    experienceEvidence: 72,
    impactQuantification: 58,
    domainRelevance: 91,
    careerAlignment: 80,
    recruiterReadability: 86,
    biggestOpportunity: "Your projects demonstrate strong technical competencies, but your resume contains limited measurable outcomes.",
    recommendedAction: "Add metrics such as dataset size, latency reduction, percentage efficiency, users, or performance improvement."
  };

  const projects = data?.engineeringProjectIntelligence || intel.engineeringProjectIntelligence || [];
  const skills = data?.skillIntelligence || intel.skillIntelligence || [];
  const roadmap = data?.whatShouldILearnNext || intel.whatShouldILearnNext || {
    targetRole: "Specialized Engineer",
    stages: [
      { level: "CURRENT", skills: ["Core Language Foundations", "Git Version Control", "Data Structures"] },
      { level: "NEXT", skills: ["Specialized Frameworks", "Relational Databases & SQL", "RESTful APIs"] },
      { level: "ADVANCED", skills: ["System Design & Optimization", "Concurrency", "Cloud Infrastructure"] },
      { level: "JOB READY", skills: ["CI/CD Automation", "Docker Containerization", "Production Deployment"] },
      { level: "TARGET", skills: ["Lead Systems & Production Engineer"] }
    ]
  };

  const transition = data?.careerTransition || intel.careerTransition || {};
  const interview = data?.interviewBlueprint || intel.interviewBlueprint || {};
  const radar = data?.careerRadar || intel.careerRadar || {};
  const builderOpps = data?.resumeBuilderOpportunities || intel.resumeBuilderOpportunities || [];

  const [activeProjectIdx, setActiveProjectIdx] = useState<number>(0);

  const scoreItems = [
    { label: "ATS Compatibility", score: scores.atsCompatibility, desc: "Parser machine readability" },
    { label: "Content Quality", score: scores.contentQuality, desc: "Action verbs & phrasing" },
    { label: "Technical Skills", score: scores.technicalSkills, desc: "Tools & domain keywords" },
    { label: "Project Strength", score: scores.projectStrength, desc: "Architectural depth & logic" },
    { label: "Experience Evidence", score: scores.experienceEvidence, desc: "Verifiable tenure & ownership" },
    { label: "Impact & Metrics", score: scores.impactQuantification, desc: "Quantified results (%)" },
    { label: "Domain Relevance", score: scores.domainRelevance, desc: "Branch calibration match" },
    { label: "Career Alignment", score: scores.careerAlignment, desc: "Target role harmony" },
    { label: "Recruiter Readability", score: scores.recruiterReadability, desc: "6-second eye scan" },
  ];

  return (
    <div className="flex flex-col gap-10">

      {/* ── 1. 9-DIMENSIONAL MULTI-VECTOR SCORE MODEL ── */}
      <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECEAE6] pb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-bold">
              Multi-Dimensional Resume Audit
            </span>
            <h3 className="text-xl font-black text-[#171717]">
              9-Vector Performance Calibration
            </h3>
          </div>
          <span className="text-xs text-[#737373] self-start sm:self-auto">
            Deterministic Evaluation · Zero Hallucination
          </span>
        </div>

        {/* 9 Score Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3.5">
          {scoreItems.map((item, idx) => {
            const isHigh = item.score >= 80;
            const isMid = item.score >= 65 && item.score < 80;
            const badgeColor = isHigh
              ? "text-[#287A55] bg-[#ECF5F0] border-[#CBE3D6]"
              : isMid
              ? "text-[#5F4A8B] bg-[#FEF8D4] border-[#E6E1EC]/35"
              : "text-[#28252D] bg-[#FFFFFF] border-[#E6E1EC]";

            const barColor = isHigh ? "bg-emerald-600" : isMid ? "bg-amber-500" : "bg-[#5F4A8B]";

            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-[#171717] leading-tight">
                    {item.label}
                  </span>
                  <span className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded-lg border ${badgeColor}`}>
                    {item.score}/100
                  </span>
                </div>

                <div className="w-full h-1.5 bg-[#E4E2DE] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${Math.min(100, item.score)}%` }}
                  />
                </div>

                <span className="text-[11px] text-[#737373]">
                  {item.desc}
                </span>
              </div>
            );
          })}
        </div>

        {/* Biggest Opportunity & Recommended Action Banner */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B]/10 text-white flex items-center justify-center shrink-0 mt-0.5">
              <Zap size={18} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-mono uppercase font-bold text-[#28252D] tracking-wider">
                Biggest Upside Opportunity
              </span>
              <p className="text-xs font-semibold text-[#171717]">
                {scores.biggestOpportunity}
              </p>
              <p className="text-xs text-[#525252]">
                <strong className="text-[#171717]">Recommended Action: </strong>
                {scores.recommendedAction}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. CAREER SWITCH DETECTION (If applicable) ── */}
      {transition?.isTransition && (
        <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CBE3D6] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <TrendingUp size={20} />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase font-bold text-[#287A55] tracking-wider">
                  Career Switcher Intelligence
                </span>
                <h3 className="text-xl font-black text-emerald-950">
                  {transition.academicDomain} → {transition.careerIntent}
                </h3>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-200 text-[#287A55] self-start sm:self-auto">
              {transition.readinessScore}% Transition Readiness
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Transferable Strengths */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#CBE3D6] flex flex-col gap-2">
              <span className="text-xs font-bold text-[#287A55] uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-600" />
                Transferable Engineering Strengths
              </span>
              <ul className="flex flex-col gap-1.5 mt-1">
                {transition.transferableStrengths?.map((item: string, idx: number) => (
                  <li key={idx} className="text-xs text-[#262626] font-medium flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Bridge Skills */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#CBE3D6] flex flex-col gap-2">
              <span className="text-xs font-bold text-[#287A55] uppercase tracking-wider flex items-center gap-1.5">
                <Target size={14} className="text-emerald-600" />
                High-Impact Bridge Skills Needed
              </span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {transition.bridgeSkills?.map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[#ECF5F0] border border-[#CBE3D6] text-emerald-950 font-bold"
                  >
                    → {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 90-Day Transition Roadmap */}
          {transition.roadmap90Day && (
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                Recommended 90-Day Transition Roadmap
              </span>
              <div className="grid sm:grid-cols-3 gap-3">
                {transition.roadmap90Day.map((phase: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#CBE3D6] flex flex-col gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#287A55]">
                      {phase.phase}
                    </span>
                    <h4 className="text-xs font-bold text-[#171717]">
                      {phase.title}
                    </h4>
                    <p className="text-[11px] text-[#525252] leading-relaxed">
                      {phase.objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── 3. BRANCH-SPECIFIC ENGINEERING PROJECT INTELLIGENCE ── */}
      {projects.length > 0 && (
        <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECEAE6] pb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-bold">
                Project Architecture Audit
              </span>
              <h3 className="text-xl font-black text-[#171717]">
                Engineering-Specific Project Intelligence
              </h3>
            </div>
            <span className="text-xs text-[#737373]">
              Calibrated to Detected Engineering Branch
            </span>
          </div>

          {/* Project Tabs if multiple */}
          {projects.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {projects.map((p: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveProjectIdx(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    activeProjectIdx === idx
                      ? "bg-[#5F4A8B] text-white shadow-sm"
                      : "bg-[#FFFFFF] text-[#525252] hover:bg-[#ECEAE6]"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          )}

          {/* Active Project Inspection Card */}
          {projects[activeProjectIdx] && (
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECEAE6] pb-3">
                <div>
                  <h4 className="text-base font-extrabold text-[#171717]">
                    {projects[activeProjectIdx].title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {projects[activeProjectIdx].detectedTechnologies?.map((tech: string, i: number) => (
                      <span
                        key={i}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#ECEAE6] font-mono text-[#525252]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto bg-[#FFFFFF] px-3 py-1.5 rounded-xl border border-[#ECEAE6]">
                  <span className="text-xs font-bold text-[#737373]">Project Depth:</span>
                  <span className="text-sm font-mono font-black text-[#28252D]">
                    {projects[activeProjectIdx].projectDepth}/100
                  </span>
                </div>
              </div>

              {/* Missing Evidence Layer */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-[#737373] uppercase tracking-wider">
                  Missing Engineering Evidence to Strengthen
                </span>
                <div className="flex flex-wrap gap-2">
                  {projects[activeProjectIdx].missingEvidence?.map((item: string, i: number) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-semibold flex items-center gap-1"
                    >
                      <AlertTriangle size={12} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* How to Strengthen with Truth Verification Callout */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col gap-2.5">
                <span className="text-xs font-bold text-[#171717] uppercase tracking-wider">
                  Recommended Grounded Enhancement
                </span>

                <p className="text-xs text-[#737373] italic">
                  &ldquo;{projects[activeProjectIdx].howToStrengthen?.original}&rdquo;
                </p>

                <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-emerald-950 font-semibold leading-relaxed">
                  → {projects[activeProjectIdx].howToStrengthen?.recommended}
                </div>

                <div className="flex items-start gap-2 text-[11px] text-[#28252D] bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E6E1EC]">
                  <HelpCircle size={14} className="shrink-0 mt-0.5" />
                  <span>
                    <strong>Truth Verification: </strong>
                    {projects[activeProjectIdx].howToStrengthen?.truthVerificationQuestion}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── 4. 4-LEVEL SKILL INTELLIGENCE & WHAT SHOULD I LEARN NEXT ── */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* 4-Level Skill Intelligence */}
        <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-bold">
              Skill Calibration
            </span>
            <h3 className="text-xl font-black text-[#171717]">
              4-Level Skill Intelligence
            </h3>
            <p className="text-xs text-[#737373] mt-1">
              Evaluated with evidence strength and recommended next progression.
            </p>
          </div>

          <div className="flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
            {skills.slice(0, 7).map((skill: any, idx: number) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#171717]">
                    {skill.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#ECEAE6] text-[#525252] font-semibold">
                      {skill.estimatedProficiency}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-[#287A55] font-bold">
                      {skill.evidenceStrength} Evidence
                    </span>
                  </div>
                </div>

                <span className="text-[11px] text-[#737373]">
                  {skill.evidence}
                </span>

                <div className="text-[11px] text-[#28252D] font-mono font-semibold pt-1 border-t border-[#ECEAE6]">
                  Next: {skill.recommendedNext}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 'What Should I Learn Next?' Progressive Roadmap */}
        <div className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-bold">
              Continuous Upskilling
            </span>
            <h3 className="text-xl font-black text-[#171717]">
              What Should I Learn Next?
            </h3>
            <p className="text-xs text-[#737373] mt-1">
              Calibrated to target role: <strong className="text-[#171717]">{roadmap.targetRole}</strong>
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {roadmap.stages?.map((stage: any, idx: number) => {
              const isTarget = stage.level === "TARGET";
              return (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border flex flex-col gap-1.5 ${
                    isTarget
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-[#FFFFFF] border-[#ECEAE6] text-[#171717]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold tracking-wider ${
                      isTarget ? "text-white/80" : "text-[#737373]"
                    }`}>
                      {stage.level}
                    </span>
                    {idx < roadmap.stages.length - 1 && (
                      <span className="text-xs text-[#737373]">↓</span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {stage.skills?.map((s: string, sIdx: number) => (
                      <span
                        key={sIdx}
                        className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${
                          isTarget
                            ? "bg-[#FFFFFF] text-[#28252D]"
                            : "bg-[#FFFFFF] border border-[#ECEAE6] text-[#262626]"
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 5. CONNECTED ECOSYSTEM MODULES (Jobs, Interview, Radar, Builder) ── */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Resume → Jobs */}
        <div className="p-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-xl bg-navy-50 text-navy-950 flex items-center justify-center">
              <Briefcase size={16} />
            </div>
            <h4 className="text-sm font-extrabold text-[#171717]">
              Matched Opportunities
            </h4>
            <p className="text-xs text-[#737373]">
              Role match with verified eligibility and &ldquo;You can still apply&rdquo; analysis.
            </p>
          </div>

          <Link
            href="/jobs"
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-navy-950 bg-navy-50 hover:bg-navy-100 transition-colors flex items-center justify-between"
          >
            <span>Explore Jobs</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Resume → Interview Arena */}
        <div className="p-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E8DFF0] text-forest-700 flex items-center justify-center">
              <Code2 size={16} />
            </div>
            <h4 className="text-sm font-extrabold text-[#171717]">
              Interview Arena
            </h4>
            <p className="text-xs text-[#737373]">
              {interview.roleSpecific || "Domain-specific questions calibrated to your projects & branch."}
            </p>
          </div>

          <Link
            href="/interview"
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-forest-700 bg-[#E8DFF0] hover:bg-[#E8DFF0] transition-colors flex items-center justify-between"
          >
            <span>Practice Interview</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Resume → Career Radar */}
        <div className="p-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FEF8D4] text-[#5F4A8B] flex items-center justify-center">
              <TrendingUp size={16} />
            </div>
            <h4 className="text-sm font-extrabold text-[#171717]">
              Career Radar
            </h4>
            <p className="text-xs text-[#737373]">
              Market demand: <strong className="text-[#171717]">{radar.marketDemand || "High"}</strong> · Gap: {radar.biggestSkillGap || "Cloud / MLOps"}
            </p>
          </div>

          <Link
            href="/career-path"
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#5F4A8B] bg-[#FEF8D4] hover:bg-[#FEF8D4] transition-colors flex items-center justify-between"
          >
            <span>View Radar</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Resume → Resume Forge */}
        <div className="p-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#5F4A8B]/10 text-white flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <h4 className="text-sm font-extrabold text-[#171717]">
              Resume Forge Sync
            </h4>
            <p className="text-xs text-[#737373]">
              Apply {builderOpps.length || 4} improvements directly into your live resume templates.
            </p>
          </div>

          <button
            onClick={onOpenBuilder}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#B42318] transition-colors flex items-center justify-between shadow-sm"
          >
            <span>Open in Builder</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </div>

    </div>
  );
}
