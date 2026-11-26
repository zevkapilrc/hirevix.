"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { ReadinessMetricStrip } from "./components/ReadinessMetricStrip";
import { NextBestPracticeCard } from "./components/NextBestPracticeCard";
import { PracticeSelector, PracticeType, PracticeMode } from "./components/PracticeSelector";
import { AreasToStrengthenList } from "./components/AreasToStrengthenList";
import { RecentPracticeList } from "./components/RecentPracticeList";
import { AICoachSubtlePrompt } from "./components/AICoachSubtlePrompt";
import { MockSetupModal } from "./components/MockSetupModal";
import { InterviewViewId } from "./InterviewNavHeader";

interface Props {
  onSelectView: (view: InterviewViewId) => void;
  targetRole: string;
  candidateName?: string;
  readinessScore?: number;
  onOpenAICoach?: (prompt?: string) => void;
}

export function InterviewOverview({
  onSelectView,
  targetRole = "Machine Learning / AI Engineer",
  candidateName = "Candidate",
  readinessScore = 45,
  onOpenAICoach,
}: Props) {
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);
  const [mockModalType, setMockModalType] = useState("Technical");

  // Handler when user initiates practice from PracticeSelector
  const handleStartPractice = (type: PracticeType, mode: PracticeMode) => {
    if (mode === "mock") {
      setMockModalType(
        type === "system_design"
          ? "System Design"
          : type === "behavioral"
          ? "Behavioral"
          : type === "hr"
          ? "HR & Culture"
          : "Technical"
      );
      setIsMockModalOpen(true);
      return;
    }

    if (mode === "live") {
      onSelectView("live");
      return;
    }

    // Direct routing based on practice type
    switch (type) {
      case "system_design":
        onSelectView("system_design");
        break;
      case "behavioral":
        onSelectView("behavioral");
        break;
      case "hr":
        onSelectView("hr");
        break;
      case "resume":
        onSelectView("resume");
        break;
      case "job":
        onSelectView("job");
        break;
      case "technical":
      default:
        onSelectView("technical");
        break;
    }
  };

  // Handler for Next Best Practice CTA
  const handleNextBestPractice = () => {
    onSelectView("system_design");
  };

  return (
    <div className="w-full flex flex-col gap-6 sm:gap-8 text-[#111827] dark:text-white max-w-5xl mx-auto">
      {/* ── 1. CLEAN PAGE INTRODUCTION (NO HUGE BORDERED HERO) ───── */}
      <div className="flex flex-col gap-1.5 pt-1">
        <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-[#111827] dark:text-white leading-tight m-0">
          Prepare for your next interview.
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280] dark:text-neutral-400 font-normal m-0">
          Practice the areas that matter most for{" "}
          <span className="text-[#111827] dark:text-white font-medium">{targetRole}</span>.
        </p>
      </div>

      {/* ── 2. SINGLE AUTHORITATIVE READINESS SCORE & METRIC STRIP ── */}
      <ReadinessMetricStrip
        score={readinessScore}
        monthlyDelta={6}
        breakdown={{
          technical: 84,
          behavioral: 72,
          systemDesign: 68,
          communication: 81,
        }}
      />

      {/* ── 3. THE MAIN FEATURE: NEXT BEST PRACTICE (DOMINANT FOCUS) ─ */}
      <NextBestPracticeCard
        topic="System design"
        headline="Your biggest opportunity is system design. Focus on distributed systems, caching patterns, and database scaling."
        focusAreas={["Distributed systems", "Caching patterns", "Database scaling"]}
        projectedPoints={8}
        onPractice={handleNextBestPractice}
      />

      {/* ── 4. PROGRESSIVE DISCLOSURE PRACTICE SELECTOR ───────────── */}
      <PracticeSelector
        targetRole={targetRole}
        hasResume={true}
        hasJobTarget={true}
        onStartPractice={handleStartPractice}
        onBrowseQuestions={(type) => onSelectView("questions")}
      />

      {/* ── 5. TWO-COLUMN CALM INFO GRID: WEAK AREAS & RECENT SESSIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <AreasToStrengthenList
          onSelectArea={(area) => {
            if (area.id === "system_design") onSelectView("system_design");
            else if (area.id === "behavioral") onSelectView("behavioral");
            else onSelectView("technical");
          }}
        />

        <RecentPracticeList
          onViewFeedback={(id) => onSelectView("report")}
          onViewAllHistory={() => onSelectView("history")}
        />
      </div>

      {/* ── 6. SUBTLE HYREVIX AI COACH ENTRY ──────────────────────── */}
      <AICoachSubtlePrompt
        targetRole={targetRole}
        insightText="Based on your recent practice, system design is your biggest opportunity."
        onAskAI={(prompt) => {
          if (onOpenAICoach) onOpenAICoach(prompt);
          else onSelectView("coach");
        }}
      />

      {/* ── MOCK INTERVIEW CONFIGURATION MODAL ─────────────────────── */}
      <MockSetupModal
        isOpen={isMockModalOpen}
        onClose={() => setIsMockModalOpen(false)}
        targetRole={targetRole}
        initialType={mockModalType}
        onStart={(config) => {
          setIsMockModalOpen(false);
          // Route to mock interview suite
          onSelectView("mock");
        }}
      />
    </div>
  );
}
