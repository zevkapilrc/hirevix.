"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
  User,
  Building2,
  Briefcase,
  Target,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  MessageSquareQuote,
} from "lucide-react";
import { DesignPanel } from "@/src/modules/builder/components/DesignPanel";
import {
  CoverLetterTemplateRenderer,
  CoverLetterData,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import { useResume } from "@/src/context/ResumeContext";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";
import { exportResumeSheetsToSelectablePdf } from "@/src/modules/builder/utils/exportSelectablePdf";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import toast from "react-hot-toast";

type LetterSectionTab =
  | "target"
  | "sender"
  | "opening"
  | "body"
  | "highlights"
  | "closing"
  | "jobMatch";

type ToneType = "professional" | "executive" | "startup" | "academic";

interface ContextualSuggestion {
  key: "tighten_opening" | "quantify_body" | "tailor_jd" | "strong_close";
  field: keyof CoverLetterData;
  title: string;
  originalText: string;
  suggestedText: string;
  rationale: string;
}

const LETTER_SECTION_TABS: {
  id: LetterSectionTab;
  label: string;
  icon: React.ComponentType<any>;
}[] = [
  { id: "target", label: "Target", icon: Building2 },
  { id: "sender", label: "Sender", icon: User },
  { id: "opening", label: "Opening", icon: FileText },
  { id: "body", label: "Body", icon: MessageSquareQuote },
  { id: "highlights", label: "Highlights", icon: Briefcase },
  { id: "closing", label: "Closing", icon: CheckCircle2 },
  { id: "jobMatch", label: "Job Match", icon: Target },
];

export function CoverLetterShell() {
  const searchParams = useSearchParams();
  const { resumeData } = useResume();

  const initialTemplate = searchParams.get("template") || "cl-modern-executive";
  const matchedInitial =
    COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === initialTemplate) ||
    COVER_LETTER_TEMPLATES_REGISTRY[0];

  const [templateId, setTemplateId] = useState<string>(matchedInitial.id);
  const [themeId, setThemeId] = useState<string>(matchedInitial.defaultTheme || "burgundy");
  const [letterData, setLetterData] = useState<CoverLetterData>(DEFAULT_COVER_LETTER_DATA);
  const [docTitle, setDocTitle] = useState<string>(
    `Cover Letter — ${DEFAULT_COVER_LETTER_DATA.companyName}`
  );
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  // Sync candidate basic contact details from active resume context if present
  useEffect(() => {
    if (resumeData && (resumeData.name || resumeData.email || resumeData.phone)) {
      setLetterData((prev) => ({
        ...prev,
        senderName: resumeData.name || prev.senderName,
        senderEmail: resumeData.email || prev.senderEmail,
        senderPhone: resumeData.phone || prev.senderPhone,
        senderLinkedIn: resumeData.linkedin || prev.senderLinkedIn,
      }));
    }
  }, [resumeData]);

  // 3-Zone Studio state
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const [isRightOpen, setIsRightOpen] = useState(true);
  const [rightTab, setRightTab] = useState<"design" | "templates">("design");
  const [isFocusExpanded, setIsFocusExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<LetterSectionTab>("target");
  const [zoom, setZoom] = useState<number>(85);
  const [copied, setCopied] = useState(false);
  const [selectedTone, setSelectedTone] = useState<ToneType>("professional");
  const [jobDescriptionInput, setJobDescriptionInput] = useState("");
  const [activeSuggestion, setActiveSuggestion] = useState<ContextualSuggestion | null>(null);
  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const suggestionOverlayRef = useRef<HTMLDivElement>(null);
  const [canvasHeight, setCanvasHeight] = useState<number>(1123);

  useModalScrollLock(Boolean(activeSuggestion), () => setActiveSuggestion(null), suggestionOverlayRef);

  useEffect(() => {
    const el = canvasBoxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => setCanvasHeight(Math.max(1123, el.scrollHeight || 1123));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [letterData, templateId, themeId]);

  const wordCount = useMemo(() => {
    const joined = [
      letterData.opening,
      letterData.bodyParagraph1,
      letterData.bodyParagraph2,
      ...(letterData.bulletHighlights || []),
      letterData.closing,
    ]
      .join(" ")
      .trim();
    if (!joined) return 0;
    return joined.split(/\s+/).length;
  }, [letterData]);

  const handleSelectTemplate = (tplId: string) => {
    setTemplateId(tplId);
    const meta = COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === tplId);
    if (meta?.defaultTheme) {
      setThemeId(meta.defaultTheme);
    }
  };

  const handleCopyLetter = () => {
    const plain = [
      `${letterData.senderName} — ${letterData.senderTitle}`,
      `${letterData.senderEmail} | ${letterData.senderPhone} | ${letterData.senderLocation}`,
      "",
      letterData.date,
      `${letterData.recipientName}`,
      `${letterData.companyName}`,
      ...(letterData.subjectLine ? ["", `Subject: ${letterData.subjectLine}`] : []),
      "",
      letterData.salutation,
      "",
      letterData.opening,
      "",
      letterData.bodyParagraph1,
      "",
      letterData.bodyParagraph2,
      ...(letterData.bulletHighlights && letterData.bulletHighlights.length > 0
        ? ["", ...letterData.bulletHighlights.map((b) => `• ${b}`)]
        : []),
      "",
      letterData.closing,
      "",
      letterData.signOff,
      letterData.senderName,
    ].join("\n");
    navigator.clipboard.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = async () => {
    const canvasEl = document.getElementById("hirevix-cover-letter-canvas");
    if (!canvasEl) {
      window.print();
      return;
    }
    const cleanTitle = (docTitle || "Hirevix_Cover_Letter")
      .replace(/[^a-zA-Z0-9_\-\s]/g, "")
      .trim()
      .replace(/\s+/g, "_");
    const showWatermark = useTemplateEngineStore.getState().showWatermark;
    try {
      await exportResumeSheetsToSelectablePdf(
        [canvasEl],
        `${cleanTitle || "Hirevix_Cover_Letter"}.pdf`,
        { showWatermark }
      );
      toast.success("Cover letter PDF exported!");
    } catch {
      window.print();
    }
  };

  const handleAddBullet = () => {
    setLetterData((prev) => ({
      ...prev,
      bulletHighlights: [
        ...(prev.bulletHighlights || []),
        "Reduced P95 system latency by 35% through distributed caching and async queue workers.",
      ],
    }));
  };

  const handleUpdateBullet = (idx: number, value: string) => {
    setLetterData((prev) => {
      const next = [...(prev.bulletHighlights || [])];
      next[idx] = value;
      return { ...prev, bulletHighlights: next };
    });
  };

  const handleRemoveBullet = (idx: number) => {
    setLetterData((prev) => ({
      ...prev,
      bulletHighlights: (prev.bulletHighlights || []).filter((_, i) => i !== idx),
    }));
  };

  const handleOpenSuggestion = async (
    key: "tighten_opening" | "quantify_body" | "tailor_jd" | "strong_close"
  ) => {
    const fieldMap: Record<typeof key, keyof CoverLetterData> = {
      tighten_opening: "opening",
      quantify_body: "bodyParagraph1",
      tailor_jd: "bodyParagraph2",
      strong_close: "closing",
    };
    const titleMap: Record<typeof key, string> = {
      tighten_opening: "Refine Opening Hook (Grounded in Your Profile)",
      quantify_body: "Strengthen Core Achievement Paragraph",
      tailor_jd: "Align Paragraph with Target Role",
      strong_close: "Refine Closing Call to Action",
    };
    const field = fieldMap[key];
    const currentVal = String(letterData[field] || "");
    const evidence = [
      `Candidate: ${letterData.senderName}, ${letterData.senderTitle}`,
      resumeData?.summary ? `Summary: ${resumeData.summary}` : "",
      ...(resumeData?.experience || []).map((e) => `${e.role} at ${e.company}: ${e.bullets?.join(" ") || ""}`),
      ...(resumeData?.skills ? [`Skills: ${Array.isArray(resumeData.skills) ? resumeData.skills.join(", ") : ""}`] : []),
    ]
      .filter(Boolean)
      .join("\n");

    const loadingToast = toast.loading("Drafting grounded suggestion via Hirevix AI Core...");
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("ciq-jwt") || localStorage.getItem("token") || ""
          : "";
      const res = await fetch("/api/ai/draft-document", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          docType: "cover_letter",
          action: key,
          tone: selectedTone,
          candidateEvidence: evidence,
          targetContext: `Company: ${letterData.companyName}\nRole: ${letterData.recipientTitle}\nJD: ${jobDescriptionInput}`,
          currentText: currentVal,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success || !data?.draft) {
        toast.error(data?.error || "AI Core unavailable — edit fields directly on the left.", {
          id: loadingToast,
        });
        return;
      }
      toast.dismiss(loadingToast);
      setActiveSuggestion({
        key,
        field,
        title: titleMap[key],
        originalText: currentVal,
        suggestedText: data.draft,
        rationale: data.rationale || "Grounded strictly in your verified experience.",
      });
    } catch {
      toast.error("Could not reach Hirevix AI Core. You can edit directly at zero data loss.", {
        id: loadingToast,
      });
    }
  };

  const handleApplySuggestion = () => {
    if (!activeSuggestion) return;
    setLetterData((prev) => ({
      ...prev,
      [activeSuggestion.field]: activeSuggestion.suggestedText,
    }));
    setActiveSuggestion(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#F7F5F2] overflow-hidden print:h-auto print:w-auto print:overflow-visible print:block print:bg-[#FFFFFF] font-sans text-[#28252D]">
      {/* ── STUDIO HEADER (2 ROWS, IDENTICAL TO RESUME STUDIO) ── */}
      <header className="bg-[#FFFFFF] border-b border-[#E6E1EC] select-none z-30 shrink-0 print:hidden">
        {/* Row 1 */}
        <div className="h-12 px-4 sm:px-5 border-b border-[#E6E1EC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/dashboard"
              className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center text-[#575163] hover:text-[#28252D] transition-colors shrink-0"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90"
              title="Hirevix. Cover Letter Studio"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#5F4A8B] to-[#5F4A8B] flex items-center justify-center text-white shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 fill-white/20" />
              </div>
              <span className="hidden sm:inline text-xs font-extrabold tracking-tight text-[#28252D]">
                Hirevix.
              </span>
            </Link>

            <span className="w-px h-4 bg-[#E8DFF0] hidden sm:block" />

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
                  className="px-2 py-0.5 text-xs font-bold text-[#28252D] border border-[#5F4A8B] rounded-md bg-[#FFFFFF] focus:outline-none max-w-[200px]"
                />
              </form>
            ) : (
              <div
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 cursor-pointer max-w-[160px] sm:max-w-[240px] py-1 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors shrink-0"
                title="Rename cover letter"
              >
                <h1 className="text-[13px] font-bold text-[#28252D] truncate whitespace-nowrap">
                  {docTitle}
                </h1>
                <Edit2 className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[11px] font-bold text-[#287A55]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{wordCount} words • A4 Single-Page Fit</span>
            </span>

            <button
              type="button"
              onClick={handleCopyLetter}
              className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#5F4A8B]" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="hidden md:flex h-11 px-4 sm:px-5 items-center justify-between gap-3 bg-[#FCFCFD]">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="coverletter-toggle-left"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsLeftOpen((prev) => !prev);
              }}
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                isLeftOpen && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]"
                  : "bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]"
              }`}
            >
              <PanelLeft className="w-3.5 h-3.5" />
              <span>Edit Content</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <button
              type="button"
              onClick={() => handleOpenSuggestion("tighten_opening")}
              className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#FEF8D4] hover:bg-amber-100/80 text-[#5F4A8B] border border-amber-200/80 text-xs font-semibold transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Polish Letter</span>
            </button>

            <span className="w-px h-4 bg-[#E8DFF0] mx-0.5" />

            <button
              type="button"
              data-testid="coverletter-templates-btn"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsRightOpen(true);
                setRightTab("templates");
              }}
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "templates" && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC] font-bold"
                  : "bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] font-medium"
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Templates</span>
            </button>

            <button
              type="button"
              data-testid="coverletter-design-btn"
              onClick={() => {
                setIsFocusExpanded(false);
                setIsRightOpen(true);
                setRightTab("design");
              }}
              className={`h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
                isRightOpen && rightTab === "design" && !isFocusExpanded
                  ? "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC] font-bold"
                  : "bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] font-medium"
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Design &amp; Font</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-bold text-[#5F4A8B]">
              A4 • 210×297mm
            </span>
          </div>
        </div>
      </header>

      {/* ── MAIN 3-ZONE WORKSPACE ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative print:block print:overflow-visible">
        {/* 1. LEFT SIDEBAR: DARK-ICON COVER LETTER EDITOR */}
        {isLeftOpen && !isFocusExpanded && (
          <aside
            data-testid="coverletter-left-sidebar"
            data-lenis-prevent="true"
            className="w-[310px] xl:w-[340px] shrink-0 border-r border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            <div className="px-4 py-3 border-b border-[#E6E1EC] flex items-center justify-between bg-gradient-to-r from-[#FFFFFF] to-[#FFFFFF] shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <h2 className="text-[12px] font-extrabold text-[#28252D] tracking-tight leading-none">
                    Letter Editor
                  </h2>
                  <p className="text-[10px] text-[#7E778B] font-medium mt-0.5 leading-none">
                    Edit any section directly • Live A4 sync
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLeftOpen(false)}
                className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer border-none bg-transparent"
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
                data-testid="coverletter-section-slider"
                className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth"
              >
                {LETTER_SECTION_TABS.map((t) => {
                  const Icon = t.icon;
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id)}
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

            {/* Active Tab Form */}
            <div data-lenis-prevent="true" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3.5 select-text">
              {activeTab === "target" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Target Company</label>
                    <input
                      type="text"
                      value={letterData.companyName}
                      onChange={(e) => setLetterData({ ...letterData, companyName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Target Role Title</label>
                    <input
                      type="text"
                      value={letterData.recipientTitle}
                      onChange={(e) => setLetterData({ ...letterData, recipientTitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#174C3C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Subject Line</label>
                    <input
                      type="text"
                      data-testid="coverletter-subject-input"
                      value={letterData.subjectLine || ""}
                      onChange={(e) => setLetterData({ ...letterData, subjectLine: e.target.value })}
                      placeholder="e.g., Application for Senior Software Engineer"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#174C3C] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Recipient / Hiring Team</label>
                    <input
                      type="text"
                      value={letterData.recipientName}
                      onChange={(e) => setLetterData({ ...letterData, recipientName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Office / Location</label>
                    <input
                      type="text"
                      value={letterData.companyAddress}
                      onChange={(e) => setLetterData({ ...letterData, companyAddress: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Letter Date</label>
                    <input
                      type="text"
                      value={letterData.date}
                      onChange={(e) => setLetterData({ ...letterData, date: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === "sender" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={letterData.senderName}
                      onChange={(e) => setLetterData({ ...letterData, senderName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Professional Title</label>
                    <input
                      type="text"
                      value={letterData.senderTitle}
                      onChange={(e) => setLetterData({ ...letterData, senderTitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-[#28252D] block mb-1">Email</label>
                      <input
                        type="email"
                        value={letterData.senderEmail}
                        onChange={(e) => setLetterData({ ...letterData, senderEmail: e.target.value })}
                        className="w-full px-2.5 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#28252D] block mb-1">Phone</label>
                      <input
                        type="text"
                        value={letterData.senderPhone}
                        onChange={(e) => setLetterData({ ...letterData, senderPhone: e.target.value })}
                        className="w-full px-2.5 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Location</label>
                    <input
                      type="text"
                      value={letterData.senderLocation}
                      onChange={(e) => setLetterData({ ...letterData, senderLocation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === "opening" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Salutation</label>
                    <input
                      type="text"
                      value={letterData.salutation}
                      onChange={(e) => setLetterData({ ...letterData, salutation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#28252D]">Opening Hook</label>
                      <button
                        type="button"
                        onClick={() => handleOpenSuggestion("tighten_opening")}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline border-none bg-transparent cursor-pointer"
                      >
                        Improve Hook
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={letterData.opening}
                      onChange={(e) => setLetterData({ ...letterData, opening: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                    />
                  </div>
                </div>
              )}

              {activeTab === "body" && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#28252D]">Core Impact Paragraph</label>
                      <button
                        type="button"
                        onClick={() => handleOpenSuggestion("quantify_body")}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline border-none bg-transparent cursor-pointer"
                      >
                        Quantify Impact
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={letterData.bodyParagraph1}
                      onChange={(e) => setLetterData({ ...letterData, bodyParagraph1: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#28252D]">Role Fit &amp; Culture Paragraph</label>
                      <button
                        type="button"
                        onClick={() => handleOpenSuggestion("tailor_jd")}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline border-none bg-transparent cursor-pointer"
                      >
                        Align with JD
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      value={letterData.bodyParagraph2}
                      onChange={(e) => setLetterData({ ...letterData, bodyParagraph2: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                    />
                  </div>
                </div>
              )}

              {activeTab === "highlights" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#28252D]">Key Achievement Bullets</span>
                    <button
                      type="button"
                      onClick={handleAddBullet}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC] text-[11px] font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      Add Bullet
                    </button>
                  </div>
                  {(letterData.bulletHighlights || []).map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-1.5">
                      <textarea
                        rows={2}
                        value={bullet}
                        onChange={(e) => handleUpdateBullet(idx, e.target.value)}
                        className="flex-1 p-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveBullet(idx)}
                        className="p-1.5 text-[#7E778B] hover:text-[#B74747] cursor-pointer border-none bg-transparent"
                        aria-label="Remove bullet"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "closing" && (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-[#28252D]">Closing Call to Action</label>
                      <button
                        type="button"
                        onClick={() => handleOpenSuggestion("strong_close")}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline border-none bg-transparent cursor-pointer"
                      >
                        Strengthen Close
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={letterData.closing}
                      onChange={(e) => setLetterData({ ...letterData, closing: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">Sign-off</label>
                    <input
                      type="text"
                      value={letterData.signOff}
                      onChange={(e) => setLetterData({ ...letterData, signOff: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === "jobMatch" && (
                <div className="space-y-3.5">
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1.5">Desired Letter Tone</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: "professional", label: "Professional" },
                          { id: "executive", label: "Executive" },
                          { id: "startup", label: "High Growth" },
                          { id: "academic", label: "Academic" },
                        ] as { id: ToneType; label: string }[]
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTone(t.id)}
                          className={`py-1.5 px-2.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                            selectedTone === t.id
                              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                              : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#28252D] block mb-1">
                      Target Job Description (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={jobDescriptionInput}
                      onChange={(e) => setJobDescriptionInput(e.target.value)}
                      placeholder="Paste key responsibilities from the posting..."
                      className="w-full p-2.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:border-[#5F4A8B] outline-none leading-relaxed resize-y"
                    />
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        {/* 2. CENTER PERMANENT A4 CANVAS (EMPTY DOTTED STUDIO BACKDROP) */}
        <main
          data-testid="coverletter-canvas-backdrop"
          style={{
            backgroundColor: "#F7F5F2",
            backgroundImage: "radial-gradient(#CBD5E1 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
          className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden relative print:block print:overflow-visible print:bg-[#FFFFFF] print:[background-image:none]"
        >
          <div className="h-10 px-4 border-b border-[#E6E1EC] bg-[#FFFFFF]/80  flex items-center justify-between gap-2 shrink-0 select-none print:hidden">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#575163]">
              <span className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#5F4A8B] border border-[#E6E1EC] font-bold uppercase text-[10px]">
                Cover Letter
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
              <span className="text-[10px] font-bold text-[#28252D] min-w-[34px] text-center">
                {zoom}%
              </span>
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

          <div
            data-testid="coverletter-center-scroll"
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
                {/* Floating Side Action Strip */}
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
                    data-testid="coverletter-download-pdf-btn"
                    onClick={handleDownloadPDF}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] flex items-center justify-center border-none cursor-pointer"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLetter}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] flex items-center justify-center border-none cursor-pointer"
                    title="Copy Cover Letter"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenSuggestion("tighten_opening")}
                    className="w-8 h-8 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#5F4A8B] flex items-center justify-center border-none cursor-pointer"
                    title="Contextual AI Polish"
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                  <div className="w-6 h-px bg-[#E8DFF0] mx-auto my-0.5" />
                  <div className="w-8 h-7 rounded-md bg-[#FFFFFF] text-[#575163] font-bold text-[10px] flex items-center justify-center">
                    1/1
                  </div>
                </div>

                <CoverLetterTemplateRenderer
                  data={letterData}
                  templateId={templateId}
                  themeId={themeId}
                  syncWithDesignStore
                />
              </div>
            </div>
          </div>
        </main>

        {/* 3. RIGHT SIDEBAR: DESIGN & LIVE TEMPLATE MINIATURES */}
        {isRightOpen && !isFocusExpanded && (
          <aside
            data-testid="coverletter-right-sidebar"
            data-lenis-prevent="true"
            className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10 print:hidden"
          >
            <div className="h-11 px-2.5 border-b border-[#E6E1EC] flex items-center justify-between gap-1.5 shrink-0 bg-[#FFFFFF]">
              <div className="flex-1 inline-flex items-center bg-[#F7F5F2] p-0.5 rounded-lg border border-[#E6E1EC]">
                <button
                  type="button"
                  data-testid="coverletter-right-design-tab"
                  onClick={() => setRightTab("design")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "design"
                      ? "bg-[#FFFFFF] text-[#28252D] font-bold shadow-2xs"
                      : "bg-transparent text-[#7E778B] hover:text-[#28252D] font-medium"
                  }`}
                >
                  <Sliders className={`w-3.5 h-3.5 ${rightTab === "design" ? "text-[#5F4A8B]" : "text-[#7E778B]"}`} />
                  <span>Design</span>
                </button>
                <button
                  type="button"
                  data-testid="coverletter-right-templates-tab"
                  onClick={() => setRightTab("templates")}
                  className={`flex-1 h-7 inline-flex items-center justify-center gap-1.5 px-2 rounded-md text-[11px] transition-all cursor-pointer border-none whitespace-nowrap ${
                    rightTab === "templates"
                      ? "bg-[#FFFFFF] text-[#28252D] font-bold shadow-2xs"
                      : "bg-transparent text-[#7E778B] hover:text-[#28252D] font-medium"
                  }`}
                >
                  <LayoutTemplate className={`w-3.5 h-3.5 ${rightTab === "templates" ? "text-[#5F4A8B]" : "text-[#7E778B]"}`} />
                  <span>Templates ({COVER_LETTER_TEMPLATES_REGISTRY.length})</span>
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
                  {COVER_LETTER_TEMPLATES_REGISTRY.map((tpl) => {
                    const isSel = templateId === tpl.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleSelectTemplate(tpl.id)}
                        className="group text-left cursor-pointer flex flex-col bg-transparent border-none p-0 focus:outline-none"
                      >
                        <div
                          className={`relative w-full aspect-[794/1123] overflow-hidden rounded-lg border bg-[#FFFFFF] flex items-start justify-center transition-all ${
                            isSel
                              ? "border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20 shadow-xs"
                              : "border-[#E6E1EC] group-hover:border-[#5F4A8B]/50"
                          }`}
                        >
                          <CoverLetterTemplateRenderer
                            data={tpl.sampleLetter || DEFAULT_COVER_LETTER_DATA}
                            templateId={tpl.id}
                            themeId={tpl.defaultTheme || "burgundy"}
                            isThumbnail
                            scale={0.16}
                            syncWithDesignStore={false}
                          />
                        </div>
                        <p className={`mt-1.5 text-[10.5px] truncate m-0 ${isSel ? "font-bold text-[#5F4A8B]" : "font-semibold text-[#575163]"}`}>
                          {tpl.name}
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

      {/* ── CONTEXTUAL REVISION SUGGESTION MODAL ── */}
      {activeSuggestion && (
        <div
          ref={suggestionOverlayRef}
          role="dialog"
          aria-modal="true"
          data-lenis-prevent="true"
          className="fixed inset-0 z-[70] bg-[#000000]/60  flex items-center justify-center p-4 sm:p-6 overscroll-none"
          onClick={() => setActiveSuggestion(null)}
        >
          <div
            className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] max-w-xl w-full p-6 shadow-2xl space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] px-2 py-0.5 rounded-full border border-[#E6E1EC]">
                  Contextual Writing Suggestion
                </span>
                <h3 className="font-bold text-lg text-[#28252D] m-0 mt-1">
                  {activeSuggestion.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSuggestion(null)}
                className="w-8 h-8 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] flex items-center justify-center border border-[#E6E1EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#7E778B]">
                  CURRENT DRAFT TEXT
                </span>
                <p className="text-xs text-[#7E778B] leading-relaxed m-0 italic">
                  &ldquo;{activeSuggestion.originalText}&rdquo;
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#ECF5F0] border border-[#CBE3D6] space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#287A55] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>PROPOSED REFINEMENT</span>
                </span>
                <p className="text-xs text-[#28252D] font-medium leading-relaxed m-0">
                  {activeSuggestion.suggestedText}
                </p>
              </div>

              <p className="text-xs text-[#575163] leading-relaxed m-0">
                <strong className="text-[#28252D]">Rationale:</strong> {activeSuggestion.rationale}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setActiveSuggestion(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#575163] hover:bg-[#FFFFFF] border border-[#E6E1EC] cursor-pointer"
              >
                Keep Current
              </button>
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all cursor-pointer border-none inline-flex items-center gap-1.5"
              >
                <span>Apply to Letter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
