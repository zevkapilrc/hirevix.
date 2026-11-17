"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerEvents } from "@/src/hooks/useCareerEvents";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";

import { InterviewNavHeader, InterviewViewId } from "./InterviewNavHeader";
import { InterviewOverview } from "./InterviewOverview";
import { PracticeWorkspace } from "./PracticeWorkspace";
import { LiveAIInterviewer } from "./LiveAIInterviewer";
import { MockInterviewSuite } from "./MockInterviewSuite";
import { InterviewQuizCenter } from "./InterviewQuizCenter";
import { QuestionBankExplorer } from "./QuestionBankExplorer";
import { ResumeInterviewAuditor } from "./ResumeInterviewAuditor";
import { JobInterviewArena } from "./JobInterviewArena";
import { TechnicalInterviewArena } from "./TechnicalInterviewArena";
import { BehavioralHRArena } from "./BehavioralHRArena";
import { CodingInterviewArena } from "./CodingInterviewArena";
import { SystemDesignArena } from "./SystemDesignArena";
import { InterviewAnalyticsView } from "./InterviewAnalyticsView";
import { InterviewHistoryView } from "./InterviewHistoryView";
import { AICoachDrawer } from "./AICoachDrawer";
import { InterviewFullReportView } from "./InterviewFullReportView";

interface Props {
  initialView?: InterviewViewId;
}

export function InterviewArenaShell({ initialView }: Props) {
  const searchParams = useSearchParams();
  const modeParam = searchParams?.get("mode") as InterviewViewId | null;
  const jobIdParam = searchParams?.get("jobId");
  const jobRoleParam = searchParams?.get("role");
  const jobCompanyParam = searchParams?.get("company");

  const { profile } = useCareerProfileStore();
  const { onInterviewCompleted } = useCareerEvents();

  // Active view state
  const [activeView, setActiveView] = useState<InterviewViewId>(
    initialView || (jobIdParam ? "job" : modeParam || "overview")
  );

  const candidateName = profile?.personalInfo?.name || "Candidate";
  const targetRole = jobRoleParam || profile?.targetRoles?.[0] || "Machine Learning / AI Engineer";
  const companyName = jobCompanyParam || "Top Tech Employer";
  const readinessScore = profile?.interviewPrep?.readinessScore || 45;

  return (
    <div className="min-h-screen bg-[#FCFCFD] dark:bg-[#0F0F11] text-[#111827] dark:text-neutral-100 flex flex-col transition-colors selection:bg-[#EEE9E0] selection:text-[#6941F5]">
      <GlobalNavbar />
      {/* Refined Minimal Top Header with 4 Tabs & Breadcrumbs */}
      <InterviewNavHeader
        activeView={activeView}
        onSelectView={setActiveView}
        targetRole={targetRole}
        readinessScore={readinessScore}
      />

      {/* Main Content Workspace */}
      <main id="main-content" className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {/* ── 1. PRIMARY PREPARATION OVERVIEW ──────────────── */}
            {(activeView === "overview" || activeView === "command_center") && (
              <InterviewOverview
                onSelectView={setActiveView}
                targetRole={targetRole}
                candidateName={candidateName}
                readinessScore={readinessScore}
                onOpenAICoach={(prompt) => setActiveView("coach")}
              />
            )}

            {/* ── 2. DEDICATED PRACTICE WORKSPACE ──────────────── */}
            {activeView === "practice" && (
              <PracticeWorkspace
                targetRole={targetRole}
                candidateName={candidateName}
                onLaunchArena={setActiveView}
              />
            )}

            {/* ── 3. SEARCHABLE QUESTION BANK ───────────────────── */}
            {activeView === "questions" && (
              <QuestionBankExplorer
                targetRole={targetRole}
                onPracticeQuestion={(q) => {
                  if (q.questionType === "Behavioral") {
                    setActiveView("behavioral");
                  } else if (q.questionType === "System Design") {
                    setActiveView("system_design");
                  } else {
                    setActiveView("technical");
                  }
                }}
              />
            )}

            {/* ── 4. INTERVIEW HISTORY & TRAJECTORY ─────────────── */}
            {activeView === "history" && (
              <InterviewHistoryView
                onRetryWeak={(weakTopics) => setActiveView("technical")}
                onLaunchMode={(m) => setActiveView("live")}
              />
            )}

            {/* ── DEEP SPECIALIZED PRACTICE & SIMULATION MODES ──── */}
            {activeView === "live" && (
              <LiveAIInterviewer
                targetRole={targetRole}
                candidateName={candidateName}
                onFinish={(report) => {
                  onInterviewCompleted("live", report?.overallScore || 80, report?.missingConcepts || []);
                  setActiveView("report");
                }}
                onExit={() => setActiveView("overview")}
              />
            )}

            {activeView === "mock" && (
              <MockInterviewSuite
                targetRole={targetRole}
                candidateName={candidateName}
                onFinish={() => setActiveView("history")}
              />
            )}

            {activeView === "quiz" && (
              <InterviewQuizCenter
                targetRole={targetRole}
                onSelectPractice={(cat) => setActiveView("technical")}
              />
            )}

            {activeView === "resume" && (
              <ResumeInterviewAuditor />
            )}

            {activeView === "job" && (
              <JobInterviewArena
                jobId={jobIdParam || undefined}
                targetRole={targetRole}
                companyName={companyName}
              />
            )}

            {activeView === "technical" && (
              <TechnicalInterviewArena targetRole={targetRole} />
            )}

            {activeView === "behavioral" && (
              <BehavioralHRArena initialType="behavioral" />
            )}

            {activeView === "hr" && (
              <BehavioralHRArena initialType="hr" />
            )}

            {activeView === "coding" && (
              <CodingInterviewArena targetRole={targetRole} />
            )}

            {activeView === "system_design" && (
              <SystemDesignArena />
            )}

            {activeView === "analytics" && (
              <InterviewAnalyticsView
                targetRole={targetRole}
                onPracticeWeakSkill={(skill) => setActiveView("technical")}
              />
            )}

            {activeView === "report" && (
              <InterviewFullReportView
                onBackToOverview={() => setActiveView("overview")}
                onRetryWeak={(topics) => setActiveView("technical")}
              />
            )}

            {activeView === "coach" && (
              <AICoachDrawer
                targetRole={targetRole}
                onLaunchPractice={(mode) => {
                  if (mode === "technical") setActiveView("technical");
                  else if (mode === "behavioral") setActiveView("behavioral");
                  else if (mode === "job") setActiveView("job");
                  else setActiveView("live");
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <GlobalFooter />
    </div>
  );
}

export default InterviewArenaShell;
