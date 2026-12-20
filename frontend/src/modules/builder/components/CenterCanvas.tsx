"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  FileCheck2,
  Layers,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

interface CenterCanvasProps {
  onToggleAIPanel?: () => void;
  isAIPanelOpen?: boolean;
}

export function CenterCanvas({ onToggleAIPanel, isAIPanelOpen }: CenterCanvasProps) {
  const { resumeData, templateId, themeId, font, spacing } =
    useTemplateEngineStore();

  const [zoomScale, setZoomScale] = useState<number>(0.9);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const canvasRef = useRef<HTMLDivElement>(null);
  const documentContainerRef = useRef<HTMLDivElement>(null);

  // Monitor document height to calculate estimated A4 pages (1123px per A4 page)
  useEffect(() => {
    const checkHeight = () => {
      if (documentContainerRef.current) {
        const height = documentContainerRef.current.scrollHeight;
        const A4_HEIGHT_PX = 1123;
        const calculatedPages = Math.max(1, Math.ceil(height / A4_HEIGHT_PX));
        setTotalPages(calculatedPages);
      }
    };

    checkHeight();
    const timer = setTimeout(checkHeight, 300);
    return () => clearTimeout(timer);
  }, [resumeData, templateId, font, spacing]);

  // Fit to screen calculation
  const handleFitToScreen = () => {
    if (canvasRef.current) {
      const containerWidth = canvasRef.current.clientWidth - 64; // account for padding
      const A4_WIDTH = 794;
      const fitRatio = Math.min(1.2, Math.max(0.5, containerWidth / A4_WIDTH));
      setZoomScale(Number(fitRatio.toFixed(2)));
    }
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(1.5, Number((prev + 0.1).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(0.5, Number((prev - 0.1).toFixed(2))));
  };

  const setPresetZoom = (val: number) => {
    setZoomScale(val);
  };

  return (
    <div
      ref={canvasRef}
      className="relative flex-1 h-full bg-[#E8DFF0] overflow-auto flex flex-col items-center select-none"
      style={{
        backgroundImage: "radial-gradient(#E6E1EC 1.5px, transparent 1.5px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* Floating Canvas Utility Bar */}
      <div className="sticky top-3 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E6E1EC] shadow-[0_8px_24px_-8px_rgba(49, 71, 58,0.16)] text-[#28252D] mt-3">
        {/* Zoom Out */}
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoomScale <= 0.5}
          className="p-1 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-30 transition-colors cursor-pointer"
          title="Zoom Out (Ctrl -)"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        {/* Zoom Percentage Label / Quick presets */}
        <div className="flex items-center gap-1 px-1">
          <span className="text-xs font-data font-semibold w-11 text-center text-[#28252D]">
            {Math.round(zoomScale * 100)}%
          </span>
          <div className="hidden sm:flex items-center gap-0.5 border-l border-[#E6E1EC] pl-1.5 ml-1">
            {[0.75, 1.0, 1.25].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setPresetZoom(z)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-data font-semibold transition-colors cursor-pointer ${
                  zoomScale === z
                    ? "bg-[#5F4A8B] text-white"
                    : "text-[#575163] hover:bg-[#E8DFF0] hover:text-[#28252D]"
                }`}
              >
                {Math.round(z * 100)}%
              </button>
            ))}
          </div>
        </div>

        {/* Zoom In */}
        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoomScale >= 1.5}
          className="p-1 rounded-md text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] disabled:opacity-30 transition-colors cursor-pointer"
          title="Zoom In (Ctrl +)"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        <div className="h-3.5 w-px bg-[#E6E1EC] mx-0.5" />

        {/* Fit to screen */}
        <button
          type="button"
          onClick={handleFitToScreen}
          className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-ui font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0] transition-colors cursor-pointer"
          title="Fit to Screen"
        >
          <Maximize2 className="w-3 h-3 text-[#5F4A8B]" />
          <span className="text-[11px] hidden md:inline">Fit</span>
        </button>

        <div className="h-3.5 w-px bg-[#E6E1EC] mx-0.5" />

        {/* Page Count Indicator */}
        <div className="flex items-center gap-1 text-[11px] text-[#575163] font-ui font-medium px-1">
          <Layers className="w-3 h-3 text-[#5F4A8B]" />
          <span>
            <span className="font-data font-semibold text-[#28252D]">{totalPages}</span> {totalPages === 1 ? "Page" : "Pages"}
          </span>
        </div>
      </div>

      {/* Main Document Workspace Area */}
      <div className="py-6 px-4 pb-24 w-full flex justify-center items-start">
        <div
          id="hirevix-canvas-scale-wrapper"
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: "top center",
            transition: "transform 150ms ease-out",
          }}
          className="relative transition-transform"
        >
          {/* Physical Document Canvas Container with Real A4 proportions — PRESERVED WHITE PAPER */}
          <div
            ref={documentContainerRef}
            id="hirevix-live-a4-canvas"
            data-resume-paper="true"
            className="hirevix-paper-preserve bg-white text-[#171717] relative select-text"
            style={{
              width: "794px", // Standard A4 width at 96 DPI (210mm)
              minHeight: "1123px", // Standard A4 height at 96 DPI (297mm)
              boxShadow: "0 18px 42px -12px rgba(49, 71, 58,0.18), 0 1px 3px rgba(37,33,36,0.08)",
              borderRadius: "0px", // STRICT: Physical document must NOT have rounded corners
            }}
          >
            {/* Live Template Engine Renderer */}
            <ResumeTemplateRenderer
              data={resumeData}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
            />

            {/* Subtle Page Break Lines for Multi-Page Detection */}
            {totalPages > 1 && (
              <>
                {Array.from({ length: totalPages - 1 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="absolute left-0 right-0 pointer-events-none print:hidden flex items-center justify-between px-3"
                    style={{
                      top: `${(idx + 1) * 1123}px`,
                      transform: "translateY(-50%)",
                    }}
                  >
                    <div className="h-px bg-[#E6E1EC] flex-1 border-t border-dashed border-[#5F4A8B]/40" />
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#5F4A8B] text-white shadow-2xs mx-2 border border-[#5F4A8B]/20">
                      Page Break • Page {idx + 2}
                    </span>
                    <div className="h-px bg-[#E6E1EC] flex-1 border-t border-dashed border-[#5F4A8B]/40" />
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Bottom document badge */}
          <div className="flex items-center justify-between mt-3 text-[11px] text-[#7E778B] font-mono">
            <span>210mm × 297mm (Standard A4)</span>
            <span className="flex items-center gap-1 text-[#287A55]">
              <FileCheck2 className="w-3 h-3" />
              Live Render Synced
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
