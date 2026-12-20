"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  FileSearch,
  Layers,
  Briefcase,
  Target,
  ShieldCheck,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExtractionMetadataView {
  file_name?: string;
  file_format?: string;
  page_count?: number;
  word_count?: number;
  parser_pipeline?: string[];
  docling_used?: boolean;
  ocr_used?: boolean;
  ocr_engine?: string | null;
  ocr_confidence?: number | null;
  quality_score?: number;
  tables_extracted?: number;
  processing_ms?: number;
  environment_notes?: string[];
}

export interface SkillEvidenceView {
  original_text?: string;
  normalized_name: string;
  category: string;
  validation_status: "demonstrated" | "explicitly_mentioned" | "contextually_inferred" | "unverified" | string;
  evidence_sentence?: string | null;
  source_section?: string | null;
  confidence?: number;
}

export interface ExperienceMetricsView {
  total_professional_months?: number;
  total_professional_years?: number;
  internship_months?: number;
  project_count?: number;
  overlapping_periods?: Array<Record<string, any>>;
  invalid_date_flags?: string[];
  uncertain_date_flags?: string[];
  calculated_from_entries?: number;
}

export interface DimensionEstimateEntry {
  label: string;
  score: number | null;
  status?: string;
  explanation?: string;
}

export interface DimensionScoresView {
  is_estimate?: boolean;
  disclaimer?: string;
  dimensions?: Record<string, DimensionEstimateEntry>;
}

export interface JobMatchIntelligenceView {
  provided?: boolean;
  overall_estimated_match?: number | null;
  disclaimer?: string;
  summary?: string;
  exact_matches?: Array<{ skill: string; evidence_status?: string; evidence?: string | null; importance?: string }>;
  semantic_matches?: Array<{ skill?: string; required_skill?: string; matched_via?: string[]; importance?: string }>;
  weak_evidence_skills?: Array<{ skill: string; evidence?: string | null; importance?: string }>;
  missing_required_skills?: string[];
  missing_preferred_skills?: string[];
}

interface ResumeIntelligencePanelsProps {
  analysisId?: string;
  rawText?: string;
  extractionQuality?: ExtractionMetadataView | null;
  extractionWarnings?: string[] | null;
  dimensionScores?: DimensionScoresView | null;
  skillsWithEvidence?: SkillEvidenceView[] | null;
  experienceMetrics?: ExperienceMetricsView | null;
  jobMatchIntelligence?: JobMatchIntelligenceView | null;
  onOpenTailorJd?: () => void;
}

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export function ResumeIntelligencePanels({
  analysisId = "active",
  rawText = "",
  extractionQuality,
  extractionWarnings,
  dimensionScores,
  skillsWithEvidence,
  experienceMetrics,
  jobMatchIntelligence,
  onOpenTailorJd,
}: ResumeIntelligencePanelsProps) {
  const [skillFilter, setSkillFilter] = useState<"all" | "demonstrated" | "explicitly_mentioned" | "contextually_inferred">("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillEvidenceView | null>(null);
  const [jdInputOpen, setJdInputOpen] = useState(false);
  const [jdDraft, setJdDraft] = useState("");
  const [jdLoading, setJdLoading] = useState(false);
  const [jdError, setJdError] = useState<string | null>(null);
  const [liveJdMatch, setLiveJdMatch] = useState<JobMatchIntelligenceView | null>(null);

  const effectiveJdIntel = liveJdMatch || jobMatchIntelligence;

  const handleRunLiveJdMatch = async () => {
    if (!jdDraft.trim() || jdDraft.trim().length < 15) {
      setJdError("Paste at least 15 characters from a real job description.");
      return;
    }
    setJdLoading(true);
    setJdError(null);
    try {
      const form = new FormData();
      form.append("job_description", jdDraft.trim());
      form.append("resume_text", rawText || "");
      const res = await fetch(`${BACKEND_URL}/api/v1/resume/${encodeURIComponent(analysisId)}/job-match`, {
        method: "POST",
        body: form,
      });
      const json = await res.json();
      if (!res.ok || !json?.jobMatchIntelligence) {
        throw new Error(json?.detail || "Unable to compute JD match right now.");
      }
      setLiveJdMatch(json.jobMatchIntelligence);
      setJdInputOpen(false);
    } catch (err: any) {
      setJdError(err?.message || "Failed to evaluate job description match.");
    } finally {
      setJdLoading(false);
    }
  };

  const hasExtraction = Boolean(extractionQuality && (extractionQuality.word_count || extractionQuality.parser_pipeline?.length));
  const hasDimensions = Boolean(dimensionScores?.dimensions && Object.keys(dimensionScores.dimensions).length > 0);
  const hasSkills = Array.isArray(skillsWithEvidence) && skillsWithEvidence.length > 0;
  const hasExperience = Boolean(
    experienceMetrics &&
      (experienceMetrics.total_professional_months !== undefined ||
        experienceMetrics.internship_months !== undefined ||
        experienceMetrics.project_count !== undefined)
  );
  const hasJdIntel = Boolean(jobMatchIntelligence);

  const filteredSkills = useMemo(() => {
    if (!skillsWithEvidence) return [];
    if (skillFilter === "all") return skillsWithEvidence;
    return skillsWithEvidence.filter((s) => s.validation_status === skillFilter);
  }, [skillsWithEvidence, skillFilter]);

  const skillCounts = useMemo(() => {
    const list = skillsWithEvidence || [];
    return {
      all: list.length,
      demonstrated: list.filter((s) => s.validation_status === "demonstrated").length,
      explicitly_mentioned: list.filter((s) => s.validation_status === "explicitly_mentioned").length,
      contextually_inferred: list.filter((s) => s.validation_status === "contextually_inferred").length,
    };
  }, [skillsWithEvidence]);

  if (!hasExtraction && !hasDimensions && !hasSkills && !hasExperience && !hasJdIntel) {
    return null;
  }

  const qualityPct =
    extractionQuality?.quality_score !== undefined
      ? Math.round(
          extractionQuality.quality_score <= 1
            ? extractionQuality.quality_score * 100
            : extractionQuality.quality_score
        )
      : null;

  return (
    <div className="space-y-6" data-testid="resume-intelligence-panels">
      {/* 1. Extraction Quality & Engine Telemetry */}
      {hasExtraction && (
        <section
          aria-label="Extraction Quality Telemetry"
          className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
        >
          <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileSearch className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="type-section-heading text-base text-[#28252D] m-0">
                Document Parsing & Extraction Quality
              </h2>
            </div>
            {qualityPct !== null && (
              <span
                className={cn(
                  "type-tech-label text-[11px] px-2.5 py-0.5 rounded-full border",
                  qualityPct >= 80
                    ? "bg-[#EBF4F0] text-[#174C3C] border-[#C9E2D7]"
                    : "bg-[#FBF4E6] text-[#8A5A1E] border-[#EED9B0]"
                )}
              >
                Extraction Integrity: {qualityPct}%
              </span>
            )}
          </div>

          <div className="p-5 sm:px-7 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Format / Pages
                </span>
                <span className="type-dashboard-number text-sm text-[#28252D] mt-1 block">
                  {(extractionQuality?.file_format || "PDF").toUpperCase()} &middot; {extractionQuality?.page_count ?? 1}p
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  OCR Fallback
                </span>
                <span className="type-dashboard-number text-sm text-[#28252D] mt-1 block">
                  {extractionQuality?.ocr_used
                    ? `${extractionQuality.ocr_engine || "OCR"}${
                        extractionQuality.ocr_confidence ? ` (${Math.round(extractionQuality.ocr_confidence * 100)}%)` : ""
                      }`
                    : "Text Layer Direct"}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Docling Layout
                </span>
                <span className="type-dashboard-number text-sm text-[#28252D] mt-1 block">
                  {extractionQuality?.docling_used ? "Active" : "Fallback Parser"}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Extracted Words
                </span>
                <span className="type-dashboard-number text-sm text-[#28252D] mt-1 block">
                  {extractionQuality?.word_count ?? 0} words
                </span>
              </div>
            </div>

            {extractionQuality?.parser_pipeline && extractionQuality.parser_pipeline.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#7E778B] mr-1">
                  Pipeline:
                </span>
                {extractionQuality.parser_pipeline.map((step) => (
                  <span
                    key={step}
                    className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-[#F5F1F9] text-[#5F4A8B] border border-[#E6DDF3]"
                  >
                    {step}
                  </span>
                ))}
              </div>
            )}

            {extractionWarnings && extractionWarnings.length > 0 && (
              <div className="p-3 rounded-lg bg-[#FBF4E6] border border-[#EED9B0] space-y-1">
                {extractionWarnings.map((w, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#734A14]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. 6-Dimension Hirevix Estimate Breakdown */}
      {hasDimensions && (
        <section
          aria-label="Six Dimension Hirevix Estimates"
          className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
        >
          <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="type-section-heading text-base text-[#28252D] m-0">
                6-Dimension Resume Estimate Breakdown
              </h2>
            </div>
            <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-[#FEF8D4] text-[#49376F] border border-[#EAE0A3]">
              Transparent Estimate
            </span>
          </div>

          <div className="p-5 sm:px-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {Object.entries(dimensionScores!.dimensions!).map(([key, dim]) => {
                const isEvaluated = dim.score !== null && dim.score !== undefined;
                const scoreVal = isEvaluated ? Math.round(Number(dim.score)) : 0;
                return (
                  <div key={key} className="p-3.5 rounded-lg border border-[#EFEBF5] bg-[#FCFBFD] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="type-button text-xs text-[#28252D]">{dim.label}</span>
                      <span className="type-dashboard-number text-xs text-[#5F4A8B]">
                        {isEvaluated ? `${scoreVal}%` : "JD Required"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFEBF5] overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          !isEvaluated
                            ? "bg-[#D5CFD9] w-0"
                            : scoreVal >= 80
                            ? "bg-[#174C3C]"
                            : scoreVal >= 60
                            ? "bg-[#5F4A8B]"
                            : "bg-[#B77928]"
                        )}
                        style={{ width: isEvaluated ? `${Math.min(100, Math.max(0, scoreVal))}%` : "0%" }}
                      />
                    </div>
                    {dim.explanation && (
                      <p className="type-body text-[11.5px] text-[#575163] leading-snug m-0">{dim.explanation}</p>
                    )}
                  </div>
                );
              })}
            </div>

            {dimensionScores?.disclaimer && (
              <p className="type-body text-[11px] text-[#7E778B] flex items-start gap-1.5 m-0 pt-1">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#5F4A8B]" />
                <span>{dimensionScores.disclaimer}</span>
              </p>
            )}
          </div>
        </section>
      )}

      {/* 3. Skill Evidence & Verification Tier Matrix */}
      {hasSkills && (
        <section
          aria-label="Evidence-Grounded Skill Matrix"
          className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
        >
          <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="type-section-heading text-base text-[#28252D] m-0">
                Verified Skill Evidence Matrix
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ["all", `All (${skillCounts.all})`],
                  ["demonstrated", `Demonstrated (${skillCounts.demonstrated})`],
                  ["explicitly_mentioned", `Listed (${skillCounts.explicitly_mentioned})`],
                  ["contextually_inferred", `Inferred (${skillCounts.contextually_inferred})`],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => {
                    setSkillFilter(tabKey);
                    setSelectedSkill(null);
                  }}
                  className={cn(
                    "type-tech-label text-[10.5px] px-2.5 py-1 rounded-md border cursor-pointer transition-colors",
                    skillFilter === tabKey
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-white text-[#575163] border-[#E2E8E5] hover:bg-[#F5F1F9]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:px-7 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {filteredSkills.map((sk) => {
                const isSelected = selectedSkill?.normalized_name === sk.normalized_name;
                const badgeTone =
                  sk.validation_status === "demonstrated"
                    ? "bg-[#EBF4F0] text-[#174C3C] border-[#C9E2D7]"
                    : sk.validation_status === "explicitly_mentioned"
                    ? "bg-[#F5F1F9] text-[#49376F] border-[#DFD5EC]"
                    : "bg-[#FBF4E6] text-[#8A5A1E] border-[#EED9B0]";

                return (
                  <button
                    key={`${sk.normalized_name}-${sk.category}`}
                    type="button"
                    onClick={() => setSelectedSkill(isSelected ? null : sk)}
                    title={`Click to inspect evidence (${sk.category})`}
                    className={cn(
                      "type-tech-label text-[11px] px-2.5 py-1 rounded-md border inline-flex items-center gap-1.5 cursor-pointer transition-all",
                      badgeTone,
                      isSelected && "ring-2 ring-[#5F4A8B]"
                    )}
                  >
                    <span>{sk.normalized_name}</span>
                    {sk.validation_status === "demonstrated" && (
                      <CheckCircle2 className="w-3 h-3 text-[#174C3C]" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedSkill ? (
              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E2DCEB] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-button text-xs text-[#28252D]">
                    {selectedSkill.normalized_name} &middot; {selectedSkill.category}
                  </span>
                  <span className="type-tech-label text-[10px] uppercase text-[#5F4A8B]">
                    {selectedSkill.validation_status.replace(/_/g, " ")} ({selectedSkill.source_section || "Resume"})
                  </span>
                </div>
                <p className="type-body text-xs text-[#575163] m-0">
                  {selectedSkill.evidence_sentence
                    ? `"${selectedSkill.evidence_sentence}"`
                    : "Matched verbatim in the uploaded document."}
                </p>
              </div>
            ) : (
              <p className="type-body text-[11.5px] text-[#7E778B] m-0">
                Click any skill tag to inspect its source evidence sentence and verification tier.
              </p>
            )}
          </div>
        </section>
      )}

      {/* 4. Interval-Deduplicated Experience Analysis */}
      {hasExperience && (
        <section
          aria-label="Experience Timeline Analysis"
          className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
        >
          <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="type-section-heading text-base text-[#28252D] m-0">
                Experience Timeline & Role Separation
              </h2>
            </div>
            {(experienceMetrics?.overlapping_periods?.length ?? 0) > 0 && (
              <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-[#EBF4F0] text-[#174C3C]">
                {experienceMetrics?.overlapping_periods?.length} overlapping period(s) deduplicated
              </span>
            )}
          </div>

          <div className="p-5 sm:px-7 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Verified Employment
                </span>
                <span className="type-dashboard-number text-lg text-[#28252D] mt-1 block">
                  {experienceMetrics?.total_professional_months ?? 0} months
                </span>
                <span className="type-body text-[11px] text-[#575163]">
                  ({experienceMetrics?.total_professional_years ?? 0} yrs &middot; {experienceMetrics?.calculated_from_entries ?? 0} entries)
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Internships (Separate)
                </span>
                <span className="type-dashboard-number text-lg text-[#28252D] mt-1 block">
                  {experienceMetrics?.internship_months ?? 0} months
                </span>
                <span className="type-body text-[11px] text-[#575163]">
                  Tracked separately from full-time roles
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
                  Academic / Independent Projects
                </span>
                <span className="type-dashboard-number text-lg text-[#28252D] mt-1 block">
                  {experienceMetrics?.project_count ?? 0} projects
                </span>
                <span className="type-body text-[11px] text-[#575163]">
                  Never double-counted as employment
                </span>
              </div>
            </div>

            {((experienceMetrics?.invalid_date_flags?.length ?? 0) > 0 ||
              (experienceMetrics?.uncertain_date_flags?.length ?? 0) > 0) && (
              <div className="p-3 rounded-lg bg-[#FBF4E6] border border-[#EED9B0] text-xs text-[#734A14] space-y-1">
                {experienceMetrics?.invalid_date_flags?.map((flag, i) => (
                  <div key={`inv-${i}`}>{flag}</div>
                ))}
                {experienceMetrics?.uncertain_date_flags?.map((flag, i) => (
                  <div key={`unc-${i}`}>{flag}</div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Evidence-Grounded Job Description Intelligence */}
      {hasJdIntel && (
        <section
          aria-label="Job Description Alignment Intelligence"
          className="bg-white rounded-xl border border-[#E2E8E5] shadow-[0_4px_20px_-12px_rgba(17,24,21,0.06)] overflow-hidden"
        >
          <div className="px-5 sm:px-7 py-4 border-b border-[#EFEBF5] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#5F4A8B]" />
              <h2 className="type-section-heading text-base text-[#28252D] m-0">
                Job Description Evidence Match
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {effectiveJdIntel?.provided && effectiveJdIntel.overall_estimated_match !== null && (
                <span className="type-dashboard-number text-sm text-[#5F4A8B]">
                  {Math.round(effectiveJdIntel.overall_estimated_match ?? 0)}% estimated alignment
                </span>
              )}
              {rawText && (
                <button
                  type="button"
                  onClick={() => setJdInputOpen((v) => !v)}
                  className="type-tech-label text-[10.5px] px-2.5 py-1 rounded-md border border-[#E2E8E5] bg-white hover:bg-[#F5F1F9] text-[#5F4A8B] cursor-pointer"
                >
                  {jdInputOpen ? "Cancel" : effectiveJdIntel?.provided ? "Test Another JD" : "Paste JD"}
                </button>
              )}
            </div>
          </div>

          <div className="p-5 sm:px-7 space-y-3">
            {jdInputOpen && (
              <div className="p-3.5 rounded-lg bg-[#FAF8F5] border border-[#E2DCEB] space-y-2.5">
                <textarea
                  value={jdDraft}
                  onChange={(e) => setJdDraft(e.target.value)}
                  rows={4}
                  placeholder="Paste target role requirements and preferred qualifications..."
                  className="w-full rounded-md border border-[#D7DFDC] bg-white p-2.5 text-xs text-[#28252D] focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]"
                />
                {jdError && <p className="type-body text-[11px] text-[#B42318] m-0">{jdError}</p>}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={jdLoading}
                    onClick={handleRunLiveJdMatch}
                    className="type-button h-8 px-3.5 rounded-md bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs border-none cursor-pointer disabled:opacity-50"
                  >
                    {jdLoading ? "Matching..." : "Run Evidence Match"}
                  </button>
                </div>
              </div>
            )}

            {effectiveJdIntel?.provided ? (
              <>
                <p className="type-body text-xs text-[#575163] m-0">{effectiveJdIntel.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-[#F5FAF7] border border-[#D4E9DD] space-y-1.5">
                    <span className="type-tech-label text-[10px] uppercase text-[#174C3C] block">
                      Exact & Semantic Matches ({(effectiveJdIntel.exact_matches?.length ?? 0) + (effectiveJdIntel.semantic_matches?.length ?? 0)})
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {effectiveJdIntel.exact_matches?.map((m) => (
                        <span key={m.skill} className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-white text-[#174C3C] border border-[#C9E2D7]">
                          {m.skill}
                        </span>
                      ))}
                      {effectiveJdIntel.semantic_matches?.map((m, idx) => {
                        const sName = m.skill || m.required_skill || "Related skill";
                        return (
                          <span key={`${sName}-${idx}`} className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-white text-[#49376F] border border-[#DFD5EC]">
                            ~{sName}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#FDF8F4] border border-[#F0D9C8] space-y-1.5">
                    <span className="type-tech-label text-[10px] uppercase text-[#8A5A1E] block">
                      Weak Evidence / Missing Qualifications
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {effectiveJdIntel.weak_evidence_skills?.map((m) => (
                        <span key={m.skill} className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-white text-[#8A5A1E] border border-[#EED9B0]">
                          Weak: {m.skill}
                        </span>
                      ))}
                      {effectiveJdIntel.missing_required_skills?.map((sk) => (
                        <span key={sk} className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-white text-[#B42318] border border-[#F3C6C3]">
                          Missing: {sk}
                        </span>
                      ))}
                      {effectiveJdIntel.missing_preferred_skills?.map((sk) => (
                        <span key={sk} className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-white text-[#7E778B] border border-[#E2E8E5]">
                          Preferred: {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {effectiveJdIntel.disclaimer && (
                  <p className="type-body text-[11px] text-[#7E778B] m-0">{effectiveJdIntel.disclaimer}</p>
                )}
              </>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg bg-[#FAF8F5] border border-[#EFEBF5]">
                <p className="type-body text-xs text-[#575163] m-0">
                  No job description was attached to this scan. Compare your parsed resume against a target JD to check required and preferred skill evidence.
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  {rawText && (
                    <button
                      type="button"
                      onClick={() => setJdInputOpen(true)}
                      className="type-button h-8 px-3.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs border-none cursor-pointer transition-colors"
                    >
                      Compare Job Description
                    </button>
                  )}
                  {!rawText && onOpenTailorJd && (
                    <button
                      type="button"
                      onClick={onOpenTailorJd}
                      className="type-button h-8 px-3.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs border-none cursor-pointer transition-colors"
                    >
                      Compare Job Description
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
