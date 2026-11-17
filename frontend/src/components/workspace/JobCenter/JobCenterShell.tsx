"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Search, Bookmark, Kanban, BarChart3, Mic
} from "lucide-react";
import { JobDiscovery } from "./JobDiscovery";
import { ApplicationTracker } from "./ApplicationTracker";
import { JobAnalytics } from "./JobAnalytics";
import { InterviewArenaShell } from "../InterviewArena/InterviewArenaShell";

const TABS = [
  { id: "discover",       label: "AI Discover",    icon: Search,    desc: "AI-ranked jobs" },
  { id: "saved",          label: "Saved",           icon: Bookmark,  desc: "Bookmarked jobs" },
  { id: "tracker",        label: "Applications",    icon: Kanban,    desc: "Kanban pipeline" },
  { id: "interview-prep", label: "Interview Prep",  icon: Mic,       desc: "Mock interviews" },
  { id: "analytics",      label: "Analytics",       icon: BarChart3, desc: "Funnel metrics" },
];

export function JobCenterShell() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div
        className="px-8 pt-8 pb-0"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <Briefcase size={12} className="text-white" />
              </div>
              <span
                className="text-[9px] font-mono font-black uppercase tracking-[0.2em]"
                style={{ color: "#818CF8" }}
              >
                Job Center · AI OS
              </span>
            </div>
            <h1 className="font-black text-3xl leading-none tracking-tight" style={{ color: "var(--text)" }}>
              Job Center
            </h1>
            <p className="text-[12px] mt-1.5 font-medium" style={{ color: "var(--text-muted)" }}>
              AI-ranked opportunities · personalized to your Career Intelligence
            </p>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`job-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-[12px] font-semibold rounded-t-xl transition-all cursor-pointer border-none outline-none shrink-0 ${
                  isActive
                    ? "text-white"
                    : "hover:opacity-70"
                }`}
                style={{
                  background: isActive ? "var(--bg)" : "transparent",
                  color: isActive ? "var(--text)" : "var(--text-muted)",
                }}
              >
                <Icon size={13} />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="jobTabIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto min-h-0" style={{ background: "var(--bg)" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === "discover"       && <JobDiscovery />}
            {activeTab === "saved"          && <SavedJobs />}
            {activeTab === "tracker"        && <ApplicationTracker />}
            {activeTab === "interview-prep" && <InterviewArenaShell />}
            {activeTab === "analytics"      && <JobAnalytics />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SavedJobs() {
  return (
    <div className="p-8 flex items-center justify-center h-64">
      <div className="text-center">
        <Bookmark size={32} className="mx-auto mb-3" style={{ color: "var(--text-faint)", opacity: 0.4 }} />
        <p className="font-semibold" style={{ color: "var(--text-muted)" }}>No saved jobs yet</p>
        <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>
          Save jobs from AI Discover to see them here
        </p>
      </div>
    </div>
  );
}

export default JobCenterShell;
