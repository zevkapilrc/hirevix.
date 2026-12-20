"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  RotateCcw,
  RotateCw,
  Download,
  Share2,
  FileCode,
  FileText,
  ShieldCheck,
  Check,
  Sparkles,
  ChevronDown,
  Edit2,
  Eye,
  Maximize2,
  Minimize2,
  Loader2,
  ArrowLeft,
  AlertCircle,
  Sliders,
} from "lucide-react";
import { ExecutiveCartTieLogo, HirevixWordmark } from "@/src/components/shared/HirevixLogo";
import { AutosaveStatus, ATSMetricsBreakdown } from "../types";

interface TopApplicationBarProps {
  docTitle: string;
  onDocTitleChange: (newTitle: string) => void;
  saveStatus: AutosaveStatus;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  atsMetrics: ATSMetricsBreakdown;
  onOpenAtsDrawer: () => void;
  isAiOpen: boolean;
  onToggleAi: () => void;
  onOpenShareModal: () => void;
  onDownloadPDF: () => void;
  onDownloadDOCX: () => void;
  onExportTXT?: () => void;
  onExportJSON: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  activeMobileTab?: "edit" | "preview" | "ai";
  onChangeMobileTab?: (tab: "edit" | "preview" | "ai") => void;
}

export function TopApplicationBar({
  docTitle,
  onDocTitleChange,
  saveStatus,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  atsMetrics,
  onOpenAtsDrawer,
  isAiOpen,
  onToggleAi,
  onOpenShareModal,
  onDownloadPDF,
  onDownloadDOCX,
  onExportTXT,
  onExportJSON,
  isFullscreen,
  onToggleFullscreen,
  activeMobileTab = "edit",
  onChangeMobileTab,
}: TopApplicationBarProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(docTitle);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempTitle(docTitle);
  }, [docTitle]);

  useEffect(() => {
    if (isEditingTitle) {
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    }
  }, [isEditingTitle]);

  // Close export dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    if (exportMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [exportMenuOpen]);

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (tempTitle.trim()) {
      onDocTitleChange(tempTitle.trim());
    } else {
      setTempTitle(docTitle);
    }
  };

  return (
    <header className="h-16 bg-[#FFFFFF] border-b border-[#E6E1EC] px-3.5 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-40 select-none">
      
      {/* ── LEFT CLUSTER: Brand, Document Title, Real Autosave Status ── */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
        {/* Prominent Back to Resume Hub */}
        <Link
          href="/resume"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#575163] hover:text-[#5F4A8B] bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#5F4A8B]/30 transition-all no-underline shadow-sm group cursor-pointer shrink-0"
          title="Back to Resume Overview"
          aria-label="Back to Resume Overview"
        >
          <ArrowLeft size={14} className="text-[#5F4A8B] group-hover:-translate-x-0.5 transition-transform shrink-0" />
          <span>Back</span>
        </Link>

        {/* Brand Link */}
        <Link
          href="/resume"
          className="inline-flex items-center gap-2 text-[#575163] hover:text-[#5F4A8B] transition-colors no-underline group p-1 rounded-lg"
          title="Return to Resume Hub"
          aria-label="Back to Resume Hub"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#5F4A8B] border border-[#000000] shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <ExecutiveCartTieLogo color="#FFFFFF" className="w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0" />
          </div>
          <HirevixWordmark className="h-5 sm:h-[22px] w-auto text-[#28252D] hidden md:inline-block" isDark={false} />
        </Link>

        <div className="h-5 w-px bg-[#E8DFF0] hidden sm:block shrink-0" />

        {/* Editable Resume Title */}
        <div className="flex items-center gap-1.5 min-w-0 max-w-[140px] sm:max-w-[220px] md:max-w-[280px]">
          {isEditingTitle ? (
            <input
              ref={titleInputRef}
              type="text"
              value={tempTitle}
              onChange={(e) => setTempTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTitleSubmit();
                if (e.key === "Escape") {
                  setTempTitle(docTitle);
                  setIsEditingTitle(false);
                }
              }}
              className="text-xs sm:text-sm font-semibold text-[#28252D] bg-[#FFFFFF] border border-[#5F4A8B] ring-2 ring-[#5F4A8B]/20 rounded-lg px-2.5 py-1 outline-none w-full shadow-sm"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsEditingTitle(true)}
              className="group flex items-center gap-1.5 text-left py-1 px-2 rounded-lg hover:bg-[#FFFFFF] transition-colors cursor-pointer border-none bg-transparent min-w-0"
              title="Click to rename resume"
            >
              <span className="text-xs sm:text-sm font-semibold text-[#28252D] group-hover:text-[#5F4A8B] truncate transition-colors">
                {docTitle || "Untitled Resume"}
              </span>
              <Edit2 size={12} className="text-[#575163] group-hover:text-[#5F4A8B] opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
            </button>
          )}
        </div>

        {/* Real Autosave Status Indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium tracking-tight">
          {saveStatus === "saving" ? (
            <span className="inline-flex items-center gap-1 text-[#575163]">
              <Loader2 size={12} className="animate-spin text-[#5F4A8B]" />
              <span>Saving...</span>
            </span>
          ) : saveStatus === "offline" ? (
            <span className="inline-flex items-center gap-1 text-[#5F4A8B] bg-[#FEF8D4] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]/35" title="Changes saved locally (offline mode)">
              <AlertCircle size={12} />
              <span>Offline (Saved locally)</span>
            </span>
          ) : saveStatus === "error" ? (
            <span className="inline-flex items-center gap-1 text-[#B74747] bg-[#FDF0F0] px-2.5 py-0.5 rounded-full border border-[#F2D2D2]/50">
              <span>Save error</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#10B981] bg-[#F5FAF7] px-2.5 py-0.5 rounded-full border border-[#A8E1CD]">
              <Check size={11} strokeWidth={2.5} />
              <span>Saved ✓</span>
            </span>
          )}
        </div>
      </div>

      {/* ── CENTER CLUSTER: Undo / Redo & Mobile View Switcher ── */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Undo Button */}
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            canUndo
              ? "text-[#28252D] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] cursor-pointer"
              : "text-[#E6E1EC] cursor-not-allowed"
          }`}
          title="Undo change (Ctrl+Z)"
          aria-label="Undo change"
        >
          <RotateCcw size={15} />
        </button>

        {/* Redo Button */}
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            canRedo
              ? "text-[#28252D] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] cursor-pointer"
              : "text-[#E6E1EC] cursor-not-allowed"
          }`}
          title="Redo change (Ctrl+Shift+Z)"
          aria-label="Redo change"
        >
          <RotateCw size={15} />
        </button>

        {/* Mobile Tab Switcher */}
        {onChangeMobileTab && (
          <div className="flex lg:hidden items-center p-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[12px] font-semibold ml-1">
            <button
              type="button"
              onClick={() => onChangeMobileTab("edit")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                activeMobileTab === "edit" ? "bg-[#5F4A8B] text-white shadow-sm font-bold" : "text-[#575163]"
              }`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onChangeMobileTab("preview")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                activeMobileTab === "preview" ? "bg-[#5F4A8B] text-white shadow-sm font-bold" : "text-[#575163]"
              }`}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => onChangeMobileTab("ai")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                activeMobileTab === "ai" ? "bg-[#5F4A8B] text-white shadow-sm font-bold" : "text-[#575163]"
              }`}
            >
              Assistant
            </button>
          </div>
        )}
      </div>

      {/* ── RIGHT CLUSTER: ATS Score, AI Toggle, Share & Primary Download PDF ── */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        
        {/* Real ATS Score Pill */}
        <button
          type="button"
          onClick={onOpenAtsDrawer}
          className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-all shadow-sm ${
            atsMetrics.overallScore >= 80
              ? "bg-[#F5FAF7] border-[#A8E1CD] text-[#10B981] hover:bg-[#E8F8F0]"
              : atsMetrics.overallScore >= 60
              ? "bg-[#FFF9EC] border-[#E6E1EC]/35 text-[#5F4A8B] hover:bg-[#FFF3D6]"
              : "bg-[#FDF0F0] border-[#F2D2D2]/50 text-[#B74747] hover:bg-[#FDF0F0]"
          }`}
          title="Inspect real ATS compatibility diagnostics"
        >
          <ShieldCheck size={14} strokeWidth={2.2} />
          <span><span className="font-mono font-bold">{atsMetrics.overallScore}</span>/100 ATS</span>
        </button>

        {/* Resume Assistant Toggle */}
        <button
          type="button"
          onClick={onToggleAi}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer shadow-sm ${
            isAiOpen
              ? "bg-[#E8DFF0] border-[#5F4A8B]/40 text-[#5F4A8B]"
              : "bg-[#FFFFFF] hover:bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D] hover:text-[#5F4A8B]"
          }`}
          title="Toggle Writing Assistant & ATS Diagnostics"
        >
          <Sliders size={14} className="text-[#5F4A8B]" />
          <span className="hidden md:inline">Assistant</span>
        </button>

        {/* Share Button */}
        <button
          type="button"
          onClick={onOpenShareModal}
          className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] hover:text-[#5F4A8B] text-xs font-semibold transition-colors cursor-pointer shadow-sm"
          title="Share secure resume link"
        >
          <Share2 size={13} />
          <span>Share</span>
        </button>

        {/* Fullscreen Canvas Toggle */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="hidden xl:inline-flex items-center justify-center w-8 h-8 rounded-full text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Preview"}
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        {/* ── Export Action Menu & Primary Download PDF ── */}
        <div ref={exportRef} className="relative inline-flex items-center">
          {/* Primary Action Button: Royal Purple #5F4A8B */}
          <button
            type="button"
            onClick={onDownloadPDF}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-l-full bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#4D28C4] text-white text-xs font-semibold tracking-tight shadow-sm hover:shadow-md transition-all cursor-pointer border-none"
            title="Download vector-grade print-ready A4 PDF"
          >
            <Download size={14} strokeWidth={2.2} />
            <span>Download PDF</span>
          </button>

          {/* Export Dropdown Chevron Trigger */}
          <button
            type="button"
            onClick={() => setExportMenuOpen(!exportMenuOpen)}
            aria-expanded={exportMenuOpen}
            aria-haspopup="true"
            className="h-9 px-2.5 rounded-r-full bg-[#5F4A8B] hover:bg-[#49376F] text-white border-l border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            title="More export options (Word, JSON)"
          >
            <ChevronDown size={14} className={`transition-transform ${exportMenuOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Export Menu Dropdown */}
          {exportMenuOpen && (
            <div
              role="menu"
              style={{
                boxShadow: "0 12px 36px rgba(49, 71, 58, 0.14)",
                animation: "hirevixDropdownIn 180ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
              className="absolute right-0 top-full mt-1.5 w-56 bg-[#FFFFFF] rounded-[20px] border border-[#E6E1EC] p-2 z-50 overflow-hidden"
            >
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#575163]">
                Export Formats
              </div>

              <button
                type="button"
                onClick={() => {
                  setExportMenuOpen(false);
                  onDownloadPDF();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] text-xs font-medium transition-colors text-left cursor-pointer border-none bg-transparent"
              >
                <div className="w-6 h-6 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <Download size={13} strokeWidth={2} />
                </div>
                <div>
                  <div className="font-semibold text-xs">Download PDF</div>
                  <div className="text-[11px] text-[#575163]">Print-ready vector A4</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExportMenuOpen(false);
                  onDownloadDOCX();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] text-xs font-medium transition-colors text-left cursor-pointer border-none bg-transparent"
              >
                <div className="w-6 h-6 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <FileText size={13} strokeWidth={2} />
                </div>
                <div>
                  <div className="font-semibold text-xs">Download DOCX</div>
                  <div className="text-[11px] text-[#575163]">Editable Microsoft Word</div>
                </div>
              </button>

              {onExportTXT && (
                <button
                  type="button"
                  onClick={() => {
                    setExportMenuOpen(false);
                    onExportTXT();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] text-xs font-medium transition-colors text-left cursor-pointer border-none bg-transparent"
                >
                  <div className="w-6 h-6 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                    <FileText size={13} strokeWidth={2} />
                  </div>
                  <div>
                    <div className="font-semibold text-xs">ATS Plain Text</div>
                    <div className="text-[11px] text-[#575163]">Clean plain text (.txt)</div>
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setExportMenuOpen(false);
                  onExportJSON();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFFFFF] text-[#28252D] hover:text-[#5F4A8B] text-xs font-medium transition-colors text-left cursor-pointer border-none bg-transparent"
              >
                <div className="w-6 h-6 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <FileCode size={13} strokeWidth={2} />
                </div>
                <div>
                  <div className="font-semibold text-xs">Export JSON</div>
                  <div className="text-[11px] text-[#575163]">Raw Resume Data Schema</div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
