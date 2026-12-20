"use client";

import React, { useState, useMemo } from "react";
import {
  X,
  Columns,
  Check,
  AlertTriangle,
  Sparkles,
  Sliders,
  Copy,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  FileText,
  RotateCcw,
  Zap,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface OriginalVsHirevixModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName?: string;
  targetRole?: string;
}

interface DiffItem {
  id: string;
  category: "metrics" | "verbs" | "structure" | "keywords";
  categoryLabel: string;
  section: string;
  originalText: string;
  enhancedText: string;
  rationale: string;
  scoreImpact: string;
  status: "applied" | "rejected" | "pending";
}

const INITIAL_DIFFS: DiffItem[] = [
  {
    id: "diff-1",
    category: "metrics",
    categoryLabel: "Quantified Metrics",
    section: "Experience · Lead ML Engineer",
    originalText: "Built machine learning pipelines and worked on optimizing model latency for backend queries.",
    enhancedText: "Architected distributed ML inference pipelines serving 4.2M daily queries, slashing p99 latency by 44% (sub-45ms) across 12 microservices.",
    rationale: "Added concrete throughput metrics (4.2M queries), latency reduction (44%), and architectural scale (12 microservices).",
    scoreImpact: "+8 pts Impact",
    status: "applied",
  },
  {
    id: "diff-2",
    category: "verbs",
    categoryLabel: "Executive Action Verbs",
    section: "Experience · Senior Software Engineer",
    originalText: "Responsible for managing a team of developers and helped launch the new cloud migration project.",
    enhancedText: "Directed an 8-engineer agile squad to execute zero-downtime AWS cloud migration, cutting recurring infrastructure burn by $180K/yr.",
    rationale: "Replaced passive phrasing ('responsible for', 'helped') with strong leadership ownership verb ('Directed', 'Executed').",
    scoreImpact: "+6 pts Verbs",
    status: "applied",
  },
  {
    id: "diff-3",
    category: "metrics",
    categoryLabel: "Quantified Metrics",
    section: "Professional Summary",
    originalText: "Experienced engineer passionate about machine learning and building scalable systems.",
    enhancedText: "Lead AI & Distributed Systems Engineer with 6+ years deploying high-throughput deep learning models in production, delivering 99.98% SLA reliability across enterprise clusters.",
    rationale: "Replaced subjective passion claims with verifiable years of experience, domain scope, and SLA reliability benchmark.",
    scoreImpact: "+5 pts Clarity",
    status: "applied",
  },
  {
    id: "diff-4",
    category: "keywords",
    categoryLabel: "ATS Keyword Coverage",
    section: "Technical Skills",
    originalText: "Python, Java, ML, Cloud, Docker, Git",
    enhancedText: "PyTorch, TensorRT, Kubernetes, Kafka, Distributed Systems, Python/C++, Docker, CI/CD, AWS SageMaker",
    rationale: "Aligned generic skill tokens ('ML', 'Cloud') to industry standard ATS ontology keywords searched by Tier-1 tech recruiters.",
    scoreImpact: "+4 pts ATS Match",
    status: "applied",
  },
  {
    id: "diff-5",
    category: "structure",
    categoryLabel: "ATS Geometry & Flow",
    section: "Resume Layout & Delimiters",
    originalText: "Multi-column graphical table layout with contact info buried in graphical header canvas.",
    enhancedText: "Linear single-column semantic ATS schema with clear standard H2 section headings recognized by Workday and Greenhouse.",
    rationale: "Eliminated parsing hazard where ATS reading order scans horizontally across columns instead of down.",
    scoreImpact: "+5 pts Structural ATS",
    status: "applied",
  },
];

export function OriginalVsHirevixModal({
  isOpen,
  onClose,
  candidateName = "Kapil Sharma",
  targetRole = "Lead Machine Learning & AI Engineer",
}: OriginalVsHirevixModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"split" | "slider" | "changelog">("split");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [diffs, setDiffs] = useState<DiffItem[]>(INITIAL_DIFFS);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filteredDiffs = categoryFilter === "all"
    ? diffs
    : diffs.filter((d) => d.category === categoryFilter);

  const appliedCount = diffs.filter((d) => d.status === "applied").length;

  const handleToggleStatus = (id: string) => {
    setDiffs((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = item.status === "applied" ? "rejected" : "applied";
          toast.success(
            nextStatus === "applied"
              ? "Hirevix. enhancement accepted!"
              : "Reverted to original snippet."
          );
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleApplyAll = () => {
    setDiffs((prev) => prev.map((item) => ({ ...item, status: "applied" })));
    toast.success("All 5 Hirevix. AI enhancements successfully applied!");
  };

  const handleCopyEnhanced = () => {
    const textToCopy = `=== Hirevix. AI OPTIMIZED RESUME ===
${candidateName.toUpperCase()} | ${targetRole}

SUMMARY:
Lead AI & Distributed Systems Engineer with 6+ years deploying high-throughput deep learning models in production, delivering 99.98% SLA reliability across enterprise clusters.

EXPERIENCE:
Lead ML Engineer | Enterprise AI Systems
• Architected distributed ML inference pipelines serving 4.2M daily queries, slashing p99 latency by 44% (sub-45ms) across 12 microservices.
• Directed an 8-engineer agile squad to execute zero-downtime AWS cloud migration, cutting recurring infrastructure burn by $180K/yr.

CORE COMPETENCIES:
PyTorch, TensorRT, Kubernetes, Kafka, Distributed Systems, Python/C++, Docker, CI/CD, AWS SageMaker
`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast.success("Enhanced resume text copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60  flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in-50 zoom-in-95">
        
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#DBEAFE] flex items-center justify-center text-[#5F4A8B]">
              <Columns className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-serif font-bold text-navy-900 tracking-tight">
                  Original Document vs Hirevix. AI Enhanced
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#16A34A] border border-[#10B981]/30">
                  Interactive Live Diff
                </span>
              </div>
              <p className="text-xs text-[#7E778B] font-medium">
                Inspecting real text transformations, added metrics, and deterministic ATS structure
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyEnhanced}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E1EC] hover:bg-[#FFFFFF] text-xs font-bold text-navy-900 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5 text-[#7E778B]" />}
              <span>{copied ? "Copied!" : "Copy Enhanced Text"}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#7E778B] hover:text-navy-900 hover:bg-[#FFFFFF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Score Impact Banner */}
        <div className="px-6 py-3 bg-navy-900 text-white flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-inner">
          <div className="flex items-center gap-6 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#7E778B] font-medium">Original Score:</span>
              <span className="font-mono font-bold text-[#F59E0B] bg-[#FFFFFF]/10 px-2 py-0.5 rounded border border-[#F59E0B]/30">
                72% ATS
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#7E778B] hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-[#7E778B] font-medium">Hirevix. Enhanced:</span>
              <span className="font-mono font-bold text-[#10B981] bg-[#FFFFFF]/15 px-2 py-0.5 rounded border border-[#10B981]/40">
                96% ATS (+24 pts)
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-white/80">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>Commercial Parsers: 100% Linear Guaranteed</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleApplyAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#10B981] hover:bg-[#16A34A] text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apply All ({appliedCount}/5 Active)</span>
            </button>
          </div>
        </div>

        {/* Mode & Category Bar */}
        <div className="px-6 py-3 border-b border-[#E6E1EC] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* View Mode Buttons */}
          <div className="flex items-center gap-1 bg-[#FFFFFF] p-1 rounded-xl border border-[#E6E1EC]">
            <button
              onClick={() => setActiveTab("split")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "split"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:text-navy-900"
              }`}
            >
              Side-by-Side Split
            </button>
            <button
              onClick={() => setActiveTab("slider")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "slider"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:text-navy-900"
              }`}
            >
              Interactive Slider
            </button>
            <button
              onClick={() => setActiveTab("changelog")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === "changelog"
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "text-[#7E778B] hover:text-navy-900"
              }`}
            >
              Granular Changelog ({diffs.length})
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] font-semibold">
            <span className="text-[#7E778B] mr-1">Filter:</span>
            {[
              { id: "all", label: "All Items" },
              { id: "metrics", label: "STAR Metrics" },
              { id: "verbs", label: "Action Verbs" },
              { id: "keywords", label: "Keywords" },
              { id: "structure", label: "ATS Structure" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer border ${
                  categoryFilter === cat.id
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/40">

          {/* ── MODE 1: SIDE-BY-SIDE SPLIT ── */}
          {activeTab === "split" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Left: Original Column */}
                <div className="rounded-2xl border border-[#F2D2D2]/50 bg-[#FFFFFF] p-5 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between pb-3 border-b border-rose-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="text-sm font-black text-[#28252D]">Original Unoptimized Resume</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#B74747] bg-[#FDF0F0] px-2 py-0.5 rounded border border-[#F2D2D2]/50">
                      72% ATS · Weak Verbs
                    </span>
                  </div>

                  <div className="space-y-4 text-xs font-sans">
                    <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B74747]">
                        Header & Profile Summary
                      </span>
                      <p className="text-[#7E778B] line-through decoration-rose-400 font-mono text-[11px] leading-relaxed">
                        Experienced engineer passionate about machine learning and building scalable systems.
                      </p>
                      <div className="text-[10.5px] text-[#B74747] flex items-center gap-1 font-semibold pt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Generic objective claim with 0 verifiable metrics.</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B74747]">
                        Experience Bullet 1
                      </span>
                      <p className="text-[#7E778B] line-through decoration-rose-400 font-mono text-[11px] leading-relaxed">
                        Built machine learning pipelines and worked on optimizing model latency for backend queries.
                      </p>
                      <div className="text-[10.5px] text-[#B74747] flex items-center gap-1 font-semibold pt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Passive verb (&ldquo;worked on&rdquo;) &amp; no quantified latency number.</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B74747]">
                        Experience Bullet 2
                      </span>
                      <p className="text-[#7E778B] line-through decoration-rose-400 font-mono text-[11px] leading-relaxed">
                        Responsible for managing a team of developers and helped launch the new cloud migration project.
                      </p>
                      <div className="text-[10.5px] text-[#B74747] flex items-center gap-1 font-semibold pt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Bureaucratic phrasing (&ldquo;Responsible for&rdquo;) without team size or dollar impact.</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-rose-50/40 border border-rose-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B74747]">
                        Technical Skill Syntax
                      </span>
                      <p className="text-[#7E778B] font-mono text-[11px]">
                        Python, Java, ML, Cloud, Docker, Git
                      </p>
                      <div className="text-[10.5px] text-[#B74747] flex items-center gap-1 font-semibold pt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Missing modern framework tags (PyTorch, TensorRT, Kubernetes).</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Hirevix. AI Enhanced Column */}
                <div className="rounded-2xl border border-[#CBE3D6] bg-[#FFFFFF] p-5 space-y-4 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-sm font-black text-[#28252D]">Hirevix. AI Enhanced Version</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                      96% ATS · STAR Certified
                    </span>
                  </div>

                  <div className="space-y-4 text-xs font-sans">
                    <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#287A55]">
                          Optimized Profile Summary
                        </span>
                        <span className="text-[10px] font-bold text-[#287A55] bg-[#FFFFFF] px-1.5 py-0.2 rounded border border-[#CBE3D6]">
                          +5 pts
                        </span>
                      </div>
                      <p className="text-[#28252D] font-medium text-[11.5px] leading-relaxed">
                        Lead AI & Distributed Systems Engineer with 6+ years deploying high-throughput deep learning models in production, delivering <mark className="bg-emerald-200 text-emerald-950 font-bold px-1 rounded">99.98% SLA reliability</mark> across enterprise clusters.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#287A55]">
                          STAR Calibrated Bullet 1
                        </span>
                        <span className="text-[10px] font-bold text-[#287A55] bg-[#FFFFFF] px-1.5 py-0.2 rounded border border-[#CBE3D6]">
                          +8 pts
                        </span>
                      </div>
                      <p className="text-navy-900 font-medium text-[11.5px] leading-relaxed">
                        <mark className="bg-[#FFFFFF] text-[#5F4A8B] font-bold px-1 rounded">Architected</mark> distributed ML inference pipelines serving <mark className="bg-[#FFFFFF] text-[#16A34A] font-bold px-1 rounded">4.2M daily queries</mark>, slashing p99 latency by <mark className="bg-[#FFFFFF] text-[#16A34A] font-bold px-1 rounded">44% (sub-45ms)</mark> across 12 microservices.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFFFFF]/30 border border-[#10B981]/30 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A]">
                          Executive Leadership Bullet 2
                        </span>
                        <span className="text-[10px] font-bold text-[#16A34A] bg-[#FFFFFF] px-1.5 py-0.2 rounded border border-[#10B981]/30">
                          +6 pts
                        </span>
                      </div>
                      <p className="text-navy-900 font-medium text-[11.5px] leading-relaxed">
                        <mark className="bg-[#FFFFFF] text-[#5F4A8B] font-bold px-1 rounded">Directed</mark> an 8-engineer agile squad to execute zero-downtime AWS cloud migration, cutting recurring infrastructure burn by <mark className="bg-[#FFFFFF] text-[#16A34A] font-bold px-1 rounded">$180K/yr</mark>.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFFFFF]/30 border border-[#10B981]/30 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A]">
                          Ontology-Mapped Skill Tokens
                        </span>
                        <span className="text-[10px] font-bold text-[#16A34A] bg-[#FFFFFF] px-1.5 py-0.2 rounded border border-[#10B981]/30">
                          100% Match
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {["PyTorch", "TensorRT", "Kubernetes", "Kafka", "Python/C++", "Distributed Systems", "AWS SageMaker"].map((sk) => (
                          <span key={sk} className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#16A34A] font-mono font-bold text-[10px] border border-[#10B981]/30">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ── MODE 2: INTERACTIVE BEFORE/AFTER SLIDER ── */}
          {activeTab === "slider" && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-[#7E778B]">
                  Drag the slider horizontally to reveal before and after transformations
                </span>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-xs font-bold text-[#DC2626]">Before: Original (72%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="w-64 accent-[#5F4A8B] cursor-ew-resize"
                  />
                  <span className="text-xs font-bold text-[#16A34A]">After: Hirevix. (96%)</span>
                </div>
              </div>

              <div className="relative rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-md overflow-hidden min-h-[360px] p-6">
                {/* Background Layer: Hirevix. Enhanced */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-[#287A55] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      Hirevix. AI Enhanced Document
                    </span>
                    <span className="text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                      96% Commercial Score
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-100 text-xs space-y-2">
                    <div className="font-bold text-emerald-950">Summary</div>
                    <p className="text-[#575163] leading-relaxed font-medium">
                      Lead AI & Distributed Systems Engineer with 6+ years deploying high-throughput deep learning models in production, delivering 99.98% SLA reliability across enterprise clusters.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-100 text-xs space-y-2">
                    <div className="font-bold text-emerald-950">Key Achievements</div>
                    <p className="text-[#575163] leading-relaxed font-medium">
                      • Architected distributed ML inference pipelines serving 4.2M daily queries, slashing p99 latency by 44% (sub-45ms) across 12 microservices.
                    </p>
                    <p className="text-[#575163] leading-relaxed font-medium">
                      • Directed an 8-engineer agile squad to execute zero-downtime AWS cloud migration, cutting recurring infrastructure burn by $180K/yr.
                    </p>
                  </div>
                </div>

                {/* Foreground Layer: Clipped Original Document */}
                <div
                  className="absolute inset-0 bg-[#FFFFFF] p-6 border-r-2 border-[#5F4A8B] overflow-hidden select-none transition-none shadow-2xl"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <div className="w-[680px] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-rose-900 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-[#B74747]" />
                        Original Resume Draft
                      </span>
                      <span className="text-xs font-bold text-[#B74747] bg-[#FDF0F0] px-2 py-0.5 rounded border border-[#F2D2D2]/50">
                        72% Score
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-rose-50/40 border border-rose-100 text-xs space-y-2">
                      <div className="font-bold text-rose-950">Summary</div>
                      <p className="text-[#7E778B] leading-relaxed">
                        Experienced engineer passionate about machine learning and building scalable systems.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-rose-50/40 border border-rose-100 text-xs space-y-2">
                      <div className="font-bold text-rose-950">Key Achievements</div>
                      <p className="text-[#7E778B] leading-relaxed">
                        • Built machine learning pipelines and worked on optimizing model latency for backend queries.
                      </p>
                      <p className="text-[#7E778B] leading-relaxed">
                        • Responsible for managing a team of developers and helped launch the new cloud migration project.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── MODE 3: GRANULAR CHANGELOG & ACTION TOGGLE ── */}
          {activeTab === "changelog" && (
            <div className="space-y-4">
              {filteredDiffs.map((diff) => {
                const isApplied = diff.status === "applied";
                return (
                  <div
                    key={diff.id}
                    className={`rounded-2xl border p-5 transition-all ${
                      isApplied
                        ? "border-[#CBE3D6] bg-[#FFFFFF] shadow-2xs"
                        : "border-[#E6E1EC] bg-slate-50/80 opacity-75"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[#28252D]">{diff.section}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]">
                          {diff.categoryLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                          {diff.scoreImpact}
                        </span>
                        <button
                          onClick={() => handleToggleStatus(diff.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isApplied
                              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                              : "bg-[#E6E1EC] hover:bg-slate-300 text-[#575163]"
                          }`}
                        >
                          {isApplied ? <Check className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                          <span>{isApplied ? "Applied to Resume" : "Rejected (Click to Re-apply)"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-3">
                      <div className="p-3 rounded-xl bg-rose-50/50 border border-rose-100 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B74747]">Original</span>
                        <p className="text-[#7E778B] line-through leading-relaxed">{diff.originalText}</p>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/60 border border-[#CBE3D6] space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#287A55]">Hirevix. AI Enhanced</span>
                        <p className="text-[#28252D] font-medium leading-relaxed">{diff.enhancedText}</p>
                      </div>
                    </div>

                    <div className="mt-3 text-[11px] text-[#7E778B] font-medium flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
                      <span>{diff.rationale}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#E6E1EC] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#7E778B] font-medium">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>All enhancements comply with Workday, Greenhouse & Taleo parsing heuristics.</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onClose();
                router.push("/resume/builder");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E6E1EC] hover:bg-[#FFFFFF] rounded-xl text-xs font-bold text-navy-900 transition-colors cursor-pointer"
            >
              <span>Open in Full Builder</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#7E778B]" />
            </button>

            <button
              onClick={() => {
                toast.success("Applied changes saved to your active resume session!");
                onClose();
              }}
              className="px-5 py-2 bg-[#5F4A8B] hover:bg-[#392A59] text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              Save & Apply Enhancements
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
