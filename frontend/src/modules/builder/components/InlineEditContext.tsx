"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { GripVertical, ArrowUp, ArrowDown, ArrowLeftRight, EyeOff } from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { AIStudioMode } from "./AIStudioAssistantModal";

export interface InlineEditContextValue {
  isInteractive: boolean;
  isRearrangeMode?: boolean;
  resumeData?: ResumeData;
  updateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
  onMoveSectionBetweenColumns?: (sectionKey: string, targetCol: "left" | "right", targetIndex?: number) => void;
  onReorderSectionInColumn?: (col: "left" | "right", fromIndex: number, toIndex: number) => void;
  onToggleSectionVisibility?: (sectionKey: string) => void;
}

const InlineEditContext = createContext<InlineEditContextValue>({
  isInteractive: false,
  isRearrangeMode: false,
  updateResumeData: () => {},
});

export function InlineEditProvider({
  children,
  isInteractive = true,
  isRearrangeMode = false,
  resumeData,
  onUpdateResumeData,
  onFocusSection,
  onOpenAIAssistant,
  onMoveSectionBetweenColumns,
  onReorderSectionInColumn,
  onToggleSectionVisibility,
}: {
  children: React.ReactNode;
  isInteractive?: boolean;
  isRearrangeMode?: boolean;
  resumeData?: ResumeData;
  onUpdateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
  onMoveSectionBetweenColumns?: (sectionKey: string, targetCol: "left" | "right", targetIndex?: number) => void;
  onReorderSectionInColumn?: (col: "left" | "right", fromIndex: number, toIndex: number) => void;
  onToggleSectionVisibility?: (sectionKey: string) => void;
}) {
  return (
    <InlineEditContext.Provider
      value={{
        isInteractive,
        isRearrangeMode,
        resumeData,
        updateResumeData: onUpdateResumeData,
        onFocusSection,
        onOpenAIAssistant,
        onMoveSectionBetweenColumns,
        onReorderSectionInColumn,
        onToggleSectionVisibility,
      }}
    >
      {children}
    </InlineEditContext.Provider>
  );
}

export function useInlineEdit() {
  return useContext(InlineEditContext);
}

interface RearrangeableSectionProps {
  sectionKey: string;
  column: "left" | "right";
  index: number;
  totalInColumn: number;
  isSingleColumn?: boolean;
  label: string;
  children: React.ReactNode;
}

export function RearrangeableSection({
  sectionKey,
  column,
  index,
  totalInColumn,
  isSingleColumn = false,
  label,
  children,
}: RearrangeableSectionProps) {
  const {
    isInteractive,
    isRearrangeMode,
    onMoveSectionBetweenColumns,
    onReorderSectionInColumn,
    onToggleSectionVisibility,
  } = useInlineEdit();
  const [isDragOver, setIsDragOver] = useState(false);

  if (!isInteractive || !isRearrangeMode) {
    return <>{children}</>;
  }

  const handleDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    e.dataTransfer.setData("application/x-hirevix-section", JSON.stringify({ sectionKey, column, index }));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const raw = e.dataTransfer.getData("application/x-hirevix-section");
    if (!raw) return;
    try {
      const source = JSON.parse(raw) as { sectionKey: string; column: "left" | "right"; index: number };
      if (source.sectionKey === sectionKey) return;
      if (source.column === column && onReorderSectionInColumn) {
        onReorderSectionInColumn(column, source.index, index);
      } else if (onMoveSectionBetweenColumns) {
        onMoveSectionBetweenColumns(source.sectionKey, column, index);
      }
    } catch {
      // ignore invalid drag payload
    }
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-rearrange-section={sectionKey}
      className={`relative group/rearrange rounded-md transition-all cursor-grab active:cursor-grabbing p-1.5 -m-1.5 ${
        isDragOver
          ? "ring-2 ring-[#2563EB] bg-blue-50/70"
          : "ring-1 ring-dashed ring-[#2563EB]/45 hover:ring-[#2563EB] hover:bg-blue-50/25"
      }`}
    >
      {/* Floating Section Rearrange Bar */}
      <div
        data-html2pdf-ignore="true"
        className="flex items-center gap-0.5 absolute -top-2.5 right-1 z-30 bg-[#5F4A8B] text-white px-1.5 py-0.5 rounded-full shadow-md text-[9.5px] font-semibold select-none print:hidden"
      >
        <GripVertical className="w-3 h-3 text-[#575163]" />
        <span className="px-1 text-[#28252D] max-w-[90px] truncate">{label}</span>

        <button
          type="button"
          disabled={index === 0}
          onClick={(e) => {
            e.stopPropagation();
            onReorderSectionInColumn?.(column, index, index - 1);
          }}
          className="p-0.5 hover:text-sky-300 disabled:opacity-30 bg-transparent border-none text-white cursor-pointer"
          title="Move up"
        >
          <ArrowUp className="w-2.5 h-2.5" />
        </button>

        <button
          type="button"
          disabled={index >= totalInColumn - 1}
          onClick={(e) => {
            e.stopPropagation();
            onReorderSectionInColumn?.(column, index, index + 1);
          }}
          className="p-0.5 hover:text-sky-300 disabled:opacity-30 bg-transparent border-none text-white cursor-pointer"
          title="Move down"
        >
          <ArrowDown className="w-2.5 h-2.5" />
        </button>

        {!isSingleColumn && onMoveSectionBetweenColumns && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMoveSectionBetweenColumns(sectionKey, column === "left" ? "right" : "left");
            }}
            className="p-0.5 hover:text-amber-300 bg-transparent border-none text-white cursor-pointer"
            title={column === "left" ? "Move section to Right column" : "Move section to Left column"}
          >
            <ArrowLeftRight className="w-2.5 h-2.5" />
          </button>
        )}

        {onToggleSectionVisibility && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSectionVisibility(sectionKey);
            }}
            className="p-0.5 hover:text-rose-300 bg-transparent border-none text-white cursor-pointer"
            title="Hide section"
          >
            <EyeOff className="w-2.5 h-2.5" />
          </button>
        )}
      </div>

      {children}
    </div>
  );
}

interface InlineEditableTextProps {
  value: string;
  onCommit: (nextValue: string) => void;
  placeholder?: string;
  multiline?: boolean;
  as?: "span" | "div" | "p" | "h1" | "h2";
  className?: string;
  style?: React.CSSProperties;
  sectionKey?: string;
  ariaLabel?: string;
  darkSurface?: boolean;
}

export function InlineEditableText({
  value,
  onCommit,
  placeholder = "Click to add...",
  multiline = false,
  as = "span",
  className = "",
  style,
  sectionKey,
  ariaLabel,
  darkSurface = false,
}: InlineEditableTextProps) {
  const { isInteractive, onFocusSection } = useInlineEdit();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(value);
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.style.height = "auto";
        inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
      }
    }
  }, [isEditing]);

  if (!isInteractive) {
    const Tag = as;
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    );
  }

  const handleStartEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDraft(value);
    setIsEditing(true);
    if (sectionKey && onFocusSection) {
      onFocusSection(sectionKey);
    }
  };

  const commitChange = () => {
    setIsEditing(false);
    const trimmed = draft;
    if (trimmed !== value) {
      onCommit(trimmed);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      setDraft(value);
      setIsEditing(false);
    } else if (e.key === "Enter" && !multiline) {
      e.preventDefault();
      e.stopPropagation();
      commitChange();
    }
  };

  if (isEditing) {
    const editSurfaceClass = darkSurface
      ? "bg-white/15 text-white ring-1 ring-sky-400/80 placeholder:text-white/40"
      : "bg-blue-50/70 text-inherit ring-1 ring-[#2563EB] placeholder:text-[#7E778B]";

    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          aria-label={ariaLabel || placeholder}
          placeholder={placeholder}
          rows={Math.max(2, Math.ceil((draft?.length || 40) / 70))}
          onChange={(e) => {
            setDraft(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          onBlur={commitChange}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
          style={{
            ...style,
            fontFamily: "inherit",
            fontSize: "inherit",
            fontWeight: "inherit",
            lineHeight: "inherit",
            letterSpacing: "inherit",
          }}
          className={`${className} ${editSurfaceClass} select-text w-full rounded-xs px-1 -mx-1 py-0.5 resize-none outline-none border-none overflow-hidden`}
        />
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={draft}
        aria-label={ariaLabel || placeholder}
        placeholder={placeholder}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commitChange}
        onKeyDown={handleKeyDown}
        onClick={(e) => e.stopPropagation()}
        style={{
          ...style,
          fontFamily: "inherit",
          fontSize: "inherit",
          fontWeight: "inherit",
          lineHeight: "inherit",
          letterSpacing: "inherit",
          width: `${Math.max(10, (draft?.length || placeholder.length) + 2)}ch`,
          maxWidth: "100%",
        }}
        className={`${className} ${editSurfaceClass} select-text rounded-xs px-1 -mx-1 outline-none border-none inline-block`}
      />
    );
  }

  const Tag = as;
  const hoverClass = darkSurface
    ? "hover:bg-white/10 hover:outline hover:outline-1 hover:outline-dashed hover:outline-sky-300/60"
    : "hover:bg-blue-500/[0.07] hover:outline hover:outline-1 hover:outline-dashed hover:outline-blue-400/70";

  return (
    <Tag
      onClick={handleStartEdit}
      title="Click to edit inline"
      style={style}
      className={`${className} ${hoverClass} cursor-text rounded-xs transition-colors`}
    >
      {value ? (
        value
      ) : (
        <span
          data-html2pdf-ignore="true"
          className={darkSurface ? "text-white/40 italic font-normal" : "text-[#7E778B] italic font-normal"}
        >
          {placeholder}
        </span>
      )}
    </Tag>
  );
}
