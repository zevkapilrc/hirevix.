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
} from "lucide-react";
import { AutosaveStatus } from "../types";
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
  onOpenAIAssistant,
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
  paperSize = "a4",
  onChangePaperSize,
  onUploadResumeFile,
  isUploadingResume = false,
}: StudioHeaderProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(docTitle);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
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
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F3FF] text-[11px] font-semibold text-[#6941F5] whitespace-nowrap"
          >
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span className="hidden sm:inline">Saving...</span>
          </span>
        );
      case "saved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-[11px] font-semibold text-emerald-700 whitespace-nowrap"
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
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-[11px] font-semibold text-amber-700 whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="hidden sm:inline">Unsaved</span>
          </span>
        );
      case "error":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-[11px] font-semibold text-red-600 whitespace-nowrap"
          >
            <CloudOff className="w-3 h-3" />
            <span className="hidden sm:inline">Retry Save</span>
          </span>
        );
      case "offline":
      default:
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[11px] font-semibold text-[#475569] whitespace-nowrap"
          >
            <Cloud className="w-3 h-3" />
            <span className="hidden sm:inline">Saved</span>
          </span>
        );
    }
  };

  const getQualityBadgeColor = () => {
    if (qualityScore >= 85) return "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/70";
    if (qualityScore >= 70) return "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100/70";
    return "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100/70";
  };

  return (
    <header className="bg-white border-b border-[#E2E8F0] select-none z-30 shrink-0">
      {/* ── ROW 1: BRANDING, DOCUMENT TITLE, UPLOAD & EXPORT (h-12 / 48px) ── */}
      <div className="h-12 px-2.5 sm:px-4 md:px-5 border-b border-[#F1F5F9] flex items-center justify-between gap-2 sm:gap-3 min-w-0">
        {/* Left: Back, Brand & Editable Document Title */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
          <Link
            href="/resume"
            className="w-8 h-8 rounded-lg bg-[#F4F4F7] hover:bg-[#EAEAF0] border border-[#E4E4EA] flex items-center justify-center text-[#09090B] transition-colors shrink-0"
            title="Back to Resume Hub"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90 no-underline"
            title="Hirevix Resume Studio"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#9B82E6] to-[#6C4EC7] flex items-center justify-center text-white shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="hidden sm:inline text-xs font-extrabold tracking-tight text-[#09090B]">
              hirevix
            </span>
          </Link>

          <span className="w-px h-4 bg-[#E4E4EA] hidden sm:block" />

          <Link
            href="/dashboard"
            className="hidden md:inline-flex text-xs font-medium text-[#64748B] hover:text-[#09090B] whitespace-nowrap"
          >
            My Resumes
          </Link>

          <span className="w-px h-4 bg-[#E4E4EA] hidden md:block" />

          {/* Studio Mode Switcher */}
          <div className="hidden xl:flex items-center gap-0.5 p-0.5 rounded-lg bg-[#F4F4F7] border border-[#E4E4EA]">
            <Link
              href="/resume/builder"
              className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white text-[#09090B] shadow-2xs whitespace-nowrap"
            >
              Resume
            </Link>
            <Link
              href="/cover-letter"
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] whitespace-nowrap transition-colors"
            >
              Cover Letter
            </Link>
            <Link
              href="/templates/studio"
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#475569] hover:text-[#0F172A] whitespace-nowrap transition-colors"
            >
              All Templates
            </Link>
          </div>

          <span className="w-px h-4 bg-[#E2E8F0] hidden xl:block" />

          {isEditingTitle ? (
            <form onSubmit={handleTitleSubmit} className="flex items-center gap-1">
              <input
                type="text"
                value={tempTitle}
                autoFocus
                onBlur={() => {
                  if (tempTitle.trim()) onUpdateDocTitle(tempTitle.trim());
                  setIsEditingTitle(false);
                }}
                onChange={(e) => setTempTitle(e.target.value)}
                className="px-2 py-0.5 text-xs font-bold text-[#0F172A] border border-[#2563EB] rounded-md bg-white focus:outline-none max-w-[200px]"
              />
              <button
                type="submit"
                className="p-1 text-[#2563EB] hover:bg-[#EFF6FF] rounded border-none bg-transparent cursor-pointer"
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
                className="group flex items-center gap-1.5 cursor-pointer min-w-0 max-w-[130px] sm:max-w-[200px] lg:max-w-[240px] py-1 px-1.5 sm:px-2 rounded-lg hover:bg-[#F8FAFC] transition-colors"
                title="Click to rename document"
              >
                <h1 className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate whitespace-nowrap">
                  {docTitle}
                </h1>
                <Edit2 className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:block" />
              </div>
          )}

          <div className="shrink-0">{getSaveBadge()}</div>
        </div>

        {/* Right: Upload Resume, ATS Score, Download PDF & More */}
        <div className="flex items-center gap-2 shrink-0">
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
                className="inline-flex items-center gap-1.5 h-8 px-2 lg:px-3 rounded-lg bg-white hover:bg-[#FAF8FF] text-[#0F172A] border border-[#E2E8F0] hover:border-[#6941F5]/40 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer disabled:opacity-60"
                title="Upload PDF/DOCX resume to extract & auto-fill all sections"
              >
                {isUploadingResume ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 text-[#6941F5] animate-spin" />
                    <span className="hidden lg:inline">Extracting...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5 text-[#6941F5]" />
                    <span className="hidden lg:inline">Upload Resume</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <Link
              href="/resume/analyze"
              className="hidden lg:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] text-xs font-semibold transition-all whitespace-nowrap"
              title="Upload an existing PDF or DOCX resume to parse and populate"
            >
              <Upload className="w-3.5 h-3.5 text-[#6941F5]" />
              <span>Upload Resume</span>
            </Link>
          )}

          <button
            type="button"
            data-testid="studio-header-quality-btn"
            onClick={onOpenQualityAssistant}
            className={`h-8 inline-flex items-center gap-1.5 px-2 sm:px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer ${getQualityBadgeColor()}`}
            title="View ATS Quality Checklist"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">ATS</span>
            <span>{qualityScore}/100</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPDF}
            disabled={isExportingPDF}
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold shadow-[0_4px_12px_rgba(128,100,216,0.28)] transition-all cursor-pointer border-none whitespace-nowrap disabled:opacity-60"
            title="Export A4 PDF"
          >
            {isExportingPDF ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>Export PDF</span>
          </button>

          <div ref={moreMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              className="h-8 w-8 flex items-center justify-center rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-[#E2E8F0] transition-all cursor-pointer bg-white"
              title="More options"
              aria-label="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMoreMenu && (
              <div
                onClick={() => setShowMoreMenu(false)}
                className="absolute right-0 top-full mt-1.5 w-56 rounded-xl bg-white border border-[#E2E8F0] shadow-xl py-1.5 z-50 text-xs"
              >
                <div className="xl:hidden px-3 py-1.5 border-b border-[#F1F5F9] mb-1">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                    Studio Switcher
                  </span>
                  <div className="flex items-center gap-1">
                    <Link
                      href="/resume/builder"
                      className="px-2 py-1 rounded bg-[#FAF8FF] text-[#6941F5] font-bold text-[11px]"
                    >
                      Resume
                    </Link>
                    <Link
                      href="/cover-letter"
                      className="px-2 py-1 rounded hover:bg-[#F8FAFC] text-[#475569] font-semibold text-[11px]"
                    >
                      Cover Letter
                    </Link>
                    <Link
                      href="/templates/studio"
                      className="px-2 py-1 rounded hover:bg-[#F8FAFC] text-[#475569] font-semibold text-[11px]"
                    >
                      Templates
                    </Link>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDownloadPDF}
                  className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <Download className="w-3.5 h-3.5 text-[#09090B]" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenVersionManager}
                  className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <History className="w-3.5 h-3.5 text-[#5B3FD9]" />
                  <span>Version History</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenATSAnalyzer}
                  className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#5B3FD9]" />
                  <span>Full ATS Intelligence Report</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <FileText className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>Print Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const event = new CustomEvent("hirevix-export-json");
                    window.dispatchEvent(event);
                  }}
                  className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
                >
                  <FileJson className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>Export JSON Backup</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── ROW 2: STUDIO ACTION RIBBON ── */}
      <div className="flex h-11 px-2.5 sm:px-4 md:px-5 items-center justify-between gap-1.5 md:gap-3 bg-[#F8FAFC] border-t border-[#E2E8F0] overflow-x-auto no-scrollbar">
        {/* Left: Left Content Panel Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {onToggleContentPanel && (
            <button
              type="button"
              data-testid="studio-header-content-btn"
              onClick={onToggleContentPanel}
              className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                isContentPanelOpen
                  ? "bg-[#0F172A] text-white border-[#0F172A]"
                  : "bg-white hover:bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]"
              }`}
              title="Toggle Left Content Editor Panel"
            >
              <PanelLeft className="w-3.5 h-3.5" />
              <span>Edit Content</span>
            </button>
          )}
        </div>

        {/* Center: Primary Tools */}
        <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
          {onOpenFixMistakes && (
            <button
              type="button"
              data-testid="studio-header-fix-mistakes-btn"
              onClick={onOpenFixMistakes}
              className="h-9 inline-flex items-center gap-1.5 px-2.5 sm:px-3 rounded-lg bg-amber-50 hover:bg-amber-100/80 text-amber-900 border border-amber-200/80 text-xs font-semibold transition-all cursor-pointer"
              title="Review and fix spelling, weak verbs & unquantified metrics"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span>Fix Mistakes</span>
              {mistakesCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[9px] font-extrabold">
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
              className="h-9 inline-flex items-center gap-1.5 px-2.5 sm:px-3 rounded-lg bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-xs font-semibold transition-all cursor-pointer"
              title="Check ATS score & match job description keywords"
            >
              <Target className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Tailor</span>
              <span className="hidden sm:inline">&amp; Check</span>
            </button>
          )}

          <span className="hidden sm:inline-block w-px h-4 bg-[#E2E8F0] mx-0.5" />

          <button
            type="button"
            data-testid="studio-header-templates-btn"
            onClick={() => {
              if (onSelectRightTab) onSelectRightTab("templates");
              else onOpenTemplates();
            }}
            className={`hidden sm:inline-flex h-9 items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
              isRightPanelOpen && activeRightTab === "templates"
                ? "bg-[#0F172A] text-white border-[#0F172A] font-bold"
                : "bg-white hover:bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1] font-medium"
            }`}
            title="Browse templates"
          >
            <LayoutTemplate className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Templates</span>
          </button>

          <button
            type="button"
            data-testid="studio-header-design-btn"
            onClick={() => {
              if (onSelectRightTab) onSelectRightTab("design");
              else onOpenDesign?.();
            }}
            className={`hidden sm:inline-flex h-9 items-center gap-1.5 px-3 rounded-lg text-xs transition-all cursor-pointer border ${
              isRightPanelOpen && activeRightTab === "design"
                ? "bg-[#0F172A] text-white border-[#0F172A] font-bold"
                : "bg-white hover:bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1] font-medium"
            }`}
            title="Customize Design & Font"
          >
            <Sliders className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Design &amp; Font</span>
          </button>
        </div>

        {/* Right: A4 Badge, Zoom, Undo, Redo */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[10px] font-bold text-[#0F172A]"
            title="Permanent A4 Standard (210 × 297 mm)"
          >
            A4 • 210×297mm
          </div>

          {onChangeZoom && (
            <div className="hidden sm:flex items-center gap-0.5 bg-[#F8FAFC] px-1.5 py-0.5 rounded-lg border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => onChangeZoom(Math.max(30, zoom - 10))}
                disabled={zoom <= 30}
                className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 bg-transparent border-none cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
              <span className="text-[10.5px] font-bold text-[#0F172A] min-w-[32px] text-center">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => onChangeZoom(Math.min(130, zoom + 10))}
                disabled={zoom >= 130}
                className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 bg-transparent border-none cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onChangeZoom(80)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border-none cursor-pointer transition-all ${
                  zoom === 80 ? "bg-[#0F172A] text-white" : "bg-transparent text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                Fit
              </button>
            </div>
          )}

          <div className="flex items-center bg-[#F8FAFC] p-0.5 rounded-lg border border-[#E2E8F0]">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <span className="w-px h-3.5 bg-[#E2E8F0]" />
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
              title="Redo (Ctrl+Y)"
              aria-label="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenVersionManager}
            className="hidden 2xl:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] text-xs font-medium cursor-pointer"
            title="Version History"
          >
            <History className="w-3.5 h-3.5" />
            <span>History</span>
          </button>
        </div>
      </div>
    </header>
  );
}
