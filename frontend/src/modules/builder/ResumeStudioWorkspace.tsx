"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ResumeData, SectionId, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import { StudioHeader } from "./components/StudioHeader";
import { SectionNavRail, CANONICAL_SECTION_METAS } from "./components/SectionNavRail";
import { FocusedSectionEditor } from "./components/FocusedSectionEditor";
import { LiveDocumentPreview, PaperSize } from "./components/LiveDocumentPreview";
import { DesignPanel } from "./components/DesignPanel";
import { TemplatesPanel } from "./components/TemplatesPanel";
import { ContentSidePanel } from "./components/ContentSidePanel";
import { RightStudioPanel, RightStudioTab } from "./components/RightStudioPanel";
import { QualityAssistantDrawer } from "./components/QualityAssistantDrawer";
import { TemplateCustomizerDrawer, CustomizerInitialTab } from "./components/TemplateCustomizerDrawer";
import { FixMistakesDrawer } from "./components/FixMistakesDrawer";
import { CheckAndTailorDrawer } from "./components/CheckAndTailorDrawer";
import { RearrangeSectionsModal } from "./components/RearrangeSectionsModal";
import { VersionManagerModal } from "./components/VersionManagerModal";
import { AIStudioAssistantModal, AIStudioMode } from "./components/AIStudioAssistantModal";
import { MobileBottomActionBar, MobileStudioMode } from "./components/MobileBottomActionBar";
import { useResumeVersions, ResumeVersion } from "./useResumeVersions";
import { useResumeHistory } from "./useResumeHistory";
import { useAutosave } from "./useAutosave";
import { evaluateResumeQuality } from "./qualityAssistant";
import { extractAndAdaptResumeFile } from "./utils/uploadResumeToStudio";
import toast from "react-hot-toast";

const ALL_SECTION_KEYS = CANONICAL_SECTION_METAS.map((m) => m.key);

export function ResumeStudioWorkspace() {
  const router = useRouter();

  const {
    resumeData,
    setResumeData,
    templateId,
    setTemplateId,
    themeId,
    setThemeId,
    font,
    setFont,
    spacing,
    setSpacing,
    sectionOrder: storeSectionOrder,
    setSectionOrder: setStoreSectionOrder,
    previewBackgroundPattern,
    setPreviewBackgroundPattern,
  } = useTemplateEngineStore();

  // ── Document Title ──
  const [docTitle, setDocTitle] = useState(() => {
    return resumeData?.personalInfo?.fullName
      ? `${resumeData.personalInfo.fullName} - Resume`
      : "Software Engineer Resume";
  });

  // Keep title updated if fullName was initially empty
  useEffect(() => {
    if (resumeData?.personalInfo?.fullName && docTitle === "Software Engineer Resume") {
      setDocTitle(`${resumeData.personalInfo.fullName} - Resume`);
    }
  }, [resumeData?.personalInfo?.fullName, docTitle]);

  // ── Section Ordering & Visibility ──
  // Ensure all 14 canonical sections exist in navigation order (exclude legacy duplicate unmapped 'skills' key)
  const [activeSectionOrder, setActiveSectionOrder] = useState<string[]>(() => {
    const existing = (storeSectionOrder as string[]).filter((k) => k !== "skills");
    const combined = [...existing];
    ALL_SECTION_KEYS.forEach((key) => {
      if (key !== "skills" && !combined.includes(key)) {
        combined.push(key);
      }
    });
    return combined;
  });

  const [activeSection, setActiveSection] = useState<string>("personalInfo");
  const [hiddenSections, setHiddenSections] = useState<string[]>([]);

  // ── Version Management ──
  const {
    versions,
    activeVersion,
    activeVersionId,
    createVersion,
    duplicateVersion,
    renameVersion,
    deleteVersion,
    switchVersion,
    saveActiveVersion,
  } = useResumeVersions(resumeData, templateId, themeId, (targetVersion: ResumeVersion) => {
    setResumeData(targetVersion.resumeData);
    setTemplateId(targetVersion.templateId);
    setThemeId(targetVersion.themeId);
    setDocTitle(targetVersion.title);
  });

  // ── Undo / Redo History Stack ──
  const { canUndo, canRedo, undo, redo } = useResumeHistory({
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    sectionOrder: storeSectionOrder,
    onRestore: (snapshot) => {
      setResumeData(snapshot.resumeData);
      if (snapshot.templateId) setTemplateId(snapshot.templateId);
      if (snapshot.themeId) setThemeId(snapshot.themeId);
    },
  });

  // ── Autosave ──
  const { status: saveStatus, lastSavedFormatted, forceSave: triggerSaveNow } = useAutosave({
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    docTitle,
  });

  // Keep active version persisted when saving
  useEffect(() => {
    if (saveStatus === "saved") {
      saveActiveVersion(resumeData, templateId, themeId, docTitle);
    }
  }, [saveStatus, resumeData, templateId, themeId, docTitle, saveActiveVersion]);

  // ── Quality Assistant Real-Time Score ──
  const qualityReport = useMemo(() => {
    return evaluateResumeQuality(resumeData);
  }, [resumeData]);

  // ── Drawers, Panels & Canvas State ──
  const [isContentPanelOpen, setIsContentPanelOpen] = useState(true);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [activeRightTab, setActiveRightTab] = useState<RightStudioTab>("design");
  const [previewZoom, setPreviewZoom] = useState<number>(85);
  const [paperSize, setPaperSize] = useState<PaperSize>("a4");
  const [isQualityDrawerOpen, setIsQualityDrawerOpen] = useState(false);
  const [isCustomizerDrawerOpen, setIsCustomizerDrawerOpen] = useState(false);
  const [customizerTab, setCustomizerTab] = useState<CustomizerInitialTab>("templates");
  const [isFixMistakesOpen, setIsFixMistakesOpen] = useState(false);
  const [isCheckAndTailorOpen, setIsCheckAndTailorOpen] = useState(false);
  const [isRearrangeOpen, setIsRearrangeOpen] = useState(false);
  const [isRearrangeMode, setIsRearrangeMode] = useState(false);
  const [isVersionModalOpen, setIsVersionModalOpen] = useState(false);
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);
  const [isUploadingResume, setIsUploadingResume] = useState(false);

  const handleUploadResumeFile = useCallback(
    async (file: File) => {
      setIsUploadingResume(true);
      const loadingId = toast.loading(`Extracting content from ${file.name}...`);
      try {
        const { resumeData: extracted } = await extractAndAdaptResumeFile(file);
        setResumeData(extracted);
        if (extracted.personalInfo?.fullName) {
          setDocTitle(`${extracted.personalInfo.fullName} - Resume`);
        }
        setActiveSection("personalInfo");
        toast.success("Resume extracted and auto-filled into Hirevix Studio!", {
          id: loadingId,
        });
      } catch (err: any) {
        toast.error(err?.message || "Failed to extract resume content.", {
          id: loadingId,
        });
      } finally {
        setIsUploadingResume(false);
      }
    },
    [setResumeData]
  );

  // Compute detected mistakes count for badge
  const mistakesCount = useMemo(() => {
    let count = 0;
    if (!resumeData.personalInfo?.linkedin) count++;
    if (!resumeData.personalInfo?.github && !resumeData.personalInfo?.portfolio) count++;
    (resumeData.experience || []).forEach((e) => {
      (e.achievements || []).forEach((b) => {
        if (/^(Responsible for|Helped to|Worked on|Handled)/i.test(b.trim())) count++;
        if (!/\d+%?|\$\d+|\b\d+\b/.test(b) && b.length > 25) count++;
      });
    });
    return Math.min(count, 9);
  }, [resumeData]);

  // Mobile mode: "edit" | "preview" | "customize"
  const [mobileMode, setMobileMode] = useState<MobileStudioMode>("edit");

  // Responsive viewport mode detection (Desktop >= 1024px, Tablet 768..1023px, Mobile < 768px)
  const [viewportWidth, setViewportWidth] = useState<number>(1440);
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  const isMobile = viewportWidth < 768;

  useEffect(() => {
    const syncBreakpoint = () => {
      const w = window.innerWidth;
      setViewportWidth(w);
      if (w < 1024) {
        setIsContentPanelOpen(false);
        setIsRightPanelOpen(false);
        if (w < 640) {
          setPreviewZoom(Math.max(38, Math.floor(((w - 24) / 794) * 100)));
        } else {
          setPreviewZoom(Math.min(82, Math.floor(((w - 88) / 794) * 100)));
        }
      } else if (w < 1280) {
        setIsContentPanelOpen(true);
        setIsRightPanelOpen(false);
        setPreviewZoom(68);
      } else {
        setIsContentPanelOpen(true);
        setIsRightPanelOpen(false);
        setPreviewZoom(85);
      }
    };
    syncBreakpoint();
    window.addEventListener("resize", syncBreakpoint);
    return () => window.removeEventListener("resize", syncBreakpoint);
  }, []);

  // Lock background scroll & enable Escape key for Tablet overlay drawers
  useEffect(() => {
    if (!isTablet || (!isContentPanelOpen && !isRightPanelOpen)) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsContentPanelOpen(false);
        setIsRightPanelOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isTablet, isContentPanelOpen, isRightPanelOpen]);

  // AI Assistant Modal State
  const [aiModal, setAiModal] = useState<{
    isOpen: boolean;
    originalText: string;
    sectionContext: string;
    mode: AIStudioMode;
    onApply: (improved: string) => void;
  }>({
    isOpen: false,
    originalText: "",
    sectionContext: "Experience Bullet",
    mode: "star_bullet",
    onApply: () => {},
  });

  const handleOpenAIAssistant = useCallback(
    (text: string, context: string, mode: AIStudioMode, onApply: (improved: string) => void) => {
      setAiModal({
        isOpen: true,
        originalText: text,
        sectionContext: context,
        mode,
        onApply,
      });
    },
    []
  );

  const handleGlobalAITrigger = () => {
    if (activeSection === "summary") {
      handleOpenAIAssistant(
        resumeData.summary || "",
        "Professional Summary",
        "executive_summary",
        (newText) => {
          setResumeData({ ...resumeData, summary: newText });
        }
      );
    } else {
      const firstExpBullet = resumeData.experience?.[0]?.achievements?.[0] || "";
      handleOpenAIAssistant(
        firstExpBullet,
        "Work Experience",
        "star_bullet",
        (newText) => {
          if (resumeData.experience?.[0]) {
            const exp = [...resumeData.experience];
            exp[0].achievements = [newText, ...(exp[0].achievements?.slice(1) || [])];
            setResumeData({ ...resumeData, experience: exp });
          }
        }
      );
    }
  };

  // Section visibility toggle
  const handleToggleSectionVisibility = useCallback((sectionKey: string) => {
    setHiddenSections((prev) =>
      prev.includes(sectionKey) ? prev.filter((k) => k !== sectionKey) : [...prev, sectionKey]
    );
  }, []);

  // Section reordering
  const handleReorderSections = useCallback(
    (newOrder: string[]) => {
      setActiveSectionOrder(newOrder);
      // Synchronize canonical SectionIds back to store
      const validStoreIds = newOrder.filter((k) =>
        ["summary", "experience", "projects", "skills", "education", "certifications", "achievements", "languages", "volunteer", "publications", "customSections"].includes(k)
      ) as SectionId[];
      setStoreSectionOrder(validStoreIds);
    },
    [setStoreSectionOrder]
  );

  // Add custom section
  const handleAddCustomSection = useCallback(() => {
    const newId = `custom_${Date.now()}`;
    const newSec = {
      id: newId,
      title: "Special Honors & Projects",
      content: "Custom domain achievements and special recognitions.",
      items: ["Delivered specialized production deployment under SLA."],
    };
    setResumeData({
      ...resumeData,
      customSections: [...(resumeData.customSections || []), newSec],
    });
    setActiveSection("customSections");
  }, [resumeData, setResumeData]);

  const [isExportingPDF, setIsExportingPDF] = useState(false);

  // High-Fidelity Direct Multi-Page A4 PDF Export (Exact 210x297mm per sheet, zero extra UI/pages)
  const handleDownloadPDF = async () => {
    if (isExportingPDF) return;
    if (previewBackgroundPattern) {
      setPreviewBackgroundPattern(undefined);
      toast("Locked PRO background preview cleared for PDF export. Upgrade to export Pro backgrounds.");
    }

    // Prefer active preview's unscaled A4 sheets (preserving DOM overflow pagination),
    // falling back to print source if mobile Edit/Customize tab has preview unmounted.
    const visibleSheets = Array.from(
      document.querySelectorAll("#resume-live-preview-paper .resume-sheet-container")
    ).filter((el) => (el as HTMLElement).offsetParent !== null) as HTMLElement[];

    const printSource = document.getElementById("hyrevix-pdf-print-source");
    const sourceSheets =
      visibleSheets.length > 0
        ? visibleSheets
        : (Array.from(printSource?.querySelectorAll(".resume-sheet-container") || []) as HTMLElement[]);

    if (sourceSheets.length === 0) {
      window.print();
      return;
    }

    try {
      setIsExportingPDF(true);
      const [{ default: html2canvas }, jspdfMod] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const JsPDFCtor = (jspdfMod as any).jsPDF || (jspdfMod as any).default;

      const cleanDocTitle = (docTitle || "Hyrevix_Resume")
        .replace(/[^a-zA-Z0-9_\-\s]/g, "")
        .trim()
        .replace(/\s+/g, "_");
      const filename = `${cleanDocTitle || "Hyrevix_Resume"}.pdf`;

      const A4_W_PX = 794;
      const A4_H_PX = 1122;
      const A4_W_MM = 210;
      const A4_H_MM = 297;

      const renderSheetClone = (sheetEl: HTMLElement): HTMLElement => {
        const host = document.createElement("div");
        host.style.position = "fixed";
        host.style.left = "-99999px";
        host.style.top = "0";
        host.style.width = `${A4_W_PX}px`;
        host.style.minHeight = `${A4_H_PX}px`;
        host.style.backgroundColor = "#ffffff";
        host.style.zIndex = "-9999";
        host.style.pointerEvents = "none";

        const clone = sheetEl.cloneNode(true) as HTMLElement;
        clone.querySelectorAll('[data-html2pdf-ignore="true"], .print\\:hidden').forEach((el) => el.remove());
        clone.style.transform = "none";
        clone.style.margin = "0";
        clone.style.width = `${A4_W_PX}px`;
        clone.style.maxWidth = `${A4_W_PX}px`;
        clone.style.minHeight = `${A4_H_PX}px`;
        clone.style.boxShadow = "none";
        clone.style.border = "none";
        clone.style.backgroundColor = "#ffffff";

        host.appendChild(clone);
        document.body.appendChild(host);
        return host;
      };

      const pdf = new JsPDFCtor({
        unit: "mm",
        format: "a4",
        orientation: "portrait",
        compress: true,
      });

      for (let i = 0; i < sourceSheets.length; i++) {
        const host = renderSheetClone(sourceSheets[i]);
        try {
          const canvas = await html2canvas(host, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: "#ffffff",
            width: A4_W_PX,
            windowWidth: A4_W_PX,
          });
          const imgData = canvas.toDataURL("image/jpeg", 0.98);
          const naturalMmH = (canvas.height / canvas.width) * A4_W_MM;
          const fitScale = naturalMmH > A4_H_MM ? A4_H_MM / naturalMmH : 1;
          const drawW = A4_W_MM * fitScale;
          const drawH = naturalMmH * fitScale;
          const offsetX = (A4_W_MM - drawW) / 2;

          if (i > 0) {
            pdf.addPage("a4", "portrait");
          }
          pdf.setFillColor(255, 255, 255);
          pdf.rect(0, 0, A4_W_MM, A4_H_MM, "F");
          pdf.addImage(imgData, "JPEG", offsetX, 0, drawW, drawH, undefined, "FAST");
        } finally {
          host.remove();
        }
      }

      pdf.save(filename);
    } catch (err) {
      console.warn("Direct PDF generation fallback to print:", err);
      window.print();
    } finally {
      setIsExportingPDF(false);
    }
  };

  // Keyboard Shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+P)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingText = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable)
      );

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        if (isEditingText) return;
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        if (isEditingText) return;
        e.preventDefault();
        if (canRedo) redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        handleDownloadPDF();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  // JSON Export Event Listener from StudioHeader menu
  useEffect(() => {
    const handleExportJson = () => {
      const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(docTitle || "Hirevix_Resume").replace(/\s+/g, "_")}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };
    window.addEventListener("hirevix-export-json", handleExportJson);
    return () => window.removeEventListener("hirevix-export-json", handleExportJson);
  }, [resumeData, docTitle]);

  return (
    <div className="flex flex-col h-full w-full bg-[#FFFFFF] text-navy-900 overflow-hidden relative select-none">
      {/* ── 1. STUDIO HEADER (2-ROW SPACIOUS ENHANCV-GRADE TOP BAR) ── */}
      <div className="print:hidden shrink-0">
        <StudioHeader
          docTitle={docTitle}
          onUpdateDocTitle={setDocTitle}
          saveStatus={saveStatus}
          lastSavedFormatted={lastSavedFormatted}
          qualityScore={qualityReport.score}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={undo}
          onRedo={redo}
          onOpenFixMistakes={() => setIsFixMistakesOpen(true)}
          mistakesCount={mistakesCount}
          onOpenCheckAndTailor={() => setIsCheckAndTailorOpen(true)}
          onOpenRearrange={() => setIsRearrangeOpen(true)}
          isRearrangeMode={isRearrangeOpen || isRearrangeMode}
          onUploadResumeFile={handleUploadResumeFile}
          isUploadingResume={isUploadingResume}
          onOpenTemplates={() => {
            setActiveRightTab("templates");
            if (isMobile) setMobileMode("customize");
            else {
              if (isTablet) setIsContentPanelOpen(false);
              setIsRightPanelOpen(true);
            }
          }}
          onOpenDesign={() => {
            setActiveRightTab("design");
            if (isMobile) setMobileMode("customize");
            else {
              if (isTablet) setIsContentPanelOpen(false);
              setIsRightPanelOpen(true);
            }
          }}
          onOpenQualityAssistant={() => setIsQualityDrawerOpen(true)}
          onOpenAIAssistant={handleGlobalAITrigger}
          onOpenVersionManager={() => setIsVersionModalOpen(true)}
          onOpenATSAnalyzer={() => router.push("/resume/analyze")}
          onDownloadPDF={handleDownloadPDF}
          isExportingPDF={isExportingPDF}
          isPreviewVisible={isPreviewVisible}
          onTogglePreview={() => setIsPreviewVisible(!isPreviewVisible)}
          activeVersionTitle={activeVersion?.title}
          isContentPanelOpen={isMobile ? mobileMode === "edit" : isContentPanelOpen}
          onToggleContentPanel={() => {
            if (isMobile) {
              setMobileMode((prev) => (prev === "edit" ? "preview" : "edit"));
            } else {
              if (viewportWidth < 1366) setIsRightPanelOpen(false);
              setIsContentPanelOpen((prev) => !prev);
            }
          }}
          isRightPanelOpen={isMobile ? mobileMode === "customize" : isRightPanelOpen}
          activeRightTab={activeRightTab}
          onSelectRightTab={(tab) => {
            if (isMobile) {
              setActiveRightTab(tab);
              setMobileMode("customize");
              return;
            }
            if (isRightPanelOpen && activeRightTab === tab) {
              setIsRightPanelOpen(false);
            } else {
              if (viewportWidth < 1366) setIsContentPanelOpen(false);
              setActiveRightTab(tab);
              setIsRightPanelOpen(true);
            }
          }}
          zoom={previewZoom}
          onChangeZoom={setPreviewZoom}
          paperSize={paperSize}
          onChangePaperSize={setPaperSize}
        />
      </div>

      {/* ── 2. DESKTOP (>= 1024px 3-PANEL) & TABLET (768px-1023px DRAWER OVERLAYS) WORKSPACE ── */}
      <div className="hidden md:flex flex-1 min-h-0 overflow-hidden relative print:hidden bg-[#FFFFFF]">
        {/* Tablet Backdrop for Overlay Drawers (prevents background interaction/scroll when open on < 1024px) */}
        {(isContentPanelOpen || isRightPanelOpen) && (
          <div
            onClick={() => {
              setIsContentPanelOpen(false);
              setIsRightPanelOpen(false);
            }}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            className="lg:hidden absolute inset-0 bg-[#0F172A]/25 backdrop-blur-[1px] z-30 overscroll-none touch-none"
            aria-hidden="true"
          />
        )}

        {/* LEFT SIDE: Inline on >= 1024px Desktop, Slide-Over Drawer on 768px-1023px Tablet */}
        <AnimatePresence initial={false}>
          {isContentPanelOpen && (
            <motion.div
              key="left-content-sidebar"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full shrink-0 overflow-hidden flex md:absolute md:inset-y-0 md:left-0 md:z-40 lg:static lg:z-10"
            >
              <motion.div
                initial={{ x: -28 }}
                animate={{ x: 0 }}
                exit={{ x: -28 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full flex"
              >
                <ContentSidePanel
                  activeSection={activeSection}
                  onSelectSection={setActiveSection}
                  sectionOrder={activeSectionOrder}
                  hiddenSections={hiddenSections}
                  onToggleSectionVisibility={handleToggleSectionVisibility}
                  resumeData={resumeData}
                  onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
                  onAddCustomSection={handleAddCustomSection}
                  onOpenAIAssistant={handleOpenAIAssistant}
                  onClose={() => setIsContentPanelOpen(false)}
                  className={isTablet ? "w-[320px] max-w-[88vw] shadow-2xl" : ""}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTER: Strictly Centered Live A4 Resume Stage */}
        <main className="flex-1 min-w-0 h-full overflow-hidden flex flex-col bg-[#F4F3FA]">
          <LiveDocumentPreview
            resumeData={resumeData}
            hiddenSections={hiddenSections}
            templateId={templateId}
            themeId={themeId}
            font={font}
            spacing={spacing}
            isExpanded={!isContentPanelOpen && !isRightPanelOpen}
            onToggleExpand={() => {
              const anyOpen = isContentPanelOpen || isRightPanelOpen;
              setIsContentPanelOpen(!anyOpen);
              setIsRightPanelOpen(!anyOpen);
            }}
            onOpenCustomizer={() => {
              setActiveRightTab("design");
              if (isTablet) setIsContentPanelOpen(false);
              setIsRightPanelOpen(true);
            }}
            onDownloadPDF={handleDownloadPDF}
            isExportingPDF={isExportingPDF}
            onAddSection={handleAddCustomSection}
            onRearrange={() => setIsRearrangeOpen(true)}
            isRearrangeMode={isRearrangeMode}
            onToggleRearrangeMode={() => setIsRearrangeMode((prev) => !prev)}
            onToggleSectionVisibility={handleToggleSectionVisibility}
            onOpenAI={handleGlobalAITrigger}
            qualityScore={qualityReport.score}
            onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
            onFocusSection={(secKey) => setActiveSection(secKey)}
            onOpenAIAssistant={handleOpenAIAssistant}
            zoom={previewZoom}
            onChangeZoom={setPreviewZoom}
            paperSize={paperSize}
            onChangePaperSize={setPaperSize}
            hideToolbar={true}
          />
        </main>

        {/* RIGHT SIDE: Inline on >= 1024px Desktop, Slide-Over Drawer on 768px-1023px Tablet */}
        <AnimatePresence initial={false}>
          {isRightPanelOpen && (
            <motion.div
              key="right-studio-sidebar"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full shrink-0 overflow-hidden flex md:absolute md:inset-y-0 md:right-0 md:z-40 lg:static lg:z-10"
            >
              <motion.div
                initial={{ x: 28 }}
                animate={{ x: 0 }}
                exit={{ x: 28 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full flex"
              >
                <RightStudioPanel
                  activeTab={activeRightTab}
                  onSelectTab={setActiveRightTab}
                  onClose={() => setIsRightPanelOpen(false)}
                  className={isTablet ? "w-[310px] max-w-[88vw] shadow-2xl" : ""}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 3. MOBILE WORKSPACE (< 768px — REUSES FULL-FIDELITY LEFT, CENTER & RIGHT PANELS) ── */}
      <div className="md:hidden flex-1 flex flex-col min-h-0 overflow-hidden pb-16 print:hidden bg-white">
        {/* Mobile Mode 1: Complete Left ContentSidePanel (All 14 sections, Add, Visibility, AI) */}
        {mobileMode === "edit" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <ContentSidePanel
              activeSection={activeSection}
              onSelectSection={setActiveSection}
              sectionOrder={activeSectionOrder}
              hiddenSections={hiddenSections}
              onToggleSectionVisibility={handleToggleSectionVisibility}
              resumeData={resumeData}
              onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
              onAddCustomSection={handleAddCustomSection}
              onOpenAIAssistant={handleOpenAIAssistant}
              onClose={() => setMobileMode("preview")}
              className="w-full flex-1 border-r-0"
            />
          </div>
        )}

        {/* Mobile Mode 2: Complete Center LiveDocumentPreview (Auto-Scaled A4, Multi-page, Zoom, Rearrange, PDF) */}
        {mobileMode === "preview" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <LiveDocumentPreview
              resumeData={resumeData}
              hiddenSections={hiddenSections}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
              onOpenCustomizer={() => {
                setActiveRightTab("design");
                setMobileMode("customize");
              }}
              onDownloadPDF={handleDownloadPDF}
              isExportingPDF={isExportingPDF}
              onAddSection={handleAddCustomSection}
              onRearrange={() => setIsRearrangeOpen(true)}
              isRearrangeMode={isRearrangeMode}
              onToggleRearrangeMode={() => setIsRearrangeMode((prev) => !prev)}
              onToggleSectionVisibility={handleToggleSectionVisibility}
              onOpenAI={handleGlobalAITrigger}
              qualityScore={qualityReport.score}
              onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
              onFocusSection={(secKey) => {
                setActiveSection(secKey);
                setMobileMode("edit");
              }}
              onOpenAIAssistant={handleOpenAIAssistant}
              zoom={previewZoom}
              onChangeZoom={setPreviewZoom}
              paperSize={paperSize}
              onChangePaperSize={setPaperSize}
            />
          </div>
        )}

        {/* Mobile Mode 3: Complete RightStudioPanel (Design & Font + All 15 Templates, Zero Simplified Subset) */}
        {mobileMode === "customize" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <RightStudioPanel
              activeTab={activeRightTab}
              onSelectTab={setActiveRightTab}
              onClose={() => setMobileMode("preview")}
              className="w-full flex-1 border-l-0"
            />
          </div>
        )}
      </div>

      {/* ── 4. MOBILE BOTTOM ACTION BAR ── */}
      <MobileBottomActionBar
        activeMode={mobileMode}
        onSelectMode={setMobileMode}
        onOpenAI={handleGlobalAITrigger}
        qualityScore={qualityReport.score}
        onOpenQuality={() => setIsQualityDrawerOpen(true)}
      />

      {/* ── 5. DRAWERS & MODALS ── */}
      <QualityAssistantDrawer
        isOpen={isQualityDrawerOpen}
        onClose={() => setIsQualityDrawerOpen(false)}
        resumeData={resumeData}
        onNavigateToSection={(target) => {
          setActiveSection(target);
          setIsQualityDrawerOpen(false);
        }}
        onOpenATSAnalyzer={() => router.push("/resume/analyze")}
      />

      <TemplateCustomizerDrawer
        isOpen={isCustomizerDrawerOpen}
        onClose={() => setIsCustomizerDrawerOpen(false)}
        initialTab={customizerTab}
        currentTemplateId={templateId}
        onSelectTemplate={(tId) => setTemplateId(tId)}
        currentThemeId={themeId}
        onSelectTheme={(thId) => setThemeId(thId)}
        currentFont={font}
        onSelectFont={(f) => setFont(f)}
        currentSpacing={spacing}
        onSelectSpacing={(sp) => setSpacing(sp)}
      />

      <FixMistakesDrawer
        isOpen={isFixMistakesOpen}
        onClose={() => setIsFixMistakesOpen(false)}
        resumeData={resumeData}
        onUpdateResumeData={setResumeData}
        onNavigateToSection={(target) => {
          setActiveSection(target);
          setIsFixMistakesOpen(false);
        }}
      />

      <CheckAndTailorDrawer
        isOpen={isCheckAndTailorOpen}
        onClose={() => setIsCheckAndTailorOpen(false)}
        resumeData={resumeData}
        onUpdateResumeData={setResumeData}
        onOpenFullReport={() => router.push("/resume/analyze")}
      />

      <RearrangeSectionsModal
        isOpen={isRearrangeOpen}
        onClose={() => setIsRearrangeOpen(false)}
        sectionOrder={activeSectionOrder}
        onReorder={handleReorderSections}
        hiddenSections={hiddenSections}
        onToggleVisibility={handleToggleSectionVisibility}
        onEnableOnSheetRearrange={() => setIsRearrangeMode(true)}
      />

      <VersionManagerModal
        isOpen={isVersionModalOpen}
        onClose={() => setIsVersionModalOpen(false)}
        versions={versions}
        activeVersionId={activeVersionId}
        onSwitchVersion={switchVersion}
        onCreateVersion={createVersion}
        onDuplicateVersion={duplicateVersion}
        onRenameVersion={renameVersion}
        onDeleteVersion={deleteVersion}
      />

      <AIStudioAssistantModal
        isOpen={aiModal.isOpen}
        originalText={aiModal.originalText}
        sectionContext={aiModal.sectionContext}
        initialMode={aiModal.mode}
        onClose={() => setAiModal((prev) => ({ ...prev, isOpen: false }))}
        onApply={aiModal.onApply}
      />

      {/* ── 6. PRINT ONLY RENDERER (Clean High-Fidelity PDF Source) ── */}
      <div
        id="hyrevix-pdf-print-source"
        className="hidden print:block fixed inset-0 bg-white z-[9999] p-0 m-0"
      >
        <LiveDocumentPreview
          resumeData={resumeData}
          hiddenSections={hiddenSections}
          templateId={templateId}
          themeId={themeId}
          font={font}
          spacing={spacing}
          isPrintOnly
          className="bg-white border-none p-0 m-0"
        />
      </div>
    </div>
  );
}
