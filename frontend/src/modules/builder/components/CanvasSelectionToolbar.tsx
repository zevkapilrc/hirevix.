"use client";

import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  Plus,
  ArrowUp,
  ArrowDown,
  Bold,
  Italic,
  Underline,
  List,
  Calendar,
  Trash2,
  Settings,
  Layers,
  X,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  LanguageStyleVariant,
  SectionFieldToggles,
} from "@/src/modules/templates/types/template-types";
import { AIStudioMode } from "./AIStudioAssistantModal";

interface CanvasSelectionToolbarProps {
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
  onToggleSectionVisibility?: (sectionKey: string) => void;
  onAddSection?: () => void;
  onRearrange?: () => void;
  anchorElement?: HTMLElement | null;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const LANGUAGE_SLIDER_STYLES: { id: LanguageStyleVariant; label: string }[] = [
  { id: "bars", label: "Bars" },
  { id: "dots", label: "Dots" },
  { id: "pills", label: "Pills" },
  { id: "stars", label: "Stars" },
  { id: "text", label: "Text" },
];

export function CanvasSelectionToolbar({
  onToggleSectionVisibility,
  onRearrange,
  anchorElement,
}: CanvasSelectionToolbarProps) {
  const {
    selectedCanvasItem,
    setSelectedCanvasItem,
    headerAlignment,
    setHeaderAlignment,
    resumeData,
    setResumeData,
    languageStyle,
    setLanguageStyle,
    sectionFieldToggles,
    setSectionFieldToggle,
    leftSections,
    rightSections,
    reorderSectionInColumn,
    setSectionOrder,
  } = useTemplateEngineStore();

  const [openPopover, setOpenPopover] = useState<"none" | "settings" | "date" | "style">("none");
  const [coords, setCoords] = useState<{ top: number; left: number; flipped: boolean } | null>(null);
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const toolbarRef = useRef<HTMLDivElement>(null);

  // Compute floating position near clicked element, flip below if no space above, follow scroll & zoom
  useLayoutEffect(() => {
    if (!selectedCanvasItem) {
      setCoords(null);
      setOpenPopover("none");
      return;
    }

    const updatePosition = () => {
      if (typeof window === "undefined") return;
      if (window.innerWidth < 768) {
        setCoords(null);
        return;
      }
      const el =
        anchorElement && anchorElement.getBoundingClientRect().width > 0
          ? anchorElement
          : (Array.from(
              document.querySelectorAll(
                `#resume-live-preview-paper [data-canvas-section="${selectedCanvasItem.sectionKey || ""}"]`
              )
            ).find((n) => (n as HTMLElement).getBoundingClientRect().width > 0) as HTMLElement | undefined) ||
            null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      const toolbarH = toolbarRef.current?.offsetHeight || 46;
      const toolbarW = toolbarRef.current?.offsetWidth || 320;
      const spaceAbove = rect.top;
      const flipped = spaceAbove < toolbarH + 72;
      const rawTop = flipped ? rect.bottom + 8 : rect.top - toolbarH - 8;
      const clampedTop = Math.max(64, Math.min(window.innerHeight - toolbarH - 12, rawTop));
      const rawLeft = rect.left + rect.width / 2 - toolbarW / 2;
      const clampedLeft = Math.max(12, Math.min(window.innerWidth - toolbarW - 12, rawLeft));
      setCoords({ top: clampedTop, left: clampedLeft, flipped });
    };

    updatePosition();
    const raf = window.requestAnimationFrame(updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [selectedCanvasItem, anchorElement]);

  // Mobile keyboard avoidance
  useEffect(() => {
    if (typeof window === "undefined" || !window.visualViewport) return;
    const vv = window.visualViewport;
    const onResize = () => {
      const diff = Math.max(0, window.innerHeight - vv.height);
      setKeyboardOffset(diff);
    };
    vv.addEventListener("resize", onResize);
    return () => vv.removeEventListener("resize", onResize);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!selectedCanvasItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPopover("none");
        setSelectedCanvasItem(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCanvasItem, setSelectedCanvasItem]);

  if (!selectedCanvasItem) return null;

  const secKey = selectedCanvasItem.sectionKey || "summary";
  const isHeader = secKey === "personalInfo";
  const isLanguage = secKey === "languages";
  const isListSection = [
    "experience",
    "education",
    "projects",
    "certifications",
    "achievements",
    "training",
    "languages",
  ].includes(secKey);

  const targetKind = selectedCanvasItem.targetKind || (selectedCanvasItem.kind === "element" ? "heading" : "section");
  const isEntryMode = targetKind === "entry" || targetKind === "description";
  const isDescription = targetKind === "description";
  const entryIdx = selectedCanvasItem.entryIndex ?? 0;

  const toggles: SectionFieldToggles = sectionFieldToggles?.[secKey] || {};
  const isToggleOn = (k: keyof SectionFieldToggles, def = true) =>
    toggles[k] === undefined ? def : Boolean(toggles[k]);

  const showUndoToast = (label: string, prevSnapshot: typeof resumeData) => {
    toast(
      (t) => (
        <div className="flex items-center gap-3 text-xs">
          <span className="font-medium text-[#18181B]">{label}</span>
          <button
            type="button"
            onClick={() => {
              setResumeData(prevSnapshot);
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

  const handleAddEntry = () => {
    const prev = structuredClone(resumeData);
    if (secKey === "experience") {
      setResumeData({
        ...resumeData,
        experience: [
          ...(resumeData.experience || []),
          {
            id: `exp_${Date.now()}`,
            company: "Company Name",
            position: "Role Title",
            location: "Location",
            startDate: "Jan 2024",
            endDate: "Present",
            current: true,
            description: "",
            achievements: ["Key measurable achievement"],
          },
        ],
      });
    } else if (secKey === "education") {
      setResumeData({
        ...resumeData,
        education: [
          ...(resumeData.education || []),
          {
            id: `edu_${Date.now()}`,
            institution: "University Name",
            degree: "Degree",
            field: "Field of Study",
            location: "",
            startDate: "2020",
            endDate: "2024",
          },
        ],
      });
    } else if (secKey === "projects") {
      setResumeData({
        ...resumeData,
        projects: [
          ...(resumeData.projects || []),
          {
            id: `proj_${Date.now()}`,
            name: "New Project",
            description: "Built and shipped key features.",
            technologies: ["TypeScript"],
            achievements: [],
          },
        ],
      });
    } else if (secKey === "certifications") {
      setResumeData({
        ...resumeData,
        certifications: [
          ...(resumeData.certifications || []),
          {
            id: `cert_${Date.now()}`,
            name: "Certification Name",
            issuer: "Issuing Organization",
            date: "2024",
          },
        ],
      });
    } else if (secKey === "achievements") {
      setResumeData({
        ...resumeData,
        achievements: [
          ...(resumeData.achievements || []),
          {
            id: `ach_${Date.now()}`,
            title: "Achievement Title",
            description: "Measurable impact description",
          },
        ],
      });
    } else if (secKey === "languages") {
      setResumeData({
        ...resumeData,
        languages: [...(resumeData.languages || []), "Spanish (Conversational)"],
      });
    } else {
      return;
    }
    showUndoToast(`Added ${secKey} entry`, prev);
  };

  const handleDelete = () => {
    const prev = structuredClone(resumeData);
    if (isEntryMode && isListSection) {
      if (secKey === "experience" && resumeData.experience?.length) {
        const next = [...resumeData.experience];
        next.splice(entryIdx, 1);
        setResumeData({ ...resumeData, experience: next });
        showUndoToast("Deleted experience entry", prev);
        setSelectedCanvasItem(null);
        return;
      }
      if (secKey === "education" && resumeData.education?.length) {
        const next = [...resumeData.education];
        next.splice(entryIdx, 1);
        setResumeData({ ...resumeData, education: next });
        showUndoToast("Deleted education entry", prev);
        setSelectedCanvasItem(null);
        return;
      }
      if (secKey === "projects" && resumeData.projects?.length) {
        const next = [...resumeData.projects];
        next.splice(entryIdx, 1);
        setResumeData({ ...resumeData, projects: next });
        showUndoToast("Deleted project entry", prev);
        setSelectedCanvasItem(null);
        return;
      }
      if (secKey === "languages" && resumeData.languages?.length) {
        const next = [...resumeData.languages];
        next.splice(entryIdx, 1);
        setResumeData({ ...resumeData, languages: next });
        showUndoToast("Removed language", prev);
        setSelectedCanvasItem(null);
        return;
      }
    }

    if (!isHeader && onToggleSectionVisibility) {
      onToggleSectionVisibility(secKey);
      toast(
        (t) => (
          <div className="flex items-center gap-3 text-xs">
            <span className="font-medium text-[#18181B]">Section hidden</span>
            <button
              type="button"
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
      setSelectedCanvasItem(null);
    }
  };

  const handleMove = (delta: -1 | 1) => {
    if (isEntryMode && secKey === "experience" && resumeData.experience?.length > 1) {
      const nextIdx = entryIdx + delta;
      if (nextIdx < 0 || nextIdx >= resumeData.experience.length) return;
      const arr = [...resumeData.experience];
      const [item] = arr.splice(entryIdx, 1);
      arr.splice(nextIdx, 0, item);
      setResumeData({ ...resumeData, experience: arr });
      setSelectedCanvasItem({ ...selectedCanvasItem, entryIndex: nextIdx });
      return;
    }
    if (isLanguage && (resumeData.languages?.length || 0) > 1) {
      const langs = resumeData.languages || [];
      const nextIdx = entryIdx + delta;
      if (nextIdx < 0 || nextIdx >= langs.length) return;
      const arr = [...langs];
      const [item] = arr.splice(entryIdx, 1);
      arr.splice(nextIdx, 0, item);
      setResumeData({ ...resumeData, languages: arr });
      setSelectedCanvasItem({ ...selectedCanvasItem, entryIndex: nextIdx });
      return;
    }

    const col: "left" | "right" = rightSections.includes(secKey) ? "right" : "left";
    const list = col === "right" ? rightSections : leftSections;
    const idx = list.indexOf(secKey);
    const targetIdx = idx + delta;
    if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
    reorderSectionInColumn(col, idx, targetIdx);
    const st = useTemplateEngineStore.getState();
    setSectionOrder([
      "personalInfo",
      ...st.leftSections.filter((k) => k !== "personalInfo"),
      ...st.rightSections.filter((k) => k !== "personalInfo"),
    ] as any);
  };

  const currentExp = secKey === "experience" ? resumeData.experience?.[entryIdx] : undefined;

  const applyDatePart = (
    which: "start" | "end",
    month: string,
    year: string,
    isPresent = false
  ) => {
    if (secKey === "experience" && resumeData.experience?.[entryIdx]) {
      const next = [...resumeData.experience];
      const cur = { ...next[entryIdx] };
      if (which === "start") {
        cur.startDate = `${month} ${year}`;
      } else {
        cur.current = isPresent;
        cur.endDate = isPresent ? "Present" : `${month} ${year}`;
      }
      next[entryIdx] = cur;
      setResumeData({ ...resumeData, experience: next });
    }
  };

  const floatingStyle: React.CSSProperties | undefined = coords
    ? {
        position: "fixed",
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        zIndex: 60,
      }
    : undefined;

  return (
    <div
      ref={toolbarRef}
      data-testid="canvas-selection-toolbar"
      data-html2pdf-ignore="true"
      onClick={(e) => e.stopPropagation()}
      style={{
        ...floatingStyle,
        bottom: !coords ? `${58 + keyboardOffset}px` : undefined,
      }}
      className={`${
        coords
          ? "fixed"
          : "fixed left-2 right-2 md:sticky md:top-2 md:mx-auto z-50"
      } bg-white border border-[#E4E4E7] rounded-xl shadow-[0_12px_32px_-8px_rgba(24,24,27,0.22)] px-2 py-1.5 flex items-center gap-1 select-none print:hidden max-w-[calc(100vw-16px)]`}
    >
      {/* + Entry (Filled Accent) */}
      {isListSection && (
        <button
          type="button"
          data-testid="toolbar-add-entry-btn"
          onClick={handleAddEntry}
          title={isLanguage ? "Add language" : "Add entry"}
          aria-label={isLanguage ? "Add language" : "Add entry"}
          className="min-h-[44px] md:min-h-[36px] md:h-9 min-w-[44px] md:min-w-0 px-3 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold border-none cursor-pointer inline-flex items-center gap-1 shrink-0 transition-colors duration-150"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isLanguage ? "Add" : "Entry"}</span>
        </button>
      )}

      {/* Header Alignment (only on personalInfo) */}
      {isHeader && (
        <div className="inline-flex items-center rounded-lg bg-[#F4F4F5] p-0.5 shrink-0">
          {(["left", "center", "right"] as const).map((align) => {
            const Icon =
              align === "left" ? AlignLeft : align === "center" ? AlignCenter : AlignRight;
            return (
              <button
                key={align}
                type="button"
                onClick={() => setHeaderAlignment(align)}
                title={`Align ${align}`}
                aria-label={`Align ${align}`}
                className={`w-9 h-9 min-w-[36px] rounded-md border-none cursor-pointer inline-flex items-center justify-center ${
                  headerAlignment === align
                    ? "bg-[#6D28D9] text-white"
                    : "bg-transparent text-[#52525B] hover:text-[#18181B]"
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      )}

      {/* Move Up / Down (Entry or Language) */}
      {(isEntryMode || isLanguage) && !isHeader && (
        <div className="inline-flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            data-testid="section-toolbar-move-up"
            onClick={() => handleMove(-1)}
            title="Move up"
            aria-label="Move up"
            className="min-h-[44px] md:min-h-[36px] md:h-9 min-w-[44px] md:min-w-[36px] rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            data-testid="section-toolbar-move-down"
            onClick={() => handleMove(1)}
            title="Move down"
            aria-label="Move down"
            className="min-h-[44px] md:min-h-[36px] md:h-9 min-w-[44px] md:min-w-[36px] rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Text Style (Bullets / Descriptions only) */}
      {isDescription && (
        <div className="relative inline-flex items-center gap-0.5 shrink-0 border-l border-[#E4E4E7] pl-1">
          <button
            type="button"
            onClick={() => document.execCommand("bold")}
            title="Bold"
            aria-label="Bold"
            className="w-9 h-9 rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => document.execCommand("italic")}
            title="Italic"
            aria-label="Italic"
            className="w-9 h-9 rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => document.execCommand("underline")}
            title="Underline"
            aria-label="Underline"
            className="w-9 h-9 rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => document.execCommand("insertUnorderedList")}
            title="Bullet list"
            aria-label="Bullet list"
            className="w-9 h-9 rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center justify-center"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Date Picker (Experience / Education / Projects / Certifications Entry) */}
      {isEntryMode && ["experience", "education", "projects", "certifications"].includes(secKey) && (
        <div className="relative shrink-0">
          <button
            type="button"
            data-testid="toolbar-date-btn"
            onClick={() => setOpenPopover((p) => (p === "date" ? "none" : "date"))}
            title="Edit dates"
            aria-label="Edit dates"
            className={`w-9 h-9 min-w-[44px] md:min-w-[36px] rounded-lg border-none cursor-pointer inline-flex items-center justify-center ${
              openPopover === "date"
                ? "bg-[#F5F3FF] text-[#6D28D9]"
                : "bg-transparent hover:bg-[#F4F4F5] text-[#18181B]"
            }`}
          >
            <Calendar className="w-4 h-4" />
          </button>

          {openPopover === "date" && (
            <div
              data-testid="toolbar-date-popover"
              className="fixed md:absolute left-3 right-3 md:left-0 md:right-auto bottom-20 md:bottom-auto md:top-full mt-2 w-auto md:w-64 rounded-xl bg-white border border-[#E4E4E7] shadow-2xl p-3 z-[70] space-y-2.5 text-xs"
            >
              <div className="font-semibold text-[#18181B]">Entry Dates</div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Start month"
                  defaultValue="Jan"
                  onChange={(e) => applyDatePart("start", e.target.value, "2024")}
                  className="h-8 px-2 rounded-lg border border-[#E4E4E7] bg-white text-xs text-[#18181B]"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                <input
                  type="number"
                  aria-label="Start year"
                  defaultValue={2024}
                  min={1970}
                  max={2035}
                  onChange={(e) => applyDatePart("start", "Jan", e.target.value)}
                  className="h-8 px-2 rounded-lg border border-[#E4E4E7] bg-white text-xs text-[#18181B]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#18181B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(currentExp?.current)}
                  onChange={(e) => applyDatePart("end", "Dec", "2025", e.target.checked)}
                />
                <span>Currently working here (Present)</span>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Rearrange (Section Heading) */}
      {!isEntryMode && !isLanguage && !isHeader && onRearrange && (
        <button
          type="button"
          data-testid="toolbar-rearrange-btn"
          onClick={onRearrange}
          title="Rearrange sections"
          aria-label="Rearrange sections"
          className="h-9 min-w-[44px] md:min-w-[36px] px-2.5 rounded-lg hover:bg-[#F4F4F5] text-[#18181B] border-none bg-transparent cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium shrink-0"
        >
          <Layers className="w-4 h-4 text-[#6D28D9]" />
          <span className="hidden sm:inline">Rearrange</span>
        </button>
      )}

      {/* Delete (with Undo toast) */}
      {!isHeader && (
        <button
          type="button"
          data-testid="toolbar-delete-btn"
          onClick={handleDelete}
          title={isEntryMode ? "Delete entry" : "Hide section"}
          aria-label={isEntryMode ? "Delete entry" : "Hide section"}
          className="min-h-[44px] md:min-h-[36px] md:h-9 min-w-[44px] md:min-w-[36px] rounded-lg hover:bg-[#FEF2F2] text-[#71717A] hover:text-[#B91C1C] border-none bg-transparent cursor-pointer inline-flex items-center justify-center shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}

      {/* Settings Gear */}
      <div className="relative shrink-0">
        <button
          type="button"
          data-testid="toolbar-settings-btn"
          onClick={() => setOpenPopover((p) => (p === "settings" ? "none" : "settings"))}
          title="Section settings"
          aria-label="Section settings"
          className={`w-9 h-9 min-w-[44px] md:min-w-[36px] rounded-lg border-none cursor-pointer inline-flex items-center justify-center ${
            openPopover === "settings"
              ? "bg-[#F5F3FF] text-[#6D28D9]"
              : "bg-transparent hover:bg-[#F4F4F5] text-[#18181B]"
          }`}
        >
          <Settings className="w-4 h-4" />
        </button>

        {openPopover === "settings" && (
          <div
            data-testid="toolbar-settings-popover"
            className="fixed md:absolute left-3 right-3 md:right-0 md:left-auto bottom-20 md:bottom-auto md:top-full mt-2 w-auto md:w-64 rounded-xl bg-white border border-[#E4E4E7] shadow-2xl p-3 z-[70] space-y-2.5 text-xs"
          >
            <div className="font-semibold text-[#18181B]">
              {isLanguage ? "Language Settings" : "Display Settings"}
            </div>

            {isLanguage ? (
              <>
                <label className="flex items-center justify-between text-xs text-[#18181B] cursor-pointer">
                  <span>Show proficiency label</span>
                  <input
                    type="checkbox"
                    checked={isToggleOn("proficiency", true)}
                    onChange={(e) => setSectionFieldToggle("languages", "proficiency", e.target.checked)}
                  />
                </label>
                <label className="flex items-center justify-between text-xs text-[#18181B] cursor-pointer">
                  <span>Show level slider</span>
                  <input
                    type="checkbox"
                    checked={isToggleOn("slider", true)}
                    onChange={(e) => setSectionFieldToggle("languages", "slider", e.target.checked)}
                  />
                </label>
                <div className="space-y-1 pt-1 border-t border-[#E4E4E7]">
                  <span className="text-[11px] font-medium text-[#52525B]">Slider style</span>
                  <div className="grid grid-cols-5 gap-1">
                    {LANGUAGE_SLIDER_STYLES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        data-testid={`lang-style-${st.id}`}
                        onClick={() => setLanguageStyle(st.id)}
                        className={`h-7 rounded-md text-[10.5px] font-medium border cursor-pointer ${
                          languageStyle === st.id
                            ? "bg-[#6D28D9] text-white border-[#6D28D9]"
                            : "bg-white text-[#18181B] border-[#E4E4E7]"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                {(
                  [
                    ["title", "Show title"],
                    ["description", "Show description"],
                    ["icons", "Show icons"],
                    ["date", "Show dates"],
                    ["location", "Show location"],
                  ] as const
                ).map(([fieldKey, label]) => (
                  <label
                    key={fieldKey}
                    className="flex items-center justify-between text-xs text-[#18181B] cursor-pointer"
                  >
                    <span>{label}</span>
                    <input
                      type="checkbox"
                      checked={isToggleOn(fieldKey, true)}
                      onChange={(e) => setSectionFieldToggle(secKey, fieldKey, e.target.checked)}
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Close */}
      <button
        type="button"
        onClick={() => {
          setOpenPopover("none");
          setSelectedCanvasItem(null);
        }}
        title="Close (Esc)"
        aria-label="Close section toolbar"
        className="min-h-[44px] md:min-h-[36px] md:h-9 min-w-[44px] md:min-w-[36px] rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] border-none bg-transparent cursor-pointer inline-flex items-center justify-center shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
