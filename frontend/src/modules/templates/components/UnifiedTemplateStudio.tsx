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
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";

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
  "candidate.email": "arjun.sharma@hyrevix.io",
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
    closingNote: `Department hiring rubric verified via Hyrevix Talent Standards (${jd.level}).`,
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

const KIND_TABS: { id: UniversalDocKind; label: string; icon: React.ComponentType<any> }[] = [
  { id: "job-description", label: "Job Specs", icon: Briefcase },
  { id: "job-application", label: "Outreach & Apps", icon: Mail },
  { id: "professional-branding", label: "Branding", icon: Award },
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
    "job-description",
    "job-application",
    "professional-branding",
    "professional-summary",
  ];
  const initialKind: UniversalDocKind =
    initialKindParam && validKinds.includes(initialKindParam)
      ? initialKindParam
      : "job-description";

  const [docKind, setDocKind] = useState<UniversalDocKind>(initialKind);
  const [selectedThemeId, setSelectedThemeId] = useState<string>("indigo");

  const presetsByKind: Record<UniversalDocKind, TemplatePresetItem[]> = useMemo(
    () => ({
      "job-description": JOB_DESCRIPTIONS_REGISTRY.map((jd, i) => ({
        id: jd.id,
        name: jd.title,
        badge: jd.level,
        themeId: ["indigo", "obsidian", "emerald", "cerulean"][i % 4],
        doc: jdToDoc(jd),
      })),
      "job-application": JOB_APPLICATIONS_REGISTRY.map((sc) => ({
        id: sc.id,
        name: sc.name,
        badge: sc.subcategoryLabel,
        themeId: sc.defaultTheme || "indigo",
        doc: scriptToDoc(sc),
      })),
      "professional-branding": PERSONAL_BRANDING_REGISTRY.map((pb) => ({
        id: pb.id,
        name: pb.name,
        badge: pb.subcategoryLabel,
        themeId: pb.defaultTheme || "violet",
        doc: brandingToDoc(pb, "professional-branding"),
      })),
      "professional-summary": PROFESSIONAL_SUMMARIES_REGISTRY.map((ps) => ({
        id: ps.id,
        name: ps.name,
        badge: ps.subcategoryLabel,
        themeId: ps.defaultTheme || "indigo",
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
    <div className="h-screen w-screen flex flex-col bg-[#F1F5F9] overflow-hidden print:h-auto print:w-auto print:overflow-visible print:block print:bg-white font-sans text-[#0F172A]">
      {/* ── STUDIO HEADER (2 ROWS, MATCHING RESUME STUDIO 1:1) ── */}
      <header className="bg-white border-b border-[#E2E8F0] select-none z-30 shrink-0 print:hidden">
        {/* Row 1 */}
        <div className="h-12 px-4 sm:px-5 border-b border-[#F1F5F9] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/dashboard"
              className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:text-[#0F172A] transition-colors shrink-0"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90"
              title="Hyrevix Unified Studio"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#6941F5] flex items-center justify-center text-white shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 fill-white/20" />
              </div>
              <span className="hidden sm:inline text-xs font-extrabold tracking-tight text-[#0F172A]">
                HYREVIX
              </span>
            </Link>

            <span className="w-px h-4 bg-[#E2E8F0] hidden sm:block" />

            {/* Studio Switcher */}
            <div className="hidden md:flex items-center gap-0.5 p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0]">
              <Link
                href="/resume/builder"
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] whitespace-nowrap transition-colors"
              >
                Resume
              </Link>
              <Link
                href="/cover-letter"
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] whitespace-nowrap transition-colors"
              >
                Cover Letter
              </Link>
              <Link
                href="/templates/studio"
                className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white text-[#6941F5] shadow-2xs whitespace-nowrap"
              >
                All Templates
              </Link>
            </div>

            <span className="w-px h-4 bg-[#E2E8F0] hidden lg:block" />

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
                  className="px-2 py-0.5 text-xs font-bold text-[#0F172A] border border-[#6941F5] rounded-md bg-white focus:outline-none max-w-[200px]"
                />
              </form>
            ) : (
              <div
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 cursor-pointer max-w-[160px] sm:max-w-[240px] py-1 px-2 rounded-lg hover:bg-[#F8FAFC] transition-colors shrink-0"
                title="Rename studio document"
              >
                <h1 className="text-[13px] font-bold text-[#0F172A] truncate whitespace-nowrap">
                  {docTitle}
                </h1>
                <Edit2 className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyPlaintext}
              className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0] text-xs font-semibold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#6941F5]" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              data-testid="unified-studio-export-pdf-btn"
              className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold border-none transition-all cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Row 2: Action Ribbon */}
        <div className="hidden md:flex h-11 px-4 sm:px-5 items-center justify-between gap-3 bg-[#FCFCFD]">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="unified-studio-toggle-left"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsLeftOpen((prev) => !prev);
              }}
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                isLeftOpen && !isFocusExpanded
                  ? "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]"
                  : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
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
                  className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border whitespace-nowrap ${
                    isAct
                      ? "bg-[#FAF8FF] text-[#6941F5] border-[#DDD6FE] font-bold"
                      : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] font-medium"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{kt.label}</span>
                </button>
              );
            })}

            <span className="w-px h-4 bg-[#E2E8F0] mx-0.5" />

            <button
              type="button"
              data-testid="unified-studio-templates-btn"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsRightOpen(true);
                setRightTab("templates");
              }}
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "templates" && !isFocusExpanded
                  ? "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE] font-bold"
                  : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] font-medium"
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-[#2563EB]" />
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
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "design" && !isFocusExpanded
                  ? "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE] font-bold"
                  : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] font-medium"
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Design &amp; Font</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white border border-[#E2E8F0] text-[10px] font-bold text-[#2563EB]">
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
            className="w-[310px] xl:w-[340px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#F1F5F9] flex items-center justify-between bg-gradient-to-r from-[#FAF8FF] to-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <h2 className="text-[12px] font-extrabold text-[#0F172A] tracking-tight leading-none">
                    Document Editor
                  </h2>
                  <p className="text-[10px] text-[#64748B] font-medium mt-0.5 leading-none">
                    All sections auto-sync to A4 preview
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLeftOpen(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer border-none bg-transparent"
                title="Hide Editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Horizontal Sliding Tabs */}
            <div className="px-2 py-2 border-b border-[#E2E8F0] flex items-center gap-1 bg-[#F8FAFC] shrink-0">
              <button
                type="button"
                onClick={() => tabsScrollRef.current?.scrollBy({ left: -140, behavior: "smooth" })}
                className="w-6 h-7 rounded-md bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0F172A] hover:bg-[#F1F5F9] shrink-0 cursor-pointer"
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
                          ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                          : "bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#6941F5]/40"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-white" : "text-[#0F172A]"}`} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => tabsScrollRef.current?.scrollBy({ left: 140, behavior: "smooth" })}
                className="w-6 h-7 rounded-md bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0F172A] hover:bg-[#F1F5F9] shrink-0 cursor-pointer"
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
                    <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Document Title</label>
                    <input
                      type="text"
                      value={docState.title}
                      onChange={(e) => setDocState({ ...docState, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Subtitle / Subject</label>
                    <input
                      type="text"
                      value={docState.subtitle}
                      onChange={(e) => setDocState({ ...docState, subtitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Author / Organization</label>
                    <input
                      type="text"
                      value={docState.authorOrOrg}
                      onChange={(e) => setDocState({ ...docState, authorOrOrg: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Metadata Line 1</label>
                    <input
                      type="text"
                      value={docState.metaLine1}
                      onChange={(e) => setDocState({ ...docState, metaLine1: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A] block mb-1">Metadata Line 2</label>
                    <input
                      type="text"
                      value={docState.metaLine2}
                      onChange={(e) => setDocState({ ...docState, metaLine2: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                  </div>
                </div>
              )}

              {activeEditorTab === "summary" && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-[#0F172A] block">Overview / Value Proposition</label>
                  <textarea
                    rows={7}
                    value={docState.summary}
                    onChange={(e) => setDocState({ ...docState, summary: e.target.value })}
                    className="w-full p-3 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none leading-relaxed resize-y"
                  />
                </div>
              )}

              {activeEditorTab === "body" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#0F172A]">Body Paragraphs</span>
                    <button
                      type="button"
                      onClick={handleAddParagraph}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FAF8FF] text-[#6941F5] border border-[#DDD6FE] text-[11px] font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Add
                    </button>
                  </div>
                  {docState.bodyParagraphs.map((para, idx) => (
                    <div key={idx} className="space-y-1 p-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#64748B]">Paragraph {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDocState((prev) => ({
                              ...prev,
                              bodyParagraphs: prev.bodyParagraphs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[#64748B] hover:text-red-600 cursor-pointer border-none bg-transparent p-0.5"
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
                        className="w-full p-2 text-xs rounded border border-[#E2E8F0] bg-white focus:border-[#6941F5] outline-none leading-relaxed resize-y"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeEditorTab === "bullets" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#0F172A]">Key Highlights &amp; Criteria</span>
                    <button
                      type="button"
                      onClick={handleAddBullet}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FAF8FF] text-[#6941F5] border border-[#DDD6FE] text-[11px] font-bold cursor-pointer"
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
                        className="flex-1 p-2 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none leading-relaxed resize-y"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDocState((prev) => ({
                            ...prev,
                            bullets: prev.bullets.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-1.5 text-[#64748B] hover:text-red-600 cursor-pointer border-none bg-transparent"
                        aria-label="Remove bullet"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeEditorTab === "tags" && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-[#0F172A] block">Keywords &amp; Competencies</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                      placeholder="Add keyword..."
                      className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-3 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-bold border-none cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {docState.tags.map((tg, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-semibold text-[#0F172A]"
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
                          className="text-[#64748B] hover:text-red-600 border-none bg-transparent cursor-pointer p-0"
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
                  <label className="text-[11px] font-bold text-[#0F172A] block">Closing Note &amp; Attribution</label>
                  <textarea
                    rows={4}
                    value={docState.closingNote}
                    onChange={(e) => setDocState({ ...docState, closingNote: e.target.value })}
                    className="w-full p-3 text-xs rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white focus:border-[#6941F5] outline-none leading-relaxed"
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
            backgroundColor: "#F8FAFC",
            backgroundImage: "radial-gradient(#CBD5E1 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
          className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden relative print:block print:overflow-visible print:bg-white print:[background-image:none]"
        >
          {/* Canvas Toolbar */}
          <div className="h-10 px-4 border-b border-[#E2E8F0] bg-white/80 backdrop-blur-xs flex items-center justify-between gap-2 shrink-0 select-none print:hidden">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#475569]">
              <span className="px-2 py-0.5 rounded bg-[#FAF8FF] text-[#6941F5] border border-[#DDD6FE] font-bold uppercase text-[10px]">
                {docKind.replace("-", " ")}
              </span>
              <span className="hidden sm:inline">Live A4 Sheet • Permanent 794×1123px</span>
            </div>

            <div className="flex items-center gap-1 bg-[#F8FAFC] px-1.5 py-0.5 rounded-lg border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(50, z - 10))}
                className="p-1 text-[#64748B] hover:text-[#0F172A] border-none bg-transparent cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span className="text-[10px] font-bold text-[#0F172A] min-w-[34px] text-center">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(130, z + 10))}
                className="p-1 text-[#64748B] hover:text-[#0F172A] border-none bg-transparent cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <span className="w-px h-3 bg-[#E2E8F0] mx-0.5" />
              <button
                type="button"
                onClick={() => setZoom(85)}
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border-none cursor-pointer ${
                  zoom === 85 ? "bg-[#2563EB] text-white" : "text-[#64748B] bg-transparent hover:bg-white"
                }`}
              >
                Fit
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border-none cursor-pointer ${
                  zoom === 100 ? "bg-[#2563EB] text-white" : "text-[#64748B] bg-transparent hover:bg-white"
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
                  className="hidden sm:flex flex-col gap-1.5 absolute -right-12 top-2 bg-white p-1 rounded-xl shadow-sm border border-[#E2E8F0] z-20 print:hidden select-none"
                >
                  <button
                    type="button"
                    onClick={() => setIsFocusExpanded((prev) => !prev)}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center border-none cursor-pointer"
                    title={isFocusExpanded ? "Show sidebars" : "Focus preview"}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#FAF8FF] text-[#0F172A] hover:text-[#6941F5] flex items-center justify-center border-none cursor-pointer"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyPlaintext}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#FAF8FF] text-[#0F172A] hover:text-[#6941F5] flex items-center justify-center border-none cursor-pointer"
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
                    className="w-8 h-8 rounded-lg bg-white hover:bg-[#FAF8FF] text-[#2563EB] flex items-center justify-center border-none cursor-pointer"
                    title="Customize Layout & Style"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                  <div className="w-6 h-px bg-[#E2E8F0] mx-auto my-0.5" />
                  <div className="w-8 h-7 rounded-md bg-[#F8FAFC] text-[#475569] font-bold text-[10px] flex items-center justify-center">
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
            className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            <div className="h-11 px-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-1.5 shrink-0 bg-white">
              <div className="flex-1 inline-flex items-center bg-[#F1F5F9] p-0.5 rounded-lg border border-[#E2E8F0]">
                <button
                  type="button"
                  data-testid="unified-right-design-tab"
                  onClick={() => setRightTab("design")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "design"
                      ? "bg-white text-[#0F172A] font-bold shadow-2xs"
                      : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
                  }`}
                >
                  <Sliders className={`w-3.5 h-3.5 ${rightTab === "design" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
                  <span>Design</span>
                </button>
                <button
                  type="button"
                  data-testid="unified-right-templates-tab"
                  onClick={() => setRightTab("templates")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "templates"
                      ? "bg-white text-[#0F172A] font-bold shadow-2xs"
                      : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
                  }`}
                >
                  <LayoutTemplate className={`w-3.5 h-3.5 ${rightTab === "templates" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
                  <span>Templates ({activePresets.length})</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsRightOpen(false)}
                className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer border-none bg-transparent"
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
                          className={`w-full aspect-[794/1123] overflow-hidden rounded-lg border bg-white flex items-start justify-center transition-all ${
                            isSel
                              ? "border-[#6941F5] ring-2 ring-[#6941F5]/20 shadow-xs"
                              : "border-[#E2E8F0] group-hover:border-[#6941F5]/50"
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
                        <p className={`mt-1.5 text-[10.5px] truncate m-0 ${isSel ? "font-bold text-[#6941F5]" : "font-semibold text-[#1E293B]"}`}>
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
