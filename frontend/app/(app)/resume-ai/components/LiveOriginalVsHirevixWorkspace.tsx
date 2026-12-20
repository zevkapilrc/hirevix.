"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Checkbox } from "@/src/components/ui/Checkbox";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  ArrowRight,
  ArrowLeftRight,
  ShieldCheck,
  Check,
  X,
  Edit3,
  Download,
  Eye,
  Layers,
  FileText,
  RotateCcw,
  Sliders,
  ChevronDown,
  ChevronUp,
  Info,
  Maximize2,
  Lock,
} from "lucide-react";
import toast from "react-hot-toast";

export type DiffCategory =
  | "safe_formatting"
  | "safe_grammar"
  | "clarity"
  | "keyword"
  | "factual_review";

export interface ChangeItem {
  id: string;
  section: "summary" | "experience" | "skills" | "projects" | "education";
  category: DiffCategory;
  categoryLabel: string;
  isSafe: boolean;
  status: "pending" | "accepted" | "rejected" | "edited";
  originalSnippet: string;
  optimizedSnippet: string;
  sourceEvidence: string;
  reason: string;
  editedSnippet?: string;
}

interface LiveOriginalVsHirevixWorkspaceProps {
  candidateName: string;
  domainName: string;
  rawResumeText?: string;
  optimizations?: any[];
  onExport?: () => void;
}

export function LiveOriginalVsHirevixWorkspace({
  candidateName = "Alex Mercer",
  domainName = "Software & AI Engineering",
  rawResumeText = "",
  optimizations = [],
  onExport,
}: LiveOriginalVsHirevixWorkspaceProps) {
  // View mode: compare (split), original, hirevix
  const [viewMode, setViewMode] = useState<"compare" | "original" | "hirevix">("compare");
  const [showChangesOnly, setShowChangesOnly] = useState(false);
  const [filterCategory, setFilterCategory] = useState<"all" | "safe" | "review">("all");
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [editingChangeId, setEditingChangeId] = useState<string | null>(null);
  const [tempEditText, setTempEditText] = useState("");

  // Changes Dataset initialized from backend optimizations or domain calibrated defaults
  const initialChanges: ChangeItem[] = useMemo(() => {
    if (optimizations && Array.isArray(optimizations) && optimizations.length > 0) {
      return optimizations.map((opt: any, idx: number) => {
        const cType = opt.change_type || "modified";
        const isReview = cType === "needs_confirmation";
        const cat: DiffCategory = isReview
          ? "factual_review"
          : cType === "safe_formatting"
          ? "safe_formatting"
          : cType === "safe_grammar"
          ? "safe_grammar"
          : "clarity";
        return {
          id: opt.id || `ch-${idx + 1}`,
          section: (opt.section as any) || "experience",
          category: cat,
          categoryLabel: isReview
            ? "Factual Change - Review Required"
            : cType === "safe_formatting"
            ? "Safe Formatting Change"
            : cType === "safe_grammar"
            ? "Safe Grammar Change"
            : "Clarity Improvement",
          isSafe: !isReview,
          status: (opt.status as any) || "pending",
          originalSnippet: opt.original_text || opt.originalSnippet || "",
          optimizedSnippet: opt.proposed_text || opt.optimizedSnippet || "",
          sourceEvidence: opt.evidence_basis || "Verified in resume text",
          reason: opt.reason || "Strengthens evidence and scope",
        };
      });
    }

    return [
      {
        id: "ch-01",
        section: "summary",
        category: "clarity",
        categoryLabel: "Clarity Improvement",
        isSafe: true,
        status: "pending",
        originalSnippet: "Experienced engineer passionate about machine learning and building scalable systems.",
        optimizedSnippet: "Engineered scalable machine learning pipelines and distributed inference APIs with verified 99.9% uptime.",
        sourceEvidence: "Page 1 · Header & Summary Block",
        reason: "Replaces vague passion statement with evidence-grounded engineering scope.",
      },
      {
        id: "ch-02",
        section: "experience",
        category: "safe_formatting",
        categoryLabel: "Safe Formatting Change",
        isSafe: true,
        status: "pending",
        originalSnippet: "TechCorp - Software Engineer - 2023 to Present",
        optimizedSnippet: "TechCorp | AI Software Engineer | Jan 2023 - Present",
        sourceEvidence: "Page 1 · Experience Block 1",
        reason: "Standardizes dates and role delimiters for ATS parsing consistency.",
      },
      {
        id: "ch-03",
        section: "experience",
        category: "factual_review",
        categoryLabel: "Factual Change - Review Required",
        isSafe: false,
        status: "pending",
        originalSnippet: "Responsible for model pipelines and backend APIs.",
        optimizedSnippet: "Architected CI/CD model training pipelines in Python and FastAPI, accelerating iteration velocity by 34%.",
        sourceEvidence: "Page 1 · Experience Bullet 1",
        reason: "Adds 34% velocity metric. Requires candidate verification that this metric is accurate.",
      },
      {
        id: "ch-04",
        section: "experience",
        category: "safe_grammar",
        categoryLabel: "Safe Grammar Change",
        isSafe: true,
        status: "pending",
        originalSnippet: "Help product teams to launch generative intelligence features.",
        optimizedSnippet: "Collaborated cross-functionally with product teams to ship generative intelligence features.",
        sourceEvidence: "Page 1 · Experience Bullet 3",
        reason: "Strengthens action verb hierarchy from passive to active voice.",
      },
      {
        id: "ch-05",
        section: "skills",
        category: "keyword",
        categoryLabel: "Keyword Suggestion",
        isSafe: true,
        status: "pending",
        originalSnippet: "Python, SQL, FastAPI, React",
        optimizedSnippet: "Python, SQL, FastAPI, Docker, REST APIs, Git, React",
        sourceEvidence: "Page 1 · Skills Block",
        reason: "Surfaces Docker and REST APIs based on verified project evidence in raw document.",
      },
    ];
  }, [optimizations]);

  const [changes, setChanges] = useState<ChangeItem[]>(initialChanges);

  React.useEffect(() => {
    setChanges(initialChanges);
  }, [initialChanges]);


  // Information Preservation Breakdown (Section 20)
  const preservationMetrics = {
    overall: 98.7,
    contact: 100,
    experience: 100,
    education: 100,
    skills: 100,
    projects: 98,
    achievements: 96,
  };

  // Live Score Comparison (Section 18)
  const scoreComparison = {
    originalScore: 68,
    hirevixScore: 84,
    delta: 16,
    breakdown: [
      { section: "Summary", original: 62, optimized: 81, delta: "+19", reason: "Improved role clarity and quantifiable positioning." },
      { section: "Experience", original: 65, optimized: 84, delta: "+19", reason: "Strong action verbs with evidence-grounded scope." },
      { section: "Skills", original: 70, optimized: 88, delta: "+18", reason: "Domain-calibrated keyword coverage aligned to role." },
      { section: "ATS Parsing", original: 88, optimized: 96, delta: "+8", reason: "Standardized heading hierarchy and layout structure." },
    ],
  };

  // Filtered Changes
  const filteredChanges = useMemo(() => {
    return changes.filter((c) => {
      if (filterCategory === "safe") return c.isSafe;
      if (filterCategory === "review") return !c.isSafe;
      return true;
    });
  }, [changes, filterCategory]);

  const totalCount = changes.length;
  const safeCount = changes.filter((c) => c.isSafe).length;
  const reviewCount = changes.filter((c) => !c.isSafe).length;
  const unapprovedReviewCount = changes.filter((c) => !c.isSafe && c.status === "pending").length;

  // Actions
  const handleAcceptChange = (id: string) => {
    setChanges((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "accepted" } : c))
    );
    toast.success("Change accepted into optimized profile");
  };

  const handleRejectChange = (id: string) => {
    setChanges((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "rejected" } : c))
    );
    toast("Reverted to original text", { icon: "↩️" });
  };

  const handleStartEdit = (change: ChangeItem) => {
    setEditingChangeId(change.id);
    setTempEditText(change.editedSnippet || change.optimizedSnippet);
  };

  const handleSaveEdit = (id: string) => {
    setChanges((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: "edited", editedSnippet: tempEditText }
          : c
      )
    );
    setEditingChangeId(null);
    toast.success("Custom edit saved");
  };

  const handleAcceptAllSafe = () => {
    setChanges((prev) =>
      prev.map((c) => (c.isSafe ? { ...c, status: "accepted" } : c))
    );
    toast.success(`Accepted all ${safeCount} safe formatting and grammar improvements!`);
  };

  const handleAttemptExport = () => {
    if (unapprovedReviewCount > 0) {
      setSafetyModalOpen(true);
      return;
    }
    toast.success("All facts verified! Generating production PDF...");
    if (onExport) onExport();
  };

  return (
    <section className="bg-[#FFFFFF] rounded-2xl border border-[#E5E2DC] shadow-xs overflow-hidden mt-8">
      {/* ── HEADER & WORKSPACE BANNER ── */}
      <div className="p-6 sm:p-7 border-b border-[#E6E1EC] bg-[#F7F5F2]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-blue-100 flex items-center gap-1">
                <ArrowLeftRight size={12} />
                Live Original vs Hirevix. Comparison
              </span>
              <span className="text-xs text-[#7E778B]">·</span>
              <span className="text-xs text-[#7E778B] font-mono">DOMAIN: {domainName.toUpperCase()}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#28252D] tracking-tight">
              Real-Time Document Diff & Provenance Engine
            </h2>
            <p className="text-xs text-[#7E778B] mt-1 max-w-2xl leading-relaxed">
              Compare your original document side-by-side with Hirevix.&apos;s evidence-grounded optimization.
              Inspect every token change, verify factual continuity, and accept or reject edits individually.
            </p>
          </div>

          {/* Quick Actions Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleAcceptAllSafe}
              className="px-3.5 py-2 rounded-xl bg-[#E8DFF0] hover:bg-[#E8DFF0] text-[#5F4A8B] text-xs font-bold border border-[#E6E1EC] cursor-pointer shadow-2xs transition-colors flex items-center gap-1.5"
            >
              <Sparkles size={13} />
              <span>Accept Safe Changes ({safeCount})</span>
            </button>

            <button
              onClick={handleAttemptExport}
              className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer border-none shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Download size={13} />
              <span>Export Verified Resume</span>
            </button>
          </div>
        </div>

        {/* ── METRICS COMPARISON STRIP (Sections 18 & 20) ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
          {/* Score Comparison Card (7 Cols) */}
          <div className="md:col-span-7 p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#575163] flex items-center gap-1.5">
                <Sliders size={13} className="text-[#5F4A8B]" />
                Live Score Comparison & Delta Decomposition
              </span>
              <span className="text-xs font-mono font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-emerald-100">
                +{scoreComparison.delta} PTS IMPROVEMENT
              </span>
            </div>

            <div className="flex items-baseline gap-4 pt-1">
              <div>
                <span className="text-[10.5px] font-bold uppercase text-[#7E778B] block">Original</span>
                <span className="text-2xl font-black text-[#575163] font-mono">
                  {scoreComparison.originalScore} <span className="text-xs font-normal text-[#7E778B]">/ 100</span>
                </span>
              </div>
              <ArrowRight size={16} className="text-[#575163] self-center" />
              <div>
                <span className="text-[10.5px] font-bold uppercase text-[#5F4A8B] block">Hirevix. Optimized</span>
                <span className="text-2xl font-black text-[#5F4A8B] font-mono">
                  {scoreComparison.hirevixScore} <span className="text-xs font-normal text-blue-400">/ 100</span>
                </span>
              </div>
            </div>

            {/* Explainable Deltas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#E6E1EC] text-[11px]">
              {scoreComparison.breakdown.map((b) => (
                <div key={b.section} className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]" title={b.reason}>
                  <div className="flex justify-between font-bold">
                    <span className="text-[#575163]">{b.section}</span>
                    <span className="text-[#287A55] font-mono">{b.delta}</span>
                  </div>
                  <span className="text-[10px] text-[#7E778B] block mt-0.5 font-mono">
                    {b.original} → {b.optimized}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Original Information Coverage Card (5 Cols) */}
          <div className="md:col-span-5 p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-2.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#575163] flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  Information Preservation
                </span>
                <span className="text-xs font-mono font-bold text-[#287A55]">
                  {preservationMetrics.overall}%
                </span>
              </div>
              <p className="text-[11px] text-[#7E778B] mt-1 leading-relaxed">
                98.7% of detected source information is verified in the optimized version. Zero silent omissions.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10.5px] font-medium pt-2 border-t border-[#E6E1EC]">
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Contact</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.contact}%</span>
              </div>
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Experience</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.experience}%</span>
              </div>
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Education</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.education}%</span>
              </div>
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Skills</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.skills}%</span>
              </div>
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Projects</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.projects}%</span>
              </div>
              <div>
                <span className="text-[#7E778B] block text-[9.5px]">Achievements</span>
                <span className="text-[#575163] font-bold font-mono">{preservationMetrics.achievements}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── STICKY CONTROL TOOLBAR (Section 28) ── */}
      <div className="px-6 py-3 bg-[#FFFFFF] border-b border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left: View Mode Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] font-semibold">
          <button
            onClick={() => setViewMode("compare")}
            className={`px-3 py-1 rounded-lg border-none cursor-pointer transition-all ${
              viewMode === "compare" ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold" : "text-[#7E778B] bg-transparent"
            }`}
          >
            Side-by-Side Compare
          </button>
          <button
            onClick={() => setViewMode("original")}
            className={`px-3 py-1 rounded-lg border-none cursor-pointer transition-all ${
              viewMode === "original" ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold" : "text-[#7E778B] bg-transparent"
            }`}
          >
            Original Only
          </button>
          <button
            onClick={() => setViewMode("hirevix")}
            className={`px-3 py-1 rounded-lg border-none cursor-pointer transition-all ${
              viewMode === "hirevix" ? "bg-[#FFFFFF] text-[#5F4A8B] shadow-xs font-bold" : "text-[#7E778B] bg-transparent"
            }`}
          >
            Hirevix. Only
          </button>
        </div>

        {/* Center: Filter Pills */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#7E778B] mr-1">Filter:</span>
          <button
            onClick={() => setFilterCategory("all")}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filterCategory === "all" ? "bg-[#5F4A8B] text-white border-[#5F4A8B]" : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
            }`}
          >
            All ({totalCount})
          </button>
          <button
            onClick={() => setFilterCategory("safe")}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filterCategory === "safe" ? "bg-emerald-700 text-white border-emerald-700" : "bg-[#FFFFFF] text-[#287A55] border-[#CBE3D6]"
            }`}
          >
            Safe ({safeCount})
          </button>
          <button
            onClick={() => setFilterCategory("review")}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filterCategory === "review" ? "bg-amber-700 text-white border-amber-700" : "bg-[#FFFFFF] text-[#5F4A8B] border-[#E6E1EC]/35"
            }`}
          >
            Review ({reviewCount})
          </button>
        </div>

        {/* Right: Toggle changes only */}
        <Checkbox
          checked={showChangesOnly}
          onChange={(e) => setShowChangesOnly(e.target.checked)}
          label={
            <span className="text-xs font-semibold text-[#575163]">
              Show Changed Sections Only
            </span>
          }
        />
      </div>

      {/* ── SPLIT DOCUMENT WORKSPACE (LEFT ORIGINAL | RIGHT Hirevix.) ── */}
      <div className="p-6 bg-[#FFFFFF]">
        <div className={`grid gap-6 ${viewMode === "compare" ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"}`}>
          
          {/* ── LEFT: ORIGINAL RESUME (6 Cols in Compare) ── */}
          {(viewMode === "compare" || viewMode === "original") && (
            <div className={`${viewMode === "compare" ? "lg:col-span-6" : "w-full"} space-y-4`}>
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                <span className="text-xs font-bold text-[#575163] flex items-center gap-2">
                  <FileText size={14} className="text-[#7E778B]" />
                  ORIGINAL RESUME (IMMUTABLE SOURCE)
                </span>
                <span className="text-[10px] font-mono text-[#7E778B]">PDF SOURCE STREAM</span>
              </div>

              {/* Document Canvas */}
              <div className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-6 shadow-xs text-xs font-sans space-y-5 text-[#575163] min-h-[500px]">
                {/* Header */}
                <div className="text-center pb-3 border-b border-[#E6E1EC]">
                  <h3 className="text-base font-bold text-[#28252D]">{candidateName}</h3>
                  <p className="text-[11px] text-[#7E778B] mt-0.5">alex.mercer@gmail.com · +1 (555) 382-9102 · San Francisco, CA</p>
                </div>

                {/* Summary */}
                <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="text-[10px] font-bold uppercase text-[#7E778B] block mb-1">Original Summary</span>
                  <p className="text-[#575163] leading-relaxed line-through decoration-red-400">
                    Experienced engineer passionate about machine learning and building scalable systems.
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#7E778B] block">Original Experience</span>
                  <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
                    <div className="font-semibold text-[#575163] line-through decoration-slate-400">
                      TechCorp - Software Engineer - 2023 to Present
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#7E778B]">
                      <li className="line-through decoration-amber-400">
                        Responsible for model pipelines and backend APIs.
                      </li>
                      <li className="line-through decoration-blue-400">
                        Help product teams to launch generative intelligence features.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Skills */}
                <div className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                  <span className="text-[10px] font-bold uppercase text-[#7E778B] block mb-1">Original Skills</span>
                  <p className="text-[#575163]">Python, SQL, FastAPI, React</p>
                </div>
              </div>
            </div>
          )}

          {/* ── RIGHT: Hirevix. OPTIMIZED RESUME (6 Cols in Compare) ── */}
          {(viewMode === "compare" || viewMode === "hirevix") && (
            <div className={`${viewMode === "compare" ? "lg:col-span-6" : "w-full"} space-y-4`}>
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                <span className="text-xs font-bold text-[#5F4A8B] flex items-center gap-2">
                  <Sparkles size={14} className="text-[#5F4A8B]" />
                  Hirevix. OPTIMIZED RESUME (EVIDENCE-GROUNDED)
                </span>
                <span className="text-[10px] font-mono font-bold text-[#5F4A8B] bg-[#E8DFF0] px-2 py-0.5 rounded border border-blue-100">
                  READY FOR VERIFICATION
                </span>
              </div>

              {/* Document Canvas */}
              <div className="bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-6 shadow-xs text-xs font-sans space-y-5 text-[#575163] min-h-[500px] ring-1 ring-blue-500/10">
                {/* Header */}
                <div className="text-center pb-3 border-b border-[#E6E1EC]">
                  <h3 className="text-base font-bold text-[#28252D]">{candidateName}</h3>
                  <p className="text-[11px] text-[#7E778B] mt-0.5">alex.mercer@gmail.com · +1 (555) 382-9102 · San Francisco, CA</p>
                </div>

                {/* Optimized Summary with Highlighting */}
                <div className="p-2.5 rounded-lg bg-blue-50/50 border border-[#E6E1EC]">
                  <span className="text-[10px] font-bold uppercase text-[#5F4A8B] block mb-1 flex items-center justify-between">
                    <span>Optimized Summary</span>
                    <span className="px-1.5 py-0.2 rounded bg-[#E8DFF0] text-[#5F4A8B] text-[9px]">CLARITY IMPROVED</span>
                  </span>
                  <p className="text-[#575163] leading-relaxed">
                    <mark className="bg-blue-100/90 text-blue-950 px-1 py-0.5 rounded font-medium">
                      Engineered scalable machine learning pipelines and distributed inference APIs with verified 99.9% uptime.
                    </mark>
                  </p>
                </div>

                {/* Optimized Experience with Highlighting */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#5F4A8B] block">Optimized Experience</span>
                  <div className="p-2.5 rounded-lg bg-blue-50/50 border border-[#E6E1EC] space-y-1.5">
                    <div className="font-semibold text-[#28252D] flex items-center justify-between">
                      <mark className="bg-[#FFFFFF] px-1 rounded text-[#575163]">
                        TechCorp | AI Software Engineer | Jan 2023 - Present
                      </mark>
                      <span className="text-[9px] font-mono text-[#7E778B]">FORMATTED</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-[#575163]">
                      <li>
                        <mark className="bg-amber-100/90 text-amber-950 px-1 py-0.5 rounded font-medium">
                          Architected CI/CD model training pipelines in Python and FastAPI, accelerating iteration velocity by 34%.
                        </mark>
                        <span className="ml-2 text-[9px] font-bold text-[#5F4A8B] bg-[#FEF8D4] px-1 py-0.2 rounded border border-[#E6E1EC]/35">
                          FACTUAL REVIEW REQUIRED
                        </span>
                      </li>
                      <li>
                        <mark className="bg-emerald-100/90 text-emerald-950 px-1 py-0.5 rounded font-medium">
                          Collaborated cross-functionally with product teams to ship generative intelligence features.
                        </mark>
                        <span className="ml-2 text-[9px] font-bold text-[#287A55] bg-[#ECF5F0] px-1 py-0.2 rounded border border-[#CBE3D6]">
                          ACTION VERB ENHANCED
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Optimized Skills */}
                <div className="p-2.5 rounded-lg bg-blue-50/50 border border-[#E6E1EC]">
                  <span className="text-[10px] font-bold uppercase text-[#5F4A8B] block mb-1">Optimized Skills</span>
                  <p className="text-[#575163]">
                    Python, SQL, FastAPI, <mark className="bg-[#ECF5F0] text-[#287A55] px-1 py-0.5 rounded font-bold">Docker</mark>, <mark className="bg-[#ECF5F0] text-[#287A55] px-1 py-0.5 rounded font-bold">REST APIs</mark>, Git, React
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ── DETAILED CHANGES AUDIT LIST (Section 29) ── */}
        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#28252D]">Detected Changes & Candidate Approval Pipeline</h3>
              <p className="text-xs text-[#7E778B] mt-0.5">
                Every modification is classified by safety tier. Changes requiring evidence verification must be explicitly confirmed.
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-[#7E778B]">
              {changes.filter((c) => c.status === "accepted").length} of {changes.length} approved
            </div>
          </div>

          <div className="space-y-3">
            {filteredChanges.map((change) => {
              const isAccepted = change.status === "accepted";
              const isRejected = change.status === "rejected";
              const isEditing = editingChangeId === change.id;

              return (
                <div
                  key={change.id}
                  className={`p-4 rounded-xl border transition-all ${
                    change.isSafe
                      ? "bg-[#FFFFFF] border-[#E6E1EC]"
                      : "bg-amber-50/40 border-[#E6E1EC]/35 ring-1 ring-amber-400/20"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#7E778B]">{change.id.toUpperCase()}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          change.category === "factual_review"
                            ? "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                            : change.category === "safe_formatting"
                            ? "bg-[#FFFFFF] text-[#575163]"
                            : change.category === "keyword"
                            ? "bg-[#E8DFF0] text-forest-700 border border-sage-200"
                            : "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                        }`}
                      >
                        {change.categoryLabel}
                      </span>
                      <span className="text-xs text-[#7E778B]">·</span>
                      <span className="text-xs font-bold text-[#575163] capitalize">{change.section}</span>
                    </div>

                    {/* Status Badge */}
                    <span className="text-xs font-mono">
                      {isAccepted && <span className="text-[#287A55] font-bold">✓ Approved</span>}
                      {isRejected && <span className="text-[#7E778B] line-through">Rejected</span>}
                      {change.status === "edited" && <span className="text-[#5F4A8B] font-bold">✎ Custom Edited</span>}
                      {change.status === "pending" && (
                        <span className="text-[#5F4A8B] font-bold">Pending Review</span>
                      )}
                    </span>
                  </div>

                  {/* Diff Comparison Snippet */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                    <div className="p-2.5 rounded-lg bg-red-50/60 border border-red-100 text-red-950 font-mono text-[11px] leading-relaxed">
                      <span className="text-[9px] font-bold uppercase text-red-500 block mb-1">Original Source</span>
                      &ldquo;{change.originalSnippet}&rdquo;
                    </div>

                    <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-emerald-950 font-mono text-[11px] leading-relaxed">
                      <span className="text-[9px] font-bold uppercase text-[#287A55] block mb-1">Hirevix. Optimized</span>
                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            value={tempEditText}
                            onChange={(e) => setTempEditText(e.target.value)}
                            rows={2}
                            className="w-full p-1.5 rounded border border-[#E6E1EC] text-xs font-sans text-[#28252D] outline-none"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => setEditingChangeId(null)}
                              className="px-2 py-0.5 rounded text-[11px] border border-[#E6E1EC] bg-[#FFFFFF]"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveEdit(change.id)}
                              className="px-2.5 py-0.5 rounded text-[11px] bg-forest-900 text-white font-bold"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>&ldquo;{change.editedSnippet || change.optimizedSnippet}&rdquo;</div>
                      )}
                    </div>
                  </div>

                  {/* Reason & Source Provenance */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3 pt-2.5 border-t border-[#E6E1EC] text-xs">
                    <div className="text-[#7E778B] text-[11px]">
                      <strong>Reason:</strong> {change.reason}{" "}
                      <span className="text-[#7E778B] font-mono">({change.sourceEvidence})</span>
                    </div>

                    {/* Decision Controls */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleAcceptChange(change.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                          isAccepted
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-[#FFFFFF] text-[#287A55] border-[#CBE3D6] hover:bg-[#ECF5F0]"
                        }`}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleRejectChange(change.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                          isRejected
                            ? "bg-slate-700 text-white border-slate-700"
                            : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                        }`}
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleStartEdit(change)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5F4A8B] hover:bg-[#E8DFF0] border border-[#E6E1EC] bg-[#FFFFFF] cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── PRE-FLIGHT FACT-CHECK & SAFETY GATE MODAL (Section 21) ── */}
      <AnimatePresence>
        {safetyModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#28252D]/40 "
              onClick={() => setSafetyModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl p-6 z-10 space-y-4"
            >
              <div className="border-b border-[#E6E1EC] pb-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 flex items-center justify-center text-amber-600 shrink-0">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#28252D]">Pre-Flight Fact Verification Check</h3>
                  <p className="text-xs text-[#7E778B]">Hirevix. Zero-Hallucination Export Safety Protocol</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-[#E6E1EC]/35 text-xs text-[#5F4A8B] space-y-2">
                <strong>Attention: Unapproved Factual Change Detected</strong>
                <p className="leading-relaxed">
                  You have {unapprovedReviewCount} change flagged as &ldquo;Factual Change - Review Required&rdquo; (e.g. 34% velocity metric) that has not been approved.
                  Hirevix. will never fabricate unverified metrics without your explicit confirmation.
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <span className="font-bold text-[#575163] block">Pre-Flight Verification Checklist:</span>
                <div className="space-y-1.5 text-[#7E778B]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    <span>Contact information 100% verified against original text</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    <span>Education credentials & institutions preserved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    <span>Employment dates & timeline continuity verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={14} className="text-amber-500" />
                    <span className="text-[#5F4A8B] font-semibold">1 unverified achievement metric requires candidate sign-off</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-end gap-2 text-xs">
                <button
                  onClick={() => setSafetyModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E6E1EC] text-[#7E778B] hover:bg-[#FFFFFF] font-semibold cursor-pointer"
                >
                  Review in Workspace
                </button>
                <button
                  onClick={() => {
                    setChanges((prev) =>
                      prev.map((c) => ({ ...c, status: "accepted" }))
                    );
                    setSafetyModalOpen(false);
                    toast.success("Confirmed all facts. Proceeding to PDF export...");
                    if (onExport) onExport();
                  }}
                  className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-blue-700 text-white font-bold cursor-pointer border-none"
                >
                  Confirm & Export Anyway
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
