"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { HistorySnapshot } from "./types";
import {
  AdvancedTypographyMap,
  BackgroundPatternId,
  CustomBackgroundConfig,
  FontWeightNumber,
  ResumeData,
  SectionId,
  TemplateFont,
  TemplateSpacing,
  TypographyMode,
} from "@/src/modules/templates/types/template-types";
import toast from "react-hot-toast";

interface UseResumeHistoryProps {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  font: TemplateFont;
  spacing: TemplateSpacing;
  sectionOrder: SectionId[];
  fontWeight?: FontWeightNumber;
  typographyMode?: TypographyMode;
  elementTypography?: AdvancedTypographyMap;
  backgroundPattern?: BackgroundPatternId;
  customBackgroundConfig?: CustomBackgroundConfig;
  customColor?: string;
  atsSafeMode?: boolean;
  layoutSnapshot?: HistorySnapshot["layoutSnapshot"];
  docTitle?: string;
  enableKeyboardShortcuts?: boolean;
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
  fontWeight,
  typographyMode,
  elementTypography,
  backgroundPattern,
  customBackgroundConfig,
  customColor,
  atsSafeMode,
  layoutSnapshot,
  docTitle,
  enableKeyboardShortcuts = true,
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
      fontWeight,
      typographyMode,
      elementTypography: elementTypography ? JSON.parse(JSON.stringify(elementTypography)) : undefined,
      backgroundPattern,
      customBackgroundConfig: customBackgroundConfig ? { ...customBackgroundConfig } : undefined,
      customColor,
      atsSafeMode,
      layoutSnapshot: layoutSnapshot ? JSON.parse(JSON.stringify(layoutSnapshot)) : undefined,
      timestamp: Date.now(),
    };
  }, [
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    sectionOrder,
    fontWeight,
    typographyMode,
    elementTypography,
    backgroundPattern,
    customBackgroundConfig,
    customColor,
    atsSafeMode,
    layoutSnapshot,
  ]);

  const serializeState = useCallback(
    (snap: Omit<HistorySnapshot, "timestamp">) =>
      JSON.stringify({
        resumeData: snap.resumeData,
        templateId: snap.templateId,
        themeId: snap.themeId,
        font: snap.font,
        spacing: snap.spacing,
        sectionOrder: snap.sectionOrder,
        fontWeight: snap.fontWeight,
        typographyMode: snap.typographyMode,
        elementTypography: snap.elementTypography,
        backgroundPattern: snap.backgroundPattern,
        customBackgroundConfig: snap.customBackgroundConfig,
        customColor: snap.customColor,
        atsSafeMode: snap.atsSafeMode,
        layoutSnapshot: snap.layoutSnapshot,
      }),
    []
  );

  const initialSnapshot = getCurrentSnapshot();
  const lastCommittedSnapshotRef = useRef<HistorySnapshot>(initialSnapshot);
  const lastRecordedRef = useRef<string>(serializeState(initialSnapshot));

  // Immediate checkpoint helper (e.g. before destructive Clear / Fresh Blank Page)
  const commitCheckpoint = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const snapshot = getCurrentSnapshot();
    const json = serializeState(snapshot);
    setPast((prev) => [...prev.slice(-MAX_HISTORY), snapshot]);
    setFuture([]);
    lastCommittedSnapshotRef.current = snapshot;
    lastRecordedRef.current = json;
  }, [getCurrentSnapshot, serializeState]);

  // Record changes with debouncing: pushes the *prior* committed snapshot before advancing
  useEffect(() => {
    if (isRestoringRef.current) {
      isRestoringRef.current = false;
      const restored = getCurrentSnapshot();
      lastCommittedSnapshotRef.current = restored;
      lastRecordedRef.current = serializeState(restored);
      return;
    }

    const currentSnapshot = getCurrentSnapshot();
    const currentJson = serializeState(currentSnapshot);

    if (currentJson === lastRecordedRef.current) return;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      const priorSnapshot = lastCommittedSnapshotRef.current;
      setPast((prev) => [...prev.slice(-MAX_HISTORY), priorSnapshot]);
      setFuture([]);
      lastCommittedSnapshotRef.current = currentSnapshot;
      lastRecordedRef.current = currentJson;
    }, 450);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [getCurrentSnapshot, serializeState]);

  const undo = useCallback(() => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const current = getCurrentSnapshot();

    isRestoringRef.current = true;
    lastCommittedSnapshotRef.current = previous;
    lastRecordedRef.current = serializeState(previous);
    setPast(newPast);
    setFuture((prev) => [current, ...prev]);
    onRestore(previous);
    toast.success("Reverted change", { duration: 1500, id: "undo-toast" });
  }, [past, getCurrentSnapshot, serializeState, onRestore]);

  const redo = useCallback(() => {
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);
    const current = getCurrentSnapshot();

    isRestoringRef.current = true;
    lastCommittedSnapshotRef.current = next;
    lastRecordedRef.current = serializeState(next);
    setPast((prev) => [...prev, current]);
    setFuture(newFuture);
    onRestore(next);
    toast.success("Redone change", { duration: 1500, id: "redo-toast" });
  }, [future, getCurrentSnapshot, serializeState, onRestore]);

  // Optional Global Keyboard Shortcuts
  useEffect(() => {
    if (!enableKeyboardShortcuts) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      ) {
        return;
      }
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
  }, [enableKeyboardShortcuts, undo, redo, onSaveTrigger]);

  return {
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    undo,
    redo,
    commitCheckpoint,
    historyDepth: past.length,
  };
}
