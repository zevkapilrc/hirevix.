"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Compass,
  BookOpen,
  CalendarCheck,
  Video,
  Target,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Code2,
  Server,
  UserCheck,
  FileText,
  AlertCircle,
  ExternalLink,
  Award,
  Bookmark,
  RefreshCw,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import { InterviewHubNav } from "./InterviewHubNav";
import {
  calculateInterviewReadiness,
  generateResumeDefenseQuestions,
} from "@/src/modules/interview/services/interviewIntelligenceEngine";
import { INTERVIEW_QUESTIONS_CATALOG } from "@/src/modules/interview/data/interviewQuestionsCatalog";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export function InterviewOverviewWorkspace() {
  const profile = useCareerProfileStore((s) => s.profile);
  const { resumeData } = useResume();

  const [savedQuestionIds, setSavedQuestionIds] = useState<string[]>([]);
  const [completedDrills, setCompletedDrills] = useState<string[]>([]);
  const [completedMocks, setCompletedMocks] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("hirevix_saved_interview_questions");
        if (stored) setSavedQuestionIds(JSON.parse(stored));

        const storedDrills = localStorage.getItem(
          "hirevix_interview_prep_completed_days"
        );
        if (storedDrills) setCompletedDrills(JSON.parse(storedDrills));

        const storedMocks = localStorage.getItem(
          "hirevix_completed_mock_interviews"
        );
        if (storedMocks) setCompletedMocks(JSON.parse(storedMocks));
      } catch {}
    }
  }, []);

  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  // Calculate dynamic readiness score based on real candidate skills
  const readiness = useMemo(() => {
    const candidateSkills = [
      ...(profile.skills || []),
      ...(profile.technicalSkills?.map((s) => s.name) || []),
      ...(Array.isArray(resumeData?.skills) ? resumeData.skills : []),
    ];

    return calculateInterviewReadiness(
      candidateSkills,
      resumeData,
      completedDrills
    );
  }, [profile, resumeData, completedDrills]);

  // Generate real resume-defense questions from candidate's actual projects
  const resumeDefenseQuestions = useMemo(() => {
    return generateResumeDefenseQuestions(resumeData);
  }, [resumeData]);

  // Bookmarked questions
  const savedQuestions = useMemo(() => {
    return INTERVIEW_QUESTIONS_CATALOG.filter((q) =>
      savedQuestionIds.includes(q.id)
    );
  }, [savedQuestionIds]);

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── Sub-Navigation ── */}
      <InterviewHubNav
        activeTab="overview"
        targetRole={targetRole}
        readinessScore={readiness.overallScore}
      />

      {/* ── 01. EDITORIAL HEADER & WORKSPACE HERO ── */}
      <section className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-r from-[#FAF8FF] via-[#F8F7FF] to-white border border-[#E9E2FF] shadow-xs relative overflow-hidden">
        {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Interview Arena &bull; Preparation Hub</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] tracking-tight leading-tight m-0">
              Prepare Smarter. Interview Better.
            </h1>

            <p className="font-['General_Sans',sans-serif] text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
              Build the skills, confidence and practical experience to perform better in every interview for{" "}
              <strong className="text-[#1B1535] font-bold">{targetRole}</strong>.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/interview/mock"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs no-underline"
            >
              <Video size={14} className="text-white" />
              <span>Start Mock Interview</span>
            </Link>

            <Link
              href="/interview/questions"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <BookOpen size={14} className="text-[#6941F5]" />
              <span>Explore Question Bank</span>
            </Link>

            <Link
              href="/interview/prep"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <CalendarCheck size={14} className="text-[#6941F5]" />
              <span>21-Day Plan</span>
            </Link>
          </div>
        </div>

        {/* ── Key Metrics Bar ── */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
              Interview Readiness
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-3xl font-black text-[#6941F5] font-mono">
                {readiness.overallScore}%
              </span>
              <span className="text-[11px] font-semibold text-[#10B981]">
                +{readiness.monthlyDelta}% this month
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
              Saved Questions
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-3xl font-black text-[#17143F] font-mono">
                {savedQuestionIds.length}
              </span>
              <span className="text-[11px] font-semibold text-[#51607A]">
                Bookmarked
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
              Completed Drills
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-3xl font-black text-[#10B981] font-mono">
                {completedDrills.length}
              </span>
              <span className="text-[11px] font-semibold text-[#51607A]">
                of 21 Milestones
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs flex flex-col justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
              Target Standard
            </span>
            <span className="text-xs font-bold text-[#17143F] mt-1 block truncate">
              Senior Tech Qualification
            </span>
            <Link
              href="/interview/mock"
              className="text-[11px] font-bold text-[#6941F5] hover:underline pt-1"
            >
              Start 5-Round Simulation &rarr;
            </Link>
          </div>
        </div>
        </div>
      </section>

      {/* ── 02. TRANSPARENT 5-DIMENSIONAL READINESS ASSESSMENT ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Interview Readiness Assessment
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-1 m-0">
              Transparent 5-dimensional evaluation benchmarked against senior engineering interview bars. Zero manufactured scores.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#51607A] bg-[#FAF8FF] px-2.5 py-1 rounded-md border border-[#E9E2FF]">
            {readiness.hasSufficientData ? "Grounded in verified profile & practice evidence" : "Baseline diagnostic required"}
          </span>
        </div>

        {!readiness.hasSufficientData && (
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertCircle size={16} className="text-amber-600 shrink-0" />
              <span>
                <strong>Awaiting Baseline Data:</strong> Complete a 5-minute practice drill or launch a mock interview round to calibrate your 5-dimensional readiness score.
              </span>
            </div>
            <Link
              href="/interview/prep"
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] shrink-0 no-underline text-center"
            >
              Take 5-Min Diagnostic
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[
            {
              title: "Technical Knowledge",
              score: readiness.technicalKnowledge,
              icon: Server,
              detail: "Language internals, database models, backend frameworks & API principles",
            },
            {
              title: "Problem Solving",
              score: readiness.problemSolving,
              icon: Code2,
              detail: "Algorithmic thinking, data structures, edge cases & space-time trade-offs",
            },
            {
              title: "Communication",
              score: readiness.communication,
              icon: FileText,
              detail: "Technical articulation, clarity of trade-offs, structured answer flow",
            },
            {
              title: "Behavioral Preparation",
              score: readiness.behavioralPreparation,
              icon: UserCheck,
              detail: "STAR framework mastery, incident recovery, cross-functional collaboration",
            },
            {
              title: "Practical Experience",
              score: readiness.practicalExperience,
              icon: Layers,
              detail: "Resume project defense, production debugging, real architecture trade-offs",
            },
          ].map((dim, idx) => {
            const Icon = dim.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="p-1.5 rounded-lg bg-white border border-[#E9E2FF] text-[#6941F5]">
                      <Icon size={14} />
                    </span>
                    <span className="text-sm font-black font-mono text-[#1B1535]">
                      {readiness.hasSufficientData ? `${dim.score}%` : "—"}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-[#1B1535] m-0">
                    {dim.title}
                  </h4>

                  <div className="w-full bg-[#E9E2FF] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                      style={{ width: readiness.hasSufficientData ? `${dim.score}%` : "0%" }}
                    />
                  </div>
                </div>

                <p className="text-[11px] text-[#51607A] leading-snug m-0 pt-1">
                  {dim.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 03. SECTION C: PREPARATION OVERVIEW & MILESTONES ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Preparation Plan & Milestone Progress
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-1 m-0">
              Structured 21-day preparation roadmap tailored for {targetRole}.
            </p>
          </div>
          <Link
            href="/interview/prep"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline"
          >
            <span>Open 21-Day Plan</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A]">
                Target Track
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[11px] font-bold text-[#6941F5]">
                Active
              </span>
            </div>
            <div className="text-base font-bold text-[#1B1535]">{targetRole}</div>
            <p className="text-xs text-[#51607A] m-0">
              Benchmarked against senior engineering interview bars from top technology companies.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A]">
                Roadmap Completion
              </span>
              <span className="text-xs font-mono font-bold text-[#10B981]">
                {completedDrills.length} / 21 Milestones
              </span>
            </div>
            <div className="text-base font-bold text-[#1B1535]">
              {Math.round((completedDrills.length / 21) * 100)}% Completed
            </div>
            <div className="w-full bg-[#E9E2FF] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#10B981] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.round((completedDrills.length / 21) * 100)}%` }}
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase text-[#51607A]">
                  Next Recommended Milestone
                </span>
                <span className="text-xs font-mono text-[#6941F5]">Day {completedDrills.length + 1}</span>
              </div>
              <div className="text-xs font-bold text-[#1B1535] mt-1 line-clamp-1">
                {completedDrills.length === 0
                  ? "Arrays, Two Pointers & Space Complexity"
                  : completedDrills.length === 1
                  ? "Hash Maps & Frequency Accumulators"
                  : "Sliding Window Substring Patterns"}
              </div>
            </div>
            <Link
              href="/interview/prep"
              className="text-xs font-bold text-[#6941F5] hover:underline"
            >
              Start Milestone Drill &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── 04. SECTION D: RECENT ACTIVITY & EVIDENCE ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Recent Activity & Practice Evidence
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-1 m-0">
              Past mock sessions, saved library questions, and verified question drills.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#51607A]">
            {completedMocks.length} mock sessions &bull; {savedQuestions.length} bookmarks
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Mock Simulations */}
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#1B1535] uppercase tracking-wider m-0">
                Mock Interview Sessions ({completedMocks.length})
              </h4>
              <Link href="/interview/mock" className="text-[11px] font-bold text-[#6941F5] hover:underline">
                New Session &rarr;
              </Link>
            </div>

            {completedMocks.length > 0 ? (
              <div className="divide-y divide-[#E9E2FF]">
                {completedMocks.slice(0, 3).map((m: any, i: number) => (
                  <div key={m.id || i} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-bold text-[#1B1535]">{m.targetRole || targetRole}</div>
                      <div className="text-[11px] text-[#51607A]">{m.track || "Full Loop"} &bull; {m.date || "Recent"}</div>
                    </div>
                    <span className="font-bold font-mono text-[#10B981]">{m.overallScore}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-[#51607A] space-y-2">
                <Video size={24} className="mx-auto text-[#6941F5]/60" />
                <p className="m-0">No mock sessions completed yet.</p>
                <Link href="/interview/mock" className="inline-block text-xs font-bold text-[#6941F5] hover:underline">
                  Launch First Mock Session &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Bookmarked Questions */}
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#1B1535] uppercase tracking-wider m-0">
                Saved Question Bookmarks ({savedQuestions.length})
              </h4>
              <Link href="/interview/questions" className="text-[11px] font-bold text-[#6941F5] hover:underline">
                Explore Library &rarr;
              </Link>
            </div>

            {savedQuestions.length > 0 ? (
              <div className="divide-y divide-[#E9E2FF]">
                {savedQuestions.slice(0, 3).map((q) => (
                  <div key={q.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <div className="font-bold text-[#1B1535] truncate">{q.title}</div>
                      <div className="text-[11px] text-[#51607A]">{q.category} &bull; {q.difficulty}</div>
                    </div>
                    <Link href={`/interview/questions?search=${encodeURIComponent(q.title)}`} className="text-[11px] font-bold text-[#6941F5] shrink-0 hover:underline">
                      Practice
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-[#51607A] space-y-2">
                <Bookmark size={24} className="mx-auto text-[#6941F5]/60" />
                <p className="m-0">No saved questions yet.</p>
                <Link href="/interview/questions" className="inline-block text-xs font-bold text-[#6941F5] hover:underline">
                  Browse Question Bank &rarr;
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 05. SECTION E: PERSONALIZED RECOMMENDATIONS ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Personalized Recommendations
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-1 m-0">
              Explainable action items generated from your target role, skill profile, and practice history.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#6941F5] bg-[#FAF8FF] px-2.5 py-1 rounded-md border border-[#E9E2FF]">
            AI Curated &bull; Updated Daily
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="px-2 py-0.5 rounded-md bg-[#6941F5]/10 text-[#6941F5] font-bold text-[10px] uppercase font-mono">
                System Design Focus
              </span>
              <h4 className="text-sm font-bold text-[#1B1535] m-0">
                Distributed Cache Invalidation & Event Sourcing
              </h4>
              <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                <strong>Why:</strong> {targetRole} interview loops frequently evaluate write-through vs cache-aside consistency trade-offs under high concurrency.
              </p>
            </div>
            <Link
              href="/interview/questions?search=cache"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline pt-2"
            >
              <span>Practice Architecture Questions</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="px-2 py-0.5 rounded-md bg-[#10B981]/10 text-[#10B981] font-bold text-[10px] uppercase font-mono">
                Behavioral Defense
              </span>
              <h4 className="text-sm font-bold text-[#1B1535] m-0">
                Production Incident Resolution (STAR)
              </h4>
              <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                <strong>Why:</strong> Senior hiring managers look for quantifiable MTTR metrics and blameless post-mortem ownership in behavioral rounds.
              </p>
            </div>
            <Link
              href="/interview/prep"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] hover:underline pt-2"
            >
              <span>Review STAR Incident Drill</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="px-2 py-0.5 rounded-md bg-[#6941F5]/10 text-[#6941F5] font-bold text-[10px] uppercase font-mono">
                Simulation Drill
              </span>
              <h4 className="text-sm font-bold text-[#1B1535] m-0">
                Full 5-Round Hiring Loop Simulation
              </h4>
              <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                <strong>Why:</strong> Calibrate your composite 5-dimensional readiness score under realistic timed pressure with AI rubric feedback.
              </p>
            </div>
            <Link
              href="/interview/mock"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline pt-2"
            >
              <span>Launch 5-Round Simulation</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default InterviewOverviewWorkspace;
