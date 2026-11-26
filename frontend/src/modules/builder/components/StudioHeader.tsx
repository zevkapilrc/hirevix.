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
  activeWorkspaceView?: "content" | "design" | "templates";
  onSelectWorkspaceView?: (view: "content" | "design" | "templates") => void;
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
  activeWorkspaceView = "content",
  onSelectWorkspaceView,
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
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F3FF] text-[10.5px] font-semibold text-[#6941F5] whitespace-nowrap"
            title="Persisting changes..."
          >
            <RefreshCw className="w-2.5 h-2.5 animate-spin" />
            <span className="hidden xl:inline">Saving</span>
          </span>
        );
      case "saved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50/90 text-[10.5px] font-semibold text-emerald-700 whitespace-nowrap"
            title={lastSavedFormatted || "All changes saved"}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="hidden xl:inline">Saved</span>
          </span>
        );
      case "unsaved":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-50 text-[10.5px] font-semibold text-amber-700 whitespace-nowrap"
            title="Unsaved changes..."
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="hidden xl:inline">Unsaved</span>
          </span>
        );
      case "error":
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-[10.5px] font-semibold text-red-600 whitespace-nowrap"
            title="Save failed. Backed up locally."
          >
            <CloudOff className="w-3 h-3 text-red-600" />
            <span className="hidden xl:inline">Retry</span>
          </span>
        );
      case "offline":
      default:
        return (
          <span
            data-testid="studio-save-status-badge"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[10.5px] font-semibold text-[#475569] whitespace-nowrap"
            title="Changes cached locally"
          >
            <Cloud className="w-3 h-3 text-[#475569]" />
            <span className="hidden xl:inline">Saved</span>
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
    <header className="h-13 px-3 sm:px-5 bg-white border-b border-[#E2E8F0] flex items-center justify-between gap-3 shrink-0 select-none z-30">
      {/* ── Left: Compact Back, Brand Mark, Editable Title & Save Dot ── */}
      <div className="flex items-center gap-2 min-w-0">
        <Link
          href="/dashboard"
          className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:text-[#0F172A] transition-colors shrink-0"
          title="Back to My Resumes"
          aria-label="Back to My Resumes"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <Link
          href="/dashboard"
          className="hidden sm:flex items-center gap-1.5 shrink-0 transition-opacity hover:opacity-90"
          title="Hirevix Resume Studio"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#6941F5] flex items-center justify-center text-white shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 fill-white/20" />
          </div>
        </Link>

        {/* Editable Title */}
        <div className="min-w-0 flex items-center gap-1.5 pl-0.5">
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
                className="px-2 py-0.5 text-xs font-bold text-[#0F172A] border border-[#2563EB] rounded-md bg-white focus:outline-none max-w-[160px] sm:max-w-[200px] shadow-2xs"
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
              className="group flex items-center gap-1.5 cursor-pointer max-w-[140px] lg:max-w-[190px] py-1 px-2 -ml-1 rounded-lg hover:bg-[#F8FAFC] transition-colors shrink-0"
              title="Click to rename resume"
            >
              <h1 className="text-[13px] font-bold text-[#0F172A] truncate whitespace-nowrap">{docTitle}</h1>
              <Edit2 className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          )}
        </div>

        {/* Save indicator pill */}
        <div className="shrink-0">{getSaveBadge()}</div>
      </div>

      {/* ── Center: Segmented Studio Switcher + Smart Tools ── */}
      <div className="hidden md:flex items-center gap-2 justify-center whitespace-nowrap">
        {/* Segmented Left-Panel Mode Switcher */}
        <div className="inline-flex items-center bg-[#F1F5F9] p-0.5 rounded-xl border border-[#E2E8F0]">
          {onOpenDesign && (
            <button
              type="button"
              data-testid="studio-header-design-btn"
              onClick={() => {
                if (onSelectWorkspaceView) {
                  onSelectWorkspaceView("design");
                } else {
                  onOpenDesign();
                }
              }}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border-none ${
                activeWorkspaceView === "design"
                  ? "bg-white text-[#0F172A] font-bold shadow-xs"
                  : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
              }`}
              title="Design, fonts, spacing & layout"
            >
              <Sliders className={`w-3.5 h-3.5 ${activeWorkspaceView === "design" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
              <span>Design</span>
            </button>
          )}

          <button
            type="button"
            data-testid="studio-header-templates-btn"
            onClick={() => {
              if (onSelectWorkspaceView) {
                onSelectWorkspaceView("templates");
              } else {
                onOpenTemplates();
              }
            }}
            className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border-none ${
              activeWorkspaceView === "templates"
                ? "bg-white text-[#0F172A] font-bold shadow-xs"
                : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
            }`}
            title="Switch resume template"
          >
            <LayoutTemplate className={`w-3.5 h-3.5 ${activeWorkspaceView === "templates" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
            <span>Templates</span>
          </button>

          {onSelectWorkspaceView && (
            <button
              type="button"
              data-testid="studio-header-content-btn"
              onClick={() => onSelectWorkspaceView("content")}
              className={`h-7 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs transition-all cursor-pointer border-none ${
                activeWorkspaceView === "content"
                  ? "bg-white text-[#0F172A] font-bold shadow-xs"
                  : "bg-transparent text-[#64748B] hover:text-[#0F172A] font-medium"
              }`}
              title="Open sections content editor"
            >
              <Edit2 className={`w-3.5 h-3.5 ${activeWorkspaceView === "content" ? "text-[#2563EB]" : "text-[#64748B]"}`} />
              <span>Edit Content</span>
            </button>
          )}
        </div>

        <span className="w-px h-5 bg-[#E2E8F0] hidden lg:block" />

        {/* Smart Optimization Tools */}
        <div className="flex items-center gap-1.5">
          {onOpenFixMistakes && (
            <button
              type="button"
              data-testid="studio-header-fix-mistakes-btn"
              onClick={onOpenFixMistakes}
              className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-amber-50 hover:bg-amber-100/80 text-amber-900 border border-amber-200/80 text-xs font-semibold transition-all cursor-pointer"
              title="Review and fix weak verbs & missing metrics"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span className="hidden lg:inline">Fix Mistakes</span>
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
              className="h-8 hidden lg:inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] text-xs font-medium transition-all cursor-pointer"
              title="Check ATS score & tailor to a Job Description"
            >
              <Target className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Tailor JD</span>
            </button>
          )}

          {onOpenRearrange && (
            <button
              type="button"
              data-testid="studio-header-rearrange-btn"
              onClick={onOpenRearrange}
              className="h-8 hidden xl:inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] text-xs font-medium transition-all cursor-pointer"
              title="Reorder & toggle resume sections"
            >
              <Layers className="w-3.5 h-3.5 text-[#64748B]" />
              <span>Reorder</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Right: Undo/Redo, ATS Score & Download PDF ── */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Undo/Redo */}
        <div className="hidden xl:flex items-center bg-[#F8FAFC] p-0.5 rounded-lg border border-[#E2E8F0]">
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

        {/* ATS Quality Score Pill */}
        <button
          type="button"
          data-testid="studio-header-quality-btn"
          onClick={onOpenQualityAssistant}
          className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${getQualityBadgeColor()}`}
          title="Open Resume Quality Assistant"
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>{qualityScore}/100</span>
        </button>

        {/* Download PDF Primary Action */}
        <button
          type="button"
          data-testid="studio-download-pdf-btn"
          onClick={onDownloadPDF}
          disabled={isExportingPDF}
          className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-75 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer border-none whitespace-nowrap"
          title="Export clean A4 PDF (Ctrl+P)"
        >
          {isExportingPDF ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </>
          )}
        </button>

        {/* More Actions Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="h-8 w-8 flex items-center justify-center rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-[#E2E8F0] transition-all cursor-pointer bg-white shadow-2xs"
            title="More actions"
            aria-label="More actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMoreMenu && (
            <div
              onClick={() => setShowMoreMenu(false)}
              className="absolute right-0 top-full mt-1.5 w-48 rounded-xl bg-white border border-[#E2E8F0] shadow-xl py-1.5 z-50 text-xs animate-in fade-in zoom-in-95 duration-100"
            >
              <button
                type="button"
                onClick={onOpenVersionManager}
                className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <Layers className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Version Manager</span>
              </button>

              <button
                type="button"
                onClick={onOpenATSAnalyzer}
                className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#10B981]" />
                <span>28-Point ATS Lab</span>
              </button>

              <button
                type="button"
                onClick={onOpenTemplates}
                className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 sm:hidden cursor-pointer border-none bg-transparent"
              >
                <LayoutTemplate className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Templates & Styles</span>
              </button>

              <div className="my-1 border-t border-[#E2E8F0]" />

              <button
                type="button"
                onClick={onDownloadPDF}
                className="w-full px-3.5 py-2 text-left text-[#0F172A] hover:bg-[#F8FAFC] flex items-center gap-2 cursor-pointer border-none bg-transparent"
              >
                <Download className="w-3.5 h-3.5 text-[#64748B]" />
                <span>Print Preview</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
