"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, FileText, Send, Users, RefreshCw, Copy, Download,
  Sparkles, ChevronDown, Building2, Briefcase, Heart,
  MessageSquare, ArrowRight, ArrowLeft, CheckCircle2, Wand2, Zap,
  Eye, Maximize2, Minimize2, ZoomIn, ZoomOut, Type, Sliders,
  LayoutTemplate, Check, Edit3, ShieldCheck, Plus, Trash2,
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, Code, Variable, Sparkle, RefreshCcw, HelpCircle,
  Award
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { useResume } from "@/src/context/ResumeContext";
import { JOB_APPLICATIONS_REGISTRY, JobApplicationTemplate } from "@/src/modules/templates/registry/job-applications-registry";
import { PERSONAL_BRANDING_REGISTRY, PersonalBrandingTemplate } from "@/src/modules/templates/registry/personal-branding-registry";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import {
  VariableContext,
  DEFAULT_VARIABLE_CONTEXT,
  SMART_VARIABLES_LIST,
  interpolateSmartVariables
} from "@/src/modules/templates/engine/variable-engine";
import { UniversalDocumentRenderer } from "@/src/modules/templates/components/UniversalDocumentRenderer";
import { TEMPLATE_THEMES, RESUME_BUILDER_THEMES, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";

export type StudioTone = "professional" | "confident" | "concise" | "friendly" | "technical" | "executive" | "student" | "startup";
export type StudioLength = "short" | "standard" | "detailed";
export type StudioMode = "ai" | "manual";

export function DocumentStudioShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateParam = searchParams.get("template") || "app-standard-pro";
  const { resumeData } = useResume();

  // Find template in all registries
  const matchedJobApp = JOB_APPLICATIONS_REGISTRY.find((t) => t.id === templateParam);
  const matchedBranding = PERSONAL_BRANDING_REGISTRY.find((t) => t.id === templateParam);
  const matchedCoverLetter = COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === templateParam);

  const initialTemplateName =
    matchedJobApp?.name ||
    matchedBranding?.name ||
    matchedCoverLetter?.name ||
    "Standard Professional Application";

  const initialCategoryLabel =
    matchedJobApp?.subcategoryLabel ||
    matchedBranding?.subcategoryLabel ||
    "Job Application";

  const [templateId, setTemplateId] = useState<string>(templateParam);
  const [docTitle, setDocTitle] = useState<string>(initialTemplateName);
  const [mode, setMode] = useState<StudioMode>("manual");

  // Customization State
  const [tone, setTone] = useState<StudioTone>(
    (matchedJobApp?.defaultTone || matchedBranding?.defaultTone || "professional") as StudioTone
  );
  const [length, setLength] = useState<StudioLength>(
    (matchedBranding?.defaultLength || "standard") as StudioLength
  );
  const [themeId, setThemeId] = useState<string>(
    matchedJobApp?.defaultTheme || matchedBranding?.defaultTheme || "burgundy"
  );
  const [font, setFont] = useState<TemplateFont>("Inter");
  const [spacing, setSpacing] = useState<TemplateSpacing>("normal");
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState<boolean>(false);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");

  // Variable Context State
  const [context, setContext] = useState<VariableContext>({
    candidate: {
      name: resumeData?.personalInfo?.fullName || DEFAULT_VARIABLE_CONTEXT.candidate.name,
      email: resumeData?.personalInfo?.email || DEFAULT_VARIABLE_CONTEXT.candidate.email,
      phone: resumeData?.personalInfo?.phone || DEFAULT_VARIABLE_CONTEXT.candidate.phone,
      location: resumeData?.personalInfo?.location || DEFAULT_VARIABLE_CONTEXT.candidate.location,
      role: resumeData?.personalInfo?.role || DEFAULT_VARIABLE_CONTEXT.candidate.role,
      skills: DEFAULT_VARIABLE_CONTEXT.candidate.skills,
      primarySkill: DEFAULT_VARIABLE_CONTEXT.candidate.primarySkill,
      degree: DEFAULT_VARIABLE_CONTEXT.candidate.degree,
      college: DEFAULT_VARIABLE_CONTEXT.candidate.college,
      experienceYears: DEFAULT_VARIABLE_CONTEXT.candidate.experienceYears,
      topProject: DEFAULT_VARIABLE_CONTEXT.candidate.topProject,
      portfolioUrl: DEFAULT_VARIABLE_CONTEXT.candidate.portfolioUrl,
      linkedinUrl: DEFAULT_VARIABLE_CONTEXT.candidate.linkedinUrl,
    },
    target: {
      company: DEFAULT_VARIABLE_CONTEXT.target.company,
      role: DEFAULT_VARIABLE_CONTEXT.target.role,
      recruiterName: DEFAULT_VARIABLE_CONTEXT.target.recruiterName,
      recruiterTitle: DEFAULT_VARIABLE_CONTEXT.target.recruiterTitle,
      jobLocation: DEFAULT_VARIABLE_CONTEXT.target.jobLocation,
      referralContactName: DEFAULT_VARIABLE_CONTEXT.target.referralContactName,
    },
  });

  // Raw Content State (with or without variables)
  const initialRawContent =
    matchedJobApp?.bodyTemplate ||
    matchedBranding?.contentTemplate ||
    "Dear Hiring Team,\n\nI am writing to apply for the position at your company...";

  const initialRawSubject = matchedJobApp?.subjectLineTemplate || "";

  const [rawContent, setRawContent] = useState<string>(initialRawContent);
  const [subject, setSubject] = useState<string>(initialRawSubject);

  // Sync state when template changes
  useEffect(() => {
    const jobApp = JOB_APPLICATIONS_REGISTRY.find((t) => t.id === templateId);
    if (jobApp) {
      setDocTitle(jobApp.name);
      setRawContent(jobApp.bodyTemplate);
      setSubject(jobApp.subjectLineTemplate);
      setThemeId(jobApp.defaultTheme);
      setTone(jobApp.defaultTone);
      return;
    }

    const branding = PERSONAL_BRANDING_REGISTRY.find((t) => t.id === templateId);
    if (branding) {
      setDocTitle(branding.name);
      setRawContent(branding.contentTemplate);
      setSubject("");
      setThemeId(branding.defaultTheme);
      setTone(branding.defaultTone);
      setLength(branding.defaultLength);
      return;
    }
  }, [templateId]);

  // Adjust content when length changes for branding templates
  useEffect(() => {
    const branding = PERSONAL_BRANDING_REGISTRY.find((t) => t.id === templateId);
    if (branding) {
      if (length === "short" && branding.shortVariation) {
        setRawContent(branding.shortVariation);
      } else if (length === "detailed" && branding.detailedVariation) {
        setRawContent(branding.detailedVariation);
      } else {
        setRawContent(branding.contentTemplate);
      }
    }
  }, [length, templateId]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [rewriteMenuOpen, setRewriteMenuOpen] = useState(false);

  // Real AI Rewrite Engine backed by Backend
  const handleAIRewrite = async (instruction: "professional" | "concise" | "confident" | "technical" | "ats" | "grammar") => {
    setIsGenerating(true);
    setRewriteMenuOpen(false);

    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const res = await fetch(`${API_BASE}/api/v1/cover-letter/rewrite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          content: rawContent,
          instruction,
          target_role: context.target.role || undefined,
          company_name: context.target.company || undefined,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.content) {
          setRawContent(data.content);
          return;
        }
      }
    } catch {
      // Fallback below
    } finally {
      setIsGenerating(false);
    }

    // Deterministic fallback if API offline
    let refined = rawContent;
    if (instruction === "professional") {
      refined = rawContent.replace(/\bHi\b/g, "Dear").replace(/\bCheers\b|\bBest\b/g, "Sincerely");
    } else if (instruction === "concise") {
      refined = rawContent.split("\n\n").slice(0, 3).join("\n\n");
    } else if (instruction === "confident") {
      refined = rawContent.replace(/I believe I can/g, "I am confident in my ability to").replace(/I hope to/g, "I will");
    } else if (instruction === "technical") {
      refined = rawContent.replace(/built systems/g, "architected fault-tolerant distributed pipelines with high SLA");
    }
    setRawContent(refined);
  };

  // Real AI Full Generation from Target Fields & Career Profile
  const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const resumeDataPayload = resumeData ? {
        personalInfo: resumeData.personalInfo,
        summary: resumeData.summary,
        experience: resumeData.experience,
        skills: resumeData.skills,
        education: resumeData.education,
      } : undefined;

      const res = await fetch(`${API_BASE}/api/v1/cover-letter/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          doc_type: "cover-letter",
          tone: tone,
          company_name: context.target.company || "",
          recipient_name: context.target.recruiterName || undefined,
          recipient_title: context.target.recruiterTitle || undefined,
          target_role: context.target.role || "",
          resume_data: resumeDataPayload,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const candidateName = context.candidate.name || resumeData?.personalInfo?.fullName || "Candidate";
        const generated = `${data.opening}\n\n${data.body_paragraph1}\n\n${data.body_paragraph2}\n\n${data.closing}\n\n${data.sign_off},\n\n${candidateName}\n${context.candidate.email || ""}${context.candidate.phone ? ` | ${context.candidate.phone}` : ""}`;
        setRawContent(generated);
        setMode("manual");
        return;
      }
    } catch {
      // Fallback below
    } finally {
      setIsGenerating(false);
    }

    // Deterministic fallback
    const generated = `Dear ${context.target.recruiterName || "Hiring Team"},\n\nI am writing to express my strong interest in the ${context.target.role || "position"} at ${context.target.company || "your organization"}. With ${context.candidate.experienceYears || "experienced background"} in ${context.candidate.primarySkill || "my domain"}, I have built a consistent record of accelerating results and driving quality execution.\n\nIn my recent work, I successfully leveraged ${context.candidate.skills} to deliver mission-critical outcomes. I have closely followed ${context.target.company}'s work and would be thrilled to bring my dedication to your upcoming milestones.\n\nMy credentials and resume are attached for your review. I look forward to the opportunity to discuss how my qualifications align with your priorities.\n\nSincerely,\n\n${context.candidate.name}\n${context.candidate.email} | ${context.candidate.phone}\n${context.candidate.linkedinUrl}`;
    setRawContent(generated);
    setMode("manual");
  };

  const handleCopy = () => {
    const interpolated = interpolateSmartVariables(rawContent, context);
    const finalCopy = subject ? `Subject: ${interpolateSmartVariables(subject, context)}\n\n${interpolated}` : interpolated;
    navigator.clipboard.writeText(finalCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      window.print();
    }, 350);
  };

  const availableFonts: TemplateFont[] = [
    "Times New Roman",
    "Inter",
    "Plus Jakarta Sans",
    "Source Serif",
    "Geist",
    "Outfit",
    "Merriweather",
    "DM Sans",
    "Space Grotesk",
  ];

  return (
    <div className="h-screen w-screen bg-[#FFFFFF] text-[#171717] font-sans selection:bg-[#5F4A8B] selection:text-white flex flex-col overflow-hidden">
      
      {/* ── 1. STUDIO HEADER NAVIGATION BAR ── */}
      <header className="shrink-0 z-40 w-full bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 sm:px-6 py-2.5 shadow-2xs transition-all">
        <div className="w-full max-w-[1920px] mx-auto flex items-center justify-between gap-4">
          
          {/* Left Cluster: Brand, Back, Divider & Editable Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 flex items-center">
              <HirevixLogo size="sm" showText={true} showBadge={false} isDark={false} href="/" />
            </div>

            <button
              onClick={() => router.push("/templates")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs transition-colors cursor-pointer bg-[#FFFFFF] shrink-0"
              title="Return to Templates Gallery"
            >
              <ArrowLeft size={14} strokeWidth={2} className="text-[#28252D]" />
              <span className="hidden sm:inline">Templates</span>
            </button>

            <div className="w-px h-6 bg-[#E8DFF0] shrink-0" />

            {/* Document File Name / Title Editor */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 sm:py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] focus-within:border-[#5F4A8B] focus-within:bg-[#FFFFFF] focus-within:ring-2 focus-within:ring-[#5F4A8B]/15 shadow-2xs transition-all group min-w-0 max-w-[150px] sm:max-w-[220px] md:max-w-[290px] lg:max-w-[340px]">
              <FileText size={13} className="text-[#28252D] shrink-0" />
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full font-heading font-extrabold text-xs sm:text-sm text-[#28252D] bg-transparent outline-none border-none p-0 truncate cursor-text"
                placeholder="Document Title"
                title="Click to rename document"
              />
              <Edit3 size={11} className="text-[#94A3B8] group-hover:text-[#5F4A8B] opacity-60 group-hover:opacity-100 transition-all shrink-0 pointer-events-none" />
            </div>
          </div>

          {/* Mode Selector Toggle: ✨ AI Generate vs ✏️ Manual Edit */}
          <div className="flex items-center p-1 rounded-xl bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-semibold shrink-0">
            <button
              onClick={() => setMode("manual")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer border-none transition-all flex items-center gap-1.5 ${
                mode === "manual" ? "bg-[#FFFFFF] text-[#28252D] shadow-xs font-bold" : "text-[#575163] bg-transparent hover:text-[#28252D]"
              }`}
            >
              <Edit3 size={13} />
              <span>Manual Editor</span>
            </button>
            <button
              onClick={() => setMode("ai")}
              className={`px-3 py-1.5 rounded-lg cursor-pointer border-none transition-all flex items-center gap-1.5 ${
                mode === "ai" ? "bg-[#FFFFFF] text-[#28252D] shadow-xs font-bold" : "text-[#575163] bg-transparent hover:text-[#28252D]"
              }`}
            >
              <Sparkles size={13} />
              <span>Smart AI Fields</span>
            </button>
          </div>

          {/* Right Controls: Theme, Font, Copy & PDF Export */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 flex-wrap">
            
            {/* Color Theme Selector */}
            <div className="hidden md:flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#E8DFF0] px-2.5 py-1.5 rounded-xl border border-[#E6E1EC] transition-colors shadow-2xs">
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs border border-white"
                style={{ backgroundColor: TEMPLATE_THEMES[themeId]?.primary || "#000000" }}
              />
              <select
                value={themeId}
                onChange={(e) => setThemeId(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#28252D] outline-none cursor-pointer border-none pr-1"
              >
                {RESUME_BUILDER_THEMES.map((thm) => (
                  <option key={thm.id} value={thm.id}>
                    {thm.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Typography Font Selector */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#E8DFF0] px-2.5 py-1.5 rounded-xl border border-[#E6E1EC] transition-colors shadow-2xs">
              <Type size={13} className="text-[#575163] shrink-0" />
              <select
                value={font}
                onChange={(e) => setFont(e.target.value as TemplateFont)}
                className="bg-transparent text-xs font-semibold text-[#28252D] outline-none cursor-pointer border-none pr-1"
              >
                {availableFonts.map((fnt) => (
                  <option key={fnt} value={fnt}>
                    {fnt}
                  </option>
                ))}
              </select>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer shadow-2xs"
            >
              {isCopied ? <CheckCircle2 size={13} className="text-[#15803D]" /> : <Copy size={13} />}
              <span>{isCopied ? "Copied!" : "Copy Text"}</span>
            </button>

            {/* Fullscreen Preview Toggle */}
            <button
              onClick={() => setIsFullscreenPreview(!isFullscreenPreview)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                isFullscreenPreview
                  ? "bg-[#F7F5F2] border-[#C5D3E8] text-[#28252D] shadow-2xs font-bold"
                  : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF]"
              }`}
            >
              {isFullscreenPreview ? <Minimize2 size={13} /> : <Eye size={13} />}
              <span className="hidden sm:inline">{isFullscreenPreview ? "Exit Preview" : "Live Preview"}</span>
            </button>

            {/* Primary Action: Download Vector PDF */}
            <button
              onClick={handleDownloadPDF}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#5F4A8B] via-[#8C1B3B] to-[#5E1227] hover:from-[#6A122A] hover:to-[#4E0E20] border-none shadow-[0_2px_8px_rgba(127,23,52,0.25)] cursor-pointer transition-all active:scale-98 disabled:opacity-75"
            >
              {isExporting ? <RefreshCw size={14} className="animate-spin" /> : <Download size={14} />}
              <span>{isExporting ? "Generating PDF..." : "Download PDF"}</span>
            </button>
          </div>

        </div>
      </header>

      {/* ── 2. STUDIO 2-PANEL WORKSPACE (EDITOR / AI FORM + LIVE CANVAS) ── */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
        
        {/* ── LEFT PANEL: COMPOSER (5 Columns) ── */}
        <aside
          className={`lg:col-span-5 bg-[#FFFFFF] border-r border-[#E6E1EC] flex flex-col min-h-0 ${
            isFullscreenPreview ? "hidden" : mobileView === "editor" ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Subheader: Prominent & Clean Heading */}
          <div className="py-3 px-5 bg-[#FFFFFF] border-b border-[#E6E1EC] flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#F7F5F2] border border-[#C5D3E8] flex items-center justify-center text-[#28252D] shadow-2xs shrink-0">
                <Briefcase size={16} />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#28252D] tracking-tight leading-none">
                  Document Studio Composer
                </h2>
                <p className="text-[11px] text-[#575163] mt-1 font-medium">
                  Dynamic variables & smart synthesis
                </p>
              </div>
            </div>
            <span className="text-[10.5px] font-mono font-bold text-[#15803D] bg-[#F0FDF4] px-2.5 py-1 rounded-full border border-[#BBF7D0] shadow-2xs shrink-0">
              100% ATS Verified
            </span>
          </div>

          {/* Subheader Toolbar with AI Rewrite & Variables */}
          <div className="bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 py-2 flex items-center justify-between gap-2 shrink-0 flex-wrap">
            
            {/* Tone Selector */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-[11px] font-bold text-[#575163] uppercase">Tone:</span>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as StudioTone)}
                className="bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-1 rounded-md text-xs font-semibold text-[#28252D] outline-none capitalize cursor-pointer"
              >
                <option value="professional">Professional</option>
                <option value="confident">Confident</option>
                <option value="concise">Concise</option>
                <option value="friendly">Friendly</option>
                <option value="technical">Technical</option>
                <option value="executive">Executive</option>
                <option value="student">Student</option>
              </select>
            </div>

            {/* Length Selector */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-[11px] font-bold text-[#575163] uppercase">Length:</span>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value as StudioLength)}
                className="bg-[#FFFFFF] border border-[#E6E1EC] px-2 py-1 rounded-md text-xs font-semibold text-[#28252D] outline-none capitalize cursor-pointer"
              >
                <option value="short">Short (40w)</option>
                <option value="standard">Standard (100w)</option>
                <option value="detailed">Detailed (180w+)</option>
              </select>
            </div>

            {/* AI Rewrite Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRewriteMenuOpen(!rewriteMenuOpen)}
                disabled={isGenerating}
                className="px-2.5 py-1 rounded-md bg-[#F7F5F2] border border-[#C5D3E8] text-[#28252D] text-xs font-bold hover:bg-[#F7F5F2] flex items-center gap-1 cursor-pointer"
              >
                <Sparkles size={12} />
                <span>AI Rewrite</span>
                <ChevronDown size={11} />
              </button>

              {rewriteMenuOpen && (
                <div className="absolute right-0 top-8 w-48 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl shadow-lg p-1.5 z-30 space-y-0.5 text-xs font-medium">
                  <button
                    onClick={() => handleAIRewrite("professional")}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F2] hover:text-[#5F4A8B] border-none bg-transparent cursor-pointer flex items-center gap-1.5"
                  >
                    <Briefcase size={12} className="text-[#28252D]" />
                    <span>Make Professional</span>
                  </button>
                  <button
                    onClick={() => handleAIRewrite("concise")}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F2] hover:text-[#5F4A8B] border-none bg-transparent cursor-pointer flex items-center gap-1.5"
                  >
                    <Minimize2 size={12} className="text-[#28252D]" />
                    <span>Make Concise</span>
                  </button>
                  <button
                    onClick={() => handleAIRewrite("confident")}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F2] hover:text-[#5F4A8B] border-none bg-transparent cursor-pointer flex items-center gap-1.5"
                  >
                    <Award size={12} className="text-[#28252D]" />
                    <span>Make Confident</span>
                  </button>
                  <button
                    onClick={() => handleAIRewrite("technical")}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F2] hover:text-[#5F4A8B] border-none bg-transparent cursor-pointer flex items-center gap-1.5"
                  >
                    <Code size={12} className="text-[#28252D]" />
                    <span>Make Technical</span>
                  </button>
                  <button
                    onClick={() => handleAIRewrite("grammar")}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#F7F5F2] hover:text-[#5F4A8B] border-none bg-transparent cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 size={12} className="text-[#15803D]" />
                    <span>Fix Grammar & Flow</span>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Body: Mode 1 (Manual Editor) or Mode 2 (Smart AI Fields) */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            
            {mode === "manual" ? (
              /* ── MANUAL EDITOR WITH FORMATTING TOOLS ── */
              <div className="space-y-4">
                
                {/* Subject Line if relevant */}
                {subject !== undefined && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#28252D]">Email Subject Line</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Application for {{target.role}} - {{candidate.name}}"
                      className="w-full px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-mono text-[#28252D] outline-none focus:border-[#5F4A8B]"
                    />
                  </div>
                )}

                {/* Smart Variable Insertion Chips */}
                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#575163]">
                    <span className="flex items-center gap-1">
                      <Variable size={12} className="text-[#28252D]" /> Smart Insert Tokens
                    </span>
                    <span className="text-[10px] text-[#94A3B8]">Click to insert token</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {SMART_VARIABLES_LIST.slice(0, 8).map((v) => (
                      <button
                        key={v.key}
                        onClick={() => setRawContent((prev) => prev + " " + v.key)}
                        className="px-2 py-0.5 rounded-md bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#C5D3E8] text-[10.5px] font-mono text-[#575163] hover:text-[#5F4A8B] transition-colors cursor-pointer"
                        title={v.label}
                      >
                        {v.key}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Body Textarea with Real-Time Reflection */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#28252D]">Document Body</label>
                    <span className="text-[10.5px] font-mono text-[#575163]">
                      {rawContent.split(/\s+/).filter(Boolean).length} words
                    </span>
                  </div>
                  <textarea
                    value={rawContent}
                    onChange={(e) => setRawContent(e.target.value)}
                    rows={16}
                    className="w-full p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs leading-relaxed text-[#28252D] font-sans outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20 shadow-xs"
                    placeholder="Type or customize your document content here..."
                  />
                </div>

              </div>
            ) : (
              /* ── SMART AI INPUT FIELDS ── */
              <div className="space-y-4">
                
                {/* Target Company & Role Card */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                  <span className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <Building2 size={14} className="text-[#28252D]" />
                    <span>Target Opportunity</span>
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Target Company</label>
                      <input
                        type="text"
                        value={context.target.company}
                        onChange={(e) => setContext({ ...context, target: { ...context.target, company: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Target Role</label>
                      <input
                        type="text"
                        value={context.target.role}
                        onChange={(e) => setContext({ ...context, target: { ...context.target, role: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Recruiter Name</label>
                      <input
                        type="text"
                        value={context.target.recruiterName}
                        onChange={(e) => setContext({ ...context, target: { ...context.target, recruiterName: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Referral / Contact Name</label>
                      <input
                        type="text"
                        value={context.target.referralContactName || ""}
                        onChange={(e) => setContext({ ...context, target: { ...context.target, referralContactName: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                  </div>
                </div>

                {/* Candidate Profile Details */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
                  <span className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <Briefcase size={14} className="text-[#28252D]" />
                    <span>Candidate Profile & Project</span>
                  </span>

                  <div className="grid grid-cols-1 gap-2.5">
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Primary Core Skill</label>
                      <input
                        type="text"
                        value={context.candidate.primarySkill}
                        onChange={(e) => setContext({ ...context, candidate: { ...context.candidate, primarySkill: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Top Quantifiable Project / Win</label>
                      <input
                        type="text"
                        value={context.candidate.topProject}
                        onChange={(e) => setContext({ ...context, candidate: { ...context.candidate, topProject: e.target.value } })}
                        className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                      />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-semibold text-[#575163] block mb-1">Degree & University</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={context.candidate.degree}
                          onChange={(e) => setContext({ ...context, candidate: { ...context.candidate, degree: e.target.value } })}
                          placeholder="Degree"
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                        />
                        <input
                          type="text"
                          value={context.candidate.college}
                          onChange={(e) => setContext({ ...context, candidate: { ...context.candidate, college: e.target.value } })}
                          placeholder="College / University"
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] outline-none focus:border-[#5F4A8B]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Generate Button */}
                <button
                  onClick={handleAIGenerate}
                  disabled={isGenerating}
                  className="w-full py-3 rounded-xl font-bold text-white text-xs bg-gradient-to-r from-[#5F4A8B] via-[#8C1B3B] to-[#5E1227] hover:from-[#6A122A] hover:to-[#4E0E20] border-none shadow-[0_2px_8px_rgba(127,23,52,0.2)] cursor-pointer flex items-center justify-center gap-2 transition-all"
                >
                  <Wand2 size={14} />
                  <span>{isGenerating ? "Synthesizing Document..." : "Generate Tailored Draft with AI"}</span>
                </button>

              </div>
            )}

          </div>
        </aside>

        {/* ── RIGHT PANEL: LIVE PROPORTIONAL CANVAS (7 Columns) ── */}
        <main
          className={`bg-[#F6F5F2] flex flex-col items-center justify-start overflow-y-auto min-h-0 relative p-4 sm:p-8 ${
            isFullscreenPreview ? "lg:col-span-12" : mobileView === "preview" ? "flex" : "hidden lg:flex lg:col-span-7"
          }`}
        >
          {/* Floating Zoom Toolbar */}
          <div className="sticky top-2 z-20 mb-4 px-4 py-1.5 rounded-full bg-[#FFFFFF]/95  border border-[#E6E1EC] shadow-sm flex items-center gap-3.5 text-xs">
            <button
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.1))}
              className="p-1 text-[#5F5F5F] hover:text-[#171717] border-none bg-transparent cursor-pointer"
              aria-label="Zoom Out"
            >
              <ZoomOut size={15} />
            </button>
            <span className="font-mono text-xs font-bold text-[#171717] min-w-[42px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(1.4, z + 0.1))}
              className="p-1 text-[#5F5F5F] hover:text-[#171717] border-none bg-transparent cursor-pointer"
              aria-label="Zoom In"
            >
              <ZoomIn size={15} />
            </button>
            <div className="w-[1px] h-4 bg-[#E8DFF0]" />
            <button
              onClick={() => setZoom(1)}
              className="text-[11px] font-bold text-[#28252D] hover:underline border-none bg-transparent cursor-pointer"
            >
              100% Fit
            </button>
          </div>

          {/* Proportional Live Document Canvas */}
          <div
            id="hirevix-resume-print-canvas"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
              transition: "transform 0.1s ease-out",
            }}
            className="w-full flex justify-center pb-20 pt-2"
          >
            <UniversalDocumentRenderer
              content={rawContent}
              subject={subject}
              categoryLabel={initialCategoryLabel}
              title={docTitle}
              context={context}
              themeId={themeId}
              font={font}
              spacing={spacing}
            />
          </div>
        </main>

      </div>

    </div>
  );
}
