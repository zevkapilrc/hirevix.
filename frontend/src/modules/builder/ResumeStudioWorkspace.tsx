"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ensureFontsLoaded } from "@/src/modules/templates/registry/font-library";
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
import { evaluateBuilderATSReport } from "./atsEvaluation";
import { extractAndAdaptResumeFile } from "./utils/uploadResumeToStudio";
import { exportResumeSheetsToSelectablePdf } from "./utils/exportSelectablePdf";
import toast from "react-hot-toast";

const ALL_SECTION_KEYS = CANONICAL_SECTION_METAS.map((m) => m.key);

export interface ResumeStudioWorkspaceProps {
  hasAnalysisVersionTarget?: boolean;
  savingVersion?: boolean;
  onSaveFinalVersion?: () => void;
  syncingProfile?: boolean;
  onSyncLatestProfile?: () => void;
}

export function ResumeStudioWorkspace({
  hasAnalysisVersionTarget = false,
  savingVersion = false,
  onSaveFinalVersion,
  syncingProfile = false,
  onSyncLatestProfile,
}: ResumeStudioWorkspaceProps = {}) {
  const router = useRouter();

  const {
    resumeData,
    setResumeData,
    templateId,
    setTemplateId,
    columnLayout,
    themeId,
    setThemeId,
    font,
    setFont,
    spacing,
    setSpacing,
    spacingLevel,
    setSpacingLevel,
    marginLevel,
    setMarginLevel,
    lineHeightLevel,
    setLineHeightLevel,
    paragraphSpacing,
    setParagraphSpacing,
    fontSize,
    setFontSize,
    setColumnLayout,
    leftSections,
    setLeftSections,
    rightSections,
    setRightSections,
    fontWeight,
    setFontWeight,
    typographyMode,
    setTypographyMode,
    elementTypography,
    setElementTypography,
    backgroundPattern,
    setBackgroundPattern,
    customBackgroundConfig,
    setCustomBackgroundConfig,
    customColor,
    setCustomColor,
    showWatermark,
    atsSafeMode,
    setAtsSafeMode,
    resetForNewResume,
    sectionOrder: storeSectionOrder,
    setSectionOrder: setStoreSectionOrder,
    previewBackgroundPattern,
    setPreviewBackgroundPattern,
    selectedCanvasItem,
    setSelectedCanvasItem,
    deleteCanvasElement,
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
  const { canUndo, canRedo, undo, redo, commitCheckpoint } = useResumeHistory({
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    sectionOrder: storeSectionOrder,
    fontWeight,
    typographyMode,
    elementTypography,
    backgroundPattern,
    customBackgroundConfig,
    customColor,
    atsSafeMode,
    layoutSnapshot: {
      spacingLevel,
      marginLevel,
      lineHeightLevel,
      paragraphSpacing,
      fontSize,
      columnLayout,
      leftSections,
      rightSections,
    },
    docTitle,
    enableKeyboardShortcuts: false,
    onRestore: (snapshot) => {
      setResumeData(snapshot.resumeData);
      if (snapshot.templateId) setTemplateId(snapshot.templateId);
      if (snapshot.themeId) setThemeId(snapshot.themeId);
      if (snapshot.font) setFont(snapshot.font);
      if (snapshot.spacing) setSpacing(snapshot.spacing);
      if (snapshot.fontWeight) setFontWeight(snapshot.fontWeight);
      if (snapshot.typographyMode) setTypographyMode(snapshot.typographyMode);
      if (snapshot.elementTypography) setElementTypography(snapshot.elementTypography);
      if (snapshot.backgroundPattern) setBackgroundPattern(snapshot.backgroundPattern);
      if (snapshot.customBackgroundConfig) setCustomBackgroundConfig(snapshot.customBackgroundConfig);
      if (snapshot.customColor !== undefined) setCustomColor(snapshot.customColor);
      if (snapshot.atsSafeMode !== undefined) setAtsSafeMode(snapshot.atsSafeMode);
      if (snapshot.layoutSnapshot) {
        setSpacingLevel(snapshot.layoutSnapshot.spacingLevel);
        setMarginLevel(snapshot.layoutSnapshot.marginLevel);
        setLineHeightLevel(snapshot.layoutSnapshot.lineHeightLevel);
        setParagraphSpacing(snapshot.layoutSnapshot.paragraphSpacing);
        setFontSize(snapshot.layoutSnapshot.fontSize as any);
        setColumnLayout(snapshot.layoutSnapshot.columnLayout as any);
        setLeftSections(snapshot.layoutSnapshot.leftSections);
        setRightSections(snapshot.layoutSnapshot.rightSections);
      }
      if (snapshot.resumeData?.personalInfo?.fullName) {
        setDocTitle(`${snapshot.resumeData.personalInfo.fullName} - Resume`);
      }
    },
  });

  // ── Clear / Fresh Blank Resume Page ──
  const handleClearFreshPage = useCallback(() => {
    commitCheckpoint();
    try {
      sessionStorage.removeItem("hirevix_analyzed_resume_data");
      sessionStorage.removeItem("hirevix_active_analysis_id");
      localStorage.removeItem("hirevix_analyzed_resume_data");
      localStorage.removeItem("hirevix_active_analysis_id");
    } catch {
      // safe noop in restricted environments
    }
    resetForNewResume();
    setDocTitle("Untitled Resume");
    setActiveSection("personalInfo");
    toast.success("Fresh blank resume ready. Undo (Ctrl+Z) anytime if needed.", {
      duration: 3000,
    });
  }, [commitCheckpoint, resetForNewResume]);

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

  // ── Quality & 10-Dimension ATS Real-Time Score ──
  const qualityReport = useMemo(() => {
    return evaluateResumeQuality(resumeData);
  }, [resumeData]);

  const liveAtsReport = useMemo(() => {
    return evaluateBuilderATSReport(resumeData, {
      templateId,
      columnLayout,
      font,
      backgroundPattern,
      atsSafeMode,
    });
  }, [resumeData, templateId, columnLayout, font, backgroundPattern, atsSafeMode]);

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

  // Compute detected mistakes count strictly from actionable deterministic fixes
  const mistakesCount = useMemo(() => {
    return Math.min(liveAtsReport.fixes.length, 9);
  }, [liveAtsReport.fixes.length]);

  // Mobile mode defaults to "preview" (Phase 5: Preview is default main workspace)
  const [mobileMode, setMobileMode] = useState<MobileStudioMode>("preview");
  const [isMobileFullscreen, setIsMobileFullscreen] = useState(false);

  // Flexible three-panel desktop widths (resizable with safe clamp bounds)
  const [leftPanelWidth, setLeftPanelWidth] = useState<number>(350);
  const [rightPanelWidth, setRightPanelWidth] = useState<number>(305);

  const startResizeLeft = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;
      const startW = leftPanelWidth;
      const onMove = (mv: MouseEvent) => {
        const next = Math.round(Math.max(270, Math.min(440, startW + (mv.clientX - startX))));
        setLeftPanelWidth(next);
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [leftPanelWidth]
  );

  const startResizeRight = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;
      const startW = rightPanelWidth;
      const onMove = (mv: MouseEvent) => {
        const next = Math.round(Math.max(255, Math.min(400, startW - (mv.clientX - startX))));
        setRightPanelWidth(next);
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [rightPanelWidth]
  );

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
          setPreviewZoom(Math.max(40, Math.floor(((w - 24) / 794) * 100)));
        } else {
          setPreviewZoom(Math.min(82, Math.floor(((w - 84) / 794) * 100)));
        }
      } else if (w < 1280) {
        // Smaller desktop laptops: keep Left editor + generous Center canvas; Right drawer toggleable
        setLeftPanelWidth(Math.round(Math.max(275, Math.min(320, w * 0.27))));
        setIsContentPanelOpen(true);
        setIsRightPanelOpen(false);
        setPreviewZoom(Math.max(66, Math.min(82, Math.floor(((w - 380) / 794) * 100))));
      } else {
        // Wide Desktop (>= 1280px): Flexible 3-panel composition (~26% left, remaining center, ~23.5% right)
        const targetL = Math.round(Math.max(290, Math.min(380, w * 0.26)));
        const targetR = Math.round(Math.max(265, Math.min(345, w * 0.235)));
        setLeftPanelWidth(targetL);
        setRightPanelWidth(targetR);
        setIsContentPanelOpen(true);
        setIsRightPanelOpen(true);
        const availCenter = Math.max(460, w - targetL - targetR - 140);
        setPreviewZoom(Math.max(60, Math.min(86, Math.floor((availCenter / 794) * 100))));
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

    const printSource = document.getElementById("hirevix-pdf-print-source");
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
      // Ensure active global and element fonts are fully loaded before rasterization
      const pdfFonts: TemplateFont[] = [font];
      if (typographyMode === "advanced" && elementTypography) {
        Object.values(elementTypography).forEach((cfg) => {
          if (cfg?.fontFamily) pdfFonts.push(cfg.fontFamily);
        });
      }
      const fontWarnings = await ensureFontsLoaded(pdfFonts);
      if (fontWarnings.length > 0) {
        toast(fontWarnings[0], { duration: 2500 });
      }
      const cleanDocTitle = (docTitle || "Hirevix._Resume")
        .replace(/[^a-zA-Z0-9_\-\s]/g, "")
        .trim()
        .replace(/\s+/g, "_");
      const filename = `${cleanDocTitle || "Hirevix_Resume"}.pdf`;
      await exportResumeSheetsToSelectablePdf(sourceSheets, filename, { showWatermark });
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
      } else if (e.key === "Escape") {
        if (!isEditingText && selectedCanvasItem) {
          setSelectedCanvasItem(null);
        }
      } else if ((e.key === "Delete" || e.key === "Backspace") && !isEditingText) {
        if (selectedCanvasItem?.kind === "customBlock") {
          e.preventDefault();
          commitCheckpoint();
          deleteCanvasElement(selectedCanvasItem.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canUndo, canRedo, undo, redo, selectedCanvasItem, setSelectedCanvasItem, deleteCanvasElement, commitCheckpoint]);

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
    <div className="flex flex-col h-full w-full bg-[#FFFFFF] text-navy-900 overflow-hidden print:h-auto print:overflow-visible relative select-none">
      {/* ── 1. STUDIO HEADER (2-ROW SPACIOUS ENHANCV-GRADE TOP BAR) ── */}
      <div className="print:hidden shrink-0">
        <StudioHeader
          docTitle={docTitle}
          onUpdateDocTitle={setDocTitle}
          saveStatus={saveStatus}
          lastSavedFormatted={lastSavedFormatted}
          qualityScore={liveAtsReport.overall_score}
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
          onClearFreshPage={handleClearFreshPage}
          hasAnalysisVersionTarget={hasAnalysisVersionTarget}
          savingVersion={savingVersion}
          onSaveFinalVersion={onSaveFinalVersion}
          syncingProfile={syncingProfile}
          onSyncLatestProfile={onSyncLatestProfile}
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
          onOpenATSAnalyzer={() => {
          setIsQualityDrawerOpen(false);
          setIsCheckAndTailorOpen(true);
        }}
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
            className="lg:hidden absolute inset-0 bg-[#000000]/25 backdrop-blur-[1px] z-30 overscroll-none touch-none"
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
                  style={!isTablet ? { width: `${leftPanelWidth}px` } : undefined}
                  className={isTablet ? "w-[320px] max-w-[88vw] shadow-2xl" : ""}
                />
                {!isTablet && (
                  <div
                    role="separator"
                    aria-orientation="vertical"
                    aria-label="Resize left editor panel"
                    onMouseDown={startResizeLeft}
                    className="hidden lg:block w-1 hover:w-1.5 bg-transparent hover:bg-[#5F4A8B]/25 cursor-col-resize transition-colors shrink-0"
                    title="Drag to resize editor width"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTER: Strictly Centered Live A4 Resume Stage */}
        <main className="flex-1 min-w-0 h-full overflow-hidden flex flex-col bg-[#F5F5F7]">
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
            qualityScore={liveAtsReport.overall_score}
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
                {!isTablet && (
                  <div
                    role="separator"
                    aria-orientation="vertical"
                    aria-label="Resize right design panel"
                    onMouseDown={startResizeRight}
                    className="hidden lg:block w-1 hover:w-1.5 bg-transparent hover:bg-[#5F4A8B]/25 cursor-col-resize transition-colors shrink-0"
                    title="Drag to resize design panel width"
                  />
                )}
                <RightStudioPanel
                  activeTab={activeRightTab}
                  onSelectTab={setActiveRightTab}
                  onClose={() => setIsRightPanelOpen(false)}
                  style={!isTablet ? { width: `${rightPanelWidth}px` } : undefined}
                  className={isTablet ? "w-[310px] max-w-[88vw] shadow-2xl" : ""}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 3. MOBILE WORKSPACE (< 768px — REUSES FULL-FIDELITY LEFT, CENTER & RIGHT PANELS) ── */}
      <div className="md:hidden flex-1 flex flex-col min-h-0 overflow-hidden pb-16 print:hidden bg-[#FFFFFF]">
        {/* Mobile Mode 1: Fullscreen Mobile Content Editor + Sticky Done Footer */}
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
            <div className="px-3 py-2 bg-white border-t border-[#E6E1EC] flex items-center justify-between gap-2 shrink-0">
              <span className="text-[11px] font-medium text-[#7E778B] truncate">
                Changes sync live to preview
              </span>
              <button
                type="button"
                onClick={() => setMobileMode("preview")}
                className="h-8 px-4 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold border-none cursor-pointer shrink-0"
              >
                Done · Preview
              </button>
            </div>
          </div>
        )}

        {/* Mobile Mode 2: Complete Center LiveDocumentPreview (Auto-Scaled A4, Multi-page, Zoom, Rearrange, PDF, Fullscreen) */}
        {mobileMode === "preview" && (
          <div className={isMobileFullscreen ? "fixed inset-0 z-50 bg-white flex flex-col" : "flex-1 flex flex-col min-h-0 overflow-hidden"}>
            <LiveDocumentPreview
              resumeData={resumeData}
              hiddenSections={hiddenSections}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
              isExpanded={isMobileFullscreen}
              onToggleExpand={() => setIsMobileFullscreen((v) => !v)}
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
              qualityScore={liveAtsReport.overall_score}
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
        qualityScore={liveAtsReport.overall_score}
        onOpenQuality={() => setIsCheckAndTailorOpen(true)}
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
        onOpenATSAnalyzer={() => {
          setIsQualityDrawerOpen(false);
          setIsCheckAndTailorOpen(true);
        }}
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
        onUpdateResumeData={(next) => {
          commitCheckpoint();
          setResumeData(next);
        }}
        onNavigateToSection={(target) => {
          setActiveSection(target);
          setIsFixMistakesOpen(false);
        }}
      />

      <CheckAndTailorDrawer
        isOpen={isCheckAndTailorOpen}
        onClose={() => setIsCheckAndTailorOpen(false)}
        resumeData={resumeData}
        onUpdateResumeData={(next) => {
          commitCheckpoint();
          setResumeData(next);
        }}
        templateMeta={{
          templateId,
          columnLayout,
          font,
          backgroundPattern,
          atsSafeMode,
        }}
        onOpenFullReport={() => router.push("/resume/analyze")}
      />

      <RearrangeSectionsModal
        isOpen={isRearrangeOpen}
        onClose={() => setIsRearrangeOpen(false)}
        sectionOrder={activeSectionOrder}
        onReorder={handleReorderSections}
        hiddenSections={hiddenSections}
        onToggleVisibility={handleToggleSectionVisibility}
        onBeforeArrangeCommit={commitCheckpoint}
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
        resumeData={resumeData}
        activeSectionKey={activeSection}
        onClose={() => setAiModal((prev) => ({ ...prev, isOpen: false }))}
        onApply={(improved) => {
          commitCheckpoint();
          aiModal.onApply(improved);
        }}
        onApplyResumeData={(next) => {
          commitCheckpoint();
          setResumeData(next);
        }}
      />

      {/* ── 6. PRINT ONLY RENDERER (Clean High-Fidelity Multi-Page PDF Source) ── */}
      <div
        id="hirevix-pdf-print-source"
        className="hidden print:block print:static print:w-full print:h-auto print:overflow-visible bg-[#FFFFFF] p-0 m-0"
      >
        <LiveDocumentPreview
          resumeData={resumeData}
          hiddenSections={hiddenSections}
          templateId={templateId}
          themeId={themeId}
          font={font}
          spacing={spacing}
          zoom={100}
          isPrintOnly
          className="bg-[#FFFFFF] border-none p-0 m-0"
        />
      </div>
    </div>
  );
}
