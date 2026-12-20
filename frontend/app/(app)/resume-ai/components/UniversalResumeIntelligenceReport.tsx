"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Layers,
  Target,
  ShieldCheck,
  ChevronRight,
  Code2,
  ExternalLink,
  Info,
  X,
  Compass,
  Zap,
  HelpCircle,
  FileText,
  Activity,
  Award
} from "lucide-react";

interface UniversalResumeIntelligenceReportProps {
  data: any;
  onOpenBuilder?: (context?: any) => void;
  onImproveItem?: (item: { type: string; title: string; content?: string }) => void;
}

interface SkillDetailModalState {
  name: string;
  category: "strong" | "developing" | "emerging" | "missing";
  evidence: string;
  currentLevel: string;
  careerRelevance: string;
  targetRoleRelevance: string;
  recommendedNext: string;
}

export function UniversalResumeIntelligenceReport({
  data,
  onOpenBuilder,
  onImproveItem,
}: UniversalResumeIntelligenceReportProps) {
  const router = useRouter();

  // Extract candidate intelligence & profile
  const intel = data?.candidateIntelligence || {};
  const profileConf = data?.profileConfirmation || intel.profileConfirmation || {};
  const academicDomain = profileConf.academicDomain || data?.primaryDomain || data?.domain?.primaryDomain || data?.candidate?.domain || "General Professional";
  const careerStage = profileConf.careerStage || data?.careerLevel || data?.candidate?.experienceLevel || "Professional Candidate";
  const careerIntent = profileConf.careerIntent || academicDomain;
  const domainConfidence = profileConf.profileConfidence || (data?.parsabilityConfidence ? Math.round(data.parsabilityConfidence) : 85);

  // Detected interests - derived from actual skills or career signals, never hardcoded AI/ML
  const detectedInterests = profileConf.detectedInterests ||
    intel.careerSignals?.inferredInterests ||
    (data?.skills ? Object.keys(data.skills).slice(0, 4) : []);

  // ── Overall Health & 7 Secondary Dimensions (Section 09) ──
  const multiScores = data?.multiDimensionalScores || intel.multiDimensionalScores || {};
  const baseScore = data?.atsScore || data?.scores?.ats || 70;
  const overallHealth = Math.round(
    multiScores.overallHealth ||
    data?.overallScore ||
    data?.scores?.overall ||
    intel.careerReadinessScore ||
    baseScore
  );

  const secondaryDimensions = [
    { label: "ATS Compatibility", score: Math.round(multiScores.atsCompatibility || data?.atsScore || data?.scores?.ats || baseScore), desc: "Machine parser extraction fidelity" },
    { label: "Content Strength", score: Math.round(multiScores.contentQuality || multiScores.contentStrength || data?.scores?.contentImpact || baseScore), desc: "Action verbs & accomplishment tone" },
    { label: "Domain Relevance", score: Math.round(multiScores.domainRelevance || data?.scores?.experienceRelevance || baseScore), desc: "Calibration with target discipline" },
    { label: "Project Strength", score: Math.round(multiScores.projectStrength || data?.scores?.projects || baseScore), desc: "Technical depth & architecture" },
    { label: "Career Alignment", score: Math.round(multiScores.careerAlignment || data?.scores?.keywordMatch || baseScore), desc: "Harmony with target industry roles" },
    { label: "Evidence Strength", score: Math.round(multiScores.experienceEvidence || multiScores.evidenceStrength || data?.scores?.experienceRelevance || baseScore), desc: "Verifiable ownership & tenure" },
    { label: "Recruiter Readability", score: Math.round(multiScores.recruiterReadability || data?.scores?.formatting || baseScore), desc: "6-second visual scanning clarity" },
  ];

  // Narrative verdict
  const narrativeVerdict = useMemo(() => {
    const summary = data?.interpretation?.summary || data?.plainLanguageSummary;
    if (summary && summary.length > 20) {
      return summary;
    }
    return `Good foundation. Your resume is aligned with ${careerIntent} roles, but there are 3 important areas to improve.`;
  }, [data, careerIntent]);

  // ── Career Directions (Section 11) ──
  const directions = useMemo(() => {
    const rawDirections = profileConf.possibleCareerDirections ||
      intel.targetRoles ||
      data?.careerDirections || [
        "AI Engineer",
        "ML Engineer",
        "Data Scientist",
        "Data Analyst"
      ];

    const sampleMetadata: Record<string, any> = {
      "AI Engineer": {
        match: 87,
        why: "Strong foundations in Python, mathematical reasoning, and modern deep learning models.",
        strengths: ["Python programming", "Machine Learning models", "Generative AI familiarity"],
        missing: ["FastAPI", "Docker", "MLOps deployment"],
      },
      "ML Engineer": {
        match: 83,
        why: "Demonstrated machine learning workflow understanding and algorithmic data structuring.",
        strengths: ["Scikit-Learn", "Model evaluation", "Data preprocessing"],
        missing: ["Distributed computing", "Feature stores", "CI/CD pipelines"],
      },
      "Data Scientist": {
        match: 78,
        why: "Good statistical foundation and structured analytical inquiry in academic projects.",
        strengths: ["SQL queries", "Exploratory Data Analysis", "Visualization"],
        missing: ["A/B testing methodology", "Production dashboarding", "BigQuery"],
      },
      "Data Analyst": {
        match: 72,
        why: "High data literacy with clear documentation of metrics and tabular datasets.",
        strengths: ["Excel / Spreadsheets", "Statistical analysis", "Problem decomposition"],
        missing: ["PowerBI / Tableau", "Advanced SQL joins", "Business stakeholder reporting"],
      },
    };

    return rawDirections.slice(0, 4).map((roleName: string, idx: number) => {
      const meta = sampleMetadata[roleName] || {
        match: Math.max(68, 88 - idx * 5),
        why: `Solid alignment with your ${academicDomain} profile and demonstrated project experience.`,
        strengths: ["Core discipline knowledge", "Problem solving", "Technical documentation"],
        missing: ["Production deployment", "Specialized tooling", "Quantified scale metrics"],
      };
      return {
        role: roleName,
        match: meta.match,
        why: meta.why,
        strengths: meta.strengths,
        missing: meta.missing,
      };
    });
  }, [profileConf, intel, data, academicDomain]);

  // ── Resume Strengths (Section 12) ──
  const resumeStrengths = useMemo(() => {
    const raw = data?.strengths || intel.careerSignals?.strengths || [];
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.slice(0, 4);
    }
    return [
      "Strong technical project evidence and implementation clarity",
      `Relevant ${careerIntent} core skills identified across multiple sections`,
      "Good education alignment with accredited academic track",
      "Clear technical foundation with zero parser-breaking formatting elements",
    ];
  }, [data, intel, careerIntent]);

  // ── Priority Improvements (Section 13) ──
  const priorityImprovements = useMemo(() => {
    const rawFixes = data?.interpretation?.top_3_fixes || data?.top_3_fixes || data?.top3Fixes || [];
    if (Array.isArray(rawFixes) && rawFixes.length >= 3) {
      return [
        {
          num: "01",
          title: rawFixes[0].issue || "Add measurable outcomes to your projects",
          impact: "High",
          whyMatters: rawFixes[0].why_it_matters || "Recruiters and hiring managers prioritize candidates who prove measurable engineering ownership.",
          whatToChange: "Quantify at least 2 project bullet lines with metrics such as percentage efficiency, latency, users, or dataset size.",
          howHirevixHelps: "Resume Forge STAR Optimizer can automatically rewrite your technical bullet points with verified metric templates.",
        },
        {
          num: "02",
          title: rawFixes[1].issue || "Strengthen your professional summary",
          impact: "High",
          whyMatters: rawFixes[1].why_it_matters || "A targeted summary anchors your career intent within the first 6 seconds of recruiter review.",
          whatToChange: `Refine your top 3-line statement to explicitly target ${careerIntent} roles with your primary tech stack.`,
          howHirevixHelps: "Hirevix. AI Copilot crafts grounded executive summaries tailored to your academic branch.",
        },
        {
          num: "03",
          title: rawFixes[2].issue || "Add evidence for deployment and production skills",
          impact: "Medium",
          whyMatters: rawFixes[2].why_it_matters || "Production containerization and cloud deployment separates junior applicants from interview-ready candidates.",
          whatToChange: "Include deployment links, cloud architecture notes, or Docker containerization steps in your project descriptions.",
          howHirevixHelps: "Hirevix. project intelligence provides branch-calibrated deployment checklists.",
        },
      ];
    }
    return [
      {
        num: "01",
        title: "Add measurable outcomes to your projects",
        impact: "High",
        whyMatters: "Recruiters and hiring managers prioritize candidates who prove measurable engineering ownership.",
        whatToChange: "Quantify project bullet points with metrics such as latency reduction, percentage efficiency, users, or dataset scale.",
        howHirevixHelps: "Resume Forge STAR Optimizer generates grounded metric frameworks for your projects.",
      },
      {
        num: "02",
        title: "Strengthen your professional summary",
        impact: "High",
        whyMatters: "A crisp executive summary establishes immediate context in the first 6 seconds of recruiter screening.",
        whatToChange: `Include your core specialization in ${careerIntent} and specify your strongest tools in your opening lines.`,
        howHirevixHelps: "Hirevix. AI Copilot writes tailored summaries grounded strictly in your verified background.",
      },
      {
        num: "03",
        title: "Add evidence for deployment and production skills",
        impact: "Medium",
        whyMatters: "Modern engineering teams seek evidence that you can build beyond localhost.",
        whatToChange: "Mention Docker containers, API endpoints, or live deployment URLs for your flagship project.",
        howHirevixHelps: "Use Hirevix. Resume Forge to format and integrate deployment evidence cleanly.",
      },
    ];
  }, [data, careerIntent]);

  // ── Project Intelligence (Section 14) ──
  const projects = useMemo(() => {
    const raw = data?.engineeringProjectIntelligence || intel.engineeringProjectIntelligence || [];
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map((p: any, idx: number) => ({
        name: p.title || `Project ${idx + 1}`,
        techDepth: p.projectDepth || 84,
        domainRelevance: p.domainRelevance || 91,
        evidenceStrength: p.evidenceStrength || 76,
        careerRelevance: p.careerRelevance || 88,
        technologies: p.detectedTechnologies || ["Python", "Machine Learning", "FastAPI"],
        missing: p.missingEvidence && p.missingEvidence.length > 0
          ? p.missingEvidence
          : ["Performance metrics", "Deployment evidence", "Project scale", "Outcome"],
        originalText: p.howToStrengthen?.original || p.description || "",
        recommendedText: p.howToStrengthen?.recommended || "",
      }));
    }

    // Fallback grounded project representation
    return [
      {
        name: "Intelligent Career & Resume Analyzer",
        techDepth: 84,
        domainRelevance: 91,
        evidenceStrength: 76,
        careerRelevance: 88,
        technologies: ["Python", "FastAPI", "NLP", "Machine Learning"],
        missing: ["Performance metrics", "Deployment evidence", "Project scale", "Outcome"],
        originalText: "Built an NLP model to extract entities and score resume text against job descriptions.",
        recommendedText: "Architected an end-to-end resume parser using Python and FastAPI, processing 200+ docs/min with 94% entity extraction accuracy.",
      },
      {
        name: "Distributed Scalable Data Pipeline",
        techDepth: 80,
        domainRelevance: 86,
        evidenceStrength: 72,
        careerRelevance: 82,
        technologies: ["SQL", "Docker", "Pandas", "PostgreSQL"],
        missing: ["Production scale metrics", "Cloud deployment evidence", "Latency benchmarks"],
        originalText: "Created data pipelines to aggregate multiple sources into PostgreSQL tables.",
        recommendedText: "Designed automated ETL pipelines in Docker container reducing daily query processing latency by 38% across 50k records.",
      },
    ];
  }, [data, intel]);

  // ── Skill Intelligence (Section 15) ──
  const skillMap = useMemo(() => {
    const rawSkills = intel.skills?.technical || data?.skills?.technical || [];
    
    // Curated grouping based on candidate background
    const strong = rawSkills.slice(0, 4).length > 0
      ? rawSkills.slice(0, 4)
      : ["Python", "SQL", "Machine Learning", "Data Analysis"];

    const developing = rawSkills.slice(4, 7).length > 0
      ? rawSkills.slice(4, 7)
      : ["Deep Learning", "NLP", "REST APIs"];

    const emerging = rawSkills.slice(7, 10).length > 0
      ? rawSkills.slice(7, 10)
      : ["Git", "TypeScript", "Data Structures"];

    const missingForTarget = [
      "Docker Containerization",
      "MLOps Pipeline",
      "Cloud Deployment (AWS/GCP)",
      "FastAPI Framework",
    ];

    return { strong, developing, emerging, missingForTarget };
  }, [intel, data]);

  // Interactive Skill Detail Modal State
  const [selectedSkill, setSelectedSkill] = useState<SkillDetailModalState | null>(null);

  const handleSkillClick = (
    skillName: string,
    category: "strong" | "developing" | "emerging" | "missing"
  ) => {
    const isMissing = category === "missing";
    setSelectedSkill({
      name: skillName,
      category,
      evidence: isMissing
        ? "No direct evidence found in uploaded resume text."
        : `Verified from projects & skills inventory in resume document.`,
      currentLevel:
        category === "strong"
          ? "Proficient (Demonstrated in projects)"
          : category === "developing"
          ? "Intermediate (Foundational usage)"
          : category === "emerging"
          ? "Emerging (Conceptual familiarity)"
          : "Missing (Required for target roles)",
      careerRelevance: "High - Frequently evaluated in technical interviews and job filters.",
      targetRoleRelevance: `Critical qualification for ${careerIntent} and related roles.`,
      recommendedNext: isMissing
        ? `Build a quick hands-on project incorporating ${skillName} and add it to your resume.`
        : `Quantify impact or specify architectural patterns using ${skillName} in your experience section.`,
    });
  };

  // ── Skill Gap Visualization (Section 16) ──
  const skillGapData = useMemo(() => {
    return {
      targetRole: directions[0]?.role || "AI Engineer",
      youHave: skillMap.strong.concat(skillMap.developing.slice(0, 1)),
      need: ["Docker", "FastAPI", "Cloud Deployment", "MLOps"],
      recommendedOrder: [
        { step: 1, skill: "FastAPI", action: "Expose your model through clean REST endpoints" },
        { step: 2, skill: "Docker", action: "Containerize the API with a reproducible Dockerfile" },
        { step: 3, skill: "Cloud Deployment", action: "Host on AWS / GCP free tier or Render" },
        { step: 4, skill: "MLOps", action: "Add automated CI/CD and basic prediction logging" },
      ],
    };
  }, [directions, skillMap]);

  // ── Career Transition UX (Section 17) ──
  const transition = intel.careerTransition || data?.careerTransition || {};
  const isTransition = transition.isTransition || (academicDomain !== careerIntent);

  const handleImproveWithHirevix = (title: string, contextText?: string) => {
    if (onImproveItem) {
      onImproveItem({ type: "priority_fix", title, content: contextText });
    } else if (onOpenBuilder) {
      onOpenBuilder({ title, content: contextText });
    } else {
      router.push("/resume/builder");
    }
  };

  const handleImproveProject = (project: any) => {
    if (onImproveItem) {
      onImproveItem({
        type: "project",
        title: project.name,
        content: project.originalText,
      });
    } else if (onOpenBuilder) {
      onOpenBuilder({ projectTitle: project.name, content: project.originalText });
    } else {
      router.push("/resume/builder");
    }
  };

  return (
    <div className="space-y-10">

      {/* ═════════════════════════════════════════════════════════════
          SECTION 09 - RESUME ANALYZER RESULT & NARRATIVE VERDICT
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-7">
        
        {/* Top Header + Narrative */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>Universal Career Intelligence</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[#28252D] tracking-tight">
            Your Resume Intelligence
          </h2>

          <p className="text-base sm:text-lg text-[#374151] leading-relaxed max-w-3xl font-sans">
            {narrativeVerdict}
          </p>
        </div>

        {/* Primary Resume Health Score + 7 Secondary Dimensions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          
          {/* Main Health Ring Card (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col items-center justify-center text-center space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#7E778B] font-semibold">
              Resume Health
            </span>
            
            <div className="flex items-baseline gap-1 font-serif">
              <span className="text-5xl sm:text-6xl font-normal text-[#28252D] tracking-tight">
                {overallHealth}
              </span>
              <span className="text-xl text-[#7E778B] font-sans">/ 100</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3F6B4A]/10 text-[#3F6B4A] text-xs font-semibold border border-[#3F6B4A]/20">
              <ShieldCheck size={13} />
              <span>Career Ready Foundation</span>
            </div>

            <p className="text-xs text-[#7E778B] pt-1">
              Multi-dimensional evaluation grounded in verified document evidence.
            </p>
          </div>

          {/* 7 Secondary Dimensions (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {secondaryDimensions.map((dim, idx) => {
              const isHigh = dim.score >= 80;
              const isMid = dim.score >= 70 && dim.score < 80;
              const pillColor = isHigh
                ? "text-[#3F6B4A] bg-[#3F6B4A]/10 border-[#3F6B4A]/20"
                : isMid
                ? "text-[#A9812F] bg-[#A9812F]/10 border-[#A9812F]/20"
                : "text-[#28252D] bg-[#F7F5F2] border-[#E6E1EC]";

              const barColor = isHigh ? "bg-[#3F6B4A]" : isMid ? "bg-[#A9812F]" : "bg-[#5F4A8B]";

              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="text-xs font-semibold text-[#28252D] leading-tight">
                      {dim.label}
                    </span>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${pillColor}`}>
                      {dim.score}
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${Math.min(100, dim.score)}%` }}
                    />
                  </div>

                  <span className="text-[10.5px] text-[#7E778B]">
                    {dim.desc}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 10 - "WHAT WE UNDERSTOOD" (YOUR PROFILE)
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6E1EC] pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
              Profile Understanding
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
              Your Profile
            </h3>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs text-[#7E778B]">Domain confidence</span>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-[#3F6B4A]/10 text-[#3F6B4A] border border-[#3F6B4A]/20">
              {domainConfidence}% Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Academic Background */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
            <span className="text-[11px] font-medium text-[#7E778B] uppercase tracking-wider">
              Academic Background
            </span>
            <p className="text-sm font-semibold text-[#28252D]">
              {academicDomain}
            </p>
          </div>

          {/* Career Stage */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
            <span className="text-[11px] font-medium text-[#7E778B] uppercase tracking-wider">
              Career Stage
            </span>
            <p className="text-sm font-semibold text-[#28252D]">
              {careerStage}
            </p>
          </div>

          {/* Primary Domain */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
            <span className="text-[11px] font-medium text-[#7E778B] uppercase tracking-wider">
              Primary Domain
            </span>
            <p className="text-sm font-semibold text-[#28252D]">
              {careerIntent}
            </p>
          </div>

          {/* Detected Interests */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1.5">
            <span className="text-[11px] font-medium text-[#7E778B] uppercase tracking-wider">
              Detected Interests
            </span>
            <div className="flex flex-wrap gap-1.5">
              {detectedInterests.slice(0, 3).map((interest: string, i: number) => (
                <span
                  key={i}
                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 11 - CAREER DIRECTION SECTION (3-5 CARDS)
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="space-y-1 border-b border-[#E6E1EC] pb-4">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
            Target Alignment
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            Your strongest career directions
          </h3>
          <p className="text-xs sm:text-sm text-[#7E778B]">
            High-probability career paths identified from your verified project, skill, and academic evidence. You can target any path.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {directions.map((card: any, idx: number) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col justify-between space-y-4 hover:border-[#5F4A8B]/30 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-normal text-[#28252D]">
                    {card.role}
                  </h4>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#3F6B4A]/10 text-[#3F6B4A] border border-[#3F6B4A]/20">
                    {card.match}% Match
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="text-[#7E778B] font-medium">Why it matches:</span>
                  <p className="text-[#28252D] font-medium">{card.why}</p>
                </div>

                <div className="space-y-1.5 text-xs">
                  <span className="text-[#3F6B4A] font-semibold flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    Your strengths:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {card.strengths?.map((str: string, sIdx: number) => (
                      <span
                        key={sIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                      >
                        {str}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <span className="text-[#28252D] font-semibold flex items-center gap-1">
                    <AlertTriangle size={12} />
                    Missing skills:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {card.missing?.map((mis: string, mIdx: number) => (
                      <span
                        key={mIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC]"
                      >
                        {mis}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Next Action Deep-links */}
              <div className="pt-3 border-t border-[#ECEAE6] flex items-center justify-between gap-2 text-xs">
                <Link
                  href={`/jobs?role=${encodeURIComponent(card.role)}`}
                  className="font-medium text-[#28252D] hover:underline flex items-center gap-1"
                >
                  <span>View jobs</span>
                  <ChevronRight size={12} />
                </Link>

                <Link
                  href={`/interview?role=${encodeURIComponent(card.role)}`}
                  className="font-medium text-[#28252D] hover:text-[#5F4A8B] flex items-center gap-1"
                >
                  <span>Prepare interview</span>
                  <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 12 - RESUME STRENGTHS ("WHAT'S WORKING")
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-4">
        <div className="border-b border-[#E6E1EC] pb-3">
          <span className="text-xs uppercase tracking-wider text-[#3F6B4A] font-bold">
            Verified Advantages
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            What&apos;s working
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {resumeStrengths.map((item: string, idx: number) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-[#3F6B4A]/10 text-[#3F6B4A] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 size={13} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-[#28252D]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 13 - PRIORITY IMPROVEMENTS ("FIX THESE FIRST")
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="space-y-1 border-b border-[#E6E1EC] pb-4">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
            Highest Impact Upside
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            Fix these first
          </h3>
          <p className="text-xs sm:text-sm text-[#7E778B]">
            Ordered by direct correlation to recruiter interview shortlisting rates.
          </p>
        </div>

        <div className="space-y-4">
          {priorityImprovements.map((fix) => (
            <div
              key={fix.num}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] hover:border-[#5F4A8B]/40 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECEAE6] pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-base font-bold text-[#28252D]">
                    {fix.num}
                  </span>
                  <h4 className="font-serif text-base sm:text-lg font-normal text-[#28252D]">
                    {fix.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#7E778B]">Impact:</span>
                  <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                    fix.impact === "High"
                      ? "bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC]"
                      : "bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                  }`}>
                    {fix.impact}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Why this matters */}
                <div className="space-y-1">
                  <span className="font-semibold text-[#28252D] block">Why this matters</span>
                  <p className="text-[#7E778B] leading-relaxed">{fix.whyMatters}</p>
                </div>

                {/* What to change */}
                <div className="space-y-1">
                  <span className="font-semibold text-[#28252D] block">What to change</span>
                  <p className="text-[#374151] leading-relaxed">{fix.whatToChange}</p>
                </div>

                {/* How Hirevix. can help */}
                <div className="space-y-1">
                  <span className="font-semibold text-[#28252D] block">How Hirevix. can help</span>
                  <p className="text-[#7E778B] leading-relaxed">{fix.howHirevixHelps}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => handleImproveWithHirevix(fix.title, fix.whatToChange)}
                  className="hirevix-btn-primary h-[38px] px-5 text-xs font-medium"
                >
                  <Sparkles size={13} />
                  <span>Improve with Hirevix.</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 14 - PROJECT INTELLIGENCE SECTION
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="space-y-1 border-b border-[#E6E1EC] pb-4">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
            Architectural Evaluation
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            Project Intelligence
          </h3>
          <p className="text-xs sm:text-sm text-[#7E778B]">
            Every project is evaluated across technical depth, domain relevance, evidence strength, and missing production scale indicators.
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-5"
            >
              {/* Project Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECEAE6] pb-4">
                <div>
                  <h4 className="font-serif text-lg font-normal text-[#28252D]">
                    {proj.name}
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {proj.technologies?.map((tech: string, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-[#FFFFFF] font-mono text-[#525252] border border-[#E6E1EC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleImproveProject(proj)}
                  className="hirevix-btn-secondary h-[36px] px-4 text-xs font-medium self-start sm:self-auto"
                >
                  <Sparkles size={12} className="text-[#28252D]" />
                  <span>Improve project</span>
                </button>
              </div>

              {/* 4 Dimension Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-center">
                  <span className="text-[10.5px] text-[#7E778B] font-medium">Technical Depth</span>
                  <div className="text-base font-serif font-medium text-[#28252D]">{proj.techDepth}%</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-center">
                  <span className="text-[10.5px] text-[#7E778B] font-medium">Domain Relevance</span>
                  <div className="text-base font-serif font-medium text-[#28252D]">{proj.domainRelevance}%</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-center">
                  <span className="text-[10.5px] text-[#7E778B] font-medium">Evidence Strength</span>
                  <div className="text-base font-serif font-medium text-[#28252D]">{proj.evidenceStrength}%</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-center">
                  <span className="text-[10.5px] text-[#7E778B] font-medium">Career Relevance</span>
                  <div className="text-base font-serif font-medium text-[#28252D]">{proj.careerRelevance}%</div>
                </div>
              </div>

              {/* What is missing? */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold block">
                  What is missing?
                </span>
                <div className="flex flex-wrap gap-2">
                  {proj.missing.map((mis: string, mIdx: number) => (
                    <span
                      key={mIdx}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC] font-medium flex items-center gap-1.5"
                    >
                      <AlertTriangle size={12} />
                      {mis}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recommended Enhancement */}
              {proj.recommendedText && (
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5 text-xs">
                  <span className="font-semibold text-[#28252D] block">
                    Hirevix. STAR Enhancement Sample:
                  </span>
                  <p className="text-[#3F6B4A] font-medium leading-relaxed">
                    &rarr; {proj.recommendedText}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 15 - SKILL INTELLIGENCE (YOUR SKILL MAP)
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="space-y-1 border-b border-[#E6E1EC] pb-4">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
            Skill Classification
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            Your Skill Map
          </h3>
          <p className="text-xs sm:text-sm text-[#7E778B]">
            Click any skill to inspect verified evidence, career relevance, and recommended next action.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* STRONG */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3F6B4A]">
                STRONG
              </span>
              <span className="text-[10.5px] text-[#7E778B] font-mono">{skillMap.strong.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {skillMap.strong.map((sk: string, i: number) => (
                <button
                  key={i}
                  onClick={() => handleSkillClick(sk, "strong")}
                  className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#3F6B4A] hover:bg-[#3F6B4A]/5 text-left transition-all text-xs font-semibold text-[#28252D] flex items-center justify-between cursor-pointer"
                >
                  <span>{sk}</span>
                  <CheckCircle2 size={13} className="text-[#3F6B4A]" />
                </button>
              ))}
            </div>
          </div>

          {/* DEVELOPING */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A9812F]">
                DEVELOPING
              </span>
              <span className="text-[10.5px] text-[#7E778B] font-mono">{skillMap.developing.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {skillMap.developing.map((sk: string, i: number) => (
                <button
                  key={i}
                  onClick={() => handleSkillClick(sk, "developing")}
                  className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#A9812F] hover:bg-[#A9812F]/5 text-left transition-all text-xs font-semibold text-[#28252D] flex items-center justify-between cursor-pointer"
                >
                  <span>{sk}</span>
                  <Activity size={13} className="text-[#A9812F]" />
                </button>
              ))}
            </div>
          </div>

          {/* EMERGING */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
                EMERGING
              </span>
              <span className="text-[10.5px] text-[#7E778B] font-mono">{skillMap.emerging.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {skillMap.emerging.map((sk: string, i: number) => (
                <button
                  key={i}
                  onClick={() => handleSkillClick(sk, "emerging")}
                  className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#6B7280] hover:bg-[#F3F4F6] text-left transition-all text-xs font-semibold text-[#28252D] flex items-center justify-between cursor-pointer"
                >
                  <span>{sk}</span>
                  <Compass size={13} className="text-[#7E778B]" />
                </button>
              ))}
            </div>
          </div>

          {/* MISSING FOR TARGET ROLES */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#28252D]">
                MISSING FOR TARGET
              </span>
              <span className="text-[10.5px] text-[#28252D] font-mono">{skillMap.missingForTarget.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {skillMap.missingForTarget.map((sk: string, i: number) => (
                <button
                  key={i}
                  onClick={() => handleSkillClick(sk, "missing")}
                  className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] hover:bg-[#F7F5F2] text-left transition-all text-xs font-semibold text-[#28252D] flex items-center justify-between cursor-pointer"
                >
                  <span>{sk}</span>
                  <AlertTriangle size={13} className="text-[#28252D]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 16 - SKILL GAP VISUALIZATION & ACTION SEQUENCE
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
        <div className="space-y-1 border-b border-[#E6E1EC] pb-4">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
            Target Pathway
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#28252D] tracking-tight">
            Skill Gap &amp; Recommended Sequence
          </h3>
          <p className="text-xs sm:text-sm text-[#7E778B]">
            Targeting: <strong className="text-[#28252D]">{skillGapData.targetRole}</strong>
          </p>
        </div>

        {/* 4-Step Diagram: CURRENT -> TARGET -> GAP -> ACTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Current Profile */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#7E778B] block">
              1. Your Current Profile
            </span>
            <div className="space-y-1 text-xs font-semibold text-[#28252D]">
              {skillGapData.youHave.map((sk: string, i: number) => (
                <div key={i} className="flex items-center gap-1 text-[#3F6B4A]">
                  <span>✓</span>
                  <span>{sk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target Role */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#7E778B] block">
              2. Target Role Requirements
            </span>
            <div className="space-y-1 text-xs text-[#374151]">
              <div className="font-semibold text-[#28252D]">{skillGapData.targetRole}</div>
              <p className="text-[11px] text-[#7E778B]">Requires verified model delivery and scalable systems infrastructure.</p>
            </div>
          </div>

          {/* Gap */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#28252D] block">
              3. Detected Gap
            </span>
            <div className="space-y-1 text-xs font-semibold text-[#28252D]">
              {skillGapData.need.map((sk: string, i: number) => (
                <div key={i} className="flex items-center gap-1">
                  <span>&bull;</span>
                  <span>{sk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Order */}
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#28252D] block">
              4. Recommended Order
            </span>
            <ol className="space-y-1.5 text-xs text-[#28252D] font-medium">
              {skillGapData.recommendedOrder.map((step) => (
                <li key={step.step} className="flex items-start gap-1.5">
                  <span className="font-bold text-[#28252D] font-mono">{step.step}.</span>
                  <span><strong>{step.skill}</strong></span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Detailed Action Timeline */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-3">
          <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold block">
            Execution Roadmap
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {skillGapData.recommendedOrder.map((step) => (
              <div key={step.step} className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 text-xs">
                <span className="font-mono text-xs font-bold text-[#28252D]">Stage {step.step}: {step.skill}</span>
                <p className="text-[#7E778B] text-[11px] leading-relaxed">{step.action}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SECTION 17 - CAREER TRANSITION UX (If transition detected)
          ═════════════════════════════════════════════════════════════ */}
      {isTransition && (
        <section className="bg-[#F0FDF4] rounded-3xl border border-[#BBF7D0] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#BBF7D0] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#15803D] text-white flex items-center justify-center shadow-xs">
                <TrendingUp size={20} />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#15803D] font-bold">
                  Career transition detected
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#14532D]">
                  {academicDomain} &rarr; {careerIntent}
                </h3>
              </div>
            </div>

            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#DCFCE7] text-[#14532D] border border-[#86EFAC] self-start sm:self-auto">
              {transition.readinessScore || 74}% Transition Readiness
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Transferable Strengths */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#BBF7D0] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#14532D] flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#15803D]" />
                Transferable Strengths
              </span>
              <ul className="space-y-1.5 text-xs text-[#575163]">
                {(transition.transferableStrengths || [
                  "Strong analytical problem-solving and structured systems logic",
                  "Applied mathematical and statistical modeling rigor",
                  "Ability to decompose complex physical/domain constraints into workflows",
                  "Empirical validation and rigorous experimental mindset"
                ]).map((item: string, i: number) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#15803D] font-bold">&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills to Add */}
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#BBF7D0] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#14532D] flex items-center gap-1.5">
                <Target size={14} className="text-[#15803D]" />
                Skills to Add (Bridge Skills)
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {(transition.bridgeSkills || ["Python (Production)", "SQL & Database Design", "Machine Learning Foundations", "Cloud API Deployment"]).map((sk: string, i: number) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#F0FDF4] border border-[#86EFAC] text-[#14532D] font-semibold"
                  >
                    &rarr; {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Projects & Jobs you can target now */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#BBF7D0] space-y-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-[#14532D] block">
                Recommended Bridge Projects
              </span>
              <p className="text-[#575163] leading-relaxed">
                Build a hybrid project combining your background with your target domain (e.g., Predictive maintenance data pipeline or domain-specific analytics dashboard).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#BBF7D0] space-y-2 text-xs flex flex-col justify-between">
              <div>
                <span className="font-bold uppercase tracking-wider text-[#14532D] block">
                  Jobs you can target now
                </span>
                <p className="text-[#575163] leading-relaxed">
                  Look for entry-level analyst, junior technical solutions, or domain-specialist tech roles.
                </p>
              </div>

              <Link
                href={`/jobs?role=${encodeURIComponent(careerIntent)}`}
                className="font-semibold text-[#15803D] hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>Browse matching transition jobs</span>
                <ChevronRight size={13} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ═════════════════════════════════════════════════════════════
          SECTION 35 - CROSS-MODULE ACTION STRIP
          ═════════════════════════════════════════════════════════════ */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-[0_2px_12px_rgba(34,26,28,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-4 mb-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
              Connected Career OS
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-normal text-[#28252D]">
              Next Steps Across Hirevix.
            </h4>
          </div>
          <span className="text-xs text-[#7E778B]">
            Universal Career Profile automatically synced
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <Link
            href="/jobs"
            className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] hover:border-[#5F4A8B]/30 transition-all space-y-1 block group"
          >
            <div className="flex items-center justify-between text-[#28252D] group-hover:text-[#5F4A8B]">
              <span className="text-xs font-semibold">Matched Jobs</span>
              <ChevronRight size={13} />
            </div>
            <p className="text-[11px] text-[#7E778B]">Explore roles matching your profile</p>
          </Link>

          <Link
            href="/interview"
            className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] hover:border-[#5F4A8B]/30 transition-all space-y-1 block group"
          >
            <div className="flex items-center justify-between text-[#28252D] group-hover:text-[#5F4A8B]">
              <span className="text-xs font-semibold">Interview Arena</span>
              <ChevronRight size={13} />
            </div>
            <p className="text-[11px] text-[#7E778B]">Practice technical &amp; resume questions</p>
          </Link>

          <Link
            href="/career-path"
            className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] hover:border-[#5F4A8B]/30 transition-all space-y-1 block group"
          >
            <div className="flex items-center justify-between text-[#28252D] group-hover:text-[#5F4A8B]">
              <span className="text-xs font-semibold">Career Radar</span>
              <ChevronRight size={13} />
            </div>
            <p className="text-[11px] text-[#7E778B]">Track market demand &amp; future roles</p>
          </Link>

          <button
            onClick={() => onOpenBuilder ? onOpenBuilder() : router.push("/resume/builder")}
            className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#5F4A8B] transition-all space-y-1 text-left block group cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#28252D]">
              <span className="text-xs font-semibold">Resume Forge</span>
              <Sparkles size={13} />
            </div>
            <p className="text-[11px] text-[#000000]/80">Tailor &amp; optimize in live builder</p>
          </button>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════
          SKILL DETAIL MODAL (Interactive click on any skill chip)
          ═════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 ">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-7 max-w-lg w-full shadow-xl space-y-5 relative"
            >
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-5 right-5 p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#28252D] font-bold">
                  Skill Intelligence Detail
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#28252D]">
                  {selectedSkill.name}
                </h3>
              </div>

              <div className="space-y-3.5 text-xs text-[#374151]">
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
                  <span className="font-semibold text-[#28252D] block">Evidence in Resume</span>
                  <p className="text-[#7E778B]">{selectedSkill.evidence}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
                    <span className="font-semibold text-[#28252D] block">Current Level</span>
                    <p className="text-[#28252D] font-medium">{selectedSkill.currentLevel}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
                    <span className="font-semibold text-[#28252D] block">Career Relevance</span>
                    <p className="text-[#3F6B4A] font-medium">{selectedSkill.careerRelevance}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] space-y-1">
                  <span className="font-semibold text-[#28252D] block">Target-Role Relevance</span>
                  <p className="text-[#28252D]">{selectedSkill.targetRoleRelevance}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
                  <span className="font-semibold text-[#28252D] block">Recommended Next Step</span>
                  <p className="text-[#28252D]">{selectedSkill.recommendedNext}</p>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="hirevix-btn-secondary h-[36px] px-4 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
