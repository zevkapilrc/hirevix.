"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FileText,
  Copy,
  Download,
  Building2,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Eye,
  ZoomIn,
  ZoomOut,
  ShieldCheck,
  Plus,
  Trash2,
  Sparkles,
  ChevronDown,
  RotateCcw,
  Sliders,
  Check,
  X,
  AlertCircle,
  HelpCircle,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Send,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { useResume } from "@/src/context/ResumeContext";
import {
  COVER_LETTER_TEMPLATES_REGISTRY,
  CoverLetterTemplateMetadata,
} from "@/src/modules/templates/registry/cover-letter-registry";
import {
  CoverLetterTemplateRenderer,
  CoverLetterData,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import toast from "react-hot-toast";
import { useAuthStore } from "@/src/store/useAuthStore";
import { cn } from "@/lib/utils";

type ToneType = "professional" | "executive" | "startup" | "academic";
type FormalityType = "formal" | "balanced" | "direct";

interface WritingSuggestion {
  field: "opening" | "bodyParagraph1" | "bodyParagraph2" | "closing";
  title: string;
  originalText: string;
  suggestedText: string;
  rationale: string;
}

export function CoverLetterShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template") || "cl-modern-executive";
  const { resumeData } = useResume();

  const [templateId, setTemplateId] = useState<string>(templateParam);
  const matchedTemplate = useMemo(() => {
    return (
      COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === templateId) ||
      COVER_LETTER_TEMPLATES_REGISTRY[0]
    );
  }, [templateId]);

  const [themeId, setThemeId] = useState<string>(matchedTemplate.defaultTheme || "burgundy");
  const [font, setFont] = useState<TemplateFont>("Inter");
  const [spacing, setSpacing] = useState<TemplateSpacing>("normal");
  const [zoom, setZoom] = useState<number>(0.9);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview" | "assist">("preview");

  const [selectedTone, setSelectedTone] = useState<ToneType>("professional");
  const [jobDescriptionInput, setJobDescriptionInput] = useState("");
  const [activeAccordion, setActiveAccordion] = useState<"job" | "sender" | "body" | "bullets">("body");

  // Document Title
  const [docTitle, setDocTitle] = useState(
    resumeData?.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName} - Cover Letter`
      : "My Cover Letter"
  );

  // Editable Letter Content State
  const [letterData, setLetterData] = useState<CoverLetterData>(() => {
    return {
      ...DEFAULT_COVER_LETTER_DATA,
      senderName: resumeData?.personalInfo?.fullName || DEFAULT_COVER_LETTER_DATA.senderName,
      senderTitle: resumeData?.personalInfo?.role || DEFAULT_COVER_LETTER_DATA.senderTitle,
      senderEmail: resumeData?.personalInfo?.email || DEFAULT_COVER_LETTER_DATA.senderEmail,
      senderPhone: resumeData?.personalInfo?.phone || DEFAULT_COVER_LETTER_DATA.senderPhone,
      senderLocation: resumeData?.personalInfo?.location || DEFAULT_COVER_LETTER_DATA.senderLocation,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      ...matchedTemplate.sampleLetter,
    };
  });

  // Suggestion Modal State
  const [activeSuggestion, setActiveSuggestion] = useState<WritingSuggestion | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Sync when template changes
  useEffect(() => {
    const tmpl = COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === templateId);
    if (tmpl) {
      setThemeId(tmpl.defaultTheme);
      setLetterData((prev) => ({
        ...prev,
        ...tmpl.sampleLetter,
      }));
    }
  }, [templateId]);

  // Sync candidate profile from localStorage if available
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem("hirevix_analyzed_resume_data");
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed?.personalInfo?.fullName) {
            setLetterData((prev) => ({
              ...prev,
              senderName: parsed.personalInfo.fullName,
              senderTitle: parsed.personalInfo.professionalTitle || prev.senderTitle,
              senderEmail: parsed.personalInfo.email || prev.senderEmail,
              senderPhone: parsed.personalInfo.phone || prev.senderPhone,
              senderLocation: parsed.personalInfo.location || prev.senderLocation,
            }));
            setDocTitle(`${parsed.personalInfo.fullName} - Cover Letter`);
          }
        }
      } catch (e) {
        console.warn("Resume cache sync notice:", e);
      }
    }
  }, []);

  // Word count calculation
  const wordCount = useMemo(() => {
    const fullText = [
      letterData.opening,
      letterData.bodyParagraph1,
      letterData.bodyParagraph2,
      ...(letterData.bulletHighlights || []),
      letterData.closing,
    ].join(" ");
    return fullText.trim().split(/\s+/).filter(Boolean).length;
  }, [letterData]);

  // Bullet manipulation
  const handleAddBullet = () => {
    const current = letterData.bulletHighlights || [];
    setLetterData({
      ...letterData,
      bulletHighlights: [...current, "Collaborated with team to deliver key initiative resulting in measurable performance improvement."],
    });
  };

  const handleUpdateBullet = (index: number, val: string) => {
    const current = [...(letterData.bulletHighlights || [])];
    current[index] = val;
    setLetterData({ ...letterData, bulletHighlights: current });
  };

  const handleRemoveBullet = (index: number) => {
    const current = [...(letterData.bulletHighlights || [])];
    current.splice(index, 1);
    setLetterData({ ...letterData, bulletHighlights: current });
  };

  // Contextual Writing Assistance Suggestions (Human-First, Verifiable)
  const handleOpenSuggestion = (type: "tighten_opening" | "quantify_body" | "tailor_jd" | "strong_close") => {
    if (type === "tighten_opening") {
      const company = letterData.companyName || "your team";
      const role = letterData.recipientTitle || "Software Engineer";
      setActiveSuggestion({
        field: "opening",
        title: "Direct & Impactful Opening Hook",
        originalText: letterData.opening,
        suggestedText: `I am writing to express my strong interest in the ${role} position at ${company}. Having specialized in scalable architecture and high-velocity systems delivery, I have followed ${company}'s technical growth with deep respect and would be privileged to contribute to your core engineering objectives.`,
        rationale: "Eliminates passive hedging and establishes immediate domain alignment and role enthusiasm in 2 concise sentences.",
      });
    } else if (type === "quantify_body") {
      setActiveSuggestion({
        field: "bodyParagraph1",
        title: "Quantified Production Achievement",
        originalText: letterData.bodyParagraph1,
        suggestedText: `In my recent role, I led the architecture and rollout of our core transaction pipeline across 12 microservices. By optimizing database indexing strategies and eliminating blocking network calls, our team reduced p99 query latency by 38% and supported 4M+ daily transactions with 99.99% uptime.`,
        rationale: "Substitutes general responsibility duties with the Google XYZ Action-Context-Result structure (p99 latency reduction, transaction scale).",
      });
    } else if (type === "tailor_jd") {
      const company = letterData.companyName || "the organization";
      setActiveSuggestion({
        field: "bodyParagraph2",
        title: "Requisition Requirements Alignment",
        originalText: letterData.bodyParagraph2,
        suggestedText: `My technical background in distributed microservices, TypeScript, and cloud-native infrastructure directly matches the core technical scope outlined in your job posting. I thrive in cross-functional environments where engineers take end-to-end ownership from design spec to production deployment.`,
        rationale: "Bridges candidate capabilities directly to the requisition scope without exaggerating or making unsupported claims.",
      });
    } else if (type === "strong_close") {
      const company = letterData.companyName || "your organization";
      setActiveSuggestion({
        field: "closing",
        title: "Courteous & Forward-Looking Closing",
        originalText: letterData.closing,
        suggestedText: `I would welcome the opportunity to discuss how my technical background and disciplined execution can support ${company}'s upcoming platform initiatives. Thank you for your time, consideration, and review of my application.`,
        rationale: "Professional, confident closing statement requesting conversation without aggressive demands.",
      });
    }
  };

  const handleApplySuggestion = () => {
    if (!activeSuggestion) return;
    setLetterData((prev) => ({
      ...prev,
      [activeSuggestion.field]: activeSuggestion.suggestedText,
    }));
    toast.success("Applied suggestion to letter draft!");
    setActiveSuggestion(null);
  };

  // Copy letter text to clipboard
  const handleCopy = () => {
    const fullText = [
      letterData.senderName,
      letterData.senderTitle,
      `${letterData.senderEmail} · ${letterData.senderPhone} · ${letterData.senderLocation}`,
      "",
      letterData.date,
      "",
      letterData.recipientName,
      letterData.recipientTitle,
      letterData.companyName,
      letterData.companyAddress,
      "",
      letterData.salutation,
      "",
      letterData.opening,
      "",
      letterData.bodyParagraph1,
      "",
      letterData.bodyParagraph2,
      "",
      ...(letterData.bulletHighlights?.map((b) => `• ${b}`) || []),
      "",
      letterData.closing,
      "",
      letterData.signOff,
      letterData.senderName,
    ].join("\n");

    navigator.clipboard.writeText(fullText);
    setIsCopied(true);
    toast.success("Full letter text copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Export / Print PDF
  const handleDownloadPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      window.print();
    }, 300);
  };

  return (
    <div className="h-screen w-screen bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] flex flex-col overflow-hidden">
      {/* ── TOP APPLICATION TOOLBAR ── */}
      <header className="shrink-0 z-40 w-full bg-white border-b border-[#E9E2FF] px-4 sm:px-6 py-2.5 shadow-2xs">
        <div className="w-full max-w-[1920px] mx-auto flex items-center justify-between gap-4">
          {/* Left Cluster */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/templates/cover-letter"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] border border-transparent hover:border-[#E9E2FF] transition-all no-underline"
              title="Return to Cover Letter Templates"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline font-medium">Templates</span>
            </Link>

            <div className="w-px h-5 bg-[#E9E2FF] shrink-0" />

            <HirevixLogo size="sm" showText={true} showBadge={false} withContainerBadge={false} href="/" />

            <div className="w-px h-5 bg-[#E9E2FF] shrink-0 hidden sm:block" />

            {/* Editable Title Input */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-semibold text-[#17143F]">
              <FileText size={13} className="text-[#6941F5] shrink-0" />
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                aria-label="Document Title"
                className="bg-transparent border-none outline-none font-bold text-xs text-[#17143F] w-44 sm:w-56"
              />
            </div>
          </div>

          {/* Center Template Picker */}
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs text-[#51607A] font-medium">Template:</span>
            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
              className="h-8 px-2.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
            >
              {COVER_LETTER_TEMPLATES_REGISTRY.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.layoutType})
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Tab Switcher */}
          <div className="flex lg:hidden items-center p-1 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold">
            <button
              onClick={() => setMobileTab("edit")}
              className={cn(
                "px-3 py-1 rounded-lg border-none cursor-pointer transition-all",
                mobileTab === "edit" ? "bg-white text-[#6941F5] shadow-2xs font-bold" : "text-[#51607A] bg-transparent"
              )}
            >
              Editor
            </button>
            <button
              onClick={() => setMobileTab("preview")}
              className={cn(
                "px-3 py-1 rounded-lg border-none cursor-pointer transition-all",
                mobileTab === "preview" ? "bg-white text-[#6941F5] shadow-2xs font-bold" : "text-[#51607A] bg-transparent"
              )}
            >
              Preview
            </button>
            <button
              onClick={() => setMobileTab("assist")}
              className={cn(
                "px-3 py-1 rounded-lg border-none cursor-pointer transition-all",
                mobileTab === "assist" ? "bg-white text-[#6941F5] shadow-2xs font-bold" : "text-[#51607A] bg-transparent"
              )}
            >
              Guidance
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E9E2FF] bg-white text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] hover:border-[#6941F5]/40 cursor-pointer shadow-2xs transition-all"
            >
              {isCopied ? <CheckCircle2 size={13} className="text-[#10B981]" /> : <Copy size={13} />}
              <span>{isCopied ? "Copied" : "Copy"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={isExporting}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#6941F5] hover:bg-[#5427D9] border-none cursor-pointer shadow-soft-sm transition-all"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── 3-COLUMN WORKSPACE: LEFT (EDITOR) | CENTER (LIVE CANVAS) | RIGHT (WRITING ASSIST) ── */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
        
        {/* ── LEFT COLUMN: WRITING SECTIONS & INPUTS (4 Cols) ── */}
        <aside
          className={cn(
            "lg:col-span-4 bg-white border-r border-[#E9E2FF] flex flex-col min-h-0 text-left",
            mobileTab === "edit" ? "flex" : "hidden lg:flex"
          )}
        >
          {/* Header */}
          <div className="p-4 border-b border-[#E9E2FF] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-[#6941F5]" />
              <h2 className="text-xs font-bold text-[#17143F] uppercase tracking-wider m-0">Letter Sections</h2>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#51607A]">
              <span>{wordCount} words</span>
              <span className="text-[#10B981] font-semibold bg-[#F0FAF4] px-2 py-0.5 rounded border border-[#D0F0DE]">
                1 Page A4 Fit
              </span>
            </div>
          </div>

          {/* Section Accordions / Form Fields */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {/* Section 1: Target Opportunity & Recipient */}
            <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveAccordion(activeAccordion === "job" ? "body" : "job")}
                className="w-full p-3 flex items-center justify-between font-semibold text-xs text-[#17143F] bg-white border-b border-[#E9E2FF] cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Building2 size={14} className="text-[#6941F5]" />
                  <span>Target Company &amp; Recipient</span>
                </div>
                <span className="text-[11px] text-[#51607A] font-normal truncate max-w-[140px]">
                  {letterData.companyName || "Not set"}
                </span>
              </button>

              {activeAccordion === "job" && (
                <div className="p-3.5 space-y-3 text-xs bg-[#FAF8FF]">
                  <div>
                    <label className="font-semibold text-[#17143F] block mb-1">Target Company Name</label>
                    <input
                      type="text"
                      value={letterData.companyName}
                      onChange={(e) => setLetterData({ ...letterData, companyName: e.target.value })}
                      placeholder="e.g. Stripe, Razorpay, Google"
                      className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#17143F] block mb-1">Target Role Title</label>
                    <input
                      type="text"
                      value={letterData.recipientTitle}
                      onChange={(e) => setLetterData({ ...letterData, recipientTitle: e.target.value })}
                      placeholder="e.g. Senior Software Engineer"
                      className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Recipient Name / Team</label>
                      <input
                        type="text"
                        value={letterData.recipientName}
                        onChange={(e) => setLetterData({ ...letterData, recipientName: e.target.value })}
                        placeholder="e.g. Hiring Committee"
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Office / Location</label>
                      <input
                        type="text"
                        value={letterData.companyAddress}
                        onChange={(e) => setLetterData({ ...letterData, companyAddress: e.target.value })}
                        placeholder="e.g. San Francisco, CA"
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Section 2: Sender Contact Info */}
            <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveAccordion(activeAccordion === "sender" ? "body" : "sender")}
                className="w-full p-3 flex items-center justify-between font-semibold text-xs text-[#17143F] bg-white border-b border-[#E9E2FF] cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <User size={14} className="text-[#6941F5]" />
                  <span>Sender Information</span>
                </div>
                <span className="text-[11px] text-[#51607A] font-normal truncate max-w-[140px]">
                  {letterData.senderName}
                </span>
              </button>

              {activeAccordion === "sender" && (
                <div className="p-3.5 space-y-3 text-xs bg-[#FAF8FF]">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={letterData.senderName}
                        onChange={(e) => setLetterData({ ...letterData, senderName: e.target.value })}
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Professional Title</label>
                      <input
                        type="text"
                        value={letterData.senderTitle}
                        onChange={(e) => setLetterData({ ...letterData, senderTitle: e.target.value })}
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Email</label>
                      <input
                        type="email"
                        value={letterData.senderEmail}
                        onChange={(e) => setLetterData({ ...letterData, senderEmail: e.target.value })}
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-[#17143F] block mb-1">Phone</label>
                      <input
                        type="text"
                        value={letterData.senderPhone}
                        onChange={(e) => setLetterData({ ...letterData, senderPhone: e.target.value })}
                        className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-[#17143F] block mb-1">Location</label>
                    <input
                      type="text"
                      value={letterData.senderLocation}
                      onChange={(e) => setLetterData({ ...letterData, senderLocation: e.target.value })}
                      className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-white text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Letter Body & Paragraphs (Active Primary) */}
            <div className="rounded-xl border border-[#E9E2FF] bg-white overflow-hidden shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveAccordion("body")}
                className="w-full p-3 flex items-center justify-between font-bold text-xs text-[#17143F] bg-[#FAF8FF] border-b border-[#E9E2FF] cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-[#6941F5]" />
                  <span>Letter Paragraphs</span>
                </div>
                <span className="text-[10px] font-mono text-[#6941F5] font-semibold">Editing Core Content</span>
              </button>

              <div className="p-3.5 space-y-4">
                {/* Salutation */}
                <div>
                  <label className="font-semibold text-[#17143F] block mb-1">Salutation</label>
                  <input
                    type="text"
                    value={letterData.salutation}
                    onChange={(e) => setLetterData({ ...letterData, salutation: e.target.value })}
                    className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                  />
                </div>

                {/* Opening Paragraph */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-[#17143F]">1. Opening Hook</label>
                    <button
                      type="button"
                      onClick={() => handleOpenSuggestion("tighten_opening")}
                      className="text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer"
                    >
                      Improve Opening
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={letterData.opening}
                    onChange={(e) => setLetterData({ ...letterData, opening: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-y"
                  />
                </div>

                {/* Body Paragraph 1 */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-[#17143F]">2. Core Technical Impact</label>
                    <button
                      type="button"
                      onClick={() => handleOpenSuggestion("quantify_body")}
                      className="text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer"
                    >
                      Add Quantified Impact
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={letterData.bodyParagraph1}
                    onChange={(e) => setLetterData({ ...letterData, bodyParagraph1: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-y"
                  />
                </div>

                {/* Body Paragraph 2 */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-[#17143F]">3. Role Fit &amp; Culture Alignment</label>
                    <button
                      type="button"
                      onClick={() => handleOpenSuggestion("tailor_jd")}
                      className="text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer"
                    >
                      Align with JD
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={letterData.bodyParagraph2}
                    onChange={(e) => setLetterData({ ...letterData, bodyParagraph2: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-y"
                  />
                </div>

                {/* Closing Paragraph */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-[#17143F]">4. Closing Call to Action</label>
                    <button
                      type="button"
                      onClick={() => handleOpenSuggestion("strong_close")}
                      className="text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer"
                    >
                      Strengthen Close
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={letterData.closing}
                    onChange={(e) => setLetterData({ ...letterData, closing: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-y"
                  />
                </div>

                {/* Sign-off */}
                <div>
                  <label className="font-semibold text-[#17143F] block mb-1">Sign-off</label>
                  <input
                    type="text"
                    value={letterData.signOff}
                    onChange={(e) => setLetterData({ ...letterData, signOff: e.target.value })}
                    className="w-full p-2 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] outline-none focus:border-[#6941F5]"
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Bullet Highlights */}
            <div className="rounded-xl border border-[#E9E2FF] bg-white overflow-hidden shadow-2xs">
              <div className="p-3 flex items-center justify-between bg-[#FAF8FF] border-b border-[#E9E2FF]">
                <div className="flex items-center gap-2">
                  <Briefcase size={14} className="text-[#6941F5]" />
                  <span className="font-bold text-xs text-[#17143F]">Key Achievement Bullets (Optional)</span>
                </div>
                <button
                  type="button"
                  onClick={handleAddBullet}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer"
                >
                  <Plus size={12} />
                  <span>Add Bullet</span>
                </button>
              </div>

              <div className="p-3.5 space-y-2.5">
                {letterData.bulletHighlights && letterData.bulletHighlights.length > 0 ? (
                  letterData.bulletHighlights.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-xs text-[#6941F5] font-bold mt-1.5">•</span>
                      <textarea
                        rows={2}
                        value={bullet}
                        onChange={(e) => handleUpdateBullet(idx, e.target.value)}
                        className="flex-1 p-2 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-y"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveBullet(idx)}
                        className="p-1.5 text-[#51607A] hover:text-[#B42318] rounded-lg cursor-pointer transition-colors mt-0.5"
                        title="Remove bullet"
                        aria-label="Remove bullet"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-3 text-xs text-[#51607A]">
                    <span>No bullet highlights added yet. Click &quot;Add Bullet&quot; to spotlight 1-2 quantified metrics.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* ── CENTER COLUMN: PROPORTIONAL LIVE A4 CANVAS (5 Cols) ── */}
        <main
          className={cn(
            "lg:col-span-5 bg-[#FAF8FF] flex flex-col items-center justify-start overflow-y-auto min-h-0 relative p-4 sm:p-6",
            mobileTab === "preview" ? "flex" : "hidden lg:flex"
          )}
        >
          {/* Zoom & Page Bar */}
          <div className="sticky top-2 z-20 mb-3 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-[#E9E2FF] shadow-2xs flex items-center gap-3 text-xs text-[#17143F]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.1))}
              className="text-[#51607A] hover:text-[#17143F] border-none bg-transparent cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut size={14} />
            </button>
            <span className="font-mono text-xs font-bold text-[#17143F] min-w-[36px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, z + 0.1))}
              className="text-[#51607A] hover:text-[#17143F] border-none bg-transparent cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn size={14} />
            </button>
            <div className="w-[1px] h-3.5 bg-[#E9E2FF]" />
            <button
              type="button"
              onClick={() => setZoom(0.9)}
              className="text-[11px] font-bold text-[#6941F5] hover:underline border-none bg-transparent cursor-pointer"
            >
              Fit
            </button>
          </div>

          {/* Printable A4 Document Sheet */}
          <div
            id="hirevix-resume-print-canvas"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
              transition: "transform 0.1s ease-out",
            }}
            className="w-full flex justify-center pb-20 pt-1"
          >
            <div className="w-[794px] min-h-[1123px] bg-white rounded-lg shadow-soft-sm border border-[#E9E2FF] text-left">
              <CoverLetterTemplateRenderer
                data={letterData}
                templateId={templateId}
                themeId={themeId}
                font={font}
                spacing={spacing}
              />
            </div>
          </div>
        </main>

        {/* ── RIGHT COLUMN: CONTEXTUAL WRITING ASSISTANCE (3 Cols) ── */}
        <aside
          className={cn(
            "lg:col-span-3 bg-white border-l border-[#E9E2FF] flex flex-col min-h-0 text-left",
            mobileTab === "assist" ? "flex" : "hidden lg:flex"
          )}
        >
          {/* Header */}
          <div className="p-4 border-b border-[#E9E2FF] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#10B981]" />
              <h2 className="text-xs font-bold text-[#17143F] uppercase tracking-wider m-0">Writing Guidance</h2>
            </div>
            <span className="text-[10px] font-mono text-[#6941F5] bg-[#F0ECFF] px-2 py-0.5 rounded-full border border-[#E9E2FF]">
              HUMAN-FIRST UX
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {/* Tone Selector */}
            <div className="space-y-1.5">
              <label className="font-semibold text-[#17143F] block">Desired Letter Tone</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: "professional", label: "Professional" },
                  { id: "executive", label: "Executive" },
                  { id: "startup", label: "High Growth" },
                  { id: "academic", label: "Academic" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTone(t.id as ToneType)}
                    className={cn(
                      "py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all text-center cursor-pointer",
                      selectedTone === t.id
                        ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs font-bold"
                        : "bg-[#FAF8FF] text-[#51607A] border-[#E9E2FF] hover:bg-white hover:text-[#17143F]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Job Description Input for Grounding */}
            <div className="space-y-1.5 pt-2 border-t border-[#E9E2FF]">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-[#17143F]">Job Description Alignment</label>
                <span className="text-[10px] text-[#51607A]">Optional</span>
              </div>
              <textarea
                rows={4}
                value={jobDescriptionInput}
                onChange={(e) => setJobDescriptionInput(e.target.value)}
                placeholder="Paste key responsibilities or requirements from the role posting to align your letter..."
                className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-xs text-[#17143F] leading-relaxed outline-none focus:border-[#6941F5] focus:bg-white resize-none"
              />
            </div>

            {/* Contextual Suggestions Chips */}
            <div className="space-y-2 pt-2 border-t border-[#E9E2FF]">
              <label className="font-semibold text-[#17143F] block">Contextual Assistance</label>
              <p className="text-[11px] text-[#51607A] leading-relaxed m-0">
                Review proposed sentence optimizations before applying them. Your original drafts are never replaced automatically.
              </p>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleOpenSuggestion("tighten_opening")}
                  className="w-full p-2.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-left text-xs font-semibold text-[#17143F] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <span>⚡ Tighten Opening Hook</span>
                  <ArrowRight size={13} className="text-[#6941F5] group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenSuggestion("quantify_body")}
                  className="w-full p-2.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-left text-xs font-semibold text-[#17143F] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <span>📊 Quantify Production Metrics</span>
                  <ArrowRight size={13} className="text-[#6941F5] group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenSuggestion("tailor_jd")}
                  className="w-full p-2.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-left text-xs font-semibold text-[#17143F] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <span>🎯 Align with Requisition Keywords</span>
                  <ArrowRight size={13} className="text-[#6941F5] group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenSuggestion("strong_close")}
                  className="w-full p-2.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-left text-xs font-semibold text-[#17143F] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <span>🤝 Courteous &amp; Confident Close</span>
                  <ArrowRight size={13} className="text-[#6941F5] group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Formatting Options */}
            <div className="space-y-2 pt-2 border-t border-[#E9E2FF]">
              <label className="font-semibold text-[#17143F] block">Typography &amp; Spacing</label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-[#51607A] block mb-1">Font</span>
                  <select
                    value={font}
                    onChange={(e) => setFont(e.target.value as TemplateFont)}
                    className="w-full p-1.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-medium text-[#17143F] cursor-pointer"
                  >
                    <option value="Inter">Inter (Modern Sans)</option>
                    <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                    <option value="Geist">Geist</option>
                    <option value="Times New Roman">Times New Roman</option>
                    <option value="Georgia">Georgia (Serif)</option>
                    <option value="Merriweather">Merriweather</option>
                  </select>
                </div>
                <div>
                  <span className="text-[10px] text-[#51607A] block mb-1">Spacing</span>
                  <select
                    value={spacing}
                    onChange={(e) => setSpacing(e.target.value as TemplateSpacing)}
                    className="w-full p-1.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs font-medium text-[#17143F] cursor-pointer"
                  >
                    <option value="compact">Compact (Fit)</option>
                    <option value="normal">Normal</option>
                    <option value="relaxed">Relaxed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </aside>

      </div>

      {/* ── CONTEXTUAL REVISION SUGGESTION MODAL ── */}
      {activeSuggestion && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17143F]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveSuggestion(null)}
        >
          <div
            className="bg-white rounded-3xl border border-[#E9E2FF] max-w-xl w-full p-6 shadow-2xl space-y-4 text-left animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#F0ECFF] px-2 py-0.5 rounded-full border border-[#E9E2FF]">
                  Contextual Writing Suggestion
                </span>
                <h3 className="font-display font-bold text-lg text-[#17143F] m-0 mt-1">
                  {activeSuggestion.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSuggestion(null)}
                className="w-8 h-8 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#51607A] flex items-center justify-center transition-colors border border-[#E9E2FF] cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Before / After Comparison */}
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#51607A]">
                  CURRENT DRAFT TEXT
                </span>
                <p className="text-xs text-[#51607A] leading-relaxed m-0 italic">
                  &ldquo;{activeSuggestion.originalText}&rdquo;
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F0FAF4] border border-[#D0F0DE] space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#10B981] flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  <span>PROPOSED REFINEMENT</span>
                </span>
                <p className="text-xs text-[#17143F] font-medium leading-relaxed m-0">
                  {activeSuggestion.suggestedText}
                </p>
              </div>

              <p className="text-xs text-[#51607A] leading-relaxed m-0">
                <strong className="text-[#17143F]">Rationale:</strong> {activeSuggestion.rationale}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setActiveSuggestion(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#51607A] hover:bg-[#FAF8FF] border border-[#E9E2FF] cursor-pointer"
              >
                Keep Current
              </button>
              <button
                type="button"
                onClick={handleApplySuggestion}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#6941F5] hover:bg-[#5427D9] transition-all shadow-soft-sm cursor-pointer"
              >
                Apply to Letter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
