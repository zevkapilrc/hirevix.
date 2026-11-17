"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  LayoutDashboard,
  Key,
  ShieldCheck,
  FileText,
  PenLine,
  Eye,
  Briefcase,
  ListChecks,
} from "lucide-react";

export type TabId =
  | "overview"
  | "keywords"
  | "ats-check"
  | "sections"
  | "bullets"
  | "recruiter-view"
  | "job-match"
  | "fix-plan";

interface TabNavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  issueCounts: Record<TabId, number>;
}

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard size={15} /> },
  { id: "keywords", label: "Keywords", icon: <Key size={15} /> },
  { id: "ats-check", label: "ATS Check", icon: <ShieldCheck size={15} /> },
  { id: "sections", label: "Sections", icon: <FileText size={15} /> },
  { id: "bullets", label: "Bullets", icon: <PenLine size={15} /> },
  { id: "recruiter-view", label: "Recruiter View", icon: <Eye size={15} /> },
  { id: "job-match", label: "Job Match", icon: <Briefcase size={15} /> },
  { id: "fix-plan", label: "Fix Plan", icon: <ListChecks size={15} /> },
];

export function TabNavigation({ activeTab, onTabChange, issueCounts }: TabNavigationProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: [1], rootMargin: "-57px 0px 0px 0px" }
    );
    const el = tabsRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  // Scroll active tab into view on mobile
  useEffect(() => {
    const activeEl = document.getElementById(`tab-${activeTab}`);
    activeEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeTab]);

  return (
    <div ref={tabsRef}>
      <nav
        className={`sticky top-[56px] z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 transition-shadow ${
          isSticky ? "shadow-sm" : ""
        }`}
        role="tablist"
        aria-label="Analysis sections"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-0.5 overflow-x-auto scrollbar-hide -mb-px">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const issues = issueCounts[tab.id] || 0;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${tab.id}`}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-1.5 px-3.5 py-3 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border-0 bg-transparent shrink-0 ${
                    isActive
                      ? "text-[#6941F5] border-b-2 border-[#6941F5]"
                      : "text-[#6B6585] hover:text-navy-900 border-b-2 border-transparent"
                  }`}
                  style={isActive ? { borderBottomWidth: "2px", borderBottomColor: "#6941F5" } : {}}
                >
                  <span className={isActive ? "text-[#6941F5]" : "text-[#6B6585]"}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  {issues > 0 && (
                    <span
                      className={`ml-0.5 w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center font-mono ${
                        isActive
                          ? "bg-[#6941F5] text-white"
                          : "bg-[#FAF8FF] text-[#6B6585] border border-slate-200"
                      }`}
                    >
                      {issues}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
