"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { HistorySnapshot } from "./types";
import { ResumeData, SectionId, TemplateFont, TemplateSpacing } from "@/src/modules/templates/types/template-types";
import toast from "react-hot-toast";

interface UseResumeHistoryProps {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  sectionOrder: SectionId[];
  onRestore: (snapshot: HistorySnapshot) => void;
  onSaveTrigger?: () => void;
}

const MAX_HISTORY = 40;

export function useResumeHistory({
  resumeData,
  templateId,
  themeId,
  font,
  spacing,
  sectionOrder,
  onRestore,
  onSaveTrigger,
}: UseResumeHistoryProps) {
  const [past, setPast] = useState<HistorySnapshot[]>([]);
  const [future, setFuture] = useState<HistorySnapshot[]>([]);
  const isRestoringRef = useRef(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const getCurrentSnapshot = useCallback((): HistorySnapshot => {
    return {
      resumeData: JSON.parse(JSON.stringify(resumeData)),
      templateId,
      themeId,
      font,
      spacing,
      sectionOrder: [...sectionOrder],
      timestamp: Date.now(),
    };
  }, [resumeData, templateId, themeId, font, spacing, sectionOrder]);

  const lastRecordedRef = useRef<string>(JSON.stringify(getCurrentSnapshot()));

  // Record changes with debouncing
  useEffect(() => {
    if (isRestoringRef.current) {
      isRestoringRef.current = false;
      return;
    }

    const currentJson = JSON.stringify({
      resumeData,
      templateId,
      themeId,
      font,
      spacing,
      sectionOrder,
    });

    if (currentJson === lastRecordedRef.current) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      const snapshot = getCurrentSnapshot();
      setPast((prev) => [...prev.slice(-MAX_HISTORY), snapshot]);
      setFuture([]);
      lastRecordedRef.current = currentJson;
    }, 600);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [resumeData, templateId, themeId, font, spacing, sectionOrder, getCurrentSnapshot]);

  const undo = useCallback(() => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const current = getCurrentSnapshot();

    isRestoringRef.current = true;
    setPast(newPast);
    setFuture((prev) => [current, ...prev]);
    onRestore(previous);
    toast.success("Reverted change", { duration: 1500, id: "undo-toast" });
  }, [past, getCurrentSnapshot, onRestore]);

  const redo = useCallback(() => {
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);
    const current = getCurrentSnapshot();

    isRestoringRef.current = true;
    setPast((prev) => [...prev, current]);
    setFuture(newFuture);
    onRestore(next);
    toast.success("Redone change", { duration: 1500, id: "redo-toast" });
  }, [future, getCurrentSnapshot, onRestore]);

  // Global Keyboard Shortcuts (Section 39)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Z or Ctrl/Cmd + Shift + Z
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (onSaveTrigger) {
          onSaveTrigger();
          toast.success("Saved to workspace ✓", { duration: 2000, id: "save-toast" });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, onSaveTrigger]);

  return {
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    undo,
    redo,
    historyDepth: past.length,
  };
}
