/**
 * ResumeContext compatibility shim.
 * 
 * The old ResumeContext was deleted as part of the Resume AI rebuild.
 * This provides a backward-compatible interface so other modules
 * (Career DNA, Interview Arena, Job Center, etc.) continue to work.
 * 
 * Data now flows from the new Resume AI store (useResumeAIStore).
 */

"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// Legacy ResumeData type (kept for compatibility with existing components)
export interface ResumeData {
  name?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  summary?: string;
  experience?: string | any;
  education?: string | any;
  skills?: string | any;
  projects?: string | any;
  certifications?: string;
  achievements?: string;
  languages?: string;
  full_text?: string;
  score?: number;
  ats_score?: number;
  suggestions?: string[];
  strengths?: string[];
  weaknesses?: string[];
  skills_detected?: string[];
  missing_skills?: string[];
  role_fit?: string;
  experience_level?: string;
  career_path?: string[];
  salary_prediction?: Record<string, string>;
  interview_questions?: Record<string, string[]>;
  score_breakdown?: Record<string, number>;
  [key: string]: any;
}

interface ResumeContextValue {
  resumeData: ResumeData | null;
  resumeAnalysis: ResumeData | null;
  setResumeData: (data: ResumeData | null) => void;
  setResumeAnalysis: (data: ResumeData | null) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (v: boolean) => void;
  hasResume: boolean;
  isAnalyzed: boolean;
  versions: any[];
  addVersion: (...args: any[]) => void;
  clearResume: () => void;
  analysisHistory: any[];
  deleteHistoryItem: (analyzedAt: string | number) => void;
  clearAnalysis: () => void;
  clearHistory: () => void;
  skillGaps: any[];
}

const ResumeContext = createContext<ResumeContextValue>({
  resumeData: null,
  resumeAnalysis: null,
  setResumeData: () => {},
  setResumeAnalysis: () => {},
  isAnalyzing: false,
  setIsAnalyzing: () => {},
  hasResume: false,
  isAnalyzed: false,
  versions: [],
  addVersion: () => {},
  clearResume: () => {},
  analysisHistory: [],
  deleteHistoryItem: () => {},
  clearAnalysis: () => {},
  clearHistory: () => {},
  skillGaps: [],
});

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [versions, setVersions] = useState<any[]>([]);
  const [analysisHistory, setAnalysisHistory] = useState<any[]>([]);
  const [skillGaps, setSkillGaps] = useState<any[]>([]);

  const deleteHistoryItem = (analyzedAt: string | number) => {
    setAnalysisHistory((prev) => prev.filter((item) => item.analyzedAt !== analyzedAt));
  };

  const clearAnalysis = () => {
    setResumeData(null);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("hirevix_analysis_latest");
      } catch (e) {}
    }
  };

  const clearResume = () => {
    setResumeData(null);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("hirevix_analysis_latest");
        localStorage.removeItem("hirevix_unified_career_profile");
      } catch (e) {}
    }
  };

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        // Purge legacy unisolated key to prevent cross-session / cross-user data leakage
        localStorage.removeItem("hirevix_analysis_latest");

        const storedHistory = localStorage.getItem("hirevix_analysis_history");
        if (storedHistory) {
          setAnalysisHistory(JSON.parse(storedHistory));
        }
      } catch (e) {
        console.error("ResumeContext sync error", e);
      }
    }
  }, []);

  const clearHistory = () => {
    setAnalysisHistory([]);
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        resumeAnalysis: resumeData,
        setResumeData,
        setResumeAnalysis: setResumeData,
        isAnalyzing,
        setIsAnalyzing,
        hasResume: !!resumeData,
        isAnalyzed: !!resumeData,
        versions,
        addVersion: (...args: any[]) => setVersions((prev) => [...prev, args[0]]),
        clearResume,
        analysisHistory,
        deleteHistoryItem,
        clearAnalysis,
        clearHistory,
        skillGaps,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  return useContext(ResumeContext);
}

export default ResumeContext;
