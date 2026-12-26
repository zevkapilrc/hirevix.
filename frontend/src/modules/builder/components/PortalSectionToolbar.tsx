"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  GripVertical,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  EyeOff,
  Settings,
} from "lucide-react";
import toast from "react-hot-toast";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { findResumeTemplateById } from "@/src/modules/templates/registry/template-registry";
import { getSectionSettingsSchema } from "../config/sectionSettingsConfig";
import { SectionSettingsPopover } from "./SectionSettingsPopover";

interface PortalSectionToolbarProps {
  onToggleSectionVisibility?: (sectionKey: string) => void;
  previewRootRef?: React.RefObject<HTMLDivElement | null>;
}

export function PortalSectionToolbar({
  onToggleSectionVisibility,
  previewRootRef,
}: PortalSectionToolbarProps) {
  const {
    selectedCanvasItem,
    setSelectedCanvasItem,
    templateId,
    columnLayout,
    leftSections,
    rightSections,
    reorderSectionInColumn,
    moveSectionBetweenColumns,
  } = useTemplateEngineStore();

  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsAnchor, setSettingsAnchor] = useState<DOMRect | null>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const settingsBtnRef = useRef<HTMLButtonElement>(null);

  const secKey = selectedCanvasItem?.sectionKey || "";
  const isHeader = secKey === "personalInfo";
  const matchedTpl = findResumeTemplateById(templateId);
  const effectiveLayout = matchedTpl?.renderPreset?.columnLayout || columnLayout;
  const isSingleColumn = effectiveLayout === "single";

  useEffect(() => {
    setSettingsOpen(false);
  }, [secKey]);

  useLayoutEffect(() => {
    if (!secKey) {
      setCoords(null);
      return;
    }

    const update = () => {
      if (typeof window === "undefined") return;
      if (previewRootRef?.current && previewRootRef.current.offsetParent === null) {
        setCoords(null);
        return;
      }
      const rootScope = previewRootRef?.current || document;
      const el = rootScope.querySelector(
        `#resume-live-preview-paper [data-canvas-section="${secKey}"]`
      ) as HTMLElement | null;
      if (!el) {
        setCoords(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setCoords(null);
        return;
      }
      const pillW = pillRef.current?.offsetWidth || 260;
      const pillH = pillRef.current?.offsetHeight || 36;
      const rawTop = rect.top - pillH - 6;
      const flippedTop = rect.bottom + 6;
      const top = rawTop < 64 ? Math.min(window.innerHeight - pillH - 12, flippedTop) : rawTop;
      const left = Math.max(12, Math.min(window.innerWidth - pillW - 12, rect.right - pillW));
      setCoords({ top, left });
    };

    update();
    const raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [secKey, leftSections, rightSections, templateId]);

  if (typeof document === "undefined" || !secKey || !coords) return null;

  const col: "left" | "right" = rightSections.includes(secKey) ? "right" : "left";
  const colList = col === "left" ? leftSections : rightSections;
  const idx = colList.indexOf(secKey);
  const schema = getSectionSettingsSchema(secKey);

  const handleHide = () => {
    if (!onToggleSectionVisibility || isHeader) return;
    setSelectedCanvasItem(null);
    onToggleSectionVisibility(secKey);
    toast(
      (t) => (
        <div className="flex items-center gap-3 text-xs">
          <span className="font-medium text-[#18181B]">{schema.title} hidden</span>
          <button
            type="button"
            data-testid="toast-undo-hide-btn"
            onClick={() => {
              onToggleSectionVisibility(secKey);
              toast.dismiss(t.id);
            }}
            className="px-2 py-1 rounded bg-[#6D28D9] text-white font-semibold border-none cursor-pointer"
          >
            Undo
          </button>
        </div>
      ),
      { duration: 5000 }
    );
  };

  return createPortal(
    <>
      <div
        ref={pillRef}
        data-html2pdf-ignore="true"
        data-testid={`portal-section-pill-${secKey}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          top: `${coords.top}px`,
          left: `${coords.left}px`,
          zIndex: 120,
        }}
        className="flex items-center gap-1 bg-[#5B21B6] text-white px-3 py-1.5 rounded-full shadow-lg border border-white/20 text-[12px] font-semibold select-none print:hidden"
      >
        {!isHeader && <GripVertical className="w-3.5 h-3.5 text-white/85 shrink-0 pointer-events-none" />}
        <span className="px-1 text-white max-w-[130px] truncate pointer-events-none">{schema.title}</span>

        {!isHeader && (
          <>
            <button
              type="button"
              disabled={idx <= 0}
              onClick={() => idx > 0 && reorderSectionInColumn(col, idx, idx - 1)}
              className="p-1 rounded-full hover:bg-white/15 hover:text-sky-200 disabled:opacity-35 bg-transparent border-none text-white cursor-pointer"
              title="Move up"
              aria-label="Move section up"
            >
              <ArrowUp className="w-3.5 h-3.5 pointer-events-none" />
            </button>

            <button
              type="button"
              disabled={idx < 0 || idx >= colList.length - 1}
              onClick={() => idx >= 0 && idx < colList.length - 1 && reorderSectionInColumn(col, idx, idx + 1)}
              className="p-1 rounded-full hover:bg-white/15 hover:text-sky-200 disabled:opacity-35 bg-transparent border-none text-white cursor-pointer"
              title="Move down"
              aria-label="Move section down"
            >
              <ArrowDown className="w-3.5 h-3.5 pointer-events-none" />
            </button>

            {!isSingleColumn && (
              <button
                type="button"
                onClick={() => moveSectionBetweenColumns(secKey, col === "left" ? "right" : "left")}
                className="p-1 rounded-full hover:bg-white/15 hover:text-amber-200 bg-transparent border-none text-white cursor-pointer"
                title={col === "left" ? "Move section to Right column" : "Move section to Left column"}
                aria-label="Move section across columns"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 pointer-events-none" />
              </button>
            )}
          </>
        )}

        <button
          ref={settingsBtnRef}
          type="button"
          data-testid={`section-pill-settings-${secKey}`}
          onClick={() => {
            setSettingsAnchor(settingsBtnRef.current?.getBoundingClientRect() || null);
            setSettingsOpen((prev) => !prev);
          }}
          className={`p-1 rounded-full hover:bg-white/15 bg-transparent border-none text-white cursor-pointer ${
            settingsOpen ? "bg-white/25" : ""
          }`}
          title="Section settings"
          aria-label="Section settings"
          aria-expanded={settingsOpen}
        >
          <Settings className="w-3.5 h-3.5 pointer-events-none" />
        </button>

        {!isHeader && onToggleSectionVisibility && (
          <button
            type="button"
            data-testid={`section-pill-hide-${secKey}`}
            onClick={handleHide}
            className="p-1 rounded-full hover:bg-white/15 hover:text-rose-200 bg-transparent border-none text-white cursor-pointer"
            title="Hide section"
            aria-label="Hide section"
          >
            <EyeOff className="w-3.5 h-3.5 pointer-events-none" />
          </button>
        )}
      </div>

      {settingsOpen && (
        <SectionSettingsPopover
          sectionKey={secKey}
          anchorRect={settingsAnchor}
          onClose={() => setSettingsOpen(false)}
          onHideSection={onToggleSectionVisibility}
        />
      )}
    </>,
    document.body
  );
}
