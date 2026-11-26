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
    <header className="h-12 px-3 sm:px-4 bg-white border-b border-[#E2E8F0] flex items-center justify-between shrink-0 select-none z-30 shadow-xs">
      {/* ── Left: Brand, Back Link & Document Title ── */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 group shrink-0 transition-opacity hover:opacity-90"
          title="Hirevix Resume Studio"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#6941F5] to-[#8B5CF6] flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
            <Sparkles className="w-3.5 h-3.5 fill-white/20" />
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="text-xs font-black tracking-tight text-[#0F172A]">HIREVIX</span>
            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#F0ECFF] text-[#6941F5] tracking-wider uppercase">
              Studio
            </span>
          </div>
        </Link>

        <span className="w-px h-4 bg-[#E2E8F0] hidden sm:block" />

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#0F172A] transition-colors p-1 rounded-md hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
          title="Back to Dashboard"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden lg:inline">My Resumes</span>
        </Link>

        <span className="w-px h-4 bg-[#E2E8F0] hidden md:block" />

        {/* Editable Title */}
        <div className="min-w-0 flex items-center gap-1.5">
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
                className="px-2 py-0.5 text-xs font-bold text-[#0F172A] border border-[#6941F5] rounded-md bg-white focus:outline-none max-w-[160px] sm:max-w-[240px] shadow-2xs"
              />
              <button
                type="submit"
                className="p-1 text-[#6941F5] hover:bg-[#F0ECFF] rounded border-none bg-transparent cursor-pointer"
              >
                <Check className="w-3 h-3" />
              </button>
            </form>
          ) : (
            <div
              onClick={() => {
                setTempTitle(docTitle);
                setIsEditingTitle(true);
              }}
              className="group flex items-center gap-1.5 cursor-pointer max-w-[130px] xl:max-w-[170px] py-0.5 px-1.5 -ml-1.5 rounded-md hover:bg-[#F8FAFC] transition-colors shrink-0"
              title="Click to rename document"
            >
              <h1 className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate whitespace-nowrap">{docTitle}</h1>
              <Edit2 className="w-3 h-3 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </div>
          )}

          {/* Version badge (only shown when room permits and differs from title) */}
          {activeVersionTitle && activeVersionTitle !== docTitle && (
            <button
              type="button"
              onClick={onOpenVersionManager}
              className="hidden 2xl:inline-flex text-[10px] text-[#6941F5] font-semibold hover:underline items-center gap-1 cursor-pointer border-none bg-transparent p-0 whitespace-nowrap shrink-0"
              title="Manage resume versions"
            >
              <span className="px-1.5 py-0.2 rounded bg-[#FAF8FF] border border-[#E9E2FF] max-w-[100px] truncate">{activeVersionTitle}</span>
            </button>
          )}
        </div>

        {/* Save indicator badge */}
        <div className="pl-1 whitespace-nowrap shrink-0">{getSaveBadge()}</div>
      </div>

      {/* ── Center: Primary Studio Navigation Tabs (Matching Enhancv Reference) ── */}
      <div className="hidden md:flex items-center gap-1 sm:gap-1.5 justify-center whitespace-nowrap">
        {/* 1. Fix Mistakes Button */}
        {onOpenFixMistakes && (
          <button
            type="button"
            data-testid="studio-header-fix-mistakes-btn"
            onClick={onOpenFixMistakes}
            className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-amber-50 hover:bg-amber-100/80 text-amber-900 border border-amber-200/90 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
            title="Review and fix spelling, weak verbs & unquantified metrics"
          >
            <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span className="hidden sm:inline">Fix Mistakes</span>
            {mistakesCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[9px] font-extrabold">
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
            className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] text-xs font-medium transition-all cursor-pointer shadow-2xs"
            title="Check ATS score & match job description keywords"
          >
            <Target className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Check &amp; Tailor</span>
          </button>
        )}

        {/* 3. Rearrange Sections Button */}
        {onOpenRearrange && (
          <button
            type="button"
            data-testid="studio-header-rearrange-btn"
            onClick={onOpenRearrange}
            className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] text-xs font-medium transition-all cursor-pointer shadow-2xs"
            title="Rearrange resume sections"
          >
            <Layers className="w-3.5 h-3.5 text-[#64748B]" />
            <span>Rearrange</span>
          </button>
        )}

        {/* 4. Templates Switcher */}
        <button
          type="button"
          data-testid="studio-header-templates-btn"
          onClick={() => {
            if (onSelectWorkspaceView) {
              onSelectWorkspaceView(activeWorkspaceView === "templates" ? "content" : "templates");
            } else {
              onOpenTemplates();
            }
          }}
          className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer shadow-2xs border ${
            activeWorkspaceView === "templates"
              ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB] font-bold"
              : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
          }`}
          title="Browse & customize templates"
        >
          <LayoutTemplate className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Templates</span>
        </button>

        {/* 5. Design & Font Drawer */}
        {onOpenDesign && (
          <button
            type="button"
            data-testid="studio-header-design-btn"
            onClick={() => {
              if (onSelectWorkspaceView) {
                onSelectWorkspaceView(activeWorkspaceView === "design" ? "content" : "design");
              } else {
                onOpenDesign();
              }
            }}
            className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer shadow-2xs border ${
              activeWorkspaceView === "design"
                ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB] font-bold"
                : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
            }`}
            title="Open Design & Font customization panel"
          >
            <Sliders className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Design &amp; Font</span>
          </button>
        )}

        {/* 6. Content Editor Side Panel */}
        {onSelectWorkspaceView && (
          <button
            type="button"
            data-testid="studio-header-content-btn"
            onClick={() => onSelectWorkspaceView(activeWorkspaceView === "content" ? "design" : "content")}
            className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer shadow-2xs border ${
              activeWorkspaceView === "content"
                ? "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB] font-bold"
                : "bg-white hover:bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
            }`}
            title="Open Content Editor side panel"
          >
            <Edit2 className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Edit Content</span>
          </button>
        )}
      </div>

      {/* ── Right: Undo/Redo, Quality Score & Download ── */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        {/* Undo/Redo */}
        <div className="hidden xl:flex items-center bg-[#F8FAFC] p-0.5 rounded-lg border border-[#E2E8F0] shadow-2xs mr-1">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-3 bg-[#E2E8F0] mx-0.5" />
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            className="p-1 rounded text-[#64748B] hover:text-[#0F172A] disabled:opacity-30 hover:bg-white transition-colors border-none bg-transparent cursor-pointer"
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quality Score Pill */}
        <button
          type="button"
          data-testid="studio-header-quality-btn"
          onClick={onOpenQualityAssistant}
          className={`h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer shadow-2xs ${getQualityBadgeColor()}`}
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
          className="h-8 hidden 2xl:inline-flex items-center justify-center p-2 rounded-lg bg-white hover:bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0] text-xs font-medium cursor-pointer shadow-2xs"
          title={isPreviewVisible ? "Hide preview pane" : "Show preview pane"}
        >
          {isPreviewVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>

        {/* Download PDF Primary Action */}
        <button
          type="button"
          data-testid="studio-download-pdf-btn"
          onClick={onDownloadPDF}
          disabled={isExportingPDF}
          className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-75 text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
          title="Print & Download PDF (Ctrl+P)"
        >
          {isExportingPDF ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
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
