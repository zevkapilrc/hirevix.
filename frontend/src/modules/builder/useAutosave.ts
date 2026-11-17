"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AutosaveStatus } from "./types";
import { ResumeData } from "@/src/modules/templates/types/template-types";

interface UseAutosaveProps {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  docTitle: string;
}

export function useAutosave({
  resumeData,
  templateId,
  themeId,
  docTitle,
}: UseAutosaveProps) {
  const [status, setStatus] = useState<AutosaveStatus>("saved");
  const [lastSaved, setLastSaved] = useState<Date | null>(new Date());
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialMount = useRef(true);

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => {
      setStatus("saving");
      setTimeout(() => setStatus("saved"), 500);
    };
    const handleOffline = () => {
      setStatus("offline");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const persistData = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!navigator.onLine) {
      setStatus("offline");
      try {
        localStorage.setItem(
          "hirevix_resume_offline_backup",
          JSON.stringify({ resumeData, templateId, themeId, docTitle, timestamp: Date.now() })
        );
      } catch (e) {
        setStatus("error");
      }
      return;
    }

    try {
      setStatus("saving");
      // Save primary working copy
      localStorage.setItem(
        "hirevix_analyzed_resume_data",
        JSON.stringify(resumeData)
      );
      localStorage.setItem(
        "hirevix_resume_meta",
        JSON.stringify({
          templateId,
          themeId,
          docTitle,
          lastSavedAt: new Date().toISOString(),
        })
      );

      setLastSaved(new Date());
      setStatus("saved");
    } catch (err) {
      console.error("Autosave error", err);
      setStatus("error");
    }
  }, [resumeData, templateId, themeId, docTitle]);

  // Debounced auto-save on any change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    setStatus("saving");

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      persistData();
    }, 700);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [resumeData, templateId, themeId, docTitle, persistData]);

  return {
    status,
    lastSaved,
    forceSave: persistData,
  };
}
