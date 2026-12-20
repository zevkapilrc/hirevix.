"use client";

import React, { Suspense, useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  RotateCcw,
  RotateCw,
  Download,
  Share2,
  FileCode,
  FileText,
  ShieldCheck,
  Check,
  ChevronDown,
  Edit2,
  Eye,
  Maximize2,
  Minimize2,
  Loader2,
  ArrowLeft,
  Sliders,
  Palette,
  LayoutTemplate,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { evaluateResumeATS } from "@/src/modules/builder/atsEvaluation";
import { useAutosave } from "@/src/modules/builder/useAutosave";
import { useResumeHistory } from "@/src/modules/builder/useResumeHistory";
import { TemplatePickerScreen } from "@/src/modules/builder/components/TemplatePickerScreen";
import { ThreePaneEditor } from "@/src/modules/builder/components/ThreePaneEditor";
import { ReviewStepScreen } from "@/src/modules/builder/components/ReviewStepScreen";
import { DownloadShareModal } from "@/src/modules/builder/components/DownloadShareModal";
import { AtsScoreDrawer } from "@/src/modules/builder/components/AtsScoreDrawer";
import { AIQuickActionsDrawer } from "@/src/modules/builder/components/AIQuickActionsDrawer";
import { AIImproveModal } from "@/src/modules/builder/components/AIImproveModal";
import { DesignPanel } from "@/src/modules/builder/components/DesignPanel";
import { LatticeLoader } from "@/src/components/ui/LatticeLoader";


function ResumeCreatePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateQueryParam = searchParams.get("template");
  const modeQueryParam = searchParams.get("mode");

  const {
    resumeData,
    setResumeData,
    templateId,
    setTemplateId,
    themeId,
    setThemeId,
    font,
    spacing,
    sectionOrder,
    updateSkills,
  } = useTemplateEngineStore();

  // Navigation View State: 'picker' | 'editor' | 'review'
  const [viewMode, setViewMode] = useState<"picker" | "editor" | "review">(() => {
    if (templateQueryParam || modeQueryParam === "editor") return "editor";
    return "picker";
  });

  // Document Title
  const [docTitle, setDocTitle] = useState(() => {
    return resumeData.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName} - Resume`
      : "Untitled Resume";
  });
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  // Synchronize title if candidate name changes initially
  useEffect(() => {
    if (resumeData.personalInfo?.fullName && docTitle === "Untitled Resume") {
      setDocTitle(`${resumeData.personalInfo.fullName} - Resume`);
    }
  }, [resumeData.personalInfo?.fullName, docTitle]);

  const lastSyncedTemplateParamRef = useRef<string | null>(null);

  // Sync template query param (?template=...) on initial arrival or param change only
  useEffect(() => {
    if (!templateQueryParam) return;
    if (lastSyncedTemplateParamRef.current === templateQueryParam) return;
    lastSyncedTemplateParamRef.current = templateQueryParam;
    setTemplateId(templateQueryParam);
    const matched = RESUME_TEMPLATES_REGISTRY.find((t) => t.id === templateQueryParam);
    if (matched?.defaultTheme) {
      setThemeId(matched.defaultTheme);
    }
    setViewMode("editor");
  }, [templateQueryParam, setTemplateId, setThemeId]);

  // Undo / Redo History Stack
  const { canUndo, canRedo, undo, redo } = useResumeHistory({
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    sectionOrder,
    onRestore: (snapshot) => {
      setResumeData(snapshot.resumeData);
    },
  });

  // Autosave
  const { status: saveStatus, forceSave: triggerSaveNow } = useAutosave({
    resumeData,
    templateId,
    themeId,
    docTitle,
  });

  // ATS Live Evaluation
  const atsMetrics = useMemo(() => {
    return evaluateResumeATS(resumeData);
  }, [resumeData]);

  // Drawers & Modals States
  const [isAtsDrawerOpen, setIsAtsDrawerOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isDesignDrawerOpen, setIsDesignDrawerOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const exportDropdownRef = useRef<HTMLDivElement>(null);

  // AI Improve Modal State
  const [aiModal, setAiModal] = useState<{
    isOpen: boolean;
    originalText: string;
    onApply: (improved: string) => void;
  }>({
    isOpen: false,
    originalText: "",
    onApply: () => {},
  });

  const handleOpenAIImprove = useCallback(
    (text: string, onApply: (improved: string) => void) => {
      setAiModal({
        isOpen: true,
        originalText: text,
        onApply,
      });
    },
    []
  );

  // Add skill from ATS keyword chip
  const handleAddSkillFromAts = useCallback(
    (skillName: string) => {
      const currentTechnical =
        typeof resumeData.skills === "object" && (resumeData.skills as any).technical
          ? ((resumeData.skills as any).technical as string[])
          : [];

      if (!currentTechnical.some((s) => s.toLowerCase() === skillName.toLowerCase())) {
        updateSkills({
          technical: [...currentTechnical, skillName],
        } as any);
      }
    },
    [resumeData.skills, updateSkills]
  );

  // Close export dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (exportDropdownRef.current && !exportDropdownRef.current.contains(e.target as Node)) {
        setIsExportMenuOpen(false);
      }
    };
    if (isExportMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExportMenuOpen]);

  // Keyboard Shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+S, Ctrl+P)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        if (canRedo) redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        triggerSaveNow();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        handleDownloadPDF();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canUndo, canRedo, undo, redo, triggerSaveNow]);

  // Prompt before leaving if unsaved changes exist
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (saveStatus === "saving") {
        e.preventDefault();
        e.returnValue = "Changes you made may not be saved.";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [saveStatus]);

  // Focus title input on edit
  useEffect(() => {
    if (isEditingTitle) {
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    }
  }, [isEditingTitle]);

  // PDF Export using native high-fidelity window.print() configured for A4
  const handleDownloadPDF = () => {
    if (typeof window === "undefined") return;
    const previousTitle = document.title;
    const cleanName = docTitle.replace(/[^a-zA-Z0-9_\- ]/g, "").trim() || "Hirevix_Resume";
    document.title = cleanName;
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 1500);
  };

  // DOCX Export
  const handleDownloadDOCX = () => {
    const fullName = resumeData.personalInfo?.fullName || "Candidate";
    const title = resumeData.personalInfo?.professionalTitle || "";
    const contacts = [
      resumeData.personalInfo?.email,
      resumeData.personalInfo?.phone,
      resumeData.personalInfo?.location,
      resumeData.personalInfo?.linkedin,
      resumeData.personalInfo?.portfolio,
    ]
      .filter(Boolean)
      .join("  |  ");

    const experienceHtml = (resumeData.experience || [])
      .map(
        (exp) => `
        <div style="margin-bottom: 12pt;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 2pt;">
            <tr>
              <td style="font-size: 11pt; font-weight: bold; color: #000000; text-align: left;">${exp.position}</td>
              <td style="font-size: 10pt; color: #575163; font-style: italic; text-align: right;">${exp.startDate} – ${exp.current ? "Present" : exp.endDate}</td>
            </tr>
            <tr>
              <td style="font-size: 10.5pt; font-weight: 600; color: #5F4A8B; text-align: left;">${exp.company}</td>
              <td style="font-size: 10pt; color: #575163; text-align: right;">${exp.location || ""}</td>
            </tr>
          </table>
          <ul style="margin-top: 3pt; margin-bottom: 6pt; padding-left: 18pt;">
            ${(exp.achievements || [])
              .map((a) => `<li style="margin-bottom: 2.5pt; font-size: 10.5pt; line-height: 1.35;">${a}</li>`)
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    const educationHtml = (resumeData.education || [])
      .map(
        (edu) => `
        <div style="margin-bottom: 8pt;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="font-size: 11pt; font-weight: bold; color: #000000;">${edu.degree} in ${edu.field}</td>
              <td style="font-size: 10pt; color: #575163; font-style: italic; text-align: right;">${edu.startDate} – ${edu.endDate}</td>
            </tr>
            <tr>
              <td style="font-size: 10pt; color: #5F4A8B;">${edu.institution}${edu.location ? ` – ${edu.location}` : ""}</td>
              <td style="font-size: 10pt; color: #575163; text-align: right;">${edu.grade ? `Grade: ${edu.grade}` : ""}</td>
            </tr>
          </table>
        </div>`
      )
      .join("");

    const skillsHtml =
      typeof resumeData.skills === "object"
        ? Object.entries(resumeData.skills)
            .filter(([_, list]) => Array.isArray(list) && list.length > 0)
            .map(
              ([cat, list]) =>
                `<p style="margin: 3pt 0; font-size: 10.5pt;"><strong style="color: #000000; text-transform: capitalize;">${cat}:</strong> ${(list as string[]).join(", ")}</p>`
            )
            .join("")
        : "";

    const fullDocHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset='utf-8'>
      <title>${fullName} - Resume</title>
      <style>
        @page { size: A4; margin: 0.75in; }
        body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; font-size: 11pt; color: #000000; line-height: 1.35; margin: 0; padding: 0; }
        h1 { font-size: 22pt; color: #000000; margin: 0 0 2pt 0; font-weight: bold; }
        .title { font-size: 12pt; color: #5F4A8B; font-weight: 600; margin-bottom: 4pt; }
        .contact { font-size: 9.5pt; color: #555555; margin-bottom: 12pt; border-bottom: 1pt solid #E6E1EC; padding-bottom: 6pt; }
        h2 { font-size: 12pt; color: #000000; border-bottom: 1.5pt solid #5F4A8B; margin-top: 12pt; margin-bottom: 6pt; text-transform: uppercase; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>${fullName}</h1>
      ${title ? `<div class="title">${title}</div>` : ""}
      ${contacts ? `<div class="contact">${contacts}</div>` : ""}
      ${resumeData.summary ? `<h2>Professional Summary</h2><p style="font-size: 10.5pt; line-height: 1.4;">${resumeData.summary}</p>` : ""}
      ${experienceHtml ? `<h2>Work Experience</h2>${experienceHtml}` : ""}
      ${educationHtml ? `<h2>Education</h2>${educationHtml}` : ""}
      ${skillsHtml ? `<h2>Key Competencies &amp; Skills</h2>${skillsHtml}` : ""}
    </body>
    </html>`;

    const blob = new Blob([fullDocHtml], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${docTitle.replace(/[^a-zA-Z0-9_\-]/g, "_")}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Plain Text Export (.txt)
  const handleExportTXT = () => {
    const fullName = resumeData.personalInfo?.fullName || "Candidate";
    const title = resumeData.personalInfo?.professionalTitle || "";
    const contacts = [
      resumeData.personalInfo?.email,
      resumeData.personalInfo?.phone,
      resumeData.personalInfo?.location,
      resumeData.personalInfo?.linkedin,
    ]
      .filter(Boolean)
      .join(" | ");

    const expText = (resumeData.experience || [])
      .map(
        (exp) =>
          `${exp.position} - ${exp.company} (${exp.startDate} - ${exp.current ? "Present" : exp.endDate})\n${exp.location || ""}\n${(exp.achievements || []).map((a) => `  * ${a}`).join("\n")}`
      )
      .join("\n\n");

    const eduText = (resumeData.education || [])
      .map(
        (edu) =>
          `${edu.degree} in ${edu.field} - ${edu.institution} (${edu.startDate} - ${edu.endDate})\n${edu.grade ? `Grade: ${edu.grade}` : ""}`
      )
      .join("\n\n");

    const content = `
================================================================================
${fullName.toUpperCase()}
${title}
${contacts}
================================================================================

PROFESSIONAL SUMMARY
${resumeData.summary || ""}

WORK EXPERIENCE
${expText}

EDUCATION
${eduText}
    `.trim();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${docTitle.replace(/[^a-zA-Z0-9_\-]/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW: STEP 0 TEMPLATE PICKER
  // ──────────────────────────────────────────────────────────────────────────
  if (viewMode === "picker") {
    return (
      <TemplatePickerScreen
        onSelectTemplate={(tId, theme) => {
          setTemplateId(tId);
          if (theme) setThemeId(theme);
          router.push(`/resume/builder?template=${tId}`);
        }}
        onStartFromScratch={() => {
          router.push(`/resume/builder?mode=scratch`);
        }}
        onImportResume={() => {
          router.push(`/resume/builder?mode=imported`);
        }}
      />
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW: STEP 8 REVIEW SCREEN
  // ──────────────────────────────────────────────────────────────────────────
  if (viewMode === "review") {
    return (
      <>
        <ReviewStepScreen
          docTitle={docTitle}
          onBackToEditor={() => setViewMode("editor")}
          onDownloadPDF={handleDownloadPDF}
          onDownloadDOCX={handleDownloadDOCX}
          onOpenShareModal={() => setIsDownloadModalOpen(true)}
        />
        <DownloadShareModal
          isOpen={isDownloadModalOpen}
          onClose={() => setIsDownloadModalOpen(false)}
          documentTitle={docTitle}
          onDownloadPDF={handleDownloadPDF}
          onDownloadDOCX={handleDownloadDOCX}
          onExportTXT={handleExportTXT}
        />
      </>
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW: STEPS 1-4 THREE-PANE EDITOR WORKSPACE
  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-[#FFFFFF] text-[#28252D] relative select-none">
      {/* ════════════════════════════════════════════════════════════════════
          1. EDITOR TOP BAR (sticky, 64px)
      ════════════════════════════════════════════════════════════════════ */}
      <header className="h-16 border-b border-[#E6E1EC] bg-[#FFFFFF] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 shadow-2xs">
        {/* Left: Back arrow, editable title, autosave status */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setViewMode("picker")}
            className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] transition-colors"
            title="Return to Template Picker"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-[#E8DFF0] hidden sm:block" />

          {/* Editable Resume Title */}
          <div className="flex items-center gap-1.5 min-w-0 max-w-[200px] sm:max-w-[260px]">
            {isEditingTitle ? (
              <input
                ref={titleInputRef}
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setIsEditingTitle(false);
                }}
                className="text-xs font-bold text-[#28252D] bg-[#FFFFFF] border border-[#5F4A8B] rounded px-1.5 py-0.5 outline-none w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsEditingTitle(true)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#28252D] hover:text-[#5F4A8B] transition-colors truncate group"
                title="Click to rename document"
              >
                <span className="truncate">{docTitle}</span>
                <Edit2 className="w-3 h-3 text-[#758196] group-hover:text-[#5F4A8B] shrink-0" />
              </button>
            )}
          </div>

          {/* Autosave Status Badge */}
          <div className="hidden lg:flex items-center gap-1 text-[11px] text-[#575163]">
            {saveStatus === "saving" ? (
              <span className="inline-flex items-center gap-1 text-[#5F4A8B] font-medium">
                <Loader2 className="w-3 h-3 animate-spin" />
                Saving…
              </span>
            ) : saveStatus === "saved" ? (
              <span className="inline-flex items-center gap-1 text-[#10B981] font-medium">
                <Check className="w-3 h-3 stroke-[2.5]" />
                Saved ✓
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[#758196]">
                Local Backup
              </span>
            )}
          </div>
        </div>

        {/* Centre: Undo / Redo */}
        <div className="hidden sm:flex items-center gap-1 bg-[#E8DFF0] p-1 rounded-xl border border-[#E6E1EC]">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="p-1 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] disabled:opacity-30 transition-all"
            title="Undo (Ctrl+Z)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            className="p-1 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] disabled:opacity-30 transition-all"
            title="Redo (Ctrl+Y)"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Template, Design, Download ▾, Share, ATS score chip */}
        <div className="flex items-center gap-2">
          {/* Template Button */}
          <button
            type="button"
            onClick={() => setViewMode("picker")}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-xs font-semibold shadow-2xs transition-colors"
          >
            <LayoutTemplate className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>Template</span>
          </button>

          {/* Design Button */}
          <button
            type="button"
            onClick={() => setIsDesignDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-xs font-semibold shadow-2xs transition-colors"
          >
            <Palette className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span className="hidden sm:inline">Design</span>
          </button>

          {/* Review Button */}
          <button
            type="button"
            onClick={() => setViewMode("review")}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#5F4A8B]/30 bg-[#E8DFF0]/60 text-[#5F4A8B] hover:bg-[#E8DFF0] text-xs font-bold transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Review</span>
          </button>

          {/* Download Dropdown */}
          <div className="relative" ref={exportDropdownRef}>
            <button
              type="button"
              onClick={() => setIsExportMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isExportMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] shadow-xl p-1 z-50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIsExportMenuOpen(false);
                    handleDownloadPDF();
                  }}
                  className="w-full text-left p-2 rounded-lg hover:bg-[#E8DFF0]/60 text-[#28252D] font-semibold flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>PDF Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsExportMenuOpen(false);
                    handleDownloadDOCX();
                  }}
                  className="w-full text-left p-2 rounded-lg hover:bg-[#E8DFF0]/60 text-[#28252D] font-semibold flex items-center gap-2"
                >
                  <FileCode className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Word DOCX</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsExportMenuOpen(false);
                    handleExportTXT();
                  }}
                  className="w-full text-left p-2 rounded-lg hover:bg-[#E8DFF0]/60 text-[#28252D] font-semibold flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5 text-[#575163]" />
                  <span>Plain TXT (ATS)</span>
                </button>
              </div>
            )}
          </div>

          {/* Share Button */}
          <button
            type="button"
            onClick={() => setIsDownloadModalOpen(true)}
            className="p-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] transition-colors"
            title="Share Resume Link"
          >
            <Share2 className="w-3.5 h-3.5 text-[#5F4A8B]" />
          </button>

          {/* ATS Score Chip */}
          <button
            type="button"
            onClick={() => setIsAtsDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8F6EF] hover:bg-[#ECF5F0] border border-[#10B981]/30 text-[#10B981] text-xs font-bold transition-all shadow-2xs cursor-pointer"
            title="Click to view ATS breakdown & keyword suggestions"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{atsMetrics.overallScore} ATS</span>
          </button>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════
          2, 3, 4. THREE PANE WORKSPACE (22% / 38% / 40%)
      ════════════════════════════════════════════════════════════════════ */}
      <ThreePaneEditor
        onOpenAIImprove={handleOpenAIImprove}
        onOpenAtsScoreDrawer={() => setIsAtsDrawerOpen(true)}
        onOpenDesignDrawer={() => setIsDesignDrawerOpen(true)}
      />

      {/* ════════════════════════════════════════════════════════════════════
          5. DESIGN PANEL SLIDE-OVER DRAWER
      ════════════════════════════════════════════════════════════════════ */}
      {isDesignDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40  flex justify-end animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl flex flex-col border-l border-[#E6E1EC] animate-in slide-in-from-right duration-200">
            <div className="p-4 px-5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#5F4A8B]" />
                <h3 className="text-sm font-bold text-[#28252D]">Document Design & Styling</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDesignDrawerOpen(false)}
                className="p-1.5 rounded-lg text-[#758196] hover:text-[#28252D] hover:bg-black/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <DesignPanel />
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          6. ATS SCORE DRAWER (floating bottom-right chip & top chip)
      ════════════════════════════════════════════════════════════════════ */}
      <AtsScoreDrawer
        isOpen={isAtsDrawerOpen}
        onClose={() => setIsAtsDrawerOpen(false)}
        onAddSkill={handleAddSkillFromAts}
      />

      {/* ════════════════════════════════════════════════════════════════════
          7. AI COPILOT QUICK ACTIONS DRAWER
      ════════════════════════════════════════════════════════════════════ */}
      <AIQuickActionsDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
      />

      {/* ════════════════════════════════════════════════════════════════════
          8. AI INLINE IMPROVE MODAL
      ════════════════════════════════════════════════════════════════════ */}
      <AIImproveModal
        isOpen={aiModal.isOpen}
        originalText={aiModal.originalText}
        onClose={() => setAiModal((prev) => ({ ...prev, isOpen: false }))}
        onApply={aiModal.onApply}
      />

      {/* ════════════════════════════════════════════════════════════════════
          9. DOWNLOAD / SHARE MODAL WITH CONFETTI
      ════════════════════════════════════════════════════════════════════ */}
      <DownloadShareModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        documentTitle={docTitle}
        onDownloadPDF={handleDownloadPDF}
        onDownloadDOCX={handleDownloadDOCX}
        onExportTXT={handleExportTXT}
      />

      {/* ════════════════════════════════════════════════════════════════════
          PRINT STYLES FOR NATIVE A4 PRINT EXPORT
      ════════════════════════════════════════════════════════════════════ */}
      <style jsx global>{`
        @media print {
          html, body, #__next, div, main, section {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            height: auto !important;
            box-shadow: none !important;
          }
          header, aside, nav, button, .print\\:hidden, [data-print-hidden="true"] {
            display: none !important;
          }
          #hirevix-live-a4-preview-doc,
          #hirevix-review-canvas {
            display: block !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 auto !important;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm !important;
            transform: none !important;
            background: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          @page {
            size: A4 portrait;
            margin: 0mm;
          }
        }
      `}</style>
    </div>
  );
}

export default function ResumeCreatePage() {
  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#FFFFFF] gap-3">
          <LatticeLoader />
          <p className="text-xs font-semibold text-[#575163]">
            Initializing Resume Studio...
          </p>
        </div>
      }
    >
      <ResumeCreatePageContent />
    </Suspense>
  );
}
