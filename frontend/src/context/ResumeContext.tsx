"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

export interface ResumeData {
  raw?: string;
  fileName?: string;
  fileType?: string;
  parsedAt?: string;
  personalInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    title?: string;
  };
  summary?: string;
  experience?: Array<{
    company: string;
    role: string;
    duration: string;
    location?: string;
    bullets: string[];
  }>;
  education?: Array<{
    institution: string;
    degree: string;
    year: string;
    gpa?: string;
  }>;
  skills?: {
    technical?: string[];
    soft?: string[];
    languages?: string[];
    tools?: string[];
    frameworks?: string[];
  };
  projects?: Array<{
    name: string;
    description: string;
    technologies: string[];
    url?: string;
  }>;
  certifications?: Array<{
    name: string;
    issuer: string;
    year?: string;
  }>;
  achievements?: string[];
  publications?: string[];
  internships?: Array<{
    company: string;
    role: string;
    duration: string;
    bullets?: string[];
  }>;
  languages?: string[];
  scores?: {
    ats?: number;
    resume?: number;
    careerReadiness?: number;
    profileCompletion?: number;
    recruiter?: number;
    aiConfidence?: number;
  };
  aiInsights?: {
    summary?: string;
    strengths?: string[];
    weaknesses?: string[];
    opportunities?: string[];
    careerPotential?: string;
    suggestions?: string[];
  };
  // Career Intelligence Object Extensions
  skillDNA?: {
    problemSolving: number;
    leadership: number;
    innovation: number;
    communication: number;
    criticalThinking: number;
    learningAbility: number;
    teamwork: number;
    execution: number;
    ownership: number;
  };
  companyReadiness?: Array<{
    name: string;
    readiness: number;
    missingSkills: string[];
    salaryEstimate: string;
    actionPlan: string;
  }>;
  careerTimeline?: Array<{
    title: string;
    timeFrame: string;
    probability: number;
    description: string;
    actions: string[];
    alternativePath?: string;
  }>;
  salaryIntelligence?: {
    current: number;
    expected: number;
    market: number;
    remote: number;
    regionalMap: Array<{ city: string; avg: number }>;
    skillImpact: Array<{ skill: string; boost: number }>;
  };
  recruiterSim?: {
    shortlistProbability: number;
    feedback: string;
    strongAreas: string[];
    concerns: string[];
  };
  learningRoadmap?: Array<{
    week: number;
    title: string;
    description: string;
    type: "learn" | "project" | "assessment" | "cert" | "portfolio" | "ready";
    locked: boolean;
    duration: string;
    xp: number;
  }>;
}

interface ResumeContextType {
  resumeData: ResumeData | null;
  setResumeData: (data: ResumeData) => void;
  versions: Array<{ fileName: string; parsedAt: string; data: ResumeData }>;
  addVersion: (fileName: string, data: ResumeData) => void;
  isAnalyzed: boolean;
  isAnalyzing: boolean;
  setIsAnalyzing: (v: boolean) => void;
  clearResume: () => void;
}

const ResumeContext = createContext<ResumeContextType | null>(null);

const STORAGE_KEY = "hv_resume_data";
const VERSIONS_KEY = "hv_resume_versions";

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resumeData, setResumeDataState] = useState<ResumeData | null>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
      } catch {
        return null;
      }
    }
    return null;
  });

  const [versions, setVersions] = useState<Array<{ fileName: string; parsedAt: string; data: ResumeData }>>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem(VERSIONS_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const setResumeData = useCallback((data: ResumeData) => {
    setResumeDataState(data);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }, []);

  const addVersion = useCallback((fileName: string, data: ResumeData) => {
    setVersions(prev => {
      const updated = [{ fileName, parsedAt: new Date().toISOString(), data }, ...prev].slice(0, 5);
      try {
        sessionStorage.setItem(VERSIONS_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const clearResume = useCallback(() => {
    setResumeDataState(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        versions,
        addVersion,
        isAnalyzed: !!resumeData?.scores,
        isAnalyzing,
        setIsAnalyzing,
        clearResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}
