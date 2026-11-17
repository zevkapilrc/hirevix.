"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  FileSearch,
  Target,
  Languages,
  Check,
  X,
  ShieldCheck,
  Info,
} from "lucide-react";

interface AiTabItem {
  id: string;
  title: string;
  tagline: string;
  icon: React.ElementType;
  demoType: string;
  initialBullet: string;
  suggestedBullet: string;
  evidenceSource: string;
  metricGain: string;
}

const AI_TABS: AiTabItem[] = [
  {
    id: "content-gen",
    title: "Content Generation",
    tagline: "Transforms passive task duties into Google XYZ impact achievements.",
    icon: Sparkles,
    demoType: "XYZ Bullet Synthesizer",
    initialBullet: "• Responsible for fixing bugs in the payment checkout workflow.",
    suggestedBullet: "• Architected idempotent retry pipeline across Stripe & UPI, reducing transaction dropoff by 38% under high load.",
    evidenceSource: "Verified from input: 'Stripe webhook retry & idempotency key commit history'",
    metricGain: "+38% checkout reliability",
  },
  {
    id: "resume-parsing",
    title: "Resume Parsing",
    tagline: "8-stage optical extraction with zero dropped sections or garbled tables.",
    icon: FileSearch,
    demoType: "OCR Glyph Extractor",
    initialBullet: "• [Two-column table format with phone number trapped in document header]",
    suggestedBullet: "• Single-column linear semantic hierarchy extracted with 100% fidelity on Workday & Taleo.",
    evidenceSource: "Verified from document layout analysis: 'Zero unindexed contact tokens'",
    metricGain: "100% OCR fidelity",
  },
  {
    id: "skills-finder",
    title: "Skills Finder",
    tagline: "Identifies hard technical competencies required by target requisitions.",
    icon: Target,
    demoType: "Requisition Competency Extractor",
    initialBullet: "• Basic skills list missing distributed systems and cloud caching terminology.",
    suggestedBullet: "• Contextually mapped: Kafka partition management, Redis cluster invalidation, and PostgreSQL B-tree indexing.",
    evidenceSource: "Verified against requisition: 'Senior Backend Engineer required qualifications'",
    metricGain: "14 matched keywords",
  },
  {
    id: "translate",
    title: "Domain Translate",
    tagline: "Translates transferable accomplishments when switching disciplines.",
    icon: Languages,
    demoType: "Transferable Accomplishment Mapping",
    initialBullet: "• QA Engineer writing test automation scripts and filing bug tickets.",
    suggestedBullet: "• Engineered automated CI/CD integration testing framework in TypeScript, boosting deployment velocity by 45%.",
    evidenceSource: "Verified from QA work history: 'End-to-end Playwright test suite ownership'",
    metricGain: "+45% deployment speed",
  },
];

export function AiAssistantTabsSection() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bulletStatus, setBulletStatus] = useState<"pending" | "accepted" | "rejected">("pending");
  const [showEvidence, setShowEvidence] = useState(false);

  const activeTab = AI_TABS[activeTabIdx];

  // Auto-advance progress bar every 6s (6000ms)
  useEffect(() => {
    if (isPaused) return;

    const intervalMs = 60;
    const step = (intervalMs / 6000) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveTabIdx((current) => (current + 1) % AI_TABS.length);
          setBulletStatus("pending");
          return 0;
        }
        return prev + step;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isPaused, activeTabIdx]);

  const handleSelectTab = (idx: number) => {
    setActiveTabIdx(idx);
    setProgress(0);
    setBulletStatus("pending");
  };

  return (
    <section
      id="ai-assistant"
      className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] select-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-xs font-mono font-medium text-[var(--wine-800)] mb-3.5">
            <Sparkles size={13} strokeWidth={1.5} className="text-[var(--wine-600)]" />
            <span>Evidence-Based AI Copilot</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Write a stronger resume with AI.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            Strictly grounded in your actual background. Helix Copilot never invents false credentials, inflated revenue figures, or hallucinated duties.
          </p>
        </div>

        {/* 2-Column Tabs & Live Visual Swap */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto"
        >
          {/* Left: 4 Interactive Tab Cards with Wine Progress Bar (5 Cols) */}
          <div className="lg:col-span-5 space-y-3 text-left">
            {AI_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTabIdx === idx;

              return (
                <div
                  key={tab.id}
                  onClick={() => handleSelectTab(idx)}
                  className={`p-4 sm:p-5 rounded-[20px] border transition-all cursor-pointer relative overflow-hidden ${
                    isActive
                      ? "bg-[var(--surface)] border-[var(--wine-600)] shadow-soft"
                      : "bg-[var(--surface-alt)] border-[var(--hairline)] hover:bg-[var(--surface)] hover:border-[var(--wine-200)]"
                  }`}
                >
                  {/* Wine Progress Bar for active tab */}
                  {isActive && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--wine-100)]">
                      <div
                        className="h-full bg-[var(--wine-600)] transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isActive
                          ? "bg-[var(--wine-600)] text-white"
                          : "bg-[var(--wine-50)] text-[var(--wine-700)]"
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-1)] m-0">
                        {tab.title}
                      </h3>
                      <p className="text-xs text-[var(--text-2)] leading-relaxed mt-1 m-0">
                        {tab.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Interactive Demo Visual Swap with 12px Slide (7 Cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-8 shadow-soft text-left space-y-5"
              >
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--wine-600)]" />
                    <span className="text-xs font-semibold text-[var(--text-1)]">
                      {activeTab.demoType}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2.5 py-0.5 rounded-full border border-[var(--status-success)]/20">
                    {activeTab.metricGain}
                  </span>
                </div>

                {/* Initial Input Bullet */}
                <div>
                  <div className="text-[11px] font-mono text-[var(--text-3)] uppercase tracking-wider mb-1.5">
                    Original candidate input
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs text-[var(--text-3)] line-through leading-relaxed">
                    {activeTab.initialBullet}
                  </div>
                </div>

                {/* Calibrated AI Proposal with Evidence Tag */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono text-[var(--wine-700)] uppercase tracking-wider font-semibold flex items-center gap-1">
                      <Sparkles size={11} strokeWidth={1.5} />
                      Calibrated Proposal
                    </span>

                    {/* Evidence Tooltip Hover */}
                    <div className="relative">
                      <button
                        type="button"
                        onMouseEnter={() => setShowEvidence(true)}
                        onMouseLeave={() => setShowEvidence(false)}
                        className="text-[11px] font-mono text-[var(--text-3)] hover:text-[var(--wine-600)] flex items-center gap-1 cursor-pointer border-none bg-transparent p-0"
                      >
                        <ShieldCheck size={12} strokeWidth={1.5} className="text-[var(--status-success)]" />
                        <span>Evidence source</span>
                        <Info size={10} />
                      </button>

                      {showEvidence && (
                        <div className="absolute right-0 bottom-full mb-2 w-72 p-3 rounded-xl bg-[var(--wine-950)] text-white text-[11px] font-mono shadow-modal z-30 leading-snug">
                          {activeTab.evidenceSource}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--wine-50)] border border-[var(--wine-200)] text-xs text-[var(--text-1)] font-medium leading-relaxed">
                    {activeTab.suggestedBullet}
                  </div>
                </div>

                {/* Interactive Accept / Reject Controls */}
                <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBulletStatus("accepted")}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all border ${
                        bulletStatus === "accepted"
                          ? "bg-[var(--status-success)] text-white border-[var(--status-success)] shadow-soft"
                          : "bg-[var(--surface)] text-[var(--text-1)] border-[var(--hairline)] hover:bg-[var(--status-success-bg)] hover:text-[var(--status-success)]"
                      }`}
                    >
                      <Check size={13} strokeWidth={2} />
                      <span>{bulletStatus === "accepted" ? "Applied to document" : "Accept change"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBulletStatus("rejected")}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all border ${
                        bulletStatus === "rejected"
                          ? "bg-[var(--status-danger)] text-white border-[var(--status-danger)]"
                          : "bg-[var(--surface)] text-[var(--text-3)] border-[var(--hairline)] hover:bg-[var(--status-danger-bg)] hover:text-[var(--status-danger)]"
                      }`}
                    >
                      <X size={13} strokeWidth={2} />
                      <span>{bulletStatus === "rejected" ? "Dismissed" : "Reject"}</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-[var(--text-3)] font-mono">
                    Human-in-the-loop verified
                  </span>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AiAssistantTabsSection;
