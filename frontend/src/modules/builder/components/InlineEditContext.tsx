"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { AIStudioMode } from "./AIStudioAssistantModal";

export interface InlineEditContextValue {
  isInteractive: boolean;
  resumeData?: ResumeData;
  updateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
}

const InlineEditContext = createContext<InlineEditContextValue>({
  isInteractive: false,
  updateResumeData: () => {},
});

export function InlineEditProvider({
  children,
  isInteractive = true,
  resumeData,
  onUpdateResumeData,
  onFocusSection,
  onOpenAIAssistant,
}: {
  children: React.ReactNode;
  isInteractive?: boolean;
  resumeData?: ResumeData;
  onUpdateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  onFocusSection?: (sectionKey: string) => void;
  onOpenAIAssistant?: (
    text: string,
    context: string,
    mode: AIStudioMode,
    onApply: (improved: string) => void
  ) => void;
}) {
  return (
    <InlineEditContext.Provider
      value={{
        isInteractive,
        resumeData,
        updateResumeData: onUpdateResumeData,
        onFocusSection,
        onOpenAIAssistant,
      }}
    >
      {children}
    </InlineEditContext.Provider>
  );
}

export function useInlineEdit() {
  return useContext(InlineEditContext);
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
      : "bg-blue-50/70 text-inherit ring-1 ring-[#2563EB] placeholder:text-slate-400";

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
          className={darkSurface ? "text-white/40 italic font-normal" : "text-slate-400 italic font-normal"}
        >
          {placeholder}
        </span>
      )}
    </Tag>
  );
}
