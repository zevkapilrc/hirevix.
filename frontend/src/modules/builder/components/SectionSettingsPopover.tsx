"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  LanguageStyleVariant,
  SectionFieldToggles,
  SkillsStyleVariant,
} from "@/src/modules/templates/types/template-types";
import { getSectionSettingsSchema } from "../config/sectionSettingsConfig";

interface SectionSettingsPopoverProps {
  sectionKey: string;
  anchorRect: DOMRect | null;
  onClose: () => void;
  onHideSection?: (sectionKey: string) => void;
}

export function SectionSettingsPopover({
  sectionKey,
  anchorRect,
  onClose,
  onHideSection,
}: SectionSettingsPopoverProps) {
  const {
    sectionFieldToggles,
    setSectionFieldToggle,
    setSkillsStyle,
    languageStyle,
    setLanguageStyle,
  } = useTemplateEngineStore();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const schema = getSectionSettingsSchema(sectionKey);
  const currentToggles: SectionFieldToggles = sectionFieldToggles?.[sectionKey] || {};

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const popW = 264;
  const popMaxH = 380;

  let posStyle: React.CSSProperties = {};
  if (!isMobile && anchorRect && typeof window !== "undefined") {
    const spaceBelow = window.innerHeight - anchorRect.bottom;
    const flipUp = spaceBelow < popMaxH + 16 && anchorRect.top > spaceBelow;
    const top = flipUp
      ? Math.max(12, anchorRect.top - popMaxH - 8)
      : Math.min(window.innerHeight - popMaxH - 12, anchorRect.bottom + 8);
    const rawLeft = anchorRect.right - popW;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rawLeft));
    posStyle = {
      position: "fixed",
      top: `${top}px`,
      left: `${left}px`,
      width: `${popW}px`,
      maxHeight: `${popMaxH}px`,
    };
  }

  const getSegmentedValue = (key: keyof SectionFieldToggles, fallback: string): string => {
    if (key === "languageStyle") return (currentToggles.languageStyle as string) || languageStyle || fallback;
    if (key === "skillsLayout") return (currentToggles.skillsLayout as string) || fallback;
    const v = currentToggles[key];
    return typeof v === "string" ? v : fallback;
  };

  const handleSegmentedChange = (key: keyof SectionFieldToggles, val: string) => {
    setSectionFieldToggle(sectionKey, key, val as unknown as boolean);
    if (key === "languageStyle") {
      setLanguageStyle(val as LanguageStyleVariant);
    } else if (key === "skillsLayout") {
      const map: Record<string, SkillsStyleVariant> = {
        chips: "pills",
        comma: "compact",
        list: "underline",
        bars: "compact",
      };
      if (map[val]) setSkillsStyle(map[val]);
    }
  };

  const handleDeleteSection = () => {
    if (!onHideSection) return;
    onClose();
    onHideSection(sectionKey);
    toast(
      (t) => (
        <div className="flex items-center gap-3 text-xs">
          <span className="font-medium text-[#18181B]">{schema.title} hidden</span>
          <button
            type="button"
            onClick={() => {
              onHideSection(sectionKey);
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
    <div
      ref={popoverRef}
      role="dialog"
      aria-label={`${schema.title} Settings`}
      data-testid={`section-pill-settings-popover-${sectionKey}`}
      data-html2pdf-ignore="true"
      onClick={(e) => e.stopPropagation()}
      style={posStyle}
      className={`${
        isMobile
          ? "fixed inset-x-0 bottom-0 rounded-t-2xl max-h-[75vh]"
          : "fixed rounded-xl"
      } z-[140] bg-white text-[#18181B] border border-[#E4E4E7] shadow-2xl p-3 overflow-y-auto space-y-2 text-xs font-normal select-none print:hidden`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#F4F4F5]">
        <span className="font-semibold text-[12.5px] text-[#18181B]">{schema.title} Settings</span>
        <div className="flex items-center gap-1">
          {schema.deletable && onHideSection && (
            <button
              type="button"
              data-testid={`section-settings-delete-${sectionKey}`}
              onClick={() => setConfirmDelete((c) => !c)}
              className="p-1.5 rounded-lg hover:bg-[#FEF2F2] text-[#DC2626] bg-transparent border-none cursor-pointer"
              title={`Remove ${schema.title}`}
              aria-label={`Remove ${schema.title}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 rounded-lg hover:bg-[#F4F4F5] text-[#71717A] bg-transparent border-none cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Delete Confirmation */}
      {confirmDelete && schema.deletable && (
        <div
          data-testid={`section-settings-delete-confirm-${sectionKey}`}
          className="p-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] space-y-1.5"
        >
          <p className="text-[11px] font-medium text-[#991B1B]">
            Hide {schema.title} from resume? Your data stays saved.
          </p>
          <div className="flex items-center gap-1.5 justify-end">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-2 py-1 rounded text-[11px] font-medium text-[#52525B] bg-white border border-[#E4E4E7] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              data-testid={`section-settings-confirm-hide-${sectionKey}`}
              onClick={handleDeleteSection}
              className="px-2 py-1 rounded text-[11px] font-semibold text-white bg-[#DC2626] border-none cursor-pointer"
            >
              Hide Section
            </button>
          </div>
        </div>
      )}

      {/* Field Toggles */}
      <div className="space-y-1">
        {schema.toggles.map((item) => {
          const defVal = item.defaultValue ?? true;
          const rawVal = currentToggles[item.key];
          const checked = rawVal === undefined ? defVal : Boolean(rawVal);

          return (
            <button
              key={String(item.key)}
              type="button"
              role="switch"
              aria-checked={checked}
              data-testid={`section-toggle-${sectionKey}-${String(item.key)}`}
              onClick={() => setSectionFieldToggle(sectionKey, item.key, !checked)}
              className="w-full px-2 py-1.5 rounded-lg hover:bg-[#F4F4F5] flex items-center justify-between bg-transparent border-none cursor-pointer text-left"
            >
              <span className="text-[11.5px] font-medium text-[#374151]">{item.label}</span>
              <span
                className={`w-8 h-4 rounded-full p-0.5 transition-colors inline-flex items-center shrink-0 ${
                  checked ? "bg-[#6D28D9]" : "bg-[#D4D4D8]"
                }`}
              >
                <span
                  className={`w-3 h-3 rounded-full bg-white shadow-xs transition-transform ${
                    checked ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Segmented Layout / Style Controls */}
      {schema.segmented && schema.segmented.length > 0 && (
        <div className="pt-1.5 border-t border-[#F4F4F5] space-y-2">
          {schema.segmented.map((seg) => {
            const activeVal = getSegmentedValue(seg.key, seg.defaultValue);
            return (
              <div key={String(seg.key)} className="space-y-1">
                <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#71717A]">
                  {seg.label}
                </div>
                <div className="grid grid-cols-3 gap-1 bg-[#F4F4F5] p-0.5 rounded-lg">
                  {seg.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      data-testid={`section-segment-${sectionKey}-${String(seg.key)}-${opt.value}`}
                      onClick={() => handleSegmentedChange(seg.key, opt.value)}
                      className={`py-1 px-1.5 rounded-md text-[10.5px] font-semibold border-none cursor-pointer transition-colors ${
                        activeVal === opt.value
                          ? "bg-[#6D28D9] text-white shadow-2xs"
                          : "bg-transparent text-[#52525B] hover:text-[#18181B]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>,
    document.body
  );
}
