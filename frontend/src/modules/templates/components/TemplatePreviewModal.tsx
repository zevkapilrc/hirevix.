"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ZoomIn, ZoomOut, CheckCircle2, ShieldCheck,
  Download, ArrowRight, Star, Palette, Image as ImageIcon
} from "lucide-react";
import { ResumeTemplateRenderer } from "./ResumeTemplateRenderer";
import { DEFAULT_RESUME_DATA, TEMPLATE_THEMES, RESUME_BUILDER_THEMES } from "../types/template-types";
import { getSampleCandidateForTemplate } from "../utils/usePersonalizedResumeData";

export interface PreviewTemplateItem {
  id: string;
  name: string;
  category: "resume" | "cover-letter" | "job-application" | "personal-branding" | "professional-summary" | string;
  categoryLabel?: string;
  tagline: string;
  description?: string;
  atsScore?: number;
  isPremium?: boolean;
  rating?: number;
  layoutType?: string;
  recommendedFor?: string;
  defaultTheme?: string;
  supportsPhoto?: boolean;
  previewImage?: string;
}

interface TemplatePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: PreviewTemplateItem | null;
  onUseTemplate: (template: PreviewTemplateItem) => void;
}

const COLOR_PALETTES = RESUME_BUILDER_THEMES.map((thm) => ({
  id: thm.id,
  name: thm.name,
  hex: thm.primary,
}));

export function TemplatePreviewModal({
  isOpen,
  onClose,
  template,
  onUseTemplate,
}: TemplatePreviewModalProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>("burgundy");
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [baseScale, setBaseScale] = useState(0.75);

  const personalizedResumeData = getSampleCandidateForTemplate(template?.id);
  const isPersonalized = false;
  const candidateName = personalizedResumeData.personalInfo.fullName;

  // Sync default theme when template changes
  useEffect(() => {
    if (template) {
      setSelectedTheme(template.defaultTheme || "burgundy");
      setZoomLevel(1);
    }
  }, [template]);

  // Dynamically compute base scale to fit canvas
  useEffect(() => {
    if (!isOpen) return;
    const calculateScale = () => {
      if (canvasRef.current) {
        const availableWidth = canvasRef.current.clientWidth - 48; // padding
        if (availableWidth > 0) {
          const fit = Math.min(availableWidth / 794, 0.85);
          setBaseScale(Math.max(fit, 0.45));
        }
      }
    };
    calculateScale();
    window.addEventListener("resize", calculateScale);
    return () => window.removeEventListener("resize", calculateScale);
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !template) return null;

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.15, 1.4));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.15, 0.7));
  const handleResetZoom = () => setZoomLevel(1);

  const effectiveScale = baseScale * zoomLevel;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0B0F19]/70 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full h-full sm:h-[94vh] max-w-[1640px] bg-[#FFFFFF] sm:rounded-[16px] border border-[#E6E4E0] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* ── HEADER BAR ── */}
          <div className="px-6 py-3.5 border-b border-[#E6E4E0] bg-[#FFFFFF] flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-2.5 py-0.5 rounded-[6px] text-xs font-bold bg-[#E6ECF7] text-[#17143F] border border-[#E6ECF7] shrink-0 uppercase tracking-wide">
                {template.layoutType || template.categoryLabel || "Resume Template"}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-[#181818] truncate m-0">
                {template.name}
              </h2>
              {isPersonalized && (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] text-[11px] font-semibold border border-[#CBE3D6] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Personalized: {candidateName}</span>
                </span>
              )}
            </div>

            {/* Quick Zoom Controls + Close */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center gap-1 bg-[#F7F7F5] border border-[#E6E4E0] rounded-[8px] p-1">
                <button
                  onClick={handleZoomOut}
                  title="Zoom out"
                  className="p-1.5 rounded hover:bg-[#FFFFFF] text-[#5F5F5F] hover:text-[#181818] transition-colors cursor-pointer border-none bg-transparent"
                >
                  <ZoomOut size={14} />
                </button>
                <button
                  onClick={handleResetZoom}
                  title="Reset zoom"
                  className="px-2 py-0.5 text-[11px] font-mono font-bold text-[#181818] hover:bg-[#FFFFFF] rounded transition-colors cursor-pointer border-none bg-transparent"
                >
                  {Math.round(zoomLevel * 100)}%
                </button>
                <button
                  onClick={handleZoomIn}
                  title="Zoom in"
                  className="p-1.5 rounded hover:bg-[#FFFFFF] text-[#5F5F5F] hover:text-[#181818] transition-colors cursor-pointer border-none bg-transparent"
                >
                  <ZoomIn size={14} />
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-[8px] text-[#5F5F5F] hover:text-[#181818] hover:bg-[#F7F7F5] transition-colors cursor-pointer border-none bg-transparent"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* ── MAIN BODY: REAL RENDERED CANVAS + DETAILS SIDEBAR ── */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Real Rendered Resume Inspection Canvas */}
            <div
              ref={canvasRef}
              className="flex-1 bg-[#FFFFFF] p-4 sm:p-6 overflow-y-auto flex items-start justify-center"
            >
              <div
                style={{
                  width: "794px",
                  minHeight: "1123px",
                  transform: `scale(${effectiveScale})`,
                  transformOrigin: "top center",
                  transition: "transform 0.1s ease-out",
                }}
                className="shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-[#E6E4E0] bg-[#FFFFFF] my-2"
              >
                <ResumeTemplateRenderer
                  data={personalizedResumeData}
                  templateId={template.id}
                  themeId={selectedTheme}
                  isThumbnail={true}
                />
              </div>
            </div>

            {/* Sidebar Details Panel */}
            <div className="w-full lg:w-[380px] bg-[#FFFFFF] border-t lg:border-t-0 lg:border-l border-[#E6E4E0] p-6 flex flex-col justify-between shrink-0 overflow-y-auto space-y-6">
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-[#181818] uppercase tracking-wider mb-1">
                    {template.name}
                  </h3>
                  <p className="text-xs text-[#5F5F5F] leading-relaxed">
                    {template.tagline}
                  </p>
                </div>

                {/* ── COLOR CUSTOMIZATION SWATCHES ── */}
                <div className="space-y-2 pt-3 border-t border-[#E6E4E0]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#181818] flex items-center gap-1.5">
                      <Palette size={14} className="text-[#17143F]" /> Accent Color
                    </span>
                    <span className="text-[11px] font-mono text-[#5F5F5F] capitalize">
                      {selectedTheme}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {COLOR_PALETTES.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => setSelectedTheme(col.id)}
                        title={col.name}
                        style={{ backgroundColor: col.hex }}
                        className={`w-7 h-7 rounded-full transition-transform cursor-pointer border-2 ${
                          selectedTheme === col.id ? "scale-120 border-white ring-2 ring-[#5F4A8B]" : "border-white hover:scale-110"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Badges & Metrics */}
                <div className="space-y-2.5 pt-3 border-t border-[#E6E4E0]">
                  {template.atsScore !== undefined && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#5F5F5F]">ATS Compatibility</span>
                      <span className="font-bold text-[#16A34A] inline-flex items-center gap-1">
                        <ShieldCheck size={14} /> {template.atsScore}% Safe
                      </span>
                    </div>
                  )}

                  {template.layoutType && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#5F5F5F]">Layout Structure</span>
                      <span className="font-semibold text-[#181818]">{template.layoutType}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#5F5F5F]">Photo Support</span>
                    <span className="font-medium text-[#181818] inline-flex items-center gap-1">
                      <ImageIcon size={13} className="text-[#17143F]" />
                      {template.supportsPhoto ? "Supported & Collapsible" : "Text Only (No Photo)"}
                    </span>
                  </div>

                  {template.recommendedFor && (
                    <div className="pt-2 border-t border-[#E6E4E0]">
                      <div className="text-[11px] font-semibold text-[#5F5F5F] mb-1">Best suited for:</div>
                      <div className="text-xs text-[#181818] font-medium leading-relaxed bg-[#FFFFFF] p-2.5 rounded-lg border border-[#E6E4E0]">
                        {template.recommendedFor}
                      </div>
                    </div>
                  )}
                </div>

                {/* Data Integrity Standard */}
                <div className="p-3.5 rounded-xl bg-[#E6ECF7]/35 border border-[#5F4A8B]/15 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-[#17143F] font-bold">
                    <CheckCircle2 size={14} />
                    <span>Real Live Rendered Resume</span>
                  </div>
                  <div className="text-[#5F5F5F] leading-relaxed text-[11px]">
                    This is an editable, data-driven template. Switch freely between templates anytime in the builder with zero data loss.
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-[#E6E4E0] space-y-2">
                <button
                  onClick={() => {
                    onUseTemplate({ ...template, defaultTheme: selectedTheme });
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 rounded-[10px] text-xs sm:text-[13px] font-bold text-white bg-[#5F4A8B] hover:bg-[#171E3F] border-none shadow-sm cursor-pointer flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
                >
                  <span>Use This Template</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={onClose}
                  className="w-full py-2 px-4 rounded-[10px] text-xs font-semibold text-[#5F5F5F] hover:text-[#181818] hover:bg-[#F7F7F5] border border-[#E6E4E0] cursor-pointer transition-colors"
                >
                  Back to Templates
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
