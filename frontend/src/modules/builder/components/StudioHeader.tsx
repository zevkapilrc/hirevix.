"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  ShieldCheck,
  Download,
  Loader2,
  MoreVertical,
  Check,
  Cloud,
  CloudOff,
  RefreshCw,
  Edit2,
  FileJson,
  FileText,
  Upload,
  History,
  RotateCcw,
  Sparkles,
  Layers,
  LayoutTemplate,
  Palette,
} from "lucide-react";
import { AutosaveStatus } from "../types";
import { HirevixMark } from "@/src/components/ui/HirevixLogo";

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
  onOpenCheck: () => void;
  onOpenFixMistakes?: () => void;
  onOpenRearrange?: () => void;
  onOpenTemplates?: () => void;
  onOpenDesign?: () => void;
  onOpenVersionManager: () => void;
  onManualSave?: () => void;
  onDownloadPDF: () => void;
  isExportingPDF?: boolean;
  onUploadResumeFile?: (file: File) => void;
  isUploadingResume?: boolean;
  onClearFreshPage?: () => void;
  onOpenOnboarding?: () => void;
  syncingProfile?: boolean;
  onSyncLatestProfile?: () => void;
  hasAnalysisVersionTarget?: boolean;
  savingVersion?: boolean;
  onSaveFinalVersion?: () => void;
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
  onOpenCheck,
  onOpenFixMistakes,
  onOpenRearrange,
  onOpenTemplates,
  onOpenDesign,
  onOpenVersionManager,
  onManualSave,
  onDownloadPDF,
  isExportingPDF = false,
  onUploadResumeFile,
  isUploadingResume = false,
  onClearFreshPage,
  onOpenOnboarding,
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
    setTempTitle(docTitle);
  }, [docTitle]);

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
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [showMoreMenu]);

  const handleTitleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempTitle.trim()) onUpdateDocTitle(tempTitle.trim());
    setIsEditingTitle(false);
  };

  const getSaveBadge = () => {
    const label =
      saveStatus === "saving"
        ? "Saving"
        : saveStatus === "saved"
          ? "Saved"
          : saveStatus === "offline" || saveStatus === "error"
            ? "Sync"
            : "Saved";
    return (
      <button
        type="button"
        data-testid="studio-cloud-save-btn"
        onClick={onManualSave}
        title={
          lastSavedFormatted
            ? `Cloud save — ${lastSavedFormatted}`
            : "Save progress to cloud"
        }
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap border cursor-pointer transition-colors ${
          saveStatus === "saving"
            ? "bg-[#F4F4F5] border-[#E4E4E7] text-[#52525B]"
            : saveStatus === "saved"
              ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] hover:bg-[#D1FAE5]"
              : "bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
        }`}
      >
        {saveStatus === "saving" ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#174C3C]" />
        ) : (
          <Cloud className="w-3.5 h-3.5" />
        )}
        <span className="hidden sm:inline">{label}</span>
      </button>
    );
  };

  const getQualityBadgeColor = () => {
    if (qualityScore >= 85) return "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]";
    if (qualityScore >= 65) return "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]";
    return "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]";
  };

  return (
    <header
      data-testid="studio-top-bar"
      className="h-14 px-2.5 sm:px-4 bg-[#FFFFFF] border-b border-[#E4E4E7] flex items-center justify-between gap-2 select-none z-30 shrink-0"
    >
      {/* Left: Back, Brand, Resume Name, Save Status, Undo/Redo */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <Link
          href="/resume"
          className="w-9 h-9 rounded-lg bg-[#FFFFFF] hover:bg-[#F4F4F5] border border-[#E4E4E7] flex items-center justify-center text-[#18181B] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
          title="Back to Resume Hub"
          aria-label="Back to Resume Hub"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <Link
          href="/dashboard"
          className="flex items-center gap-1 sm:gap-1.5 shrink-0 no-underline hover:opacity-90 transition-opacity"
          title="Hirevix Studio"
        >
          <HirevixMark size="sm" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span className="inline-flex items-stretch leading-none select-none">
            <span className="bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] px-1 sm:px-1.5 py-[2.5px] sm:py-[3px] text-[8.5px] sm:text-[10px] flex items-center">
              HIREVIX
            </span>
            <span className="bg-white text-[#0A0A0A] border-y border-r border-[#0A0A0A] font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] px-1 sm:px-1.5 py-[2.5px] sm:py-[3px] text-[8.5px] sm:text-[10px] flex items-center">
              STUDIO
            </span>
          </span>
        </Link>

        <span className="hidden sm:block w-px h-5 bg-[#E4E4E7] shrink-0" />

        {/* Inline Editable Resume Name */}
        {isEditingTitle ? (
          <form onSubmit={handleTitleSubmit} className="flex items-center gap-1 min-w-0">
            <input
              type="text"
              value={tempTitle}
              autoFocus
              aria-label="Resume name"
              onBlur={() => {
                if (tempTitle.trim()) onUpdateDocTitle(tempTitle.trim());
                setIsEditingTitle(false);
              }}
              onChange={(e) => setTempTitle(e.target.value)}
              className="h-9 px-2.5 text-sm font-medium text-[#18181B] border border-[#6D28D9] rounded-lg bg-white focus:outline-none max-w-[160px] sm:max-w-[220px]"
            />
            <button
              type="submit"
              className="w-8 h-8 text-[#6D28D9] hover:bg-[#F5F3FF] rounded-lg border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
              aria-label="Save resume name"
            >
              <Check className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => {
              setTempTitle(docTitle);
              setIsEditingTitle(true);
            }}
            data-testid="studio-doc-title-btn"
            className="group flex items-center gap-1.5 min-w-0 max-w-[135px] sm:max-w-[210px] h-9 px-2 rounded-lg hover:bg-[#F4F4F5] transition-colors duration-150 bg-transparent border-none cursor-pointer text-left"
            title="Rename resume"
          >
            <span className="text-sm font-semibold text-[#18181B] truncate">
              {docTitle}
            </span>
            <Edit2 className="w-3.5 h-3.5 text-[#71717A] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hidden sm:block" />
          </button>
        )}

        <div className="shrink-0">{getSaveBadge()}</div>

        {/* Undo / Redo / History */}
        <div className="hidden md:flex items-center gap-0.5 pl-1 border-l border-[#E4E4E7] shrink-0">
          <button
            type="button"
            data-testid="studio-undo-btn"
            onClick={onUndo}
            disabled={!canUndo}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors duration-150 bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            data-testid="studio-redo-btn"
            onClick={onRedo}
            disabled={!canRedo}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors duration-150 bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            data-testid="studio-history-btn"
            onClick={onOpenVersionManager}
            className="w-8 h-8 rounded-lg hover:bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] flex items-center justify-center transition-colors duration-150 bg-transparent border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C]"
            title="History"
            aria-label="Version history"
          >
            <History className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right: ATS Score, Download PDF, More */}
      <div className="flex items-center gap-2 shrink-0">
        {onUploadResumeFile && (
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
        )}

        <button
          type="button"
          data-testid="studio-header-quality-btn"
          onClick={onOpenCheck}
          className={`hidden sm:inline-flex h-9 items-center gap-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${getQualityBadgeColor()}`}
          title="Open Resume Check"
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>ATS {qualityScore}/100</span>
        </button>

        <button
          type="button"
          data-testid="studio-header-export-pdf-btn"
          onClick={onDownloadPDF}
          disabled={isExportingPDF}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-sm font-semibold shadow-sm transition-colors duration-150 cursor-pointer border-none whitespace-nowrap disabled:opacity-60 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C] focus-visible:ring-offset-2"
          title="Download PDF"
        >
          {isExportingPDF ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span className="sm:hidden">PDF</span>
          <span className="hidden sm:inline">Download</span>
        </button>

        <div ref={moreMenuRef} className="relative">
          <button
            type="button"
            data-testid="studio-header-more-btn"
            onClick={() => setShowMoreMenu((v) => !v)}
            className="h-9 w-9 flex items-center justify-center rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] border border-[#E4E4E7] transition-colors duration-150 cursor-pointer bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            title="More options"
            aria-label="More options"
            aria-expanded={showMoreMenu}
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMoreMenu && (
            <div
              onClick={() => setShowMoreMenu(false)}
              className="absolute right-0 top-full mt-1.5 w-56 rounded-xl bg-white border border-[#E4E4E7] shadow-xl py-1.5 z-50 text-sm"
            >
              <button
                type="button"
                onClick={onOpenVersionManager}
                className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium"
              >
                <History className="w-4 h-4 text-[#6D28D9]" />
                <span>Version history</span>
              </button>

              {onOpenOnboarding && (
                <button
                  type="button"
                  data-testid="studio-more-onboarding-btn"
                  onClick={onOpenOnboarding}
                  className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium"
                >
                  <FileText className="w-4 h-4 text-[#6D28D9]" />
                  <span>Guided setup</span>
                </button>
              )}

              {onUploadResumeFile && (
                <button
                  type="button"
                  data-testid="studio-upload-resume-btn"
                  disabled={isUploadingResume}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium disabled:opacity-50"
                >
                  <Upload className="w-4 h-4 text-[#6D28D9]" />
                  <span>{isUploadingResume ? "Extracting resume..." : "Upload resume"}</span>
                </button>
              )}

              {onSyncLatestProfile && (
                <button
                  type="button"
                  onClick={onSyncLatestProfile}
                  disabled={syncingProfile}
                  className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium"
                >
                  <RefreshCw className={`w-4 h-4 text-[#6D28D9] ${syncingProfile ? "animate-spin" : ""}`} />
                  <span>Sync profile</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium"
              >
                <FileText className="w-4 h-4 text-[#71717A]" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("hirevix-export-json"))}
                className="w-full px-3.5 py-2 text-left text-[#18181B] hover:bg-[#F4F4F5] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs font-medium"
              >
                <FileJson className="w-4 h-4 text-[#71717A]" />
                <span>JSON backup</span>
              </button>

              {onClearFreshPage && (
                <>
                  <div className="my-1 h-px bg-[#E4E4E7]" />
                  <button
                    type="button"
                    data-testid="studio-more-fresh-page-btn"
                    onClick={() => setConfirmFreshOpen(true)}
                    className="w-full px-3.5 py-2 text-left text-[#B91C1C] font-medium hover:bg-[#FEF2F2] flex items-center gap-2.5 cursor-pointer border-none bg-transparent text-xs"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Clear resume</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal for Clear Resume */}
      {confirmFreshOpen && onClearFreshPage && (
        <div
          data-testid="fresh-page-confirm-modal"
          className="fixed inset-0 z-50 bg-[#000000]/35 backdrop-blur-[1px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E4E4E7] shadow-2xl p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#18181B] m-0">
                Clear resume to blank?
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed m-0">
                This clears all current resume fields so you can start fresh. You can revert immediately with Undo.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                data-testid="fresh-page-cancel-btn"
                onClick={() => setConfirmFreshOpen(false)}
                className="h-9 px-3.5 rounded-lg bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#18181B] border-none text-sm font-medium cursor-pointer"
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
                className="h-9 px-4 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none text-sm font-medium cursor-pointer"
              >
                Clear resume
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
