"use client";

import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  Target,
  CheckCircle2,
  AlertTriangle,
  X,
  FileEdit,
  RotateCw,
  Copy,
  Check,
  Sliders,
  Sparkles,
  Info,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { evaluateResumeATS } from "../atsEvaluation";
import { JobTargetingAnalysis } from "../types";

interface RightAIPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

const ACTION_VERB_CATEGORIES = [
  {
    category: "Engineering & Architecture",
    verbs: ["Architected", "Engineered", "Refactored", "Deployed", "Automated", "Implemented", "Configured", "Containerized"],
  },
  {
    category: "Leadership & Execution",
    verbs: ["Spearheaded", "Orchestrated", "Directed", "Championed", "Guided", "Mobilized", "Standardized", "Established"],
  },
  {
    category: "Optimization & Impact",
    verbs: ["Optimized", "Accelerated", "Streamlined", "Scaled", "Reduced", "Maximized", "Eliminated", "Consolidated"],
  },
  {
    category: "Collaboration & Delivery",
    verbs: ["Delivered", "Pioneered", "Partnered", "Mentored", "Negotiated", "Co-engineered", "Authored", "Unified"],
  },
];

export function RightAIPanel({
  isOpen,
  onClose,
  onAIImprove,
}: RightAIPanelProps) {
  const { resumeData, updateSummary } = useTemplateEngineStore();
  const [activeTab, setActiveTab] = useState<"ats" | "writing" | "jobTarget">("ats");
  const [jobDescription, setJobDescription] = useState("");
  const [jobAnalysis, setJobAnalysis] = useState<JobTargetingAnalysis | null>(null);
  const [isAnalyzingJob, setIsAnalyzingJob] = useState(false);
  const [copiedVerb, setCopiedVerb] = useState<string | null>(null);

  // Compute live ATS score dynamically
  const atsMetrics = useMemo(() => {
    return evaluateResumeATS(resumeData);
  }, [resumeData]);

  const handleCopyVerb = (verb: string) => {
    navigator.clipboard.writeText(verb);
    setCopiedVerb(verb);
    setTimeout(() => setCopiedVerb(null), 1800);
  };

  // Handler for analyzing target job description
  const handleAnalyzeJobMatch = () => {
    if (!jobDescription.trim()) return;
    setIsAnalyzingJob(true);

    setTimeout(() => {
      const lowerJob = jobDescription.toLowerCase();

      // Collect all resume terms
      const resumeSkills: string[] = [];
      if (Array.isArray(resumeData.skills)) {
        resumeSkills.push(...(resumeData.skills as any[]));
      } else if (resumeData.skills && typeof resumeData.skills === "object") {
        Object.values(resumeData.skills).forEach((arr) => {
          if (Array.isArray(arr)) resumeSkills.push(...arr);
        });
      }

      // Detect job keywords
      const commonTechKeywords = [
        "react", "next.js", "typescript", "javascript", "python", "node.js",
        "go", "rust", "aws", "docker", "kubernetes", "graphql", "sql",
        "nosql", "redis", "postgresql", "kafka", "ci/cd", "agile", "tdd",
        "microservices", "distributed systems", "rest api", "system design",
        "cloud", "terraform", "gcp", "azure", "machine learning", "ai",
      ];

      const detectedInJob = commonTechKeywords.filter((kw) =>
        lowerJob.includes(kw)
      );

      const matchedSkills = resumeSkills.filter((s) =>
        lowerJob.includes(s.toLowerCase())
      );

      // Check resume body text
      const resumeBodyText = [
        resumeData.summary || "",
        ...(resumeData.experience || []).flatMap((e) => [e.position, e.company, ...(e.achievements || [])]),
        ...(resumeData.projects || []).flatMap((p) => [p.name, p.description || "", p.technologies || ""]),
      ].join(" ").toLowerCase();

      const notDirectlyListed = detectedInJob.filter(
        (kw) => !resumeSkills.some((s) => s.toLowerCase() === kw)
      );

      const potentiallyRelevant = notDirectlyListed.filter((kw) =>
        resumeBodyText.includes(kw)
      );

      const missingKeywords = notDirectlyListed.filter(
        (kw) => !resumeBodyText.includes(kw)
      );

      const matchRate = detectedInJob.length > 0
        ? Math.round((matchedSkills.length / Math.max(detectedInJob.length, 1)) * 100)
        : 75;

      setJobAnalysis({
        matchPercentage: Math.min(Math.max(matchRate, 40), 98),
        matchedSkills: Array.from(new Set(matchedSkills)),
        potentiallyRelevant: Array.from(new Set(potentiallyRelevant)),
        missingKeywords: Array.from(new Set(missingKeywords)).slice(0, 8),
        experienceMatch: resumeData.experience.length >= 2 ? "High (Senior Fit)" : "Moderate",
        recommendations: [
          potentiallyRelevant.length > 0
            ? `Review potentially relevant skills (${potentiallyRelevant.join(", ")}): confirm hands-on proficiency before including.`
            : "Strong keyword parity with target job description.",
          missingKeywords.length > 0
            ? "Missing requirements: only add if factually backed by your real professional experience."
            : "All core technical competencies evidenced.",
        ],
      });

      setIsAnalyzingJob(false);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <aside className="w-full sm:w-[350px] md:w-[360px] lg:w-[380px] max-w-[100vw] h-full flex flex-col bg-[#FFFFFF] border-l border-[#E6E1EC] shrink-0 z-10 shadow-lg xl:shadow-none overflow-hidden select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E6E1EC] bg-[#FFFFFF]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] flex items-center justify-center text-[#5F4A8B] shadow-2xs">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-[#28252D]">Resume Assistant & Review</h2>
            <p className="text-[10px] text-[#575163]">
              Recruiter benchmarks, action verbs & alignment
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer border-none bg-transparent"
          title="Close Panel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center border-b border-[#E6E1EC] bg-[#FFFFFF] p-1.5 shrink-0 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab("ats")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border-none ${
            activeTab === "ats"
              ? "bg-[#E8DFF0] text-[#5F4A8B] font-bold"
              : "bg-transparent text-[#575163] hover:text-[#28252D]"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B]" />
          ATS Review
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("writing")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border-none ${
            activeTab === "writing"
              ? "bg-[#E8DFF0] text-[#5F4A8B] font-bold"
              : "bg-transparent text-[#575163] hover:text-[#28252D]"
          }`}
        >
          <FileEdit className="w-3.5 h-3.5 text-[#245FA8]" />
          Writing Guide
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("jobTarget")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border-none ${
            activeTab === "jobTarget"
              ? "bg-[#E8DFF0] text-[#5F4A8B] font-bold"
              : "bg-transparent text-[#575163] hover:text-[#28252D]"
          }`}
        >
          <Target className="w-3.5 h-3.5 text-[#9A6700]" />
          Job Target
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* ────────── 1. ATS SCORE TAB ────────── */}
        {activeTab === "ats" && (
          <div className="space-y-4">
            {/* Overall Score Badge */}
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-center relative overflow-hidden shadow-2xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163]">
                Deterministic ATS Readiness
              </span>
              <div className="flex items-baseline justify-center gap-1 my-1">
                <span
                  className="text-4xl font-extrabold tracking-tight"
                  style={{
                    color:
                      atsMetrics.overallScore >= 80
                        ? "#10B981"
                        : atsMetrics.overallScore >= 60
                        ? "#D97706"
                        : "#DC2626",
                  }}
                >
                  {atsMetrics.overallScore}
                </span>
                <span className="text-sm font-semibold text-[#575163]">/100</span>
              </div>
              <p className="text-xs text-[#575163] m-0 leading-relaxed">
                {atsMetrics.overallScore >= 85
                  ? "High readability score across major enterprise applicant tracking systems."
                  : atsMetrics.overallScore >= 70
                  ? "Solid baseline. Addressing bullet impact and contact completeness will unlock 90+."
                  : "Needs attention on quantifiable bullet metrics, section completeness, and title alignment."}
              </p>
            </div>

            {/* 5 Categories Progress Bars */}
            <div className="space-y-3 p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF]">
              <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider m-0">
                Evaluation Criteria
              </h3>

              {/* Compatibility */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#575163] font-medium">Parsing & Structure</span>
                  <span className="font-bold text-[#28252D]">{atsMetrics.categories.compatibility}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E8DFF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5F4A8B] rounded-full transition-all duration-300"
                    style={{ width: `${atsMetrics.categories.compatibility}%` }}
                  />
                </div>
              </div>

              {/* Content Quality */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#575163] font-medium">Content Quality</span>
                  <span className="font-bold text-[#28252D]">{atsMetrics.categories.contentQuality}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E8DFF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                    style={{ width: `${atsMetrics.categories.contentQuality}%` }}
                  />
                </div>
              </div>

              {/* Keyword Match */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#575163] font-medium">Keyword Indexing</span>
                  <span className="font-bold text-[#28252D]">{atsMetrics.categories.keywordMatch}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E8DFF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#245FA8] rounded-full transition-all duration-300"
                    style={{ width: `${atsMetrics.categories.keywordMatch}%` }}
                  />
                </div>
              </div>

              {/* Impact */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#575163] font-medium">Quantified Impact</span>
                  <span className="font-bold text-[#28252D]">{atsMetrics.categories.impact}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E8DFF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5F4A8B] rounded-full transition-all duration-300"
                    style={{ width: `${atsMetrics.categories.impact}%` }}
                  />
                </div>
              </div>

              {/* Readability */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[#575163] font-medium">Recruiter Readability</span>
                  <span className="font-bold text-[#28252D]">{atsMetrics.categories.readability}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#E8DFF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D97706] rounded-full transition-all duration-300"
                    style={{ width: `${atsMetrics.categories.readability}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                Recruiter Screening Checklist
              </h3>
              <div className="space-y-1.5">
                {atsMetrics.checks.map((chk) => (
                  <div
                    key={chk.id}
                    className="p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs space-y-1 shadow-2xs"
                  >
                    <div className="flex items-center gap-2">
                      {chk.pass ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                      )}
                      <span className="font-semibold text-[#28252D] flex-1 truncate">
                        {chk.label}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          chk.pass
                            ? "bg-[#F5FAF7] text-[#10B981] border border-[#A8E1CD]"
                            : "bg-[#FFF9EC] text-[#5F4A8B] border border-[#E6E1EC]/35"
                        }`}
                      >
                        {chk.pass ? "PASS" : "ACTION"}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#575163] pl-5.5 leading-relaxed">
                      {chk.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ────────── 2. WRITING GUIDANCE TAB ────────── */}
        {activeTab === "writing" && (
          <div className="space-y-4">
            {/* STAR Framework Explanation Banner */}
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#28252D]">
                <Info className="w-4 h-4 text-[#5F4A8B]" />
                <span>The STAR / Google XYZ Formula</span>
              </div>
              <p className="text-[11px] text-[#575163] leading-relaxed">
                Recruiters prioritize bullets structured with quantifiable outcomes:
              </p>
              <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#28252D] font-mono leading-relaxed">
                &ldquo;Accomplished <strong className="text-[#5F4A8B]">[X]</strong>, as measured by <strong className="text-[#10B981]">[Y]</strong>, by doing <strong className="text-[#245FA8]">[Z]</strong>&rdquo;
              </div>
            </div>

            {/* Power Action Verbs by Category */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                  Power Action Verbs
                </h3>
                <span className="text-[10px] text-[#575163]">Click to copy</span>
              </div>

              {ACTION_VERB_CATEGORIES.map((catGroup) => (
                <div key={catGroup.category} className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2 shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163]">
                    {catGroup.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {catGroup.verbs.map((verb) => {
                      const isCopied = copiedVerb === verb;
                      return (
                        <button
                          key={verb}
                          type="button"
                          onClick={() => handleCopyVerb(verb)}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium transition-all cursor-pointer border ${
                            isCopied
                              ? "bg-[#F5FAF7] border-[#A8E1CD] text-[#10B981]"
                              : "bg-[#FFFFFF] hover:bg-[#E8DFF0] border-[#E6E1EC] text-[#28252D] hover:text-[#5F4A8B]"
                          }`}
                          title={`Copy "${verb}"`}
                        >
                          {isCopied ? <Check size={10} /> : null}
                          <span>{verb}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Contextual Recommendations derived from ATS */}
            {atsMetrics.keyRecommendations.length > 0 && (
              <div className="space-y-2 pt-1">
                <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                  Improvement Opportunities
                </h3>
                {atsMetrics.keyRecommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-2xs space-y-2"
                  >
                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-[#28252D] font-medium leading-relaxed">
                        {rec}
                      </p>
                    </div>

                    {rec.includes("summary") && onAIImprove && (
                      <button
                        type="button"
                        onClick={() => {
                          if (resumeData.summary) {
                            onAIImprove(resumeData.summary, (improved) =>
                              updateSummary(improved)
                            );
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] transition-colors shadow-2xs ml-7 cursor-pointer border-none"
                      >
                        <FileEdit className="w-3 h-3 text-white" />
                        Refine Summary Phrasing
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ────────── 3. TARGET JOB TAB ────────── */}
        {activeTab === "jobTarget" && (
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-[#575163] uppercase tracking-wider mb-1.5">
                Paste Target Job Description
              </label>
              <textarea
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the target role description, key responsibilities, or required qualifications here..."
                className="w-full p-2.5 text-xs rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 resize-none font-medium placeholder:text-[#28252D]/50"
              />
              <button
                type="button"
                onClick={handleAnalyzeJobMatch}
                disabled={!jobDescription.trim() || isAnalyzingJob}
                className="mt-2.5 w-full py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold hover:bg-[#49376F] disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer border-none"
              >
                {isAnalyzingJob ? (
                  <>
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing Keywords...</span>
                  </>
                ) : (
                  <>
                    <Target className="w-3.5 h-3.5" />
                    <span>Analyze Job Alignment</span>
                  </>
                )}
              </button>
            </div>

            {/* Analysis Results */}
            {jobAnalysis && (
              <div className="space-y-3 pt-2 animate-in fade-in duration-200">
                <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-center shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163]">
                    Target Keyword Parity
                  </span>
                  <div className="text-3xl font-extrabold text-[#5F4A8B] my-1">
                    {jobAnalysis.matchPercentage}%
                  </div>
                  <p className="text-xs text-[#575163]">
                    {jobAnalysis.experienceMatch} match on core competencies.
                  </p>
                </div>

                {/* Tier 1: Present & Evidenced in Resume */}
                <div className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-1.5 shadow-2xs">
                  <label className="block text-[10px] font-bold text-[#10B981] uppercase tracking-wider">
                    1. Present & Evidenced in Resume ({jobAnalysis.matchedSkills.length})
                  </label>
                  <div className="flex flex-wrap gap-1">
                    {jobAnalysis.matchedSkills.length > 0 ? (
                      jobAnalysis.matchedSkills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-md bg-[#F5FAF7] text-[#10B981] text-[10px] font-semibold border border-[#A8E1CD]"
                        >
                          ✓ {sk}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#575163]">No direct skill matches detected.</span>
                    )}
                  </div>
                </div>

                {/* Tier 2: Potentially Relevant */}
                {jobAnalysis.potentiallyRelevant && jobAnalysis.potentiallyRelevant.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#FFF9EC] border border-[#E6E1EC]/35 space-y-1.5">
                    <label className="block text-[10px] font-bold text-[#5F4A8B] uppercase tracking-wider">
                      2. Contextually Mentioned ({jobAnalysis.potentiallyRelevant.length})
                    </label>
                    <p className="text-[11px] text-amber-900/80 leading-relaxed">
                      Found in your experience or projects, but not in your skills list. Confirm proficiency before adding:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {jobAnalysis.potentiallyRelevant.map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded-md bg-[#FFFFFF] text-[#5F4A8B] text-[10px] font-semibold border border-[#E6E1EC]/35"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tier 3: Missing Requirements */}
                {jobAnalysis.missingKeywords.length > 0 && (
                  <div className="p-3 rounded-xl bg-[#FDF0F0] border border-[#F2D2D2]/50 space-y-1.5">
                    <label className="block text-[10px] font-bold text-[#B74747] uppercase tracking-wider">
                      3. Missing Requirements ({jobAnalysis.missingKeywords.length})
                    </label>
                    <p className="text-[11px] text-rose-800/80 leading-relaxed">
                      These requirements are not evidenced in your resume. Only add if factually backed by your real professional experience:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {jobAnalysis.missingKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded-md bg-[#FFFFFF] text-[#B74747] text-[10px] font-medium border border-[#F2D2D2]/50"
                        >
                          + {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
