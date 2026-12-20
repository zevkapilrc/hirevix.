"use client";

import React from "react";
import {
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Briefcase
} from "lucide-react";

export type InterviewTabId = "overview" | "practice" | "questions" | "history";

export type InterviewViewId =
  | "command_center"
  | "overview"
  | "practice"
  | "questions"
  | "history"
  | "live"
  | "mock"
  | "quiz"
  | "resume"
  | "job"
  | "technical"
  | "behavioral"
  | "hr"
  | "coding"
  | "system_design"
  | "analytics"
  | "coach"
  | "report";

interface Props {
  activeView: InterviewViewId;
  onSelectView: (view: InterviewViewId) => void;
  targetRole?: string;
  readinessScore?: number;
}

export function InterviewNavHeader({
  activeView,
  onSelectView,
  targetRole = "Machine Learning / AI Engineer",
  readinessScore = 45,
}: Props) {
  // Determine if active view is one of the 4 top-level tabs or a specialized deep mode
  const isDeepMode = [
    "live",
    "mock",
    "quiz",
    "resume",
    "job",
    "technical",
    "behavioral",
    "hr",
    "coding",
    "system_design",
    "analytics",
    "coach",
    "report",
  ].includes(activeView);

  const getDeepModeLabel = (id: InterviewViewId) => {
    switch (id) {
      case "live": return "AI Interview";
      case "mock": return "Mock Interview";
      case "quiz": return "Interview Quiz";
      case "resume": return "Resume Audit";
      case "job": return "Job Specific";
      case "technical": return "Technical Practice";
      case "behavioral": return "Behavioral (STAR)";
      case "hr": return "HR & Culture";
      case "coding": return "Coding Arena";
      case "system_design": return "System Design";
      case "analytics": return "Performance Analytics";
      case "coach": return "AI Coach";
      case "report": return "Evaluation Report";
      default: return "Practice Session";
    }
  };

  const TABS: Array<{ id: InterviewTabId; label: string }> = [
    { id: "overview", label: "Overview" },
    { id: "practice", label: "Practice" },
    { id: "questions", label: "Question Bank" },
    { id: "history", label: "History" },
  ];

  // Map activeView to corresponding tab
  const currentTab: InterviewTabId =
    activeView === "command_center" || activeView === "overview"
      ? "overview"
      : activeView === "questions"
      ? "questions"
      : activeView === "history"
      ? "history"
      : isDeepMode
      ? "practice"
      : "practice";

  return (
    <header className="w-full bg-[#FFFFFF] border-b border-[#E6E1EC] sticky top-0 z-30 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Header Row */}
        <div className="py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Title + Target Role or Breadcrumb */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            {isDeepMode ? (
              <div className="flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] min-w-0">
                <button
                  onClick={() => onSelectView("overview")}
                  className="hidden xs:flex items-center gap-1 text-[#7E778B] hover:text-[#28252D] transition-colors bg-transparent border-none p-0 cursor-pointer shrink-0"
                >
                  <ArrowLeft size={13} />
                  <span>Interview</span>
                </button>
                <ChevronRight size={12} className="hidden xs:inline text-[#9CA3AF] shrink-0" />
                <button
                  onClick={() => onSelectView("practice")}
                  className="hidden sm:inline text-[#7E778B] hover:text-[#28252D] transition-colors bg-transparent border-none p-0 cursor-pointer shrink-0"
                >
                  Practice
                </button>
                <ChevronRight size={12} className="hidden sm:inline text-[#9CA3AF] shrink-0" />
                <span className="font-medium text-[#28252D] truncate">
                  {getDeepModeLabel(activeView)}
                </span>
              </div>
            ) : (
              <div className="flex items-baseline gap-3">
                <button
                  onClick={() => onSelectView("overview")}
                  className="text-lg font-semibold tracking-tight text-[#28252D] hover:text-[#5F4A8B] transition-colors border-none bg-transparent p-0 cursor-pointer"
                >
                  Interview
                </button>
                <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-[#7E778B]">
                  <span>·</span>
                  <span>Target role:</span>
                  <span className="font-medium text-[#28252D]">
                    {targetRole}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Single Minimal Readiness Badge or Deep Mode Exit CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isDeepMode ? (
              <button
                onClick={() => onSelectView("overview")}
                className="px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-medium text-[#4B5563] hover:text-[#28252D] bg-[#F7F5F2] hover:bg-[#FFFFFF] border border-[#E6E1EC] transition-colors cursor-pointer shrink-0"
              >
                <span className="hidden sm:inline">Exit to overview</span>
                <span className="sm:hidden">Exit</span>
              </button>
            ) : (
              <div
                onClick={() => onSelectView("overview")}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E2DC] cursor-pointer hover:border-[#5F4A8B]/30 transition-colors"
              >
                <div className="text-right">
                  <div className="text-[10px] text-[#7E778B] font-medium">
                    Readiness
                  </div>
                  <div className="text-[13px] font-semibold text-[#28252D] leading-none">
                    {readinessScore}
                    <span className="text-[10px] text-[#9CA3AF] font-normal">/100</span>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#18794E] shrink-0" />
              </div>
            )}
          </div>
        </div>

        {/* 4-Tab Navigation Bar (Hidden when in deep focused simulation mode) */}
        {!isDeepMode && (
          <nav className="flex items-center gap-1 border-t border-[#E5E7EB]/70 pt-1 pb-1.5 -mb-px overflow-x-auto scrollbar-none">
            {TABS.map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "overview") onSelectView("overview");
                    else if (tab.id === "practice") onSelectView("practice");
                    else if (tab.id === "questions") onSelectView("questions");
                    else if (tab.id === "history") onSelectView("history");
                  }}
                  className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer border-none ${
                    isActive
                      ? "text-white bg-[#F7F5F2]"
                      : "text-[#7E778B] hover:text-[#28252D] bg-transparent hover:bg-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
