"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AutosaveStatus } from "./types";
import { DesignSettings, ResumeData } from "@/src/modules/templates/types/template-types";

interface UseAutosaveProps {
  resumeData: ResumeData;
  templateId: string;
  themeId: string;
  docTitle: string;
  font?: string;
  spacing?: string;
  designSettings?: DesignSettings;
  initialResumeId?: string | null;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  try {
    const { auth } = await import("@/src/lib/firebase");
    const fbToken = await auth.currentUser?.getIdToken().catch(() => null);
    if (fbToken) {
      headers["Authorization"] = `Bearer ${fbToken}`;
      return headers;
    }
  } catch {
    // fallback to localStorage tokens
  }
  if (typeof window !== "undefined") {
    const token =
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("hirevix_auth_token") ||
      localStorage.getItem("token") ||
      localStorage.getItem("access_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }
  return headers;
}

export function useAutosave({
  resumeData,
  templateId,
  themeId,
  docTitle,
  font = "Inter",
  spacing = "normal",
  designSettings,
  initialResumeId = null,
}: UseAutosaveProps) {
  const [status, setStatus] = useState<AutosaveStatus>("saved");
  const [lastSaved, setLastSaved] = useState<Date | null>(new Date());
  const [resumeId, setResumeId] = useState<string | null>(initialResumeId);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const retryTimerRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef(0);
  const isInitialMount = useRef(true);
  const sequenceRef = useRef(0);

  // Format relative or absolute timestamp ("Saved at 10:14 PM")
  const lastSavedFormatted = useCallback(() => {
    if (!lastSaved) return "Unsaved";
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - lastSaved.getTime()) / 1000);
    if (diffSec < 5) return "Saved just now";
    if (diffSec < 60) return `Saved ${diffSec}s ago`;
    return `Saved at ${lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  }, [lastSaved]);

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => {
      setStatus("saving");
      persistData();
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

  const persistData = useCallback(async () => {
    if (typeof window === "undefined") return;

    const currentSeq = ++sequenceRef.current;

    // Synchronous local backup to ensure zero data loss
    try {
      localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(resumeData));
      localStorage.setItem(
        "hirevix_resume_meta",
        JSON.stringify({
          templateId,
          themeId,
          font,
          spacing,
          docTitle,
          designSettings,
          lastSavedAt: new Date().toISOString(),
        })
      );
      if (designSettings) {
        localStorage.setItem(
          `hirevix_resume_design_${resumeId || "default"}`,
          JSON.stringify(designSettings)
        );
      }
    } catch (e) {
      console.warn("Local storage write error:", e);
    }

    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    try {
      setStatus("saving");

      const payload = {
        resume_id: resumeId,
        title: docTitle || "Professional Resume",
        template_id: templateId,
        theme_id: themeId,
        font: font,
        spacing: spacing,
        design_settings: designSettings,
        resume_data: resumeData,
        version_number: 1,
      };

      const authHeaders = await getAuthHeaders();
      const res = await fetch(`${API_BASE}/api/v1/resume/builder/save`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify(payload),
      });

      // Discard out-of-order response if another save was triggered
      if (currentSeq !== sequenceRef.current) {
        return;
      }

      if (res.ok) {
        retryCountRef.current = 0;
        const json = await res.json();
        if (json.resume_id) {
          setResumeId(json.resume_id);
        }
        setLastSaved(new Date());
        setStatus("saved");
      } else {
        // Honest status when server save fails (localStorage backup still exists)
        setStatus("offline");
        setLastSaved(new Date());
      }
    } catch (err) {
      if (currentSeq === sequenceRef.current) {
        console.warn("Server autosave failed, falling back to local storage:", err);
        setStatus("offline");
        setLastSaved(new Date());
        // Schedule bounded retry on transient network failure
        if (retryCountRef.current < 2) {
          retryCountRef.current += 1;
          if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
          retryTimerRef.current = setTimeout(() => {
            persistData();
          }, retryCountRef.current * 2500);
        }
      }
    }
  }, [resumeData, templateId, themeId, font, spacing, docTitle, designSettings, resumeId]);

  // Synchronous localStorage backup on every change + debounced backend persistence
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Never lose keystrokes if user refreshes or closes tab before the 750ms backend debounce
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(resumeData));
        localStorage.setItem(
          "hirevix_resume_meta",
          JSON.stringify({
            templateId,
            themeId,
            font,
            spacing,
            docTitle,
            designSettings,
            lastSavedAt: new Date().toISOString(),
          })
        );
        if (designSettings) {
          localStorage.setItem(
            `hirevix_resume_design_${resumeId || "default"}`,
            JSON.stringify(designSettings)
          );
        }
      }
    } catch {
      // ignore quota errors
    }

    setStatus("unsaved");

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      persistData();
    }, 750);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, [resumeData, templateId, themeId, font, spacing, docTitle, designSettings, resumeId, persistData]);

  return {
    status,
    lastSaved,
    lastSavedFormatted: lastSavedFormatted(),
    resumeId,
    forceSave: persistData,
  };
}
