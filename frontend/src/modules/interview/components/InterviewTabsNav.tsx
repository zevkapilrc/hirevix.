"use client";

import React from "react";
import {
  Compass,
  Calendar,
  Code2,
  Cpu,
  Layers,
  MessageSquare,
  Video,
  Database,
  Building2,
  BookOpen,
  History,
} from "lucide-react";
import { InterviewTab } from "../types";

interface InterviewTabsNavProps {
  activeTab: InterviewTab;
  onSelectTab: (tab: InterviewTab) => void;
  questionsCount?: number;
  dsaCount?: number;
  resourcesCount?: number;
}

export const InterviewTabsNav: React.FC<InterviewTabsNavProps> = ({
  activeTab,
  onSelectTab,
  questionsCount = 6,
  dsaCount = 20,
  resourcesCount = 6,
}) => {
  const tabs: Array<{
    id: InterviewTab;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
  }> = [
    { id: "overview", label: "Overview", icon: <Compass size={14} /> },
    { id: "plan", label: "21-Day Roadmap", icon: <Calendar size={14} /> },
    { id: "coding", label: "Coding & DSA", icon: <Code2 size={14} />, badge: dsaCount },
    { id: "technical", label: "Technical & AI Eng", icon: <Cpu size={14} /> },
    { id: "system_design", label: "System Design", icon: <Layers size={14} /> },
    { id: "behavioral", label: "Behavioral & STAR", icon: <MessageSquare size={14} /> },
    { id: "mock", label: "Mock Interview", icon: <Video size={14} />, badge: "AI Live" },
    { id: "questions", label: "Question Bank", icon: <Database size={14} />, badge: questionsCount },
    { id: "company", label: "Company Prep", icon: <Building2 size={14} /> },
    { id: "resources", label: "Free Resources", icon: <BookOpen size={14} />, badge: resourcesCount },
    { id: "history", label: "History", icon: <History size={14} /> },
  ];

  return (
    <nav className="bg-[#FFFFFF] rounded-full border border-[#E8DFF0] p-1.5 shadow-sm overflow-x-auto scrollbar-none">
      <div className="flex items-center gap-1 min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
                isActive
                  ? "bg-[#5F4A8B] text-white shadow-sm font-bold"
                  : "text-[#51607A] hover:text-[#5F4A8B] hover:bg-[#E8DFF0]"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#E8DFF0] text-[#5F4A8B]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
