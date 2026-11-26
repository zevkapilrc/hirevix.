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
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(true);
  const [activeRightTab, setActiveRightTab] = useState<RightStudioTab>("design");
  const [previewZoom, setPreviewZoom] = useState<number>(80);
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
        toast.success("Resume extracted and auto-filled into Hyrevix Studio!", {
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

  // High-Fidelity Direct PDF Export with fallback to print dialog
  const handleDownloadPDF = async () => {
    if (isExportingPDF) return;
    const element =
      document.getElementById("resume-live-preview-paper") ||
      document.getElementById("hirevix-resume-print-canvas");

    if (!element) {
      window.print();
      return;
    }

    try {
      setIsExportingPDF(true);
      const html2pdfModule = await import("html2pdf.js");
      const html2pdf = (html2pdfModule as any).default || html2pdfModule;

      const cleanDocTitle = (docTitle || "Hirevix_Resume")
        .replace(/[^a-zA-Z0-9_\-\s]/g, "")
        .trim()
        .replace(/\s+/g, "_");

      // Clone canvas so preview scale/zoom does not alter standard A4 PDF dimensions
      const clone = element.cloneNode(true) as HTMLElement;
      // Remove any screen-only aids (e.g. page break seam, floating page number pills)
      clone.querySelectorAll('[data-html2pdf-ignore="true"]').forEach((el) => el.remove());
      clone.style.transform = "none";
      clone.style.margin = "0";
      clone.style.padding = "0";
      clone.style.width = "794px";
      clone.style.maxWidth = "794px";
      clone.style.minHeight = "1123px";
      clone.style.boxShadow = "none";
      clone.style.border = "none";
      clone.style.position = "fixed";
      clone.style.left = "-99999px";
      clone.style.top = "0";
      clone.style.zIndex = "-9999";
      clone.style.backgroundColor = "#ffffff";
      document.body.appendChild(clone);

      const opt = {
        margin: [0, 0, 0, 0],
        filename: `${cleanDocTitle || "Hirevix_Resume"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          logging: false,
          backgroundColor: "#ffffff",
          windowWidth: 794,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"], before: ".resume-page-continuation" },
      };

      await html2pdf().set(opt).from(clone).save();
      clone.remove();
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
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
            setIsRightPanelOpen(true);
          }}
          onOpenDesign={() => {
            setActiveRightTab("design");
            setIsRightPanelOpen(true);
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
          isContentPanelOpen={isContentPanelOpen}
          onToggleContentPanel={() => setIsContentPanelOpen((prev) => !prev)}
          isRightPanelOpen={isRightPanelOpen}
          activeRightTab={activeRightTab}
          onSelectRightTab={(tab) => {
            if (isRightPanelOpen && activeRightTab === tab) {
              setIsRightPanelOpen(false);
            } else {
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

      {/* ── 2. DESKTOP WORKSPACE: LEFT CONTENT + CENTER LIVE RESUME + RIGHT DESIGN & TEMPLATES ── */}
      <div className="hidden md:flex flex-1 min-h-0 overflow-hidden print:hidden bg-[#FFFFFF]">
        {/* LEFT SIDE: Animated Left-In Content Editor Panel */}
        <AnimatePresence initial={false}>
          {isContentPanelOpen && (
            <motion.div
              key="left-content-sidebar"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full shrink-0 overflow-hidden flex"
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
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTER: Strictly Centered Live A4 Resume (Pure White Canvas, Zero Box BG) */}
        <main className="flex-1 min-w-0 h-full overflow-hidden flex flex-col bg-[#FFFFFF]">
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

        {/* RIGHT SIDE: Animated Right-In Design & Font + Templates Panel */}
        <AnimatePresence initial={false}>
          {isRightPanelOpen && (
            <motion.div
              key="right-studio-sidebar"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full shrink-0 overflow-hidden flex"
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
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 3. MOBILE WORKSPACE (PURPOSE-BUILT 3-MODE ARCHITECTURE) ── */}
      <div className="md:hidden flex-1 flex flex-col min-h-0 overflow-hidden pb-16 print:hidden">
        {/* Mobile Mode 1: Edit Mode */}
        {mobileMode === "edit" && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Horizontal Section Picker Tabs */}
            <div className="px-3 py-2 bg-[#FAF8FF] border-b border-[#E9E2FF] flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
              {activeSectionOrder.map((secKey) => {
                const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
                const isSelected = activeSection === secKey;
                return (
                  <button
                    key={secKey}
                    type="button"
                    onClick={() => setActiveSection(secKey)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                        : "bg-white text-[#51607A] border-[#E9E2FF]"
                    }`}
                  >
                    {meta?.label || secKey}
                  </button>
                );
              })}
            </div>

            {/* Focused Section Editor */}
            <div className="flex-1 overflow-y-auto">
              <FocusedSectionEditor
                activeSection={activeSection}
                resumeData={resumeData}
                onUpdateResumeData={(updater) => setResumeData(updater(resumeData))}
                onOpenAIAssistant={handleOpenAIAssistant}
              />
            </div>
          </div>
        )}

        {/* Mobile Mode 2: Preview Mode */}
        {mobileMode === "preview" && (
          <div className="flex-1 h-full overflow-hidden">
            <LiveDocumentPreview
              resumeData={resumeData}
              hiddenSections={hiddenSections}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
              onOpenCustomizer={() => setIsCustomizerDrawerOpen(true)}
              onDownloadPDF={handleDownloadPDF}
              isExportingPDF={isExportingPDF}
            />
          </div>
        )}

        {/* Mobile Mode 3: Customize Mode */}
        {mobileMode === "customize" && (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="p-4 bg-white rounded-2xl border border-[#E9E2FF] shadow-xs">
              <h3 className="text-sm font-bold text-[#17143F] mb-1">Mobile Design Studio</h3>
              <p className="text-xs text-[#51607A] mb-3">
                Customize templates, typography and colors on your mobile device.
              </p>
              <button
                type="button"
                onClick={() => setIsCustomizerDrawerOpen(true)}
                className="w-full py-2.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition-all cursor-pointer border-none shadow-xs"
              >
                Open Full Template Customizer
              </button>
            </div>

            {/* Section Visibility Manager for Mobile */}
            <div className="p-4 bg-white rounded-2xl border border-[#E9E2FF] shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#17143F] mb-2">
                Section Visibility (Hiding preserves data)
              </h4>
              <div className="space-y-1.5">
                {activeSectionOrder.map((secKey) => {
                  const meta = CANONICAL_SECTION_METAS.find((m) => m.key === secKey);
                  const isHidden = hiddenSections.includes(secKey);
                  return (
                    <div
                      key={secKey}
                      className="flex items-center justify-between p-2 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] text-xs"
                    >
                      <span className="font-semibold text-[#17143F]">{meta?.label || secKey}</span>
                      <button
                        type="button"
                        onClick={() => handleToggleSectionVisibility(secKey)}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer border-none ${
                          isHidden
                            ? "bg-[#E5A000]/15 text-[#B88000]"
                            : "bg-[#10B981]/15 text-[#10B981]"
                        }`}
                      >
                        {isHidden ? "Hidden" : "Visible"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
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

      {/* ── 6. PRINT ONLY RENDERER (Clean High-Fidelity PDF) ── */}
      <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-0 m-0">
        <LiveDocumentPreview
          resumeData={resumeData}
          hiddenSections={hiddenSections}
          templateId={templateId}
          themeId={themeId}
          font={font}
          spacing={spacing}
          className="bg-white border-none p-0 m-0"
        />
      </div>
    </div>
  );
}
