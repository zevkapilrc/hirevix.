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
    <header className="w-full bg-white dark:bg-[#141416] border-b border-[#E5E7EB] dark:border-neutral-800 sticky top-0 z-30 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Header Row */}
        <div className="py-3.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Title + Target Role or Breadcrumb */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            {isDeepMode ? (
              <div className="flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] min-w-0">
                <button
                  onClick={() => onSelectView("overview")}
                  className="hidden xs:flex items-center gap-1 text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer shrink-0"
                >
                  <ArrowLeft size={13} />
                  <span>Interview</span>
                </button>
                <ChevronRight size={12} className="hidden xs:inline text-[#9CA3AF] dark:text-neutral-600 shrink-0" />
                <button
                  onClick={() => onSelectView("practice")}
                  className="hidden sm:inline text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer shrink-0"
                >
                  Practice
                </button>
                <ChevronRight size={12} className="hidden sm:inline text-[#9CA3AF] dark:text-neutral-600 shrink-0" />
                <span className="font-medium text-[#111827] dark:text-white truncate">
                  {getDeepModeLabel(activeView)}
                </span>
              </div>
            ) : (
              <div className="flex items-baseline gap-3">
                <button
                  onClick={() => onSelectView("overview")}
                  className="text-lg font-semibold tracking-tight text-[#111827] dark:text-white hover:text-[#6941F5] dark:hover:text-[#E7E3F5] transition-colors border-none bg-transparent p-0 cursor-pointer"
                >
                  Interview
                </button>
                <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-[#6B7280] dark:text-neutral-400">
                  <span>·</span>
                  <span>Target role:</span>
                  <span className="font-medium text-[#111827] dark:text-neutral-200">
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
                className="px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-medium text-[#4B5563] dark:text-neutral-300 hover:text-[#111827] dark:hover:text-white bg-[#F4F6F9] dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-750 border border-[#E5E7EB] dark:border-neutral-700 transition-colors cursor-pointer shrink-0"
              >
                <span className="hidden sm:inline">Exit to overview</span>
                <span className="sm:hidden">Exit</span>
              </button>
            ) : (
              <div
                onClick={() => onSelectView("overview")}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#FAF9F7] dark:bg-neutral-850 border border-[#E5E2DC] dark:border-neutral-750 cursor-pointer hover:border-[#6941F5]/30 transition-colors"
              >
                <div className="text-right">
                  <div className="text-[10px] text-[#6B7280] dark:text-neutral-400 font-medium">
                    Readiness
                  </div>
                  <div className="text-[13px] font-semibold text-[#111827] dark:text-white leading-none">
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
          <nav className="flex items-center gap-1 border-t border-[#E5E7EB]/70 dark:border-neutral-800/70 pt-1 pb-1.5 -mb-px overflow-x-auto scrollbar-none">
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
                      ? "text-[#17143F] dark:text-[#E7E3F5] bg-[#EEE9E0] dark:bg-[#6941F5]/30"
                      : "text-[#6B7280] dark:text-neutral-400 hover:text-[#111827] dark:hover:text-white bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800"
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
