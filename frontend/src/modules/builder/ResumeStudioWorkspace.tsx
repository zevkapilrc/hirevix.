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
import { StudioLeftRail, StudioRailTool } from "./components/StudioLeftRail";
import { QualityAssistantDrawer } from "./components/QualityAssistantDrawer";
import { TemplateCustomizerDrawer, CustomizerInitialTab } from "./components/TemplateCustomizerDrawer";
import { FixMistakesDrawer } from "./components/FixMistakesDrawer";
import { CheckAndTailorDrawer } from "./components/CheckAndTailorDrawer";
import { RearrangeSectionsModal } from "./components/RearrangeSectionsModal";
import { VersionManagerModal } from "./components/VersionManagerModal";
import { AIStudioAssistantModal, AIStudioMode } from "./components/AIStudioAssistantModal";
import { MobileBottomActionBar, MobileStudioMode } from "./components/MobileBottomActionBar";
import { ResumeOnboardingModal } from "./components/ResumeOnboardingModal";
import { useResumeVersions, ResumeVersion } from "./useResumeVersions";
import { useResumeHistory } from "./useResumeHistory";
import { useAutosave } from "./useAutosave";
import { evaluateResumeQuality } from "./qualityAssistant";
import { evaluateBuilderATSReport } from "./atsEvaluation";
import { extractAndAdaptResumeFile } from "./utils/uploadResumeToStudio";
import { exportResumeSheetsToSelectablePdf } from "./utils/exportSelectablePdf";
import { Eye, Download, Share2 } from "lucide-react";
import { ShareModal } from "./components/ShareModal";
import { buildDesignSettingsFromStore } from "./utils/designSettingsHelpers";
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
    fontSizeStep,
    bodyFontSizePt,
    lineHeightValue,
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
    signatureType,
    signatureUrl,
    signatureWidthPx,
    signaturePosition,
    updateDesignSettings,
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

  const designSettings = useMemo(
    () =>
      buildDesignSettingsFromStore({
        marginLevel,
        spacingLevel,
        customColor,
        font,
        fontSizeStep,
        bodyFontSizePt,
        lineHeightValue,
        columnLayout,
        backgroundPattern,
        atsSafeMode,
        signatureType,
        signatureUrl,
        signatureWidthPx,
        signaturePosition,
        showWatermark,
      }),
    [
      marginLevel,
      spacingLevel,
      customColor,
      font,
      fontSizeStep,
      bodyFontSizePt,
      lineHeightValue,
      columnLayout,
      backgroundPattern,
      atsSafeMode,
      signatureType,
      signatureUrl,
      signatureWidthPx,
      signaturePosition,
      showWatermark,
    ]
  );

  // Restore persisted DesignSettings on mount if available
  useEffect(() => {
    try {
      const raw = localStorage.getItem("hirevix_resume_design_default");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          updateDesignSettings(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Autosave ──
  const { status: saveStatus, lastSavedFormatted, forceSave: triggerSaveNow } = useAutosave({
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    docTitle,
    designSettings,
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

  // ── Single Active Panel State (64px Rail + One 360px Panel) ──
  const [activeRailTool, setActiveRailTool] = useState<StudioRailTool | null>("content");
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
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("onboarding") === "1";
  });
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

  // Responsive viewport mode detection (Desktop >= 1200px, Tablet 768..1199px, Mobile < 768px)
  const [viewportWidth, setViewportWidth] = useState<number>(1440);
  const isTablet = viewportWidth >= 768 && viewportWidth < 1200;
  const isMobile = viewportWidth < 768;

  useEffect(() => {
    const syncBreakpoint = () => {
      const w = window.innerWidth;
      setViewportWidth(w);
      if (w < 768) {
        setActiveRailTool(null);
        setPreviewZoom(Math.max(40, Math.floor(((w - 24) / 794) * 100)));
      } else if (w < 1200) {
        // Tablet (768-1199): slide-over 360px panel
        setActiveRailTool(null);
        setPreviewZoom(Math.min(82, Math.floor(((w - 96) / 794) * 100)));
      } else {
        // Desktop (>= 1200): 64px rail + 360px panel + centered A4 preview
        setActiveRailTool((prev) => prev || "content");
        const availCenter = Math.max(460, w - 64 - 360 - 64);
        setPreviewZoom(Math.max(60, Math.min(88, Math.floor((availCenter / 794) * 100))));
      }
    };
    syncBreakpoint();
    window.addEventListener("resize", syncBreakpoint);
    return () => window.removeEventListener("resize", syncBreakpoint);
  }, []);

  // Lock background scroll & enable Escape key for Tablet slide-over panel
  useEffect(() => {
    if (!isTablet || !activeRailTool) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveRailTool(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isTablet, activeRailTool]);

  const handleSelectRailTool = useCallback(
    (tool: StudioRailTool) => {
      if (tool === "rearrange") {
        setIsRearrangeOpen(true);
        return;
      }
      if (tool === "fix-mistakes") {
        setIsFixMistakesOpen(true);
        return;
      }
      if (tool === "preview") {
        setActiveRailTool(null);
        return;
      }
      setActiveRailTool((prev) => (prev === tool ? null : tool));
    },
    []
  );

  // Restore user's last activity so they continue right where they stopped
  useEffect(() => {
    try {
      const raw = localStorage.getItem("hirevix_resume_last_activity");
      if (!raw) return;
      const activity = JSON.parse(raw) as {
        activeSection?: string;
        activeRailTool?: StudioRailTool | null;
      };
      if (activity.activeSection) {
        setActiveSection(activity.activeSection);
      }
      if (
        activity.activeRailTool === "content" ||
        activity.activeRailTool === "design" ||
        activity.activeRailTool === "templates" ||
        activity.activeRailTool === null
      ) {
        setActiveRailTool(activity.activeRailTool);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist user's latest activity snapshot whenever they change section, tool, template, or content
  useEffect(() => {
    try {
      localStorage.setItem(
        "hirevix_resume_last_activity",
        JSON.stringify({
          docTitle,
          activeSection,
          activeRailTool,
          templateId,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [docTitle, activeSection, activeRailTool, templateId, resumeData]);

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
    <div className="flex flex-col h-full w-full bg-[#FFFFFF] text-[#18181B] overflow-hidden print:h-auto print:overflow-visible relative select-none">
      {/* ── 1. SINGLE 56px TOP BAR ── */}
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
          onOpenCheck={() => setIsCheckAndTailorOpen(true)}
          onOpenVersionManager={() => setIsVersionModalOpen(true)}
          onManualSave={() => {
            void triggerSaveNow();
            toast.success("Progress saved to cloud activity.");
          }}
          onDownloadPDF={handleDownloadPDF}
          isExportingPDF={isExportingPDF}
          onUploadResumeFile={handleUploadResumeFile}
          isUploadingResume={isUploadingResume}
          onClearFreshPage={handleClearFreshPage}
          onOpenOnboarding={() => setIsOnboardingOpen(true)}
          hasAnalysisVersionTarget={hasAnalysisVersionTarget}
          savingVersion={savingVersion}
          onSaveFinalVersion={onSaveFinalVersion}
          syncingProfile={syncingProfile}
          onSyncLatestProfile={onSyncLatestProfile}
        />
      </div>

      {/* ── 2. DESKTOP (>= 1200px) & TABLET (768-1199px): 64px LEFT RAIL + ONE 360px PANEL + CENTERED A4 PREVIEW ── */}
      <div className="hidden md:flex flex-1 min-h-0 overflow-hidden relative print:hidden bg-[#F4F4F5]">
        <StudioLeftRail
          activeTool={activeRailTool}
          onSelectTool={handleSelectRailTool}
          qualityScore={liveAtsReport.overall_score}
          mistakesCount={mistakesCount}
        />

        {/* Tablet Backdrop for Slide-Over 360px Panel */}
        {isTablet && activeRailTool && (
          <div
            onClick={() => setActiveRailTool(null)}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            className="fixed inset-0 top-14 bg-[#000000]/25 backdrop-blur-[1px] z-30 overscroll-none touch-none"
            aria-hidden="true"
          />
        )}

        {/* Single 360px Left Active Panel (Content | Design | Templates) */}
        <AnimatePresence initial={false}>
          {(activeRailTool === "content" ||
            activeRailTool === "design" ||
            activeRailTool === "templates") && (
            <motion.aside
              key="studio-single-panel"
              data-testid="studio-active-panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: activeRailTool === "design" ? 340 : 360, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="h-full shrink-0 overflow-hidden bg-white border-r border-[#E4E4E7] flex flex-col md:absolute md:inset-y-0 md:left-16 md:z-40 xl:static xl:z-10 shadow-xl xl:shadow-none"
            >
              <div
                className={`${
                  activeRailTool === "design" ? "w-[340px]" : "w-[360px]"
                } h-full flex flex-col min-h-0 overflow-hidden`}
              >
                {activeRailTool === "content" && (
                  <ContentSidePanel
                    activeSection={activeSection}
                    onSelectSection={setActiveSection}
                    sectionOrder={activeSectionOrder}
                    onReorderSections={(nextOrder) => {
                      setActiveSectionOrder(nextOrder);
                      setStoreSectionOrder(nextOrder as SectionId[]);
                    }}
                    hiddenSections={hiddenSections}
                    onToggleSectionVisibility={handleToggleSectionVisibility}
                    resumeData={resumeData}
                    onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
                    onAddCustomSection={handleAddCustomSection}
                    onOpenAIAssistant={handleOpenAIAssistant}
                    onClose={() => setActiveRailTool(null)}
                    className="w-full flex-1 border-r-0"
                  />
                )}
                {activeRailTool === "design" && (
                  <DesignPanel
                    embedded
                    canUndo={canUndo}
                    canRedo={canRedo}
                    onUndo={undo}
                    onRedo={redo}
                    onBeforeHistoryChange={commitCheckpoint}
                    onClose={() => setActiveRailTool(null)}
                  />
                )}
                {activeRailTool === "templates" && (
                  <TemplatesPanel
                    embedded
                    onClose={() => setActiveRailTool(null)}
                  />
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Centered A4 Preview (scrolls independently) */}
        <main className="flex-1 min-w-0 h-full overflow-hidden flex flex-col bg-[#F4F4F5]">
          <LiveDocumentPreview
            resumeData={resumeData}
            hiddenSections={hiddenSections}
            templateId={templateId}
            themeId={themeId}
            font={font}
            spacing={spacing}
            isExpanded={!activeRailTool}
            onToggleExpand={() =>
              setActiveRailTool((prev) => (prev ? null : "content"))
            }
            onOpenCustomizer={() => setActiveRailTool("design")}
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
              setActiveRailTool("content");
            }}
            onOpenAIAssistant={handleOpenAIAssistant}
            zoom={previewZoom}
            onChangeZoom={setPreviewZoom}
            paperSize={paperSize}
            onChangePaperSize={setPaperSize}
            hideToolbar={false}
          />
        </main>
      </div>

      {/* ── 3. MOBILE WORKSPACE (< 768px): FULL PREVIEW + BOTTOM SHEETS ── */}
      <div className="md:hidden flex-1 flex flex-col min-h-0 overflow-hidden pb-14 print:hidden bg-[#F4F4F5]">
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
            onOpenCustomizer={() => setMobileMode("design")}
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
              setMobileMode("content");
            }}
            onOpenAIAssistant={handleOpenAIAssistant}
            zoom={previewZoom}
            onChangeZoom={setPreviewZoom}
            paperSize={paperSize}
            onChangePaperSize={setPaperSize}
            hideToolbar={false}
          />
        </div>

        {/* Mobile Bottom Sheet for Content / Design / Templates */}
        {(mobileMode === "content" ||
          mobileMode === "design" ||
          mobileMode === "templates") && (
          <div
            data-testid={`mobile-sheet-${mobileMode}`}
            className="fixed inset-0 z-50 flex flex-col justify-end bg-[#000000]/35 backdrop-blur-[1px]"
            onClick={() => setMobileMode("preview")}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[85dvh] bg-white rounded-t-2xl border-t border-[#E4E4E7] shadow-2xl flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]"
            >
              <div className="px-4 py-2.5 border-b border-[#E4E4E7] flex items-center justify-between shrink-0 bg-white">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-1 rounded-full bg-[#D4D4D8] block" />
                  <span className="text-sm font-semibold text-[#18181B] capitalize">
                    {mobileMode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMode("preview")}
                  className="min-h-[36px] px-3 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold border-none cursor-pointer"
                >
                  Done
                </button>
              </div>
              <div className="flex-1 min-h-0 h-full overflow-hidden flex flex-col">
                {mobileMode === "content" && (
                  <ContentSidePanel
                    activeSection={activeSection}
                    onSelectSection={setActiveSection}
                    sectionOrder={activeSectionOrder}
                    onReorderSections={(nextOrder) => {
                      setActiveSectionOrder(nextOrder);
                      setStoreSectionOrder(nextOrder as SectionId[]);
                    }}
                    hiddenSections={hiddenSections}
                    onToggleSectionVisibility={handleToggleSectionVisibility}
                    resumeData={resumeData}
                    onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
                    onAddCustomSection={handleAddCustomSection}
                    onOpenAIAssistant={handleOpenAIAssistant}
                    onClose={() => setMobileMode("preview")}
                    className="w-full flex-1 border-r-0"
                  />
                )}
                {mobileMode === "design" && (
                  <DesignPanel
                    embedded
                    canUndo={canUndo}
                    canRedo={canRedo}
                    onUndo={undo}
                    onRedo={redo}
                    onBeforeHistoryChange={commitCheckpoint}
                    onClose={() => setMobileMode("preview")}
                  />
                )}
                {mobileMode === "templates" && (
                  <TemplatesPanel
                    embedded
                    onClose={() => setMobileMode("preview")}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── 4. MOBILE BOTTOM ACTION BAR ── */}
      <MobileBottomActionBar
        activeMode={mobileMode}
        onSelectMode={(mode) => {
          if (mode === "ai") {
            handleGlobalAITrigger();
            return;
          }
          if (mode === "check") {
            setIsCheckAndTailorOpen(true);
            return;
          }
          setMobileMode(mode);
        }}
        qualityScore={liveAtsReport.overall_score}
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
        onNavigateToSection={(target) => {
          setActiveSection(target);
          setActiveRailTool("content");
        }}
        onOpenAiFix={() => setIsFixMistakesOpen(true)}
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

      <ResumeOnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onUploadFile={handleUploadResumeFile}
        onStartBlank={(role) => {
          resetForNewResume();
          if (role) {
            const current = useTemplateEngineStore.getState().resumeData;
            setResumeData({
              ...current,
              personalInfo: { ...current.personalInfo, professionalTitle: role },
            });
          }
        }}
        onApplyTargetRole={(role) => {
          setResumeData({
            ...resumeData,
            personalInfo: { ...resumeData.personalInfo, professionalTitle: role },
          });
        }}
        onSyncProfile={
          onSyncLatestProfile
            ? async () => {
                onSyncLatestProfile();
              }
            : undefined
        }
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

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        documentTitle={docTitle}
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
