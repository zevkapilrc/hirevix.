"use client";

import React, { useState } from "react";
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
  Layers,
  BarChart3,
  FileJson,
  FileText,
  Eye,
  EyeOff,
  Sliders,
  Target,
  Zap,
} from "lucide-react";
import { AutosaveStatus } from "../types";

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
  onOpenDesign,
  onOpenTemplates,
  onOpenQualityAssistant,
  onOpenAIAssistant,
  onOpenVersionManager,
  onOpenATSAnalyzer,
  onDownloadPDF,
  isExportingPDF = false,
  isPreviewVisible,
  onTogglePreview,
  activeVersionTitle,
}: StudioHeaderProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(docTitle);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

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
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6941F5]"
            title="Persisting changes to server..."
          >
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span className="hidden sm:inline">Saving...</span>
          </span>
        );
      case "saved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981]"
            title={lastSavedFormatted || "All changes saved securely"}
          >
            <Cloud className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="hidden sm:inline">{lastSavedFormatted || "Saved"}</span>
          </span>
        );
      case "unsaved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-600"
            title="Unsaved changes pending auto-save..."
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="hidden sm:inline">Unsaved</span>
          </span>
        );
      case "error":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="flex items-center gap-1.5 text-[11px] font-semibold text-red-600"
            title="Save failed. Your data is backed up locally."
          >
            <CloudOff className="w-3.5 h-3.5 text-red-600" />
            <span className="hidden sm:inline">Save Failed</span>
          </span>
        );
      case "offline":
      default:
        return (
          <span
            data-testid="studio-save-status-badge"
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#51607A]"
            title="Working offline. Changes cached in local storage."
          >
            <Cloud className="w-3.5 h-3.5 text-[#51607A]" />
            <span className="hidden sm:inline">Offline (Saved)</span>
          </span>
        );
    }
  };

  const getQualityBadgeColor = () => {
    if (qualityScore >= 85) return "bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]";
    if (qualityScore >= 70) return "bg-[#FFFBEB] text-[#F59E0B] border-[#FDE68A]";
    return "bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]";
  };

  return (
    <header className="h-14 px-3 sm:px-5 bg-white border-b border-[#E9E2FF] flex items-center justify-between shrink-0 select-none z-30 shadow-2xs">
      {/* ── Left: Back Link & Document Title ── */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#51607A] hover:text-[#17143F] transition-colors p-1.5 rounded-lg hover:bg-[#FAF8FF]"
          title="Back to Dashboard / My Resumes"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden md:inline">Dashboard</span>
        </Link>

        <span className="w-px h-4 bg-[#E9E2FF] hidden sm:block" />

        {/* Editable Title */}
        <div className="min-w-0">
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
                className="px-2 py-0.5 text-xs font-bold text-[#17143F] border border-[#6941F5] rounded bg-white focus:outline-none max-w-[200px] sm:max-w-[280px]"
              />
              <button
                type="submit"
                className="p-1 text-[#6941F5] hover:bg-[#F0ECFF] rounded border-none bg-transparent cursor-pointer"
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
              className="group flex items-center gap-1.5 cursor-pointer max-w-[180px] sm:max-w-[280px]"
              title="Click to rename document"
            >
              <h1 className="text-xs sm:text-sm font-bold text-[#17143F] truncate">{docTitle}</h1>
              <Edit2 className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          )}

          {/* Version badge */}
          {activeVersionTitle && (
            <button
              type="button"
              onClick={onOpenVersionManager}
              className="text-[10px] text-[#6941F5] font-semibold hover:underline flex items-center gap-1 cursor-pointer border-none bg-transparent p-0 -mt-0.5"
            >
              <span>{activeVersionTitle}</span>
            </button>
          )}
        </div>

        {/* Save indicator badge */}
        <div className="pl-1 sm:pl-2">{getSaveBadge()}</div>
      </div>

      {/* ── Center: Undo/Redo Controls ── */}
      <div className="hidden lg:flex items-center gap-1 bg-[#FAF8FF] px-1.5 py-1 rounded-xl border border-[#E9E2FF]">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="p-1 rounded-lg text-[#51607A] hover:text-[#17143F] disabled:opacity-30 hover:bg-[#E9E2FF]/40 transition-colors border-none bg-transparent cursor-pointer"
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className="p-1 rounded-lg text-[#51607A] hover:text-[#17143F] disabled:opacity-30 hover:bg-[#E9E2FF]/40 transition-colors border-none bg-transparent cursor-pointer"
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ── Right: Studio Actions & PDF Export ── */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* 1. Fix Mistakes Button */}
        {onOpenFixMistakes && (
          <button
            type="button"
            data-testid="studio-header-fix-mistakes-btn"
            onClick={onOpenFixMistakes}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
            title="Review and fix spelling, weak verbs & unquantified metrics"
          >
            <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span className="hidden sm:inline">Fix Mistakes</span>
            {mistakesCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[10px] font-extrabold">
                {mistakesCount}
              </span>
            )}
          </button>
        )}

        {/* 2. Check & Tailor Button */}
        {onOpenCheckAndTailor && (
          <button
            type="button"
            data-testid="studio-header-tailor-btn"
            onClick={onOpenCheckAndTailor}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] text-xs font-semibold transition-all cursor-pointer shadow-2xs"
            title="Check ATS score & match job description keywords"
          >
            <Target className="w-3.5 h-3.5 text-[#6941F5]" />
            <span>Check & Tailor</span>
          </button>
        )}

        {/* 3. Rearrange Sections Button */}
        {onOpenRearrange && (
          <button
            type="button"
            data-testid="studio-header-rearrange-btn"
            onClick={onOpenRearrange}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] text-xs font-semibold transition-all cursor-pointer shadow-2xs"
            title="Rearrange resume sections"
          >
            <Layers className="w-3.5 h-3.5 text-[#51607A]" />
            <span>Rearrange</span>
          </button>
        )}

        {/* 4. Templates Switcher */}
        <button
          type="button"
          data-testid="studio-header-templates-btn"
          onClick={onOpenTemplates}
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] text-xs font-semibold transition-all cursor-pointer shadow-2xs"
          title="Browse & customize templates"
        >
          <LayoutTemplate className="w-3.5 h-3.5 text-[#6941F5]" />
          <span>Templates</span>
        </button>

        {/* 5. Design & Font Drawer */}
        {onOpenDesign && (
          <button
            type="button"
            data-testid="studio-header-design-btn"
            onClick={onOpenDesign}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/25 text-xs font-semibold transition-all cursor-pointer"
            title="Open Design & Font customization panel"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Design & Font</span>
          </button>
        )}

        {/* Quality Score Pill */}
        <button
          type="button"
          data-testid="studio-header-quality-btn"
          onClick={onOpenQualityAssistant}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-bold transition-all cursor-pointer ${getQualityBadgeColor()}`}
          title="Open Resume Quality Assistant"
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{qualityScore}/100</span>
        </button>

        {/* Preview Toggle (Desktop/Tablet) */}
        <button
          type="button"
          data-testid="studio-header-preview-toggle"
          onClick={onTogglePreview}
          className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#51607A] border border-[#E9E2FF] text-xs font-medium cursor-pointer"
          title={isPreviewVisible ? "Hide preview pane" : "Show preview pane"}
        >
          {isPreviewVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{isPreviewVisible ? "Hide Preview" : "Show Preview"}</span>
        </button>

        {/* Download PDF Primary Action */}
        <button
          type="button"
          data-testid="studio-download-pdf-btn"
          onClick={onDownloadPDF}
          disabled={isExportingPDF}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-75 text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
          title="Print & Download PDF (Ctrl+P)"
        >
          {isExportingPDF ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5" />
          )}
          <span className="hidden xs:inline">
            {isExportingPDF ? "Exporting PDF..." : "Download PDF"}
          </span>
        </button>

        {/* More Actions Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="p-1.5 rounded-xl text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] border border-[#E9E2FF] transition-all cursor-pointer bg-white"
            title="More actions"
            aria-label="More actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMoreMenu && (
            <div
              onClick={() => setShowMoreMenu(false)}
              className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-white border border-[#E9E2FF] shadow-xl py-1.5 z-50 text-xs animate-in fade-in zoom-in-95 duration-100"
            >
              <button
                type="button"
                onClick={onOpenVersionManager}
                className="w-full px-3.5 py-2 text-left text-[#17143F] hover:bg-[#FAF8FF] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <Layers className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Version Manager</span>
              </button>

              <button
                type="button"
                onClick={onOpenATSAnalyzer}
                className="w-full px-3.5 py-2 text-left text-[#17143F] hover:bg-[#FAF8FF] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#10B981]" />
                <span>28-Point ATS Lab</span>
              </button>

              <button
                type="button"
                onClick={onOpenTemplates}
                className="w-full px-3.5 py-2 text-left text-[#17143F] hover:bg-[#FAF8FF] flex items-center gap-2 sm:hidden cursor-pointer border-none bg-transparent"
              >
                <LayoutTemplate className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Templates & Styles</span>
              </button>

              <div className="my-1 border-t border-[#E9E2FF]" />

              <button
                type="button"
                onClick={onDownloadPDF}
                className="w-full px-3.5 py-2 text-left text-[#17143F] hover:bg-[#FAF8FF] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <Download className="w-3.5 h-3.5 text-[#51607A]" />
                <span>Print Preview</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
