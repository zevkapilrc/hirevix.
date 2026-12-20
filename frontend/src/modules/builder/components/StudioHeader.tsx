"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  LayoutTemplate,
  ShieldCheck,
  Sparkles,
  Download,
  Loader2,
  MoreVertical,
  Check,
  Cloud,
  CloudOff,
  RefreshCw,
  Edit2,
  BarChart3,
  FileJson,
  FileText,
  Sliders,
  Target,
  Zap,
  Upload,
  History,
  ZoomIn,
  ZoomOut,
  PanelLeft,
  Save,
  RotateCcw,
  Layers,
} from "lucide-react";
import { AutosaveStatus } from "../types";
import { HirevixMark } from "@/src/components/ui/HirevixLogo";
import { PaperSize } from "./LiveDocumentPreview";
import { RightStudioTab } from "./RightStudioPanel";

interface StudioHeaderProps {
  docTitle: string;
  onUpdateDocTitle: (newTitle: string) => void;
  saveStatus: AutosaveStatus;
  lastSavedFormatted?: string;
  qualityScore: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onOpenFixMistakes?: () => void;
  mistakesCount?: number;
  onOpenCheckAndTailor?: () => void;
  onOpenRearrange?: () => void;
  isRearrangeMode?: boolean;
  onOpenDesign?: () => void;
  onOpenTemplates: () => void;
  onOpenQualityAssistant: () => void;
  onOpenAIAssistant: () => void;
  onOpenVersionManager: () => void;
  onOpenATSAnalyzer: () => void;
  onDownloadPDF: () => void;
  isExportingPDF?: boolean;
  isPreviewVisible: boolean;
  onTogglePreview: () => void;
  activeVersionTitle?: string;
  isContentPanelOpen?: boolean;
  onToggleContentPanel?: () => void;
  isRightPanelOpen?: boolean;
  activeRightTab?: RightStudioTab;
  onSelectRightTab?: (tab: RightStudioTab) => void;
  zoom?: number;
  onChangeZoom?: (zoom: number) => void;
  paperSize?: PaperSize;
  onChangePaperSize?: (size: PaperSize) => void;
  onUploadResumeFile?: (file: File) => void;
  isUploadingResume?: boolean;
  onClearFreshPage?: () => void;
  hasAnalysisVersionTarget?: boolean;
  savingVersion?: boolean;
  onSaveFinalVersion?: () => void;
  syncingProfile?: boolean;
  onSyncLatestProfile?: () => void;
}

export function StudioHeader({
  docTitle,
  onUpdateDocTitle,
  saveStatus,
  lastSavedFormatted,
  qualityScore,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOpenFixMistakes,
  mistakesCount = 0,
  onOpenCheckAndTailor,
  onOpenRearrange,
  isRearrangeMode = false,
  onOpenDesign,
  onOpenTemplates,
  onOpenQualityAssistant,
  onOpenVersionManager,
  onOpenATSAnalyzer,
  onDownloadPDF,
  isExportingPDF = false,
  isContentPanelOpen = true,
  onToggleContentPanel,
  isRightPanelOpen = true,
  activeRightTab = "design",
  onSelectRightTab,
  zoom = 80,
  onChangeZoom,
  onUploadResumeFile,
  isUploadingResume = false,
  onClearFreshPage,
  hasAnalysisVersionTarget = false,
  savingVersion = false,
  onSaveFinalVersion,
  syncingProfile = false,
  onSyncLatestProfile,
}: StudioHeaderProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(docTitle);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [confirmFreshOpen, setConfirmFreshOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showMoreMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setShowMoreMenu(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowMoreMenu(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [showMoreMenu]);

  const handleTitleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempTitle.trim()) {
      onUpdateDocTitle(tempTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const getSaveBadge = () => {
    switch (saveStatus) {
      case "saving":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[10.5px] font-semibold text-[#5F4A8B] whitespace-nowrap"
          >
            <RefreshCw className="w-2.5 h-2.5 animate-spin" />
            <span className="hidden sm:inline">Saving</span>
          </span>
        );
      case "saved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[10.5px] font-semibold text-[#287A55] whitespace-nowrap"
            title={lastSavedFormatted || "All changes saved"}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="hidden sm:inline">Saved</span>
          </span>
        );
      case "unsaved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF8D4] text-[10.5px] font-semibold text-[#5F4A8B] whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="hidden sm:inline">Unsaved</span>
          </span>
        );
      case "error":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FDF0F0] text-[10.5px] font-semibold text-[#B74747] whitespace-nowrap"
          >
            <CloudOff className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">Retry</span>
          </span>
        );
      case "offline":
      default:
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F7F5F2] text-[10.5px] font-semibold text-[#575163] whitespace-nowrap"
          >
            <Cloud className="w-2.5 h-2.5" />
            <span className="hidden sm:inline">Saved</span>
          </span>
        );
    }
  };

  const getQualityBadgeColor = () => {
    if (qualityScore >= 85) return "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6] hover:bg-emerald-100/70";
    if (qualityScore >= 70) return "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6D9A6] hover:bg-amber-100/70";
    return "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2] hover:bg-rose-100/70";
  };

  return (
    <header className="bg-white border-b border-[#E6E1EC] select-none z-30 shrink-0">
      {/* ── ROW 1: COMPACT TOP NAVIGATION BAR ── */}
      <div className="h-11 px-2.5 sm:px-3.5 md:px-4 flex items-center justify-between gap-1.5 sm:gap-2.5 min-w-0">
        {/* Left Group: Back, Logo, Route Switcher, Title, Save Status */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <Link
            href="/resume"
            className="w-7 h-7 rounded-lg bg-[#FAF8F5] hover:bg-[#EFEBF5] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] transition-colors shrink-0"
            title="Back to Resume Hub"
            aria-label="Back to Resume Hub"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.9} />
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0 no-underline hover:opacity-95 transition-opacity"
            title="Hirevix Studio"
          >
            <HirevixMark size="sm" className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span className="inline-flex items-stretch leading-none select-none shadow-[0_2px_6px_-2px_rgba(0,0,0,0.28)]">
              <span className="bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] px-1.5 sm:px-2 py-[2px] sm:py-[3px] text-[9.5px] sm:text-[11px] flex items-center">
                HIREVIX
              </span>
              <span className="bg-white text-[#0A0A0A] border-y-2 border-r-2 border-[#0A0A0A] font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] px-1.5 sm:px-2 py-[2px] sm:py-[3px] text-[9.5px] sm:text-[11px] flex items-center">
                STUDIO
              </span>
            </span>
          </Link>

          <span className="w-px h-4 bg-[#E6E1EC] hidden sm:block" />

          <Link
            href="/dashboard"
            className="hidden lg:inline-flex text-[11.5px] font-medium text-[#575163] hover:text-[#28252D] whitespace-nowrap no-underline"
          >
            My Resumes
          </Link>

          <span className="w-px h-4 bg-[#E6E1EC] hidden lg:block" />

          {/* Document Title */}
          {isEditingTitle ? (
            <form onSubmit={handleTitleSubmit} className="flex items-center gap-1 min-w-0">
              <input
                type="text"
                value={tempTitle}
                autoFocus
                onBlur={() => {
                  if (tempTitle.trim()) onUpdateDocTitle(tempTitle.trim());
                  setIsEditingTitle(false);
                }}
                onChange={(e) => setTempTitle(e.target.value)}
                className="h-7 px-2 text-xs font-semibold text-[#28252D] border border-[#5F4A8B] rounded-md bg-white focus:outline-none max-w-[165px] sm:max-w-[210px]"
              />
              <button
                type="submit"
                className="w-6 h-6 text-[#5F4A8B] hover:bg-[#E8DFF0] rounded border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div
              onClick={() => {
                setTempTitle(docTitle);
                setIsEditingTitle(true);
              }}
              className="group flex items-center gap-1 cursor-pointer min-w-0 max-w-[155px] sm:max-w-[200px] lg:max-w-[220px] py-0.5 px-1.5 rounded-md hover:bg-[#FAF8F5] transition-colors"
              title="Click to rename document"
            >
              <h1 className="text-xs sm:text-[13px] font-semibold text-[#28252D] truncate whitespace-nowrap m-0">
                {docTitle}
              </h1>
              <Edit2 className="w-3 h-3 text-[#7E778B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:block" />
            </div>
          )}

          <div className="shrink-0">{getSaveBadge()}</div>
        </div>

        {/* Right Group: Compact Actions (Upload, ATS, Sync Profile, Save Final, Export PDF, More) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {onUploadResumeFile ? (
            <>
              <input
                ref={fileInputRef}
                type="file"
                data-testid="studio-upload-resume-input"
                accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg,.webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onUploadResumeFile(file);
                    e.target.value = "";
                  }
                }}
              />
              <button
                type="button"
                data-testid="studio-upload-resume-btn"
                disabled={isUploadingResume}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-1.5 h-7 w-7 lg:w-auto lg:px-2.5 rounded-lg bg-white hover:bg-[#FAF8F5] text-[#28252D] border border-[#E6E1EC] text-[11.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 shrink-0"
                title="Upload PDF/DOCX resume to auto-fill all sections"
                aria-label="Upload Resume"
              >
                {isUploadingResume ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 text-[#5F4A8B] animate-spin" />
                    <span className="hidden lg:inline">Extracting...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5 text-[#5F4A8B]" />
                    <span className="hidden lg:inline">Upload Resume</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <Link
              href="/resume/analyze"
              className="hidden lg:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-white hover:bg-[#FAF8F5] text-[#575163] border border-[#E6E1EC] text-[11.5px] font-semibold whitespace-nowrap no-underline"
            >
              <Upload className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Upload</span>
            </Link>
          )}

          <button
            type="button"
            data-testid="studio-header-quality-btn"
            onClick={onOpenQualityAssistant}
            className={`hidden md:inline-flex h-7 items-center gap-1 px-2 rounded-lg border text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${getQualityBadgeColor()}`}
            title="View ATS Quality Checklist"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden lg:inline">ATS</span>
            <span className="tabular-nums">{qualityScore}/100</span>
          </button>

          {onSyncLatestProfile && (
            <button
              type="button"
              onClick={onSyncLatestProfile}
              disabled={syncingProfile}
              className="hidden xl:inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#E6E1EC] text-[#5F4A8B] text-[11.5px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              title="Sync Latest Master Profile"
            >
              <RefreshCw className={`w-3 h-3 ${syncingProfile ? "animate-spin" : ""}`} />
              <span>Sync Profile</span>
            </button>
          )}

          {hasAnalysisVersionTarget && onSaveFinalVersion && (
            <button
              type="button"
              data-testid="builder-save-final-version-btn"
              onClick={onSaveFinalVersion}
              disabled={savingVersion}
              className="hidden sm:inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#F4F0FA] hover:bg-[#E8DFF0] border border-[#DFD4F0] text-[#5F4A8B] text-[11.5px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              title="Save as Final Resume Version (preserves original upload)"
            >
              <Save className="w-3 h-3" />
              <span>{savingVersion ? "Saving..." : "Save Final Version"}</span>
            </button>
          )}

          <button
            type="button"
            data-testid="studio-header-export-pdf-btn"
            onClick={onDownloadPDF}
            disabled={isExportingPDF}
            className="inline-flex items-center gap-1.5 h-7 px-2.5 sm:px-3 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11.5px] font-semibold transition-colors cursor-pointer border-none whitespace-nowrap disabled:opacity-60 shrink-0"
            title="Export A4 PDF"
          >
            {isExportingPDF ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span className="sm:hidden">PDF</span>
            <span className="hidden sm:inline">Export PDF</span>
          </button>

          <div ref={moreMenuRef} className="relative">
            <button
              type="button"
              data-testid="studio-header-more-btn"
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="h-7 w-7 flex items-center justify-center rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#FAF8F5] border border-[#E6E1EC] transition-colors cursor-pointer bg-white"
              title="More actions"
              aria-label="More actions"
            >
              <MoreVertical className="w-3.5 h-3.5" />
            </button>

            {showMoreMenu && (
              <div
                onClick={() => setShowMoreMenu(false)}
                className="absolute right-0 top-full mt-1.5 w-60 rounded-xl bg-white border border-[#E6E1EC] shadow-xl py-1.5 z-50 text-xs"
              >
                {hasAnalysisVersionTarget && onSaveFinalVersion && (
                  <button
                    type="button"
                    onClick={onSaveFinalVersion}
                    disabled={savingVersion}
                    className="sm:hidden w-full px-3.5 py-2 text-left text-[#5F4A8B] font-semibold hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{savingVersion ? "Saving..." : "Save Final Version"}</span>
                  </button>
                )}

                {onSyncLatestProfile && (
                  <button
                    type="button"
                    onClick={onSyncLatestProfile}
                    disabled={syncingProfile}
                    className="xl:hidden w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-[#5F4A8B] ${syncingProfile ? "animate-spin" : ""}`} />
                    <span>Sync Latest Profile</span>
                  </button>
                )}

                {onClearFreshPage && (
                  <button
                    type="button"
                    data-testid="studio-more-fresh-page-btn"
                    onClick={() => setConfirmFreshOpen(true)}
                    className="w-full px-3.5 py-2 text-left text-[#B74747] font-semibold hover:bg-[#FDF0F0] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear / Fresh Blank Page</span>
                  </button>
                )}

                <Link
                  href="/dashboard"
                  className="lg:hidden w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 no-underline"
                >
                  <FileText className="w-3.5 h-3.5 text-[#7E778B]" />
                  <span>My Resumes</span>
                </Link>

                <button
                  type="button"
                  onClick={onDownloadPDF}
                  className="w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <Download className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenVersionManager}
                  className="w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <History className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Version History</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenATSAnalyzer}
                  className="w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Full ATS Intelligence Report</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <FileText className="w-3.5 h-3.5 text-[#7E778B]" />
                  <span>Print Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("hirevix-export-json"))}
                  className="w-full px-3.5 py-2 text-left text-[#28252D] hover:bg-[#FAF8F5] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <FileJson className="w-3.5 h-3.5 text-[#7E778B]" />
                  <span>Export JSON Backup</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── ROW 2A: DESKTOP & TABLET COMPACT EDITING TOOLBAR ── */}
      <div className="hidden md:flex h-9 px-2.5 lg:px-4 items-center justify-between gap-1.5 lg:gap-2 bg-[#FAF9FB] border-t border-[#EFEBF5] overflow-x-auto no-scrollbar">
        {/* Left: Editor Panel Toggle + Core Tools */}
        <div className="flex items-center gap-1 lg:gap-1.5 whitespace-nowrap shrink-0">
          {onToggleContentPanel && (
            <button
              type="button"
              data-testid="studio-header-content-btn"
              onClick={onToggleContentPanel}
              className={`h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer border ${
                isContentPanelOpen
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                  : "bg-white hover:bg-[#EFEBF5] text-[#28252D] border-[#E6E1EC]"
              }`}
              title="Toggle Content Editor Panel"
            >
              <PanelLeft className="w-3.5 h-3.5" />
              <span>Edit</span>
              <span className="hidden lg:inline">Content</span>
            </button>
          )}

          {onOpenFixMistakes && (
            <button
              type="button"
              data-testid="studio-header-fix-mistakes-btn"
              onClick={onOpenFixMistakes}
              className="h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg bg-[#FEF8D4] hover:bg-[#FDF1B5] text-[#5F4A8B] border border-[#EAD996] text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer"
              title="Review and fix spelling, weak verbs & unquantified metrics"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span className="hidden lg:inline">Fix Mistakes</span>
              <span className="lg:hidden">Fix</span>
              {mistakesCount > 0 && (
                <span className="px-1.5 py-0 rounded-full bg-amber-500 text-white text-[9.5px] font-bold">
                  {mistakesCount}
                </span>
              )}
            </button>
          )}

          {onOpenCheckAndTailor && (
            <button
              type="button"
              data-testid="studio-header-tailor-btn"
              onClick={onOpenCheckAndTailor}
              className="h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg bg-white hover:bg-[#EFEBF5] text-[#28252D] border border-[#E6E1EC] text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer"
              title="Check ATS score & match job description keywords"
            >
              <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Tailor</span>
              <span className="hidden lg:inline">&amp; Check</span>
            </button>
          )}

          {onOpenRearrange && (
            <button
              type="button"
              data-testid="studio-header-arrange-btn"
              onClick={onOpenRearrange}
              className={`h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer border ${
                isRearrangeMode
                  ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                  : "bg-white hover:bg-[#EFEBF5] text-[#28252D] border-[#E6E1EC]"
              }`}
              title="Smart Arrange, One-Page Fit & Balance Sections"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Arrange</span>
            </button>
          )}

          <span className="w-px h-4 bg-[#E6E1EC] mx-0.5 hidden lg:block" />

          <button
            type="button"
            data-testid="studio-header-templates-btn"
            onClick={() => {
              if (onSelectRightTab) onSelectRightTab("templates");
              else onOpenTemplates();
            }}
            className={`h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer border ${
              isRightPanelOpen && activeRightTab === "templates"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-white hover:bg-[#EFEBF5] text-[#28252D] border-[#E6E1EC]"
            }`}
            title="Browse Templates"
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
            <span>Templates</span>
          </button>

          <button
            type="button"
            data-testid="studio-header-design-btn"
            onClick={() => {
              if (onSelectRightTab) onSelectRightTab("design");
              else onOpenDesign?.();
            }}
            className={`h-7 inline-flex items-center gap-1 px-2 lg:px-2.5 rounded-lg text-[11px] lg:text-[11.5px] font-semibold transition-colors cursor-pointer border ${
              isRightPanelOpen && activeRightTab === "design"
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-white hover:bg-[#EFEBF5] text-[#28252D] border-[#E6E1EC]"
            }`}
            title="Design & Typography"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Design</span>
            <span className="hidden lg:inline">&amp; Font</span>
          </button>
        </div>

        {/* Right: A4, Zoom/Fit, Undo/Redo, History */}
        <div className="flex items-center gap-1 lg:gap-1.5 whitespace-nowrap shrink-0">
          <span
            className="hidden lg:inline-flex items-center px-2 h-7 rounded-lg bg-white border border-[#E6E1EC] text-[10.5px] font-mono text-[#7E778B]"
            title="Standard ISO A4 Paper (210 × 297 mm)"
          >
            A4 · 210×297
          </span>

          {onChangeZoom && (
            <div className="flex items-center gap-0.5 bg-white px-1 h-7 rounded-lg border border-[#E6E1EC]">
              <button
                type="button"
                onClick={() => onChangeZoom(Math.max(30, zoom - 10))}
                disabled={zoom <= 30}
                className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 bg-transparent border-none cursor-pointer"
                title="Zoom out"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span className="text-[10.5px] font-semibold text-[#28252D] min-w-[32px] text-center tabular-nums">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => onChangeZoom(Math.min(130, zoom + 10))}
                disabled={zoom >= 130}
                className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 bg-transparent border-none cursor-pointer"
                title="Zoom in"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onChangeZoom(80)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border-none cursor-pointer transition-colors ${
                  zoom === 80 ? "bg-[#5F4A8B] text-white" : "bg-transparent text-[#7E778B] hover:text-[#28252D]"
                }`}
              >
                Fit
              </button>
            </div>
          )}

          <div className="flex items-center bg-white h-7 px-0.5 rounded-lg border border-[#E6E1EC]">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 bg-transparent border-none cursor-pointer"
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <span className="w-px h-3.5 bg-[#E6E1EC]" />
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              className="p-1 rounded text-[#575163] hover:text-[#28252D] disabled:opacity-30 bg-transparent border-none cursor-pointer"
              title="Redo (Ctrl+Y)"
              aria-label="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            data-testid="studio-header-history-btn"
            onClick={onOpenVersionManager}
            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-white hover:bg-[#EFEBF5] text-[#28252D] border border-[#E6E1EC] text-[11.5px] font-semibold cursor-pointer transition-colors"
            title="Version History"
          >
            <History className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span className="hidden lg:inline">History</span>
          </button>

          {onClearFreshPage && (
            <button
              type="button"
              data-testid="studio-header-fresh-page-btn"
              onClick={() => setConfirmFreshOpen(true)}
              className="inline-flex items-center gap-1 h-7 px-2 rounded-lg bg-white hover:bg-[#FDF0F0] text-[#575163] hover:text-[#B74747] border border-[#E6E1EC] hover:border-[#F2D2D2] text-[11.5px] font-semibold cursor-pointer transition-colors"
              title="Start a blank fresh page (Ctrl+Z undoable)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Fresh</span>
            </button>
          )}
        </div>
      </div>

      {/* ── ROW 2B: MOBILE HORIZONTALLY SCROLLABLE ACTION TOOLBAR (< 768px) ── */}
      <div
        data-testid="mobile-action-toolbar"
        className="md:hidden h-10 px-2.5 bg-[#FAF9FB] border-t border-[#EFEBF5] flex items-center gap-1.5 overflow-x-auto no-scrollbar"
      >
        {onToggleContentPanel && (
          <button
            type="button"
            onClick={onToggleContentPanel}
            className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 border cursor-pointer ${
              isContentPanelOpen
                ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                : "bg-white text-[#28252D] border-[#E6E1EC]"
            }`}
          >
            <PanelLeft className="w-3 h-3" />
            <span>Edit Content</span>
          </button>
        )}

        {onOpenFixMistakes && (
          <button
            type="button"
            onClick={onOpenFixMistakes}
            className="h-7 px-2.5 rounded-lg bg-[#FEF8D4] text-[#5F4A8B] border border-[#EAD996] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
          >
            <Zap className="w-3 h-3 text-amber-600" />
            <span>Fix Mistakes</span>
            {mistakesCount > 0 && (
              <span className="px-1 rounded-full bg-amber-500 text-white text-[9px] font-bold">
                {mistakesCount}
              </span>
            )}
          </button>
        )}

        {onOpenCheckAndTailor && (
          <button
            type="button"
            onClick={onOpenCheckAndTailor}
            className="h-7 px-2.5 rounded-lg bg-white text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
          >
            <Target className="w-3 h-3 text-[#5F4A8B]" />
            <span>Tailor &amp; Check</span>
          </button>
        )}

        {onOpenRearrange && (
          <button
            type="button"
            data-testid="mobile-arrange-btn"
            onClick={onOpenRearrange}
            className="h-7 px-2.5 rounded-lg bg-white text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3 h-3 text-[#5F4A8B]" />
            <span>Arrange</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => (onSelectRightTab ? onSelectRightTab("templates") : onOpenTemplates())}
          className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 border cursor-pointer ${
            isRightPanelOpen && activeRightTab === "templates"
              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
              : "bg-white text-[#28252D] border-[#E6E1EC]"
          }`}
        >
          <LayoutTemplate className="w-3 h-3" />
          <span>Templates</span>
        </button>

        <button
          type="button"
          onClick={() => (onSelectRightTab ? onSelectRightTab("design") : onOpenDesign?.())}
          className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 border cursor-pointer ${
            isRightPanelOpen && activeRightTab === "design"
              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
              : "bg-white text-[#28252D] border-[#E6E1EC]"
          }`}
        >
          <Sliders className="w-3 h-3" />
          <span>Design</span>
        </button>

        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="h-7 px-2 rounded-lg bg-white text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
        >
          <Undo2 className="w-3 h-3" />
          <span>Undo</span>
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className="h-7 px-2 rounded-lg bg-white text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
        >
          <Redo2 className="w-3 h-3" />
          <span>Redo</span>
        </button>

        <button
          type="button"
          onClick={onOpenVersionManager}
          className="h-7 px-2.5 rounded-lg bg-white text-[#28252D] border border-[#E6E1EC] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
        >
          <History className="w-3 h-3 text-[#5F4A8B]" />
          <span>History</span>
        </button>

        {onClearFreshPage && (
          <button
            type="button"
            data-testid="mobile-fresh-page-btn"
            onClick={() => setConfirmFreshOpen(true)}
            className="h-7 px-2.5 rounded-lg bg-white text-[#B74747] border border-[#F2D2D2] text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Fresh</span>
          </button>
        )}

        <button
          type="button"
          onClick={onDownloadPDF}
          disabled={isExportingPDF}
          className="h-7 px-2.5 rounded-lg bg-[#5F4A8B] text-white border-none text-[11px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
        >
          <Download className="w-3 h-3" />
          <span>Export PDF</span>
        </button>
      </div>

      {/* Confirmation Modal for Clear / Fresh Blank Page */}
      {confirmFreshOpen && onClearFreshPage && (
        <div
          data-testid="fresh-page-confirm-modal"
          className="fixed inset-0 z-50 bg-[#000000]/35 backdrop-blur-[1px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E6E1EC] shadow-2xl p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#28252D] m-0">
                Start a Clear Fresh Resume Page?
              </h3>
              <p className="text-xs text-[#575163] leading-relaxed m-0">
                This clears all current sample or imported resume fields to an empty blank page so you can build from scratch. You can revert immediately with Undo (Ctrl+Z).
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                data-testid="fresh-page-cancel-btn"
                onClick={() => setConfirmFreshOpen(false)}
                className="h-8 px-3 rounded-lg bg-[#FAF8F5] hover:bg-[#EFEBF5] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                data-testid="fresh-page-confirm-btn"
                onClick={() => {
                  setConfirmFreshOpen(false);
                  onClearFreshPage();
                }}
                className="h-8 px-3.5 rounded-lg bg-[#B74747] hover:bg-[#993636] text-white border-none text-xs font-semibold cursor-pointer"
              >
                Clear to Blank Page
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
