"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Sparkles,
  PanelLeft,
  LayoutTemplate,
  Palette,
  Sliders,
  X,
  ZoomIn,
  ZoomOut,
  Eye,
  Download,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  ListChecks,
  Tag,
  MessageSquareQuote,
  UserCheck,
  Plus,
  Trash2,
  Edit2,
  Briefcase,
  Mail,
  Award,
  Target,
} from "lucide-react";
import { DesignPanel } from "@/src/modules/builder/components/DesignPanel";
import {
  UniversalTemplateDocRenderer,
  UniversalDocKind,
  UniversalStudioDocument,
} from "./UniversalTemplateDocRenderer";
import {
  JOB_DESCRIPTIONS_REGISTRY,
  JobDescriptionTemplate,
} from "../registry/job-descriptions-registry";
import {
  JOB_APPLICATIONS_REGISTRY,
  JobApplicationTemplate,
} from "../registry/job-applications-registry";
import {
  PERSONAL_BRANDING_REGISTRY,
  PROFESSIONAL_SUMMARIES_REGISTRY,
  PersonalBrandingTemplate,
} from "../registry/personal-branding-registry";
import {
  CAREER_DOCUMENTS_REGISTRY,
  type CareerDocumentTemplate,
} from "../registry/career-documents-registry";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { exportResumeSheetsToSelectablePdf } from "@/src/modules/builder/utils/exportSelectablePdf";
import toast from "react-hot-toast";

type EditorTab = "header" | "summary" | "body" | "bullets" | "tags" | "closing";

interface TemplatePresetItem {
  id: string;
  name: string;
  badge: string;
  themeId: string;
  doc: UniversalStudioDocument;
}

const SAMPLE_VARS: Record<string, string> = {
  "candidate.name": "Arjun Sharma",
  "candidate.role": "Senior Systems & Platform Engineer",
  "candidate.location": "Bengaluru, India",
  "candidate.experienceYears": "6+ years",
  "candidate.college": "IIT Madras",
  "candidate.degree": "B.Tech in Computer Science",
  "candidate.primarySkill": "Distributed Systems & Cloud Architecture",
  "candidate.skills": "TypeScript, Go, Kubernetes, PostgreSQL, Redis, Kafka",
  "candidate.topProject": "multi-region payment routing mesh (99.99% uptime)",
  "candidate.email": "arjun.sharma@hirevix.io",
  "candidate.phone": "+91 98765 43210",
  "candidate.linkedinUrl": "linkedin.com/in/arjun-sharma",
  "candidate.portfolioUrl": "github.com/arjun-systems",
  "recruiter.name": "Hiring Committee",
  "target.role": "Staff Platform Engineer",
  "target.company": "Stripe",
};

function interpolateVars(raw: string): string {
  return raw.replace(/\{\{([^}]+)\}\}/g, (_, key) => SAMPLE_VARS[key.trim()] || key.trim());
}

function jdToDoc(jd: JobDescriptionTemplate): UniversalStudioDocument {
  return {
    kind: "job-description",
    title: jd.title,
    subtitle: `${jd.department} • ${jd.level} Role Specification`,
    authorOrOrg: `${jd.locationPolicy} • ${jd.location}`,
    metaLine1: `Experience: ${jd.experienceRange} • Comp: ${jd.salaryBenchmark.usd} (${jd.salaryBenchmark.inr})`,
    metaLine2: "Calibrated for Workday, Greenhouse & Lever ATS benchmarks",
    summary: jd.summary,
    bodyParagraphs: [
      `Core Responsibilities: ${jd.responsibilities.slice(0, 3).join(" ")}`,
      `Minimum Qualifications: ${jd.minimumQualifications.join(" • ")}`,
      `Preferred Qualifications: ${jd.preferredQualifications.join(" • ")}`,
    ],
    bullets: [
      ...jd.responsibilities.slice(0, 4),
      ...jd.evaluationRubric.map((r) => `${r.stage} (${r.weightPercent}%): ${r.criteria}`),
    ],
    tags: [...jd.hardSkills.slice(0, 6), ...jd.atsKeywords.slice(0, 4)],
    closingNote: `Department hiring rubric verified via Hirevix. Talent Standards (${jd.level}).`,
  };
}

function scriptToDoc(script: JobApplicationTemplate): UniversalStudioDocument {
  const filledBody = interpolateVars(script.bodyTemplate);
  const paras = filledBody.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return {
    kind: "job-application",
    title: script.name,
    subtitle: `Subject: ${interpolateVars(script.subjectLineTemplate)}`,
    authorOrOrg: SAMPLE_VARS["candidate.name"],
    metaLine1: `${SAMPLE_VARS["candidate.email"]} • ${SAMPLE_VARS["candidate.phone"]}`,
    metaLine2: `${SAMPLE_VARS["candidate.location"]} • ${script.subcategoryLabel}`,
    summary: script.description,
    bodyParagraphs: paras,
    bullets: script.highlights,
    tags: [script.subcategoryLabel, `${script.atsScore}% ATS Fit`, script.defaultTone.toUpperCase()],
    closingNote: `Recommended for: ${script.recommendedFor}`,
  };
}

function brandingToDoc(tpl: PersonalBrandingTemplate, kind: UniversalDocKind): UniversalStudioDocument {
  const filled = interpolateVars(tpl.contentTemplate);
  const paras = filled.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return {
    kind,
    title: tpl.name,
    subtitle: `${tpl.targetIdentity} • ${tpl.subcategoryLabel}`,
    authorOrOrg: SAMPLE_VARS["candidate.name"],
    metaLine1: `${SAMPLE_VARS["candidate.role"]} • ${SAMPLE_VARS["candidate.location"]}`,
    metaLine2: `${tpl.wordCountEstimate} • Tone: ${tpl.defaultTone}`,
    summary: tpl.tagline,
    bodyParagraphs: paras,
    bullets: tpl.highlights,
    tags: [tpl.subcategoryLabel, tpl.defaultTone, tpl.wordCountEstimate],
    closingNote: `Optimized for: ${tpl.recommendedFor}`,
  };
}

function careerDocToDoc(cd: CareerDocumentTemplate): UniversalStudioDocument {
  return {
    kind: "career-document",
    documentKind: cd.documentKind,
    title: cd.sampleStructuredData.title,
    subtitle: cd.sampleStructuredData.subtitle,
    authorOrOrg: cd.sampleStructuredData.authorOrOrg,
    metaLine1: cd.sampleStructuredData.metaLine1,
    metaLine2: cd.sampleStructuredData.metaLine2,
    summary: cd.sampleStructuredData.summary,
    bodyParagraphs: [...cd.sampleStructuredData.bodyParagraphs],
    bullets: [...cd.sampleStructuredData.bullets],
    tags: [...cd.sampleStructuredData.tags],
    closingNote: cd.sampleStructuredData.closingNote,
    portfolioItems: cd.sampleStructuredData.portfolioItems ? [...cd.sampleStructuredData.portfolioItems] : undefined,
    referenceItems: cd.sampleStructuredData.referenceItems ? [...cd.sampleStructuredData.referenceItems] : undefined,
    skillGroups: cd.sampleStructuredData.skillGroups ? [...cd.sampleStructuredData.skillGroups] : undefined,
  };
}

const KIND_TABS: { id: UniversalDocKind; label: string; icon: React.ComponentType<any> }[] = [
  { id: "career-document", label: "Career Docs", icon: FileText },
  { id: "professional-branding", label: "Branding", icon: Award },
  { id: "job-description", label: "Job Specs", icon: Briefcase },
  { id: "job-application", label: "Outreach & Apps", icon: Mail },
  { id: "professional-summary", label: "Summaries", icon: Target },
];

const EDITOR_TABS: { id: EditorTab; label: string; icon: React.ComponentType<any> }[] = [
  { id: "header", label: "Header", icon: UserCheck },
  { id: "summary", label: "Overview", icon: FileText },
  { id: "body", label: "Paragraphs", icon: MessageSquareQuote },
  { id: "bullets", label: "Highlights", icon: ListChecks },
  { id: "tags", label: "Keywords", icon: Tag },
  { id: "closing", label: "Closing", icon: Sparkles },
];

export function UnifiedTemplateStudio() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialKindParam = searchParams.get("type") as UniversalDocKind | null;
  const initialIdParam = searchParams.get("id");

  const validKinds: UniversalDocKind[] = [
    "career-document",
    "job-description",
    "job-application",
    "professional-branding",
    "professional-summary",
  ];
  const initialKind: UniversalDocKind =
    initialKindParam && validKinds.includes(initialKindParam)
      ? initialKindParam
      : "professional-branding";

  const [docKind, setDocKind] = useState<UniversalDocKind>(initialKind);
  const [selectedThemeId, setSelectedThemeId] = useState<string>("forest-green");

  const presetsByKind: Record<UniversalDocKind, TemplatePresetItem[]> = useMemo(
    () => ({
      "career-document": CAREER_DOCUMENTS_REGISTRY.map((cd) => ({
        id: cd.id,
        name: cd.name,
        badge: cd.categoryLabel,
        themeId: cd.defaultTheme || "forest-green",
        doc: careerDocToDoc(cd),
      })),
      "job-description": JOB_DESCRIPTIONS_REGISTRY.map((jd, i) => ({
        id: jd.id,
        name: jd.title,
        badge: jd.level,
        themeId: ["forest-green", "obsidian", "cobalt", "teal"][i % 4],
        doc: jdToDoc(jd),
      })),
      "job-application": JOB_APPLICATIONS_REGISTRY.map((sc) => ({
        id: sc.id,
        name: sc.name,
        badge: sc.subcategoryLabel,
        themeId: sc.defaultTheme || "forest-green",
        doc: scriptToDoc(sc),
      })),
      "professional-branding": PERSONAL_BRANDING_REGISTRY.map((pb) => ({
        id: pb.id,
        name: pb.name,
        badge: pb.subcategoryLabel,
        themeId: pb.defaultTheme || "forest-green",
        doc: brandingToDoc(pb, "professional-branding"),
      })),
      "professional-summary": PROFESSIONAL_SUMMARIES_REGISTRY.map((ps) => ({
        id: ps.id,
        name: ps.name,
        badge: ps.subcategoryLabel,
        themeId: ps.defaultTheme || "forest-green",
        doc: brandingToDoc(ps, "professional-summary"),
      })),
    }),
    []
  );

  const activePresets = presetsByKind[docKind];
  const initialPreset =
    activePresets.find((p) => p.id === initialIdParam) || activePresets[0];

  const [selectedPresetId, setSelectedPresetId] = useState<string>(initialPreset.id);
  const [docState, setDocState] = useState<UniversalStudioDocument>(initialPreset.doc);
  const [docTitle, setDocTitle] = useState<string>(initialPreset.name);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  // Sync URL kind/id changes cleanly
  useEffect(() => {
    const list = presetsByKind[docKind];
    const match = (initialIdParam && list.find((p) => p.id === initialIdParam)) || list[0];
    setSelectedPresetId(match.id);
    setDocState(match.doc);
    setDocTitle(match.name);
    setSelectedThemeId(match.themeId);
  }, [docKind, initialIdParam, presetsByKind]);

  // 3-Zone Studio Shell state
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const [isRightOpen, setIsRightOpen] = useState(true);
  const [rightTab, setRightTab] = useState<"design" | "templates">("design");
  const [isFocusExpanded, setIsFocusExpanded] = useState(false);
  const [activeEditorTab, setActiveEditorTab] = useState<EditorTab>("header");
  const [zoom, setZoom] = useState<number>(85);
  const [copied, setCopied] = useState(false);
  const [newTagInput, setNewTagInput] = useState("");
  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const [canvasHeight, setCanvasHeight] = useState<number>(1123);

  useEffect(() => {
    const el = canvasBoxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => setCanvasHeight(Math.max(1123, el.scrollHeight || 1123));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [docState, docKind, selectedThemeId]);

  const { setColumnLayout } = useTemplateEngineStore();

  const handleSelectKind = (kind: UniversalDocKind) => {
    setDocKind(kind);
    router.replace(`/templates/studio?type=${kind}`, { scroll: false });
  };

  const handleSelectPreset = (preset: TemplatePresetItem) => {
    setSelectedPresetId(preset.id);
    setDocState(preset.doc);
    setDocTitle(preset.name);
    setSelectedThemeId(preset.themeId);
  };

  const handleExportPdf = async () => {
    const canvasEl = document.getElementById("hirevix-universal-doc-canvas");
    if (!canvasEl) {
      window.print();
      return;
    }
    const cleanTitle = (docTitle || "Hirevix_Document")
      .replace(/[^a-zA-Z0-9_\-\s]/g, "")
      .trim()
      .replace(/\s+/g, "_");
    const showWatermark = useTemplateEngineStore.getState().showWatermark;
    try {
      await exportResumeSheetsToSelectablePdf(
        [canvasEl],
        `${cleanTitle || "Hirevix_Document"}.pdf`,
        { showWatermark }
      );
      toast.success("Document PDF exported!");
    } catch {
      window.print();
    }
  };

  const handleCopyPlaintext = () => {
    const text = [
      docState.title,
      docState.subtitle,
      "",
      docState.summary,
      "",
      ...docState.bodyParagraphs,
      "",
      ...docState.bullets.map((b) => `- ${b}`),
      ...(docState.portfolioItems || []).map((p) => `${p.title} (${p.roleOrOrg}): ${p.summary} ${p.outcome}`),
      ...(docState.referenceItems || []).map((r) => `${r.name} — ${r.role}, ${r.organization} (${r.contact})`),
      "",
      docState.closingNote,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddParagraph = () => {
    setDocState((prev) => ({
      ...prev,
      bodyParagraphs: [
        ...prev.bodyParagraphs,
        "Add measurable deliverables, domain expertise, and cross-functional impact tailored to the target opportunity.",
      ],
    }));
  };

  const handleAddBullet = () => {
    setDocState((prev) => ({
      ...prev,
      bullets: [
        ...prev.bullets,
        "Delivered quantified impact aligned with enterprise reliability and engineering excellence.",
      ],
    }));
  };

  const handleAddTag = () => {
    const trimmed = newTagInput.trim();
    if (!trimmed) return;
    setDocState((prev) => ({
      ...prev,
      tags: [...prev.tags, trimmed],
    }));
    setNewTagInput("");
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#F8F8FC] overflow-hidden print:h-auto print:w-auto print:overflow-visible print:block print:bg-[#FFFFFF] font-sans text-[#17143F]">
      {/* ── STUDIO HEADER (COMPACT 2-ROW, UNIFIED Hirevix. TOKENS) ── */}
      <header className="bg-[#FFFFFF] border-b border-[#E9E8F0] select-none z-30 shrink-0 print:hidden">
        {/* Row 1 */}
        <div className="h-10 px-4 sm:px-5 border-b border-[#F1F0F8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/dashboard"
              className="w-7 h-7 rounded-lg bg-[#F8F8FC] hover:bg-[#E8DFF0] border border-[#E9E8F0] flex items-center justify-center text-[#17143F] transition-colors shrink-0"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90 no-underline"
              title="Hirevix. Unified Studio"
            >
              <div className="w-6 h-6 rounded-md bg-[#5F4A8B] flex items-center justify-center text-white">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline text-xs font-bold tracking-tight text-[#17143F]">
                Hirevix.
              </span>
            </Link>

            <span className="w-px h-4 bg-[#E9E8F0] hidden sm:block" />

            {isEditingTitle ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsEditingTitle(false);
                }}
                className="flex items-center gap-1"
              >
                <input
                  type="text"
                  value={docTitle}
                  autoFocus
                  onBlur={() => setIsEditingTitle(false)}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="px-2 py-0.5 text-sm font-semibold text-[#17143F] border border-[#5F4A8B] rounded-md bg-[#FFFFFF] focus:outline-none max-w-[200px]"
                />
              </form>
            ) : (
              <div
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 cursor-pointer max-w-[160px] sm:max-w-[240px] py-0.5 px-2 rounded-lg hover:bg-[#F8F8FC] transition-colors shrink-0"
                title="Rename studio document"
              >
                <h1 className="text-sm font-semibold text-[#17143F] truncate whitespace-nowrap m-0">
                  {docTitle}
                </h1>
                <Edit2 className="w-3 h-3 text-[#73738A] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyPlaintext}
              className="h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F8F8FC] text-[#17143F] border border-[#E9E8F0] text-xs font-semibold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#5F4A8B]" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>
            <button
              type="button"
              onClick={handleExportPdf}
              data-testid="unified-studio-export-pdf-btn"
              className="h-7 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#174C3C] hover:bg-[#113A2D] text-white text-xs font-semibold border-none transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>

        {/* Row 2: Action Ribbon */}
        <div className="hidden md:flex h-9 px-4 sm:px-5 items-center justify-between gap-3 bg-[#F8F8FC]">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="unified-studio-toggle-left"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsLeftOpen((prev) => !prev);
              }}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                isLeftOpen && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E8DFF0]"
                  : "bg-[#FFFFFF] hover:bg-[#F8F8FC] text-[#17143F] border-[#E9E8F0]"
              }`}
            >
              <PanelLeft className="w-3.5 h-3.5" />
              <span>Edit Content</span>
            </button>
          </div>

          {/* Center Template Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {KIND_TABS.map((kt) => {
              const Icon = kt.icon;
              const isAct = docKind === kt.id;
              return (
                <button
                  key={kt.id}
                  type="button"
                  data-testid={`unified-kind-tab-${kt.id}`}
                  onClick={() => handleSelectKind(kt.id)}
                  className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border whitespace-nowrap ${
                    isAct
                      ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E8DFF0] font-semibold"
                      : "bg-[#FFFFFF] hover:bg-[#F8F8FC] text-[#17143F] border-[#E9E8F0] font-medium"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{kt.label}</span>
                </button>
              );
            })}

            <span className="w-px h-4 bg-[#E9E8F0] mx-0.5" />

            <button
              type="button"
              data-testid="unified-studio-templates-btn"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsRightOpen(true);
                setRightTab("templates");
              }}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "templates" && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E8DFF0] font-semibold"
                  : "bg-[#FFFFFF] hover:bg-[#F8F8FC] text-[#17143F] border-[#E9E8F0] font-medium"
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Templates</span>
            </button>

            <button
              type="button"
              data-testid="unified-studio-design-btn"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsRightOpen(true);
                setRightTab("design");
              }}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "design" && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E8DFF0] font-semibold"
                  : "bg-[#FFFFFF] hover:bg-[#F8F8FC] text-[#17143F] border-[#E9E8F0] font-medium"
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Design &amp; Font</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E9E8F0] text-[10px] font-semibold text-[#73738A]">
              A4 • 210×297mm
            </span>
          </div>
        </div>
      </header>

      {/* ── MAIN 3-ZONE STUDIO BODY ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative print:block print:overflow-visible">
        {/* 1. LEFT SIDEBAR (DARK ICON STUDIO INSPECTOR) */}
        {isLeftOpen && !isFocusExpanded && (
          <aside
            data-testid="unified-left-sidebar"
            data-lenis-prevent="true"
            className="w-[310px] xl:w-[340px] shrink-0 border-r border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#E6E1EC] flex items-center justify-between bg-gradient-to-r from-[#FAF8FF] to-[#FFFFFF] shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <h2 className="text-[12px] font-extrabold text-[#28252D] tracking-tight leading-none">
                    Document Editor
                  </h2>
                  <p className="text-[10px] text-[#7E778B] font-medium mt-0.5 leading-none">
                    All sections auto-sync to A4 preview
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLeftOpen(false)}
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
                title="Hide Editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontal Sliding Tabs */}
            <div className="px-2 py-2 border-b border-[#E6E1EC] flex items-center gap-1 bg-[#FFFFFF] shrink-0">
              <button
                type="button"
                onClick={() => tabsScrollRef.current?.scrollBy({ left: -140, behavior: "smooth" })}
                className="w-6 h-7 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] hover:bg-[#F7F5F2] shrink-0 cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <div
                ref={tabsScrollRef}
                className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth"
              >
                {EDITOR_TABS.map((t) => {
                  const Icon = t.icon;
                  const active = activeEditorTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveEditorTab(t.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold shrink-0 cursor-pointer border transition-all whitespace-nowrap ${
                        active
                          ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                          : "bg-[#FFFFFF] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-white" : "text-[#28252D]"}`} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => tabsScrollRef.current?.scrollBy({ left: 140, behavior: "smooth" })}
                className="w-6 h-7 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] hover:bg-[#F7F5F2] shrink-0 cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Active Section Inputs */}
            <div data-lenis-prevent="true" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3.5 select-text">
              {activeEditorTab === "header" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Document Title</label>
                    <input
                      type="text"
                      value={docState.title}
                      onChange={(e) => setDocState({ ...docState, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Subtitle / Subject</label>
                    <input
                      type="text"
                      value={docState.subtitle}
                      onChange={(e) => setDocState({ ...docState, subtitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Author / Organization</label>
                    <input
                      type="text"
                      value={docState.authorOrOrg}
                      onChange={(e) => setDocState({ ...docState, authorOrOrg: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Metadata Line 1</label>
                    <input
                      type="text"
                      value={docState.metaLine1}
                      onChange={(e) => setDocState({ ...docState, metaLine1: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Metadata Line 2</label>
                    <input
                      type="text"
                      value={docState.metaLine2}
                      onChange={(e) => setDocState({ ...docState, metaLine2: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                </div>
              )}

              {activeEditorTab === "summary" && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-[#28252D] block">Overview / Value Proposition</label>
                  <textarea
                    rows={7}
                    value={docState.summary}
                    onChange={(e) => setDocState({ ...docState, summary: e.target.value })}
                    className="w-full p-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                  />
                </div>
              )}

              {activeEditorTab === "body" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#28252D]">Body Paragraphs</span>
                    <button
                      type="button"
                      onClick={handleAddParagraph}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC] text-[11px] font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Add
                    </button>
                  </div>
                  {docState.bodyParagraphs.map((para, idx) => (
                    <div key={idx} className="space-y-1 p-2.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF]">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#7E778B]">Paragraph {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDocState((prev) => ({
                              ...prev,
                              bodyParagraphs: prev.bodyParagraphs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[#7E778B] hover:text-[#B74747] cursor-pointer border-none bg-transparent p-0.5"
                          aria-label="Remove paragraph"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        value={para}
                        onChange={(e) => {
                          const next = [...docState.bodyParagraphs];
                          next[idx] = e.target.value;
                          setDocState({ ...docState, bodyParagraphs: next });
                        }}
                        className="w-full p-2 text-xs rounded border border-[#E6E1EC] bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeEditorTab === "bullets" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#28252D]">Key Highlights &amp; Criteria</span>
                    <button
                      type="button"
                      onClick={handleAddBullet}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC] text-[11px] font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Add Bullet
                    </button>
                  </div>
                  {docState.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <textarea
                        rows={2}
                        value={b}
                        onChange={(e) => {
                          const next = [...docState.bullets];
                          next[idx] = e.target.value;
                          setDocState({ ...docState, bullets: next });
                        }}
                        className="flex-1 p-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#174C3C] outline-none leading-relaxed resize-y"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDocState((prev) => ({
                            ...prev,
                            bullets: prev.bullets.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-1.5 text-[#7E778B] hover:text-[#B74747] cursor-pointer border-none bg-transparent"
                        aria-label="Remove bullet"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  {docState.portfolioItems && docState.portfolioItems.length > 0 && (
                    <div className="pt-3 border-t border-[#E6E1EC] space-y-2.5">
                      <div className="text-[11px] font-bold text-[#174C3C] uppercase tracking-wide">
                        Portfolio Case Studies ({docState.portfolioItems.length})
                      </div>
                      {docState.portfolioItems.map((entry, pIdx) => (
                        <div key={pIdx} className="p-2.5 rounded-lg border border-[#E6E1EC] bg-[#FAF9F6] space-y-1.5">
                          <input
                            type="text"
                            value={entry.title}
                            onChange={(e) => {
                              const next = [...(docState.portfolioItems || [])];
                              next[pIdx] = { ...next[pIdx], title: e.target.value };
                              setDocState({ ...docState, portfolioItems: next });
                            }}
                            className="w-full px-2 py-1 text-xs font-bold rounded border border-[#E6E1EC] bg-white"
                          />
                          <textarea
                            rows={2}
                            value={entry.summary}
                            onChange={(e) => {
                              const next = [...(docState.portfolioItems || [])];
                              next[pIdx] = { ...next[pIdx], summary: e.target.value };
                              setDocState({ ...docState, portfolioItems: next });
                            }}
                            className="w-full p-2 text-xs rounded border border-[#E6E1EC] bg-white"
                          />
                          <input
                            type="text"
                            value={entry.outcome}
                            onChange={(e) => {
                              const next = [...(docState.portfolioItems || [])];
                              next[pIdx] = { ...next[pIdx], outcome: e.target.value };
                              setDocState({ ...docState, portfolioItems: next });
                            }}
                            placeholder="Verified outcome..."
                            className="w-full px-2 py-1 text-xs rounded border border-[#E6E1EC] bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {docState.referenceItems && docState.referenceItems.length > 0 && (
                    <div className="pt-3 border-t border-[#E6E1EC] space-y-2.5">
                      <div className="text-[11px] font-bold text-[#174C3C] uppercase tracking-wide">
                        Verified Referees ({docState.referenceItems.length})
                      </div>
                      {docState.referenceItems.map((refItem, rIdx) => (
                        <div key={rIdx} className="p-2.5 rounded-lg border border-[#E6E1EC] bg-[#FAF9F6] space-y-1.5">
                          <input
                            type="text"
                            value={refItem.name}
                            onChange={(e) => {
                              const next = [...(docState.referenceItems || [])];
                              next[rIdx] = { ...next[rIdx], name: e.target.value };
                              setDocState({ ...docState, referenceItems: next });
                            }}
                            className="w-full px-2 py-1 text-xs font-bold rounded border border-[#E6E1EC] bg-white"
                          />
                          <input
                            type="text"
                            value={refItem.role}
                            onChange={(e) => {
                              const next = [...(docState.referenceItems || [])];
                              next[rIdx] = { ...next[rIdx], role: e.target.value };
                              setDocState({ ...docState, referenceItems: next });
                            }}
                            className="w-full px-2 py-1 text-xs rounded border border-[#E6E1EC] bg-white"
                          />
                          <input
                            type="text"
                            value={refItem.contact}
                            onChange={(e) => {
                              const next = [...(docState.referenceItems || [])];
                              next[rIdx] = { ...next[rIdx], contact: e.target.value };
                              setDocState({ ...docState, referenceItems: next });
                            }}
                            className="w-full px-2 py-1 text-xs rounded border border-[#E6E1EC] bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeEditorTab === "tags" && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-[#28252D] block">Keywords &amp; Competencies</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                      placeholder="Add keyword..."
                      className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-bold border-none cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {docState.tags.map((tg, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-semibold text-[#28252D]"
                      >
                        <span>{tg}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDocState((prev) => ({
                              ...prev,
                              tags: prev.tags.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[#7E778B] hover:text-[#B74747] border-none bg-transparent cursor-pointer p-0"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeEditorTab === "closing" && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-[#28252D] block">Closing Note &amp; Attribution</label>
                  <textarea
                    rows={4}
                    value={docState.closingNote}
                    onChange={(e) => setDocState({ ...docState, closingNote: e.target.value })}
                    className="w-full p-3 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed"
                  />
                </div>
              )}
            </div>
          </aside>
        )}

        {/* 2. CENTER PERMANENT A4 CANVAS (EMPTY DOTTED STUDIO BACKDROP) */}
        <main
          data-testid="unified-canvas-backdrop"
          style={{
            backgroundColor: "#F7F5F2",
            backgroundImage: "radial-gradient(#CBD5E1 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
          className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden relative print:block print:overflow-visible print:bg-[#FFFFFF] print:[background-image:none]"
        >
          {/* Canvas Toolbar */}
          <div className="h-10 px-4 border-b border-[#E6E1EC] bg-[#FFFFFF]/80 backdrop-blur-xs flex items-center justify-between gap-2 shrink-0 select-none print:hidden">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#575163]">
              <span className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC] font-bold uppercase text-[10px]">
                {docKind.replace("-", " ")}
              </span>
              <span className="hidden sm:inline">Live A4 Sheet • Permanent 794×1123px</span>
            </div>

            <div className="flex items-center gap-1 bg-[#FFFFFF] px-1.5 py-0.5 rounded-lg border border-[#E6E1EC]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(50, z - 10))}
                className="p-1 text-[#7E778B] hover:text-[#28252D] border-none bg-transparent cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span className="text-[10px] font-bold text-[#28252D] min-w-[34px] text-center">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(130, z + 10))}
                className="p-1 text-[#7E778B] hover:text-[#28252D] border-none bg-transparent cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <span className="w-px h-3 bg-[#E8DFF0] mx-0.5" />
              <button
                type="button"
                onClick={() => setZoom(85)}
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border-none cursor-pointer ${
                  zoom === 85 ? "bg-[#5F4A8B] text-white" : "text-[#7E778B] bg-transparent hover:bg-[#FFFFFF]"
                }`}
              >
                Fit
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border-none cursor-pointer ${
                  zoom === 100 ? "bg-[#5F4A8B] text-white" : "text-[#7E778B] bg-transparent hover:bg-[#FFFFFF]"
                }`}
              >
                100%
              </button>
            </div>
          </div>

          {/* Scrollable Center Viewport */}
          <div
            data-testid="unified-center-scroll"
            data-lenis-prevent="true"
            className="flex-1 min-h-0 overflow-auto overscroll-contain p-6 sm:p-10 pb-16 print:p-0 print:overflow-visible"
          >
            <div
              className="relative mx-auto shrink-0 mb-8 print:w-full print:min-h-0 print:mb-0"
              style={{
                width: `${794 * (zoom / 100)}px`,
                minHeight: `${canvasHeight * (zoom / 100)}px`,
              }}
            >
              <div
                ref={canvasBoxRef}
                id="hirevix-resume-print-canvas"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: "top left",
                  width: "794px",
                }}
                className="relative print:transform-none print:w-full"
              >
                {/* Floating Side Strip */}
                <div
                  data-html2pdf-ignore="true"
                  className="hidden sm:flex flex-col gap-1.5 absolute -right-12 top-2 bg-[#FFFFFF] p-1 rounded-xl shadow-sm border border-[#E6E1EC] z-20 print:hidden select-none"
                >
                  <button
                    type="button"
                    onClick={() => setIsFocusExpanded((prev) => !prev)}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] flex items-center justify-center border-none cursor-pointer"
                    title={isFocusExpanded ? "Show sidebars" : "Focus preview"}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] flex items-center justify-center border-none cursor-pointer"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyPlaintext}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] flex items-center justify-center border-none cursor-pointer"
                    title="Copy document text"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setColumnLayout("two-col-left");
                      setIsRightOpen(true);
                      setRightTab("design");
                    }}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#2563EB] flex items-center justify-center border-none cursor-pointer"
                    title="Customize Layout & Style"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                  <div className="w-6 h-px bg-[#E8DFF0] mx-auto my-0.5" />
                  <div className="w-8 h-7 rounded-md bg-[#FFFFFF] text-[#575163] font-bold text-[10px] flex items-center justify-center">
                    1/1
                  </div>
                </div>

                <UniversalTemplateDocRenderer
                  doc={docState}
                  themeId={selectedThemeId}
                  syncWithDesignStore
                />
              </div>
            </div>
          </div>
        </main>

        {/* 3. RIGHT SIDEBAR (DESIGN & TEMPLATE MINIATURES) */}
        {isRightOpen && !isFocusExpanded && (
          <aside
            data-testid="unified-right-sidebar"
            data-lenis-prevent="true"
            className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            <div className="h-11 px-2.5 border-b border-[#E6E1EC] flex items-center justify-between gap-1.5 shrink-0 bg-[#FFFFFF]">
              <div className="flex-1 inline-flex items-center bg-[#F7F5F2] p-0.5 rounded-lg border border-[#E6E1EC]">
                <button
                  type="button"
                  data-testid="unified-right-design-tab"
                  onClick={() => setRightTab("design")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "design"
                      ? "bg-[#FFFFFF] text-[#28252D] font-bold shadow-2xs"
                      : "bg-transparent text-[#7E778B] hover:text-[#28252D] font-medium"
                  }`}
                >
                  <Sliders className={`w-3.5 h-3.5 ${rightTab === "design" ? "text-[#2563EB]" : "text-[#7E778B]"}`} />
                  <span>Design</span>
                </button>
                <button
                  type="button"
                  data-testid="unified-right-templates-tab"
                  onClick={() => setRightTab("templates")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "templates"
                      ? "bg-[#FFFFFF] text-[#28252D] font-bold shadow-2xs"
                      : "bg-transparent text-[#7E778B] hover:text-[#28252D] font-medium"
                  }`}
                >
                  <LayoutTemplate className={`w-3.5 h-3.5 ${rightTab === "templates" ? "text-[#2563EB]" : "text-[#7E778B]"}`} />
                  <span>Templates ({activePresets.length})</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsRightOpen(false)}
                className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
                aria-label="Hide right panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {rightTab === "design" ? (
              <DesignPanel embedded />
            ) : (
              <div data-lenis-prevent="true" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3">
                <div className="grid grid-cols-2 gap-2.5 pb-4">
                  {activePresets.map((preset) => {
                    const isSel = selectedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className="group text-left cursor-pointer flex flex-col bg-transparent border-none p-0 focus:outline-none"
                      >
                        <div
                          className={`w-full aspect-[794/1123] overflow-hidden rounded-lg border bg-[#FFFFFF] flex items-start justify-center transition-all ${
                            isSel
                              ? "border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20 shadow-xs"
                              : "border-[#E6E1EC] group-hover:border-[#5F4A8B]/50"
                          }`}
                        >
                          <UniversalTemplateDocRenderer
                            doc={preset.doc}
                            themeId={preset.themeId}
                            isThumbnail
                            scale={0.16}
                            syncWithDesignStore={false}
                          />
                        </div>
                        <p className={`mt-1.5 text-[10.5px] truncate m-0 ${isSel ? "font-bold text-[#5F4A8B]" : "font-semibold text-[#575163]"}`}>
                          {preset.name}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
