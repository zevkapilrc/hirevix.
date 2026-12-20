"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { TopApplicationBar } from "./components/TopApplicationBar";
import { LeftEditorPanel } from "./components/LeftEditorPanel";
import { CenterCanvas } from "./components/CenterCanvas";
import { RightAIPanel } from "./components/RightAIPanel";
import { AIImproveModal } from "./components/AIImproveModal";
import { ShareModal } from "./components/ShareModal";
import { useAutosave } from "./useAutosave";
import { useResumeHistory } from "./useResumeHistory";
import { evaluateResumeATS } from "./atsEvaluation";

export function ResumeBuilderWorkspace() {
  const { resumeData, setResumeData, templateId, themeId, font, spacing, sectionOrder } =
    useTemplateEngineStore();

  // Document Title
  const [docTitle, setDocTitle] = useState(() => {
    return resumeData.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName} - Resume`
      : "Software Engineer Resume";
  });

  // Keep document title synced if full name changes initially
  useEffect(() => {
    if (resumeData.personalInfo?.fullName && docTitle === "Software Engineer Resume") {
      setDocTitle(`${resumeData.personalInfo.fullName} - Resume`);
    }
  }, [resumeData.personalInfo?.fullName, docTitle]);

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

  // Workspace UI States
  const [activeTab, setActiveTab] = useState<"content" | "design">("content");
  const [isAiOpen, setIsAiOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<"edit" | "preview" | "ai">("edit");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // AI Improvement Modal State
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

  // Keyboard Shortcuts (Ctrl+Z, Ctrl+Shift+Z, Ctrl+S, Ctrl+P)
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

  // Fullscreen toggle
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  // PDF Export using native high-fidelity window.print() configured for A4
  const handleDownloadPDF = () => {
    if (typeof window === "undefined") return;
    const previousTitle = document.title;
    // Set clean candidate document title for browser print dialog
    const cleanName = docTitle.replace(/[^a-zA-Z0-9_\- ]/g, "").trim() || "Hirevix_Resume";
    document.title = cleanName;
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 1500);
  };

  // DOCX / Word Document Export with rich typography, styled tables, and formatted bullets
  const handleDownloadDOCX = () => {
    const fullName = resumeData.personalInfo?.fullName || "Candidate";
    const title = resumeData.personalInfo?.professionalTitle || "";
    const contacts = [
      resumeData.personalInfo?.email,
      resumeData.personalInfo?.phone,
      resumeData.personalInfo?.location,
      resumeData.personalInfo?.linkedin,
      resumeData.personalInfo?.portfolio,
    ].filter(Boolean).join("  |  ");

    const experienceHtml = (resumeData.experience || [])
      .map(
        (exp) => `
        <div style="margin-bottom: 12pt;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 2pt;">
            <tr>
              <td style="font-size: 11pt; font-weight: bold; color: #171717; text-align: left;">${exp.position}</td>
              <td style="font-size: 10pt; color: #626262; font-style: italic; text-align: right;">${exp.startDate} – ${exp.current ? "Present" : exp.endDate}</td>
            </tr>
            <tr>
              <td style="font-size: 10.5pt; font-weight: 600; color: #000000; text-align: left;">${exp.company}</td>
              <td style="font-size: 10pt; color: #626262; text-align: right;">${exp.location || ""}</td>
            </tr>
          </table>
          <ul style="margin-top: 3pt; margin-bottom: 6pt; padding-left: 18pt;">
            ${(exp.achievements || []).map((a) => `<li style="margin-bottom: 2.5pt; font-size: 10.5pt; line-height: 1.35;">${a}</li>`).join("")}
          </ul>
        </div>`
      ).join("");

    const educationHtml = (resumeData.education || [])
      .map(
        (edu) => `
        <div style="margin-bottom: 8pt;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="font-size: 11pt; font-weight: bold; color: #171717;">${edu.degree} in ${edu.field}</td>
              <td style="font-size: 10pt; color: #626262; font-style: italic; text-align: right;">${edu.startDate} – ${edu.endDate}</td>
            </tr>
            <tr>
              <td style="font-size: 10pt; color: #000000; font-weight: 600;">${edu.institution}${edu.location ? ` – ${edu.location}` : ""}</td>
              <td style="font-size: 10pt; color: #626262; text-align: right;">${edu.grade ? `Grade: ${edu.grade}` : ""}</td>
            </tr>
          </table>
        </div>`
      ).join("");

    const skillsHtml = typeof resumeData.skills === "object"
      ? Object.entries(resumeData.skills)
          .filter(([_, list]) => Array.isArray(list) && list.length > 0)
          .map(([cat, list]) => `<p style="margin: 3pt 0; font-size: 10.5pt;"><strong style="color: #171717; text-transform: capitalize;">${cat}:</strong> ${(list as string[]).join(", ")}</p>`)
          .join("")
      : "";

    const projectsHtml = (resumeData.projects || [])
      .map(
        (proj) => `
        <div style="margin-bottom: 8pt;">
          <p style="margin: 0; font-size: 11pt; font-weight: bold; color: #171717;">${proj.name} ${proj.technologies ? `<span style="font-size: 10pt; font-weight: normal; color: #626262;">| ${proj.technologies}</span>` : ""}</p>
          <p style="margin: 2pt 0; font-size: 10.5pt; color: #333333;">${proj.description || ""}</p>
        </div>`
      ).join("");

    const fullDocHtml = `
    <!DOCTYPE html>
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${fullName} - Resume</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page { size: A4; margin: 0.75in; }
        body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; font-size: 11pt; color: #171717; line-height: 1.35; margin: 0; padding: 0; }
        h1 { font-size: 22pt; color: #000000; margin: 0 0 2pt 0; font-weight: bold; letter-spacing: 0.5pt; }
        .title { font-size: 12pt; color: #000000; font-weight: 600; margin-bottom: 4pt; }
        .contact { font-size: 9.5pt; color: #555555; margin-bottom: 12pt; border-bottom: 1pt solid #E6E1EC; padding-bottom: 6pt; }
        h2 { font-size: 12pt; color: #000000; border-bottom: 1.5pt solid #000000; margin-top: 12pt; margin-bottom: 6pt; text-transform: uppercase; letter-spacing: 0.8pt; padding-bottom: 2pt; font-weight: bold; }
        p { margin: 3pt 0 6pt 0; }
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
      ${projectsHtml ? `<h2>Key Projects</h2>${projectsHtml}` : ""}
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

  // Plain Text ATS Export (.txt)
  const handleExportTXT = () => {
    const fullName = resumeData.personalInfo?.fullName || "Candidate";
    const title = resumeData.personalInfo?.professionalTitle || "";
    const contacts = [
      resumeData.personalInfo?.email,
      resumeData.personalInfo?.phone,
      resumeData.personalInfo?.location,
      resumeData.personalInfo?.linkedin,
      resumeData.personalInfo?.portfolio,
    ].filter(Boolean).join(" | ");

    const expText = (resumeData.experience || [])
      .map((exp) => `${exp.position} - ${exp.company} (${exp.startDate} - ${exp.current ? "Present" : exp.endDate})\n${exp.location || ""}\n${(exp.achievements || []).map((a) => `  * ${a}`).join("\n")}`)
      .join("\n\n");

    const eduText = (resumeData.education || [])
      .map((edu) => `${edu.degree} in ${edu.field} - ${edu.institution} (${edu.startDate} - ${edu.endDate})\n${edu.grade ? `Grade: ${edu.grade}` : ""}`)
      .join("\n\n");

    const skillsText = typeof resumeData.skills === "object"
      ? Object.entries(resumeData.skills)
          .filter(([_, list]) => Array.isArray(list) && list.length > 0)
          .map(([cat, list]) => `${cat.toUpperCase()}: ${(list as string[]).join(", ")}`)
          .join("\n")
      : "";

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

SKILLS & COMPETENCIES
${skillsText}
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

  // JSON Export
  const handleExportJSON = () => {
    const exportPayload = {
      version: "Hirevix.-4.0",
      exportedAt: new Date().toISOString(),
      metadata: {
        title: docTitle,
        templateId,
        themeId,
        font,
        spacing,
        sectionOrder,
      },
      resumeData,
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${docTitle.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full h-full overflow-hidden flex flex-col bg-[#FFFFFF] text-navy-900 relative">
      {/* ── 1. TOP APPLICATION BAR ── */}
      <TopApplicationBar
        docTitle={docTitle}
        onDocTitleChange={setDocTitle}
        saveStatus={saveStatus}
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        atsMetrics={atsMetrics}
        onOpenAtsDrawer={() => setIsAiOpen(true)}
        isAiOpen={isAiOpen}
        onToggleAi={() => setIsAiOpen((prev) => !prev)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        onDownloadPDF={handleDownloadPDF}
        onDownloadDOCX={handleDownloadDOCX}
        onExportTXT={handleExportTXT}
        onExportJSON={handleExportJSON}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        activeMobileTab={activeMobileTab}
        onChangeMobileTab={setActiveMobileTab}
      />

      {/* ── 2. THREE-ZONE WORKSPACE BODY ── */}
      <div className="flex-1 flex flex-row overflow-hidden relative w-full min-w-0 max-w-full">
        {/* LEFT PANEL: Editor & Design */}
        <div
          className={`h-full ${
            activeMobileTab === "edit" ? "flex" : "hidden"
          } md:flex shrink-0 z-20`}
        >
          <LeftEditorPanel
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onAIImprove={handleOpenAIImprove}
          />
        </div>

        {/* CENTER PANEL: Live A4 Canvas */}
        <div
          className={`h-full flex-1 min-w-0 overflow-hidden ${
            activeMobileTab === "preview" ? "flex" : "hidden"
          } md:flex flex-col relative z-10`}
        >
          <CenterCanvas
            onToggleAIPanel={() => setIsAiOpen((prev) => !prev)}
            isAIPanelOpen={isAiOpen}
          />
        </div>

        {/* RIGHT PANEL: Hirevix. AI Copilot & ATS Evaluation */}
        {/* Responsive containment: Cannot overflow right side of the screen */}
        <div
          className={`h-full ${
            activeMobileTab === "ai"
              ? "flex fixed inset-y-0 right-0 z-50 w-full sm:w-[380px] max-w-full"
              : isAiOpen
              ? "hidden md:flex fixed 2xl:relative right-0 top-0 bottom-0 z-40 2xl:z-20 shadow-2xl 2xl:shadow-none max-w-full"
              : "hidden"
          } shrink-0`}
        >
          <RightAIPanel
            isOpen={isAiOpen || activeMobileTab === "ai"}
            onClose={() => setIsAiOpen(false)}
            onAIImprove={handleOpenAIImprove}
          />
        </div>
      </div>

      {/* ── 3. MODALS ── */}
      <AIImproveModal
        isOpen={aiModal.isOpen}
        originalText={aiModal.originalText}
        onClose={() => setAiModal((prev) => ({ ...prev, isOpen: false }))}
        onApply={aiModal.onApply}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        documentTitle={docTitle}
      />

      {/* ── 4. PRINT CSS STYLES FOR ACCURATE A4 PDF EXPORT ── */}
      <style jsx global>{`
        @media print {
          /* Reset root containers for print flow */
          html, body, #__next, div, main, section {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            height: auto !important;
            max-height: none !important;
            position: static !important;
            box-shadow: none !important;
          }

          /* Hide ALL UI chrome during printing */
          header,
          aside,
          nav,
          .sticky,
          button,
          .print\\:hidden,
          [data-print-hidden="true"],
          .floating-canvas-bar {
            display: none !important;
          }

          /* Reset zoom scale wrapper so A4 renders at 100% natural size */
          #hirevix-canvas-scale-wrapper,
          div[style*="transform"] {
            transform: none !important;
            margin: 0 auto !important;
            padding: 0 !important;
          }

          /* Show only the live A4 document canvas with exact dimensions & colors */
          #hirevix-live-a4-canvas {
            display: block !important;
            box-shadow: none !important;
            border: none !important;
            margin: 0 auto !important;
            padding: 0 !important;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm !important;
            transform: none !important;
            background: #ffffff !important;
            color: #171717 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            page-break-after: auto !important;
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
