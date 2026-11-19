"use client";

import { useState, useEffect, useCallback } from "react";
import { ResumeData } from "@/src/modules/templates/types/template-types";

export interface ResumeVersion {
  id: string;
  title: string;
  targetRole: string;
  createdAt: number;
  lastModified: number;
  templateId: string;
  themeId: string;
  resumeData: ResumeData;
}

const STORAGE_KEY = "hirevix_resume_studio_versions";
const ACTIVE_VERSION_ID_KEY = "hirevix_resume_studio_active_version_id";

export function useResumeVersions(
  currentResumeData: ResumeData,
  currentTemplateId: string,
  currentThemeId: string,
  onSwitchVersion?: (version: ResumeVersion) => void
) {
  const [versions, setVersions] = useState<ResumeVersion[]>([]);
  const [activeVersionId, setActiveVersionId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load versions from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const activeId = localStorage.getItem(ACTIVE_VERSION_ID_KEY);

      if (stored) {
        const parsed: ResumeVersion[] = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVersions(parsed);
          const foundActive = parsed.find((v) => v.id === activeId) || parsed[0];
          setActiveVersionId(foundActive.id);
          setIsLoaded(true);
          return;
        }
      }

      // Initialize with primary default version
      const defaultVersion: ResumeVersion = {
        id: `ver_${Date.now()}_default`,
        title: currentResumeData?.personalInfo?.fullName
          ? `${currentResumeData.personalInfo.fullName} - Master Resume`
          : "Master Resume",
        targetRole: currentResumeData?.personalInfo?.professionalTitle || "General",
        createdAt: Date.now(),
        lastModified: Date.now(),
        templateId: currentTemplateId || "modern-slate",
        themeId: currentThemeId || "slate",
        resumeData: currentResumeData,
      };

      const initialList = [defaultVersion];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialList));
      localStorage.setItem(ACTIVE_VERSION_ID_KEY, defaultVersion.id);
      setVersions(initialList);
      setActiveVersionId(defaultVersion.id);
      setIsLoaded(true);
    } catch (err) {
      console.error("[useResumeVersions] Error loading resume versions:", err);
      setIsLoaded(true);
    }
  }, []);

  // Persist versions whenever updated
  const persistVersions = useCallback((updated: ResumeVersion[], newActiveId?: string) => {
    setVersions(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        if (newActiveId) {
          localStorage.setItem(ACTIVE_VERSION_ID_KEY, newActiveId);
          setActiveVersionId(newActiveId);
        }
      } catch (err) {
        console.error("[useResumeVersions] Error persisting versions:", err);
      }
    }
  }, []);

  // Save current changes to active version
  const saveActiveVersion = useCallback(
    (resumeData: ResumeData, templateId: string, themeId: string, title?: string) => {
      if (!activeVersionId) return;

      setVersions((prev) => {
        const idx = prev.findIndex((v) => v.id === activeVersionId);
        if (idx === -1) return prev;

        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          resumeData,
          templateId,
          themeId,
          title: title || updated[idx].title,
          targetRole: resumeData.personalInfo?.professionalTitle || updated[idx].targetRole,
          lastModified: Date.now(),
        };

        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch (e) {
            console.error("[useResumeVersions] Autosave version failed:", e);
          }
        }
        return updated;
      });
    },
    [activeVersionId]
  );

  // Switch to another version
  const switchVersion = useCallback(
    (versionId: string) => {
      const target = versions.find((v) => v.id === versionId);
      if (!target) return null;

      setActiveVersionId(target.id);
      if (typeof window !== "undefined") {
        localStorage.setItem(ACTIVE_VERSION_ID_KEY, target.id);
      }

      if (onSwitchVersion) {
        onSwitchVersion(target);
      }
      return target;
    },
    [versions, onSwitchVersion]
  );

  // Create new version
  const createVersion = useCallback(
    (title: string, targetRole: string = "General", copyFromCurrent: boolean = true) => {
      const newVersion: ResumeVersion = {
        id: `ver_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        title: title.trim() || `Resume Version ${versions.length + 1}`,
        targetRole: targetRole.trim() || "General",
        createdAt: Date.now(),
        lastModified: Date.now(),
        templateId: currentTemplateId,
        themeId: currentThemeId,
        resumeData: copyFromCurrent
          ? JSON.parse(JSON.stringify(currentResumeData))
          : {
              personalInfo: { ...currentResumeData.personalInfo },
              summary: "",
              experience: [],
              education: [],
              skills: { technical: [], soft: [], tools: [], languages: [], frameworks: [] },
              projects: [],
              certifications: [],
              achievements: [],
            },
      };

      const updated = [newVersion, ...versions];
      persistVersions(updated, newVersion.id);

      if (onSwitchVersion) {
        onSwitchVersion(newVersion);
      }

      return newVersion;
    },
    [versions, currentResumeData, currentTemplateId, currentThemeId, persistVersions, onSwitchVersion]
  );

  // Duplicate version
  const duplicateVersion = useCallback(
    (versionId: string) => {
      const source = versions.find((v) => v.id === versionId);
      if (!source) return null;

      const duplicated: ResumeVersion = {
        id: `ver_${Date.now()}_copy`,
        title: `${source.title} (Copy)`,
        targetRole: source.targetRole,
        createdAt: Date.now(),
        lastModified: Date.now(),
        templateId: source.templateId,
        themeId: source.themeId,
        resumeData: JSON.parse(JSON.stringify(source.resumeData)),
      };

      const updated = [duplicated, ...versions];
      persistVersions(updated, duplicated.id);

      if (onSwitchVersion) {
        onSwitchVersion(duplicated);
      }

      return duplicated;
    },
    [versions, persistVersions, onSwitchVersion]
  );

  // Rename version
  const renameVersion = useCallback(
    (versionId: string, newTitle: string, newRole?: string) => {
      const updated = versions.map((v) => {
        if (v.id === versionId) {
          return {
            ...v,
            title: newTitle.trim() || v.title,
            targetRole: newRole !== undefined ? newRole.trim() : v.targetRole,
            lastModified: Date.now(),
          };
        }
        return v;
      });
      persistVersions(updated);
    },
    [versions, persistVersions]
  );

  // Delete version (prevent deleting the last remaining version)
  const deleteVersion = useCallback(
    (versionId: string) => {
      if (versions.length <= 1) {
        return false; // Cannot delete the only version
      }

      const updated = versions.filter((v) => v.id !== versionId);
      let nextActiveId = activeVersionId;
      if (activeVersionId === versionId) {
        nextActiveId = updated[0].id;
        if (onSwitchVersion) {
          onSwitchVersion(updated[0]);
        }
      }

      persistVersions(updated, nextActiveId || undefined);
      return true;
    },
    [versions, activeVersionId, persistVersions, onSwitchVersion]
  );

  const activeVersion = versions.find((v) => v.id === activeVersionId) || versions[0] || null;

  return {
    versions,
    activeVersion,
    activeVersionId,
    isLoaded,
    createVersion,
    duplicateVersion,
    renameVersion,
    deleteVersion,
    switchVersion,
    saveActiveVersion,
  };
}
