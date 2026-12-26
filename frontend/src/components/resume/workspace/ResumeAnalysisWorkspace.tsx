"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileEdit,
  History,
  PanelLeft,
  PanelRight,
  Redo2,
  RotateCcw,
  Sparkles,
  Undo2,
  X,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import toast from "react-hot-toast";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  convertAnalysisResultToResumeData,
  recommendTemplateForResume,
} from "@/src/modules/templates/utils/resumeDataAdapter";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { getAnalysisById } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import {
  applyFixToResumeData,
  AuditCategory,
  AuditFinding,
  buildTenCategoryAudit,
  NormalizedAnalysisPayload,
} from "@/src/modules/resume-ai/services/tenCategoryAuditMapper";
import {
  computeRealAtsParseRate,
  groupIntoFourReportCategories,
} from "@/src/modules/resume-ai/utils/atsParseRate";
import { cn } from "@/lib/utils";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const SAMPLE_PAYLOAD: NormalizedAnalysisPayload = {
  analysisId: "sample",
  fileName: "Sample_Software_Engineer_Resume.pdf",
  candidateName: "Alex Mercer",
  targetRole: "Full Stack Engineer",
  analyzedAt: "October 19, 2026",
  atsScore: 84,
  oneLineSummary:
    "Strong technical foundation and measurable engineering outcomes, with opportunities to tighten summary scope and quantify checkout refactoring work.",
  rawText: "",
  scoreBreakdown: {
    content: 85,
    format: 90,
    keywords: 88,
    impact: 75,
    readability: 92,
  },
  extractedSkills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Docker", "AWS ECS"],
  missingKeywords: ["OpenTelemetry", "GraphQL", "Redis Caching"],
  rawIssues: [],
  atsChecks: [
    { name: "Single-Column Linear Reading Order", passed: true, message: "Verified linear flow" },
    { name: "Selectable UTF-8 PDF Text Layer", passed: true, message: "Clean text extraction" },
    { name: "Standard Section Headers", passed: true, message: "Experience, Skills, Education found" },
  ],
  resumeData: {
    personalInfo: {
      fullName: "Alex Mercer",
      professionalTitle: "Full Stack Engineer",
      email: "alex.mercer@example.com",
      phone: "+91 98765 43210",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/alexmercer",
      github: "github.com/alexmercer",
      portfolio: "",
    },
    summary:
      "Full Stack Engineer building reliable TypeScript and Node.js web platforms with measurable latency improvements.",
    experience: [
      {
        id: "exp-1",
        company: "CloudScale Systems",
        position: "Senior Full Stack Engineer",
        startDate: "2023",
        endDate: "Present",
        current: true,
        location: "Bengaluru, India",
        achievements: [
          "Architected low-latency telemetry ingestion pipeline in TypeScript and Node.js serving 12,000+ req/s.",
          "Reduced p99 checkout latency by 34% via PostgreSQL composite indexing and edge caching.",
        ],
      },
      {
        id: "exp-2",
        company: "MerchantPay Labs",
        position: "Software Engineer",
        startDate: "2021",
        endDate: "2023",
        current: false,
        location: "Remote",
        achievements: [
          "Responsible for refactoring legacy merchant checkout pipelines into atomic React components.",
          "Maintained containerized Docker microservices on AWS ECS with GitHub Actions CI.",
        ],
      },
    ],
    education: [
      {
        id: "edu-1",
        institution: "National Institute of Technology",
        degree: "B.Tech in Computer Science",
        field: "Computer Science",
        startDate: "2017",
        endDate: "2021",
        location: "India",
      },
    ],
    projects: [
      {
        id: "proj-1",
        name: "Distributed Rate Limiter",
        description: "Redis token-bucket rate limiting middleware handling 40k bursts/min.",
        technologies: ["TypeScript", "Redis", "Docker"],
        achievements: ["Handled 40k requests/min in load benchmarks"],
      },
    ],
    skills: {
      technical: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Docker", "AWS ECS"],
      soft: ["Cross-Functional Ownership", "Technical Writing"],
      languages: ["TypeScript", "SQL"],
      frameworks: ["React", "Next.js", "Node.js"],
      tools: ["PostgreSQL", "Docker", "AWS ECS"],
    },
    certifications: [],
    achievements: [],
  },
};

interface RevisionEntry {
  id: string;
  timestamp: string;
  label: string;
  findingId: string;
}

export function ResumeAnalysisWorkspace({ analysisId }: { analysisId: string }) {
  const router = useRouter();
  const { analysisResult } = useResumeAIStore();

  const [payload, setPayload] = useState<NormalizedAnalysisPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Live editable ResumeData + Undo/Redo stacks
  const [originalResumeData, setOriginalResumeData] = useState<ResumeData | null>(null);
  const [liveResumeData, setLiveResumeData] = useState<ResumeData | null>(null);
  const [undoStack, setUndoStack] = useState<ResumeData[]>([]);
  const [redoStack, setRedoStack] = useState<ResumeData[]>([]);
  const [revisions, setRevisions] = useState<RevisionEntry[]>([]);
  const [findingStatuses, setFindingStatuses] = useState<Record<string, "open" | "applied" | "rejected">>({});
  const [customWording, setCustomWording] = useState<Record<string, string>>({});
  const [rewritingId, setRewritingId] = useState<string | null>(null);
  const [reanalyzing, setReanalyzing] = useState(false);
  const [autosaveStatus, setAutosaveStatus] = useState<"idle" | "saving" | "saved">("idle");

  // Workspace UI Controls
  const [expandedCategoryId, setExpandedCategoryId] = useState<string>("contact");
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(null);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [tabletLeftDrawerOpen, setTabletLeftDrawerOpen] = useState(false);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [compareOriginal, setCompareOriginal] = useState(false);
  const [zoom, setZoom] = useState<number>(0.72);
  const [currentPage, setCurrentPage] = useState(1);

  // Load real analysis payload (or isolated sample ONLY for sample/demo)
  useEffect(() => {
    let mounted = true;
    const isSample = analysisId === "sample" || analysisId === "demo";

    async function hydrate() {
      setLoading(true);
      setLoadError(null);

      try {
        if (isSample) {
          if (!mounted) return;
          setPayload(SAMPLE_PAYLOAD);
          setOriginalResumeData(SAMPLE_PAYLOAD.resumeData);
          setLiveResumeData(SAMPLE_PAYLOAD.resumeData);
          setLoading(false);
          return;
        }

        let raw: any = null;
        if (analysisResult && analysisResult.analysisId === analysisId) {
          raw = analysisResult;
        } else {
          try {
            raw = await getAnalysisById(analysisId);
          } catch {
            if (typeof window !== "undefined") {
              const cached = localStorage.getItem("hirevix_analysis_latest");
              if (cached) raw = JSON.parse(cached);
            }
          }
        }

        if (!raw) {
          throw new Error("Analysis record not found. Please upload your resume again.");
        }

        const originalParsed = convertAnalysisResultToResumeData(raw, raw.rawText || "", false);
        const parsedResume = convertAnalysisResultToResumeData(raw, raw.rawText || "", true);
        const normalized: NormalizedAnalysisPayload = {
          analysisId,
          fileName: raw.fileName || raw.file_name || "Uploaded_Resume.pdf",
          candidateName: parsedResume.personalInfo?.fullName || raw.candidateName || "Candidate",
          targetRole: raw.detectedRole || raw.targetRole || raw.specialization || "Software Engineer",
          analyzedAt: raw.analyzedAt || raw.created_at || new Date().toLocaleDateString(),
          atsScore: Math.round(raw.overallScore ?? raw.atsScore ?? raw.ats_score ?? 0),
          oneLineSummary:
            raw.oneLineSummary ||
            raw.summary ||
            "Deterministic and contextual audit complete. Review prioritized findings on the left.",
          rawText: raw.rawText || raw.raw_text || "",
          scoreBreakdown: {
            content: Math.round(raw.score_breakdown?.content ?? raw.contentScore ?? 80),
            format: Math.round(raw.score_breakdown?.format ?? raw.formatScore ?? 85),
            keywords: Math.round(raw.score_breakdown?.keywords ?? raw.keywordScore ?? 78),
            impact: Math.round(raw.score_breakdown?.impact ?? raw.impactScore ?? 72),
            readability: Math.round(raw.score_breakdown?.readability ?? 88),
          },
          resumeData: parsedResume,
          extractedSkills: Array.isArray(raw.skills)
            ? raw.skills
            : Array.isArray(raw.extracted_skills)
            ? raw.extracted_skills
            : parsedResume.skills?.technical || [],
          missingKeywords: Array.isArray(raw.missingKeywords)
            ? raw.missingKeywords
            : Array.isArray(raw.missing_keywords)
            ? raw.missing_keywords
            : [],
          rawIssues: Array.isArray(raw.issues) ? raw.issues : Array.isArray(raw.recommendations) ? raw.recommendations : [],
          atsChecks: Array.isArray(raw.atsChecks) ? raw.atsChecks : [],
        };

        if (!mounted) return;
        setPayload(normalized);
        setOriginalResumeData(originalParsed);

        // Restore autosaved fixes if present for this analysisId
        let initialLive = parsedResume;
        if (typeof window !== "undefined") {
          const savedDraft = localStorage.getItem(`hirevix_workspace_draft_${analysisId}`);
          if (savedDraft) {
            try {
              const parsed = JSON.parse(savedDraft);
              if (parsed?.resumeData) initialLive = parsed.resumeData;
              if (parsed?.statuses) setFindingStatuses(parsed.statuses);
              if (parsed?.revisions) setRevisions(parsed.revisions);
            } catch {}
          }
        }
        setLiveResumeData(initialLive);
      } catch (err: any) {
        if (mounted) setLoadError(err?.message || "Failed to load resume analysis.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    hydrate();
    const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return () => {
      mounted = false;
    };
  }, [analysisId, analysisResult]);

  // Build 10 categories reactively
  const categories: AuditCategory[] = useMemo(() => {
    if (!payload || !liveResumeData) return [];
    const built = buildTenCategoryAudit({ ...payload, resumeData: liveResumeData });
    return built.map((cat) => {
      const updatedFindings = cat.findings.map((f) => ({
        ...f,
        status: findingStatuses[f.id] || f.status,
      }));
      const openCount = updatedFindings.filter((f) => f.status === "open").length;
      const criticals = updatedFindings.filter((f) => f.severity === "critical" && f.status === "open").length;
      const warnings = updatedFindings.filter((f) => f.severity === "warning" && f.status === "open").length;
      return {
        ...cat,
        findings: updatedFindings,
        issueCount: openCount,
        severity: criticals > 0 ? "critical" : warnings > 0 || openCount > 0 ? "warning" : "pass",
      };
    });
  }, [payload, liveResumeData, findingStatuses]);

  const allFindings = useMemo(() => categories.flatMap((c) => c.findings), [categories]);

  // Auto-select first open finding once loaded
  useEffect(() => {
    if (!selectedFindingId && allFindings.length > 0) {
      const firstOpen = allFindings.find((f) => f.status === "open") || allFindings[0];
      if (firstOpen) {
        setSelectedFindingId(firstOpen.id);
        setExpandedCategoryId(firstOpen.categoryId);
      }
    }
  }, [allFindings, selectedFindingId]);

  const selectedFinding: AuditFinding | null = useMemo(() => {
    return allFindings.find((f) => f.id === selectedFindingId) || null;
  }, [allFindings, selectedFindingId]);

  const metrics = useMemo(() => {
    const open = allFindings.filter((f) => f.status === "open");
    return {
      critical: open.filter((f) => f.severity === "critical").length,
      warning: open.filter((f) => f.severity === "warning").length,
      suggestion: open.filter((f) => f.severity === "suggestion").length,
      applied: allFindings.filter((f) => f.status === "applied").length,
      totalOpen: open.length,
    };
  }, [allFindings]);

  // Autosave helper
  const persistWorkspace = useCallback(
    (nextResume: ResumeData, nextStatuses: Record<string, "open" | "applied" | "rejected">, nextRevisions: RevisionEntry[]) => {
      setAutosaveStatus("saving");
      if (typeof window !== "undefined") {
        localStorage.setItem(
          `hirevix_workspace_draft_${analysisId}`,
          JSON.stringify({
            resumeData: nextResume,
            statuses: nextStatuses,
            revisions: nextRevisions,
            updatedAt: new Date().toISOString(),
          })
        );
      }
      setTimeout(() => setAutosaveStatus("saved"), 250);
    },
    [analysisId]
  );

  // Apply Fix (user-approved)
  const handleApplyFix = (finding: AuditFinding) => {
    if (!liveResumeData) return;
    const custom = customWording[finding.id];
    const effectiveFinding = custom ? { ...finding, afterText: custom } : finding;
    const updatedResume = applyFixToResumeData(liveResumeData, effectiveFinding);

    setUndoStack((prev) => [...prev, liveResumeData]);
    setRedoStack([]);
    setLiveResumeData(updatedResume);

    const nextStatuses = { ...findingStatuses, [finding.id]: "applied" as const };
    setFindingStatuses(nextStatuses);

    const nextRevisions: RevisionEntry[] = [
      {
        id: `rev-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        label: finding.title,
        findingId: finding.id,
      },
      ...revisions,
    ];
    setRevisions(nextRevisions);
    persistWorkspace(updatedResume, nextStatuses, nextRevisions);
    toast.success("Approved fix applied to live resume preview");
  };

  // Reject Fix
  const handleRejectFix = (finding: AuditFinding) => {
    if (!liveResumeData) return;
    const nextStatuses = { ...findingStatuses, [finding.id]: "rejected" as const };
    setFindingStatuses(nextStatuses);
    persistWorkspace(liveResumeData, nextStatuses, revisions);
    toast("Suggestion dismissed. Original content preserved.");
  };

  // Undo / Redo
  const handleUndo = () => {
    if (undoStack.length === 0 || !liveResumeData) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, liveResumeData]);
    setLiveResumeData(previous);
    toast("Reverted last resume edit");
  };

  const handleRedo = () => {
    if (redoStack.length === 0 || !liveResumeData) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev, liveResumeData]);
    setLiveResumeData(next);
    toast("Re-applied resume edit");
  };

  // Contextual AI Alternative Wording via backend /api/v1/resume/rewrite
  const handleGenerateAiWording = async (finding: AuditFinding) => {
    setRewritingId(finding.id);
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/resume/rewrite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: finding.beforeText || finding.evidence,
          target_role: payload?.targetRole || "Software Engineer",
          instruction: "Rewrite concisely with active voice without inventing metrics or employers.",
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const rewritten = json?.rewritten_text || json?.data?.rewritten || json?.improved;
        if (rewritten) {
          setCustomWording((prev) => ({ ...prev, [finding.id]: rewritten }));
          toast.success("Generated grounded alternative wording");
          return;
        }
      }
      toast("Showing deterministic alternative wording.");
    } catch {
      toast("Showing deterministic alternative wording.");
    } finally {
      setRewritingId(null);
    }
  };

  // Re-analyze updated resume state
  const handleReanalyze = async () => {
    if (!payload || !liveResumeData) return;
    setReanalyzing(true);
    try {
      await new Promise((r) => setTimeout(r, 450));
      setPayload({ ...payload, analyzedAt: `Updated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` });
      toast.success("Re-evaluated updated resume across all 10 audit categories");
    } finally {
      setReanalyzing(false);
    }
  };

  const parseRateResult = useMemo(
    () =>
      liveResumeData
        ? computeRealAtsParseRate(liveResumeData, payload?.rawText || "")
        : { parseRate: 0, extractedCount: 0, totalFields: 11, hasGarbledChars: false, checks: [] },
    [liveResumeData, payload?.rawText]
  );
  const fourCategories = useMemo(
    () => groupIntoFourReportCategories(categories),
    [categories]
  );
  const activeGroupFaq = useMemo(() => {
    if (!selectedFinding) return fourCategories[0]?.faqs || [];
    const owner = fourCategories.find((g) =>
      g.checks.some((c) => c.findings.some((f) => f.id === selectedFinding.id))
    );
    return owner?.faqs || [];
  }, [fourCategories, selectedFinding]);

  if (loading) {
    const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#5F4A8B] border-t-transparent animate-spin mx-auto" />
          <p className="type-tech-label text-xs text-[#575163]">Loading 10-Category Analysis Workspace...</p>
        </div>
      </div>
    );
  }

  if (loadError || !payload || !liveResumeData) {
    const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#E6E1EC] p-6 text-center space-y-4">
          <AlertCircle className="w-8 h-8 text-[#B91C1C] mx-auto" />
          <h1 className="type-section-heading text-lg text-[#28252D] m-0">Unable to load analysis</h1>
          <p className="type-body text-xs text-[#7E778B] m-0">{loadError || "Analysis record unavailable."}</p>
          <Link
            href="/resume/analyze"
            className="type-button inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs no-underline"
          >
            Upload Resume
          </Link>
        </div>
      </div>
    );
  }

  const displayedResume = compareOriginal && originalResumeData ? originalResumeData : liveResumeData;

  const gaugeRadius = 30;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc * (1 - Math.max(0, Math.min(100, payload.atsScore)) / 100);

  const renderSidebarContent = (onAfterSelect?: () => void) => (
    <div className="space-y-4">
      {/* Compact SVG Score Gauge & Real ATS Parse Rate */}
      <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E6E1EC] space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
            <svg className="w-[72px] h-[72px] -rotate-90" viewBox="0 0 72 72" aria-label={`Resume score ${payload.atsScore} out of 100`}>
              <circle
                cx="36"
                cy="36"
                r={gaugeRadius}
                fill="none"
                stroke="#E6E1EC"
                strokeWidth="6"
              />
              <circle
                cx="36"
                cy="36"
                r={gaugeRadius}
                fill="none"
                stroke={payload.atsScore >= 75 ? "#174C3C" : payload.atsScore >= 55 ? "#5F4A8B" : "#B45309"}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={gaugeCirc}
                strokeDashoffset={gaugeOffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute type-dashboard-number text-lg text-[#28252D]">
              {payload.atsScore}
            </span>
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] block">
              Resume Score
            </span>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[#575163]">ATS Parse Rate</span>
              <span
                data-testid="real-ats-parse-rate"
                className="type-dashboard-number text-[#174C3C]"
              >
                {parseRateResult.parseRate}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white overflow-hidden border border-[#E6E1EC]">
              <div
                className="h-full rounded-full bg-[#174C3C] transition-all duration-300"
                style={{ width: `${parseRateResult.parseRate}%` }}
              />
            </div>
            <span className="type-tech-label text-[10px] text-[#7E778B] block">
              {parseRateResult.extractedCount}/{parseRateResult.totalFields} fields extracted
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="p-2 rounded-xl bg-white border border-[#FECACA]">
            <span className="type-dashboard-number text-sm text-[#B91C1C] block">{metrics.critical}</span>
            <span className="type-tech-label text-[9.5px] text-[#7F1D1D]">Critical</span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#FDE68A]">
            <span className="type-dashboard-number text-sm text-[#B45309] block">{metrics.warning}</span>
            <span className="type-tech-label text-[9.5px] text-[#78350F]">Warnings</span>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#D9CEE6]">
            <span className="type-dashboard-number text-sm text-[#5F4A8B] block">{metrics.suggestion}</span>
            <span className="type-tech-label text-[9.5px] text-[#5F4A8B]">Tips</span>
          </div>
        </div>
      </div>

      {/* 4 Collapsible Categories: Content, Sections, ATS Essentials, Tailoring */}
      <div className="space-y-2.5">
        {fourCategories.map((group) => {
          const isExpanded = expandedCategoryId === group.id || group.checks.some((c) => c.id === expandedCategoryId);
          const groupBadge =
            group.issueCount > 0
              ? "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]"
              : "bg-[#ECFDF5] text-[#174C3C] border-[#A7F3D0]";

          return (
            <div
              key={group.id}
              data-testid={`report-group-${group.id}`}
              className="rounded-xl bg-white border border-[#E6E1EC] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedCategoryId(isExpanded ? "" : group.id)}
                className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left bg-transparent border-none cursor-pointer hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="type-button text-xs font-semibold text-[#28252D] truncate">
                    {group.title}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={cn("type-tech-label text-[10px] px-1.5 py-0.5 rounded border", groupBadge)}>
                    {group.issueCount > 0 ? `${group.issueCount} issue${group.issueCount > 1 ? "s" : ""}` : "Pass"}
                  </span>
                  <ChevronDown
                    className={cn("w-3.5 h-3.5 text-[#7E778B] transition-transform", isExpanded && "rotate-180")}
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 pt-1 space-y-2 border-t border-[#F7F5F2]">
                  {group.checks.map((check) => (
                    <div key={check.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] px-1">
                        <span className="font-semibold text-[#575163]">{check.title}</span>
                        <span className="type-tech-label text-[10px] text-[#7E778B]">
                          {check.issueCount > 0 ? `${check.issueCount} issue${check.issueCount > 1 ? "s" : ""}` : `${check.score}%`}
                        </span>
                      </div>
                      {check.findings.map((f) => {
                        const isSelected = selectedFinding?.id === f.id;
                        return (
                          <div
                            key={f.id}
                            onClick={() => {
                              setSelectedFindingId(f.id);
                              setRightPanelOpen(true);
                              onAfterSelect?.();
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedFindingId(f.id);
                                setRightPanelOpen(true);
                                onAfterSelect?.();
                              }
                            }}
                            className={cn(
                              "p-2.5 rounded-lg border text-left cursor-pointer transition-colors space-y-1.5",
                              isSelected
                                ? "bg-[#F7F5F2] border-[#5F4A8B]"
                                : "bg-[#F9FBFA] border-[#E4ECE8] hover:border-[#5F4A8B]/40"
                            )}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="type-body text-xs font-medium text-[#28252D] leading-snug">
                                {f.title}
                              </span>
                              {f.status === "applied" ? (
                                <span className="type-tech-label text-[9.5px] px-1.5 py-0.5 rounded bg-[#5F4A8B] text-white shrink-0">
                                  Applied
                                </span>
                              ) : f.status === "rejected" ? (
                                <span className="type-tech-label text-[9.5px] px-1.5 py-0.5 rounded bg-[#E2E8F0] text-[#475569] shrink-0">
                                  Dismissed
                                </span>
                              ) : f.severity === "critical" ? (
                                <AlertCircle className="w-3.5 h-3.5 text-[#B91C1C] shrink-0 mt-0.5" />
                              ) : f.severity === "warning" ? (
                                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                              ) : (
                                <Lightbulb className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0 mt-0.5" />
                              )}
                            </div>

                            {f.status === "open" && f.targetPatch && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApplyFix(f);
                                }}
                                className="type-button text-[10.5px] px-2 py-1 rounded bg-[#5F4A8B] text-white hover:bg-[#392A59] border-none cursor-pointer"
                              >
                                Apply Fix
                              </button>
                            )}
                          </div>
                        );
                      })}
                      {check.positiveChecks.map((pos, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-[11px] text-[#575163] px-1 py-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#174C3C] shrink-0 mt-0.5" />
                          <span>{pos}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                  {group.checks.length === 0 && (
                    <div className="px-2 py-1.5 text-[11px] text-[#7E778B]">
                      All checks in {group.title} are passing.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderAssistantContent = () => {
    if (!selectedFinding) {
      const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return (
        <div className="p-5 text-center space-y-2 text-xs text-[#7E778B]">
          <Sparkles className="w-5 h-5 text-[#5F4A8B] mx-auto" />
          <p className="m-0">Select any finding on the left to inspect evidence, explanation, and suggested wording.</p>
        </div>
      );
    }

    const previewAfter = customWording[selectedFinding.id] || selectedFinding.afterText;

    const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return (
      <div className="space-y-4 text-left">
        <div className="space-y-1.5 pb-3 border-b border-[#F7F5F2]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="type-tech-label text-[10px] uppercase px-2 py-0.5 rounded bg-[#F7F5F2] text-[#5F4A8B] border border-[#D9CEE6]">
              {selectedFinding.sourceSection}
            </span>
            <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-[#F4F7F6] text-[#575163] border border-[#E6E1EC]">
              {selectedFinding.confidence}
            </span>
          </div>
          <h3 className="type-section-heading text-sm font-semibold text-[#28252D] m-0">
            {selectedFinding.title}
          </h3>
        </div>

        <div className="space-y-1">
          <span className="type-tech-label text-[10px] uppercase text-[#7E778B]">Resume Evidence</span>
          <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs text-[#28252D] font-mono leading-relaxed break-words">
            {selectedFinding.evidence}
          </div>
        </div>

        <div className="space-y-1">
          <span className="type-tech-label text-[10px] uppercase text-[#7E778B]">Explanation &amp; Why It Matters</span>
          <p className="type-body text-xs text-[#575163] leading-relaxed m-0">{selectedFinding.explanation}</p>
          <p className="type-body text-[11.5px] text-[#7E778B] leading-relaxed m-0">{selectedFinding.whyItMatters}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="type-tech-label text-[10px] uppercase text-[#5F4A8B]">Before / After Comparison</span>
            <button
              type="button"
              onClick={() => handleGenerateAiWording(selectedFinding)}
              disabled={rewritingId === selectedFinding.id}
              className="type-button text-[10.5px] text-[#5F4A8B] hover:underline bg-transparent border-none p-0 cursor-pointer"
            >
              {rewritingId === selectedFinding.id ? "Refining..." : "Alternative Wording"}
            </button>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FEF2F2]/70 border border-[#FECACA] text-[11.5px] text-[#7F1D1D] leading-relaxed">
            <span className="type-tech-label text-[9.5px] uppercase block mb-0.5">Original</span>
            {selectedFinding.beforeText}
          </div>

          <div className="p-2.5 rounded-xl bg-[#F7F5F2] border border-[#D9CEE6] text-[11.5px] text-[#28252D] leading-relaxed">
            <span className="type-tech-label text-[9.5px] uppercase text-[#5F4A8B] block mb-0.5">Suggested</span>
            {previewAfter}
          </div>
        </div>

        {selectedFinding.status === "open" ? (
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              data-testid="assistant-apply-fix-btn"
              onClick={() => handleApplyFix(selectedFinding)}
              className="type-button h-10 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-semibold flex items-center justify-center gap-1.5 border-none cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Fix</span>
            </button>
            <button
              type="button"
              data-testid="assistant-reject-fix-btn"
              onClick={() => handleRejectFix(selectedFinding)}
              className="type-button h-10 rounded-xl bg-white hover:bg-[#F4F7F6] text-[#575163] border border-[#E6E1EC] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reject</span>
            </button>
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-[#F4F7F6] border border-[#E6E1EC] text-center text-xs font-medium text-[#5F4A8B]">
            Status: {selectedFinding.status === "applied" ? "Approved & Applied" : "Dismissed"}
          </div>
        )}

        {/* Grounded FAQ for the selected check category */}
        {activeGroupFaq.length > 0 && (
          <div className="pt-3 border-t border-[#E6E1EC] space-y-2">
            <span className="type-tech-label text-[10px] uppercase text-[#7E778B] block">
              FAQ
            </span>
            {activeGroupFaq.map((faq, idx) => (
              <details
                key={idx}
                className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] px-3 py-2 text-xs"
              >
                <summary className="font-semibold text-[#28252D] cursor-pointer">
                  {faq.q}
                </summary>
                <p className="text-[#575163] leading-relaxed mt-1.5 mb-0">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        )}
      </div>
    );
  };

  const handleOpenInBuilder = () => {
    const targetData = liveResumeData || originalResumeData;
    if (!targetData) {
      router.push("/resume/builder");
      return;
    }
    const recommendedTpl = recommendTemplateForResume(targetData);
    useTemplateEngineStore.getState().setResumeData(targetData);
    useTemplateEngineStore.getState().setTemplateId(recommendedTpl);
    if (typeof window !== "undefined") {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(targetData));
      localStorage.setItem("hirevix_active_analysis_id", String(analysisId));
    }
    toast.success("Loaded Hirevix Optimized Resume into Resume Builder.");
    router.push(`/resume/builder?from=analysis&analysisId=${encodeURIComponent(analysisId)}&template=${encodeURIComponent(recommendedTpl)}`);
  };

  return (
    <div className="min-h-screen lg:h-[100dvh] flex flex-col bg-[#FAF8F5] text-[#28252D]">
      {/* ── COMPACT WORKSPACE TOP BAR ── */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E6E1EC] px-3 sm:px-5 h-14 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={`/resume/report/${analysisId}`}
            className="h-8 px-2.5 rounded-lg border border-[#E6E1EC] bg-white hover:bg-[#F4F7F6] text-xs font-semibold text-[#28252D] inline-flex items-center gap-1.5 no-underline shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Summary</span>
          </Link>

          <button
            type="button"
            onClick={() => setTabletLeftDrawerOpen(true)}
            className="hidden md:inline-flex lg:hidden h-8 px-2.5 rounded-lg border border-[#E6E1EC] bg-white text-xs font-semibold items-center gap-1.5 cursor-pointer"
          >
            <PanelLeft className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>Audit (10)</span>
          </button>

          <div className="min-w-0">
            <div className="type-button text-xs sm:text-sm font-semibold text-[#28252D] truncate">
              {payload.fileName}
            </div>
            <div className="type-tech-label text-[10px] text-[#7E778B] truncate hidden sm:block">
              {payload.analyzedAt} · {autosaveStatus === "saving" ? "Saving..." : autosaveStatus === "saved" ? "Autosaved" : "Ready"}
            </div>
          </div>
        </div>

        {/* Workspace Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            aria-label="Undo"
            className="h-8 w-8 rounded-lg border border-[#E6E1EC] bg-white text-[#28252D] inline-flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            aria-label="Redo"
            className="h-8 w-8 rounded-lg border border-[#E6E1EC] bg-white text-[#28252D] inline-flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setHistoryOpen((v) => !v)}
              className="h-8 px-2.5 rounded-lg border border-[#E6E1EC] bg-white text-xs font-medium text-[#575163] inline-flex items-center gap-1 cursor-pointer"
            >
              <History className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">History ({revisions.length})</span>
            </button>
            {historyOpen && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-xl bg-white border border-[#E6E1EC] shadow-lg p-3 z-50 space-y-2">
                <div className="type-tech-label text-[10px] uppercase text-[#7E778B]">Revision History</div>
                {revisions.length === 0 ? (
                  <p className="text-xs text-[#7E778B] m-0">No edits applied yet.</p>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {revisions.map((r) => (
                      <div key={r.id} className="text-[11px] text-[#28252D] border-b border-[#F4F7F6] pb-1">
                        <span className="font-mono text-[10px] text-[#5F4A8B] mr-1.5">{r.timestamp}</span>
                        <span>{r.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleReanalyze}
            disabled={reanalyzing}
            className="hidden md:inline-flex h-8 px-2.5 rounded-lg border border-[#E6E1EC] bg-white hover:bg-[#F4F7F6] text-xs font-semibold text-[#28252D] items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className={cn("w-3.5 h-3.5 text-[#5F4A8B]", reanalyzing && "animate-spin")} />
            <span>Re-analyze</span>
          </button>

          <Link
            href="/resume/analyze"
            data-testid="workspace-new-upload-btn"
            className="hidden sm:inline-flex h-8 px-3 rounded-lg border border-[#E6E1EC] bg-white hover:bg-[#F4F7F6] text-[#28252D] text-xs font-semibold items-center gap-1.5 no-underline"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>New Upload</span>
          </Link>

          <button
            type="button"
            data-testid="workspace-view-in-builder-btn"
            onClick={handleOpenInBuilder}
            className="hidden sm:inline-flex h-8 px-3 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold items-center gap-1.5 border-none cursor-pointer"
          >
            <FileEdit className="w-3.5 h-3.5" />
            <span>Edit &amp; Fix Resume</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex h-8 px-3 rounded-lg border border-[#E6E1EC] bg-white hover:bg-[#F4F7F6] text-[#28252D] text-xs font-semibold items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setRightPanelOpen((v) => !v)}
            aria-label="Toggle AI Assistant Panel"
            className="hidden md:inline-flex h-8 px-2.5 rounded-lg border border-[#E6E1EC] bg-white text-xs font-semibold text-[#5F4A8B] items-center gap-1 cursor-pointer"
          >
            <PanelRight className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Assistant</span>
          </button>
        </div>
      </header>

      {/* ── DESKTOP & TABLET 3-PANEL WORKSPACE ── */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT PANEL — 10-Category Analysis Sidebar (Desktop lg+) */}
        <aside
          data-testid="workspace-left-sidebar"
          className="hidden lg:block w-[320px] xl:w-[350px] shrink-0 border-r border-[#E6E1EC] bg-white overflow-y-auto p-4"
        >
          {renderSidebarContent()}
        </aside>

        {/* CENTER PANEL — Live A4 Resume Preview (Tablet & Desktop) */}
        <main className="hidden md:flex flex-1 min-w-0 flex-col bg-[#EDF2EF] overflow-hidden">
          {/* Preview Toolbar */}
          <div className="px-4 py-2 bg-white/90 border-b border-[#E6E1EC] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.1).toFixed(2))))}
                aria-label="Zoom out"
                className="h-7 w-7 rounded border border-[#E6E1EC] bg-white inline-flex items-center justify-center cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="type-tech-label text-[11px] px-1.5 text-[#28252D]">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))))}
                aria-label="Zoom in"
                className="h-7 w-7 rounded border border-[#E6E1EC] bg-white inline-flex items-center justify-center cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="toggle-original-vs-ats"
                onClick={() => setCompareOriginal((v) => !v)}
                className={cn(
                  "type-button h-7 px-2.5 rounded border text-[11px] font-semibold cursor-pointer",
                  compareOriginal
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-white text-[#575163] border-[#E6E1EC]"
                )}
              >
                {compareOriginal ? "Original" : "ATS-friendly"}
              </button>

              <div className="inline-flex items-center gap-1 text-xs text-[#575163]">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="h-7 w-7 rounded border border-[#E6E1EC] bg-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="type-tech-label text-[11px] px-1">Page {currentPage}</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="h-7 w-7 rounded border border-[#E6E1EC] bg-white inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Highlighted Section Banner */}
          {selectedFinding && (
            <div className="px-4 py-2 bg-[#F7F5F2] border-b border-[#D9CEE6] flex items-center justify-between gap-2 text-xs shrink-0">
              <span className="truncate text-[#28252D]">
                <strong className="text-[#5F4A8B] uppercase font-mono text-[10px] mr-2">
                  Highlighted: {selectedFinding.sourceSection}
                </strong>
                {selectedFinding.evidence}
              </span>
            </div>
          )}

          {/* Scrollable A4 Canvas — Side-by-Side Original vs Optimized or Focused Preview */}
          <div className="flex-1 overflow-auto p-6 flex justify-center items-start gap-6">
            {compareOriginal && originalResumeData && (
              <div className="flex flex-col items-center shrink-0">
                <span className="type-tech-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-white border border-[#E6E1EC] text-[#575163] mb-2">
                  Original Resume
                </span>
                <div
                  data-resume-paper="true"
                  className="bg-white shadow-[0_14px_40px_-14px_rgba(40,37,45,0.16)] border border-[#E6E1EC] origin-top transition-transform duration-150"
                  style={{
                    width: 794,
                    minHeight: 1123,
                    transform: `scale(${Math.min(0.62, zoom)})`,
                    marginBottom: `${(Math.min(0.62, zoom) - 1) * 1123}px`,
                    marginRight: `${(Math.min(0.62, zoom) - 1) * 794}px`,
                  }}
                >
                  <ResumeTemplateRenderer templateId="classic" themeId="charcoal" data={originalResumeData} />
                </div>
              </div>
            )}
            <div className="flex flex-col items-center shrink-0">
              {compareOriginal && (
                <span className="type-tech-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#5F4A8B] text-white mb-2">
                  Hirevix Optimized
                </span>
              )}
              <div
                data-resume-paper="true"
                className="bg-white shadow-[0_14px_40px_-14px_rgba(40, 37, 45,0.2)] border border-[#E6E1EC] origin-top transition-transform duration-150"
                style={{
                  width: 794,
                  minHeight: 1123,
                  transform: `scale(${compareOriginal ? Math.min(0.62, zoom) : zoom})`,
                  marginBottom: `${((compareOriginal ? Math.min(0.62, zoom) : zoom) - 1) * 1123}px`,
                  marginRight: compareOriginal ? `${(Math.min(0.62, zoom) - 1) * 794}px` : undefined,
                }}
              >
                <ResumeTemplateRenderer templateId="double-column" themeId="purple" data={liveResumeData} />
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT PANEL — Collapsible Contextual AI Assistant (Tablet & Desktop) */}
        {rightPanelOpen && (
          <aside
            data-testid="workspace-right-assistant"
            className="hidden md:block w-[320px] xl:w-[360px] shrink-0 border-l border-[#E6E1EC] bg-white overflow-y-auto p-4"
          >
            {renderAssistantContent()}
          </aside>
        )}

        {/* ── MOBILE REDESIGNED SINGLE-COLUMN LAYOUT (< md / 320px-767px) ── */}
        <div className="md:hidden flex-1 overflow-y-auto p-3.5 pb-24 space-y-4">
          {renderSidebarContent(() => {})}

          {/* Mobile Inline AI Assistant Card for Selected Issue */}
          {selectedFinding && (
            <div className="rounded-2xl bg-white border border-[#5F4A8B]/35 p-4 shadow-xs">
              {renderAssistantContent()}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E6E1EC] px-3 py-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMobilePreviewOpen(true)}
          className="type-button flex-1 h-11 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-1.5 border-none cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Preview Resume</span>
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="type-button h-11 px-4 rounded-xl bg-white border border-[#E6E1EC] text-[#28252D] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>PDF</span>
        </button>
      </div>

      {/* Tablet Left Sidebar Drawer */}
      {tabletLeftDrawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/45 flex">
          <div className="w-[320px] max-w-[85vw] bg-white h-full overflow-y-auto p-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E1EC]">
              <span className="type-section-heading text-sm text-[#28252D]">10 Audit Categories</span>
              <button
                type="button"
                onClick={() => setTabletLeftDrawerOpen(false)}
                className="w-8 h-8 rounded-full border border-[#E6E1EC] flex items-center justify-center bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderSidebarContent(() => setTabletLeftDrawerOpen(false))}
          </div>
          <div className="flex-1" onClick={() => setTabletLeftDrawerOpen(false)} />
        </div>
      )}

      {/* Mobile Full-Screen Document Preview Modal */}
      {mobilePreviewOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#EDF2EF] flex flex-col">
          <div className="bg-white border-b border-[#E6E1EC] px-3 py-2.5 flex items-center justify-between">
            <span className="type-section-heading text-sm text-[#28252D]">Live A4 Preview</span>
            <button
              type="button"
              onClick={() => setMobilePreviewOpen(false)}
              className="h-9 px-3 rounded-lg border border-[#E6E1EC] bg-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>
          <div className="flex-1 overflow-auto p-3 flex justify-center">
            <div
              data-resume-paper="true"
              className="bg-white shadow-md border border-[#E6E1EC] origin-top"
              style={{ width: 794, transform: "scale(0.42)", marginBottom: "-560px" }}
            >
              <ResumeTemplateRenderer templateId="classic-ats" themeId="emerald" data={displayedResume} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
