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

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#17143F] tracking-tight leading-tight m-0">
              Prepare for your next interview.
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
              Practice the technical, architectural, and behavioral challenges that matter most for{" "}
              <strong className="text-[#17143F] font-bold">{targetRole}</strong>.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/interview/questions"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs no-underline"
            >
              <BookOpen size={14} />
              <span>Question Bank</span>
            </Link>

            <Link
              href="/interview/prep"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#17143F] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <CalendarCheck size={14} className="text-[#6941F5]" />
              <span>21-Day Plan</span>
            </Link>

            <Link
              href="/interview/mock"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#17143F] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <Video size={14} className="text-[#10B981]" />
              <span>Mock Interview</span>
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

      {/* ── 02. READINESS DIMENSION BREAKDOWN ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-black text-[#17143F] m-0">
              Readiness Across 6 Evaluation Dimensions
            </h3>
            <p className="text-xs text-[#51607A] mt-1 m-0">
              Benchmarked against senior engineering interview bars from top tech employers.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#51607A]">
            Grounded in verified profile & resume evidence
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Coding & Algorithms",
              score: readiness.coding,
              icon: Code2,
              detail: "Array patterns, Hash maps, Space-time optimization",
            },
            {
              title: "Technical Systems",
              score: readiness.technical,
              icon: Server,
              detail: "Backend APIs, Database indexing, Concurrency",
            },
            {
              title: "System Design",
              score: readiness.systemDesign,
              icon: Layers,
              detail: "Microservices, Caching, Event streaming",
            },
            {
              title: "Behavioral (STAR)",
              score: readiness.behavioral,
              icon: UserCheck,
              detail: "Incident post-mortems, Conflict resolution",
            },
            {
              title: "Communication Rigor",
              score: readiness.communication,
              icon: FileText,
              detail: "Technical articulation, Trade-off clarity",
            },
            {
              title: "Role Knowledge",
              score: readiness.roleKnowledge,
              icon: Award,
              detail: `${targetRole} specific competencies`,
            },
          ].map((dim, idx) => {
            const Icon = dim.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-white border border-[#E9E2FF] text-[#6941F5]">
                      <Icon size={14} />
                    </span>
                    <h4 className="text-xs font-bold text-[#17143F] m-0">
                      {dim.title}
                    </h4>
                  </div>
                  <span className="text-sm font-black font-mono text-[#17143F]">
                    {dim.score}%
                  </span>
                </div>

                <div className="w-full bg-[#E9E2FF] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                    style={{ width: `${dim.score}%` }}
                  />
                </div>

                <p className="text-[11px] text-[#51607A] leading-snug m-0">
                  {dim.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 03. PRACTICE TRACKS ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="pb-4 border-b border-[#E9E2FF]">
          <h3 className="text-xl font-black text-[#17143F] m-0">
            Structured Practice Tracks
          </h3>
          <p className="text-xs text-[#51607A] mt-1 m-0">
            Focused interview arenas designed for targeted preparation sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4 hover:border-[#6941F5]/40 transition shadow-2xs">
            <div className="space-y-2">
              <span className="p-2 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] inline-block">
                <BookOpen size={18} />
              </span>
              <h4 className="text-base font-extrabold text-[#17143F] m-0">
                Question Bank
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed m-0">
                Browse curated technical, behavioral, and system design questions with detailed answer frameworks.
              </p>
            </div>
            <Link
              href="/interview/questions"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline pt-2"
            >
              <span>Explore Library</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4 hover:border-[#6941F5]/40 transition shadow-2xs">
            <div className="space-y-2">
              <span className="p-2 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] inline-block">
                <CalendarCheck size={18} />
              </span>
              <h4 className="text-base font-extrabold text-[#17143F] m-0">
                21-Day Preparation Plan
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed m-0">
                Step-by-step daily milestones covering algorithms, architecture trade-offs, and behavioral STAR stories.
              </p>
            </div>
            <Link
              href="/interview/prep"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline pt-2"
            >
              <span>View Roadmap</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4 hover:border-[#6941F5]/40 transition shadow-2xs">
            <div className="space-y-2">
              <span className="p-2 rounded-xl bg-white border border-[#E9E2FF] text-[#10B981] inline-block">
                <Video size={18} />
              </span>
              <h4 className="text-base font-extrabold text-[#17143F] m-0">
                Mock Interview
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed m-0">
                Experience realistic 5-round simulations with timed answer drafting and structured evaluation rubrics.
              </p>
            </div>
            <Link
              href="/interview/mock"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] hover:text-emerald-700 no-underline pt-2"
            >
              <span>Launch Simulation</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4 hover:border-[#6941F5]/40 transition shadow-2xs">
            <div className="space-y-2">
              <span className="p-2 rounded-xl bg-white border border-[#E9E2FF] text-[#6941F5] inline-block">
                <ShieldCheck size={18} />
              </span>
              <h4 className="text-base font-extrabold text-[#17143F] m-0">
                Proof-of-Skill Evidence
              </h4>
              <p className="text-xs text-[#51607A] leading-relaxed m-0">
                Connect completed practice deliverables into verifiable artifacts in your Skill Passport.
              </p>
            </div>
            <Link
              href="/career-intelligence/passport"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline pt-2"
            >
              <span>Open Passport</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 04. RESUME DEFENSE & QUESTIONS SECTION ── */}
      {resumeDefenseQuestions.length > 0 && (
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                Tailored for Your Experience
              </span>
              <h3 className="text-lg font-black text-[#17143F] m-0 mt-0.5">
                Resume Project Defense Questions
              </h3>
            </div>
            <span className="text-xs font-mono text-[#51607A]">
              Extracted from your resume achievements
            </span>
          </div>

          <div className="space-y-3">
            {resumeDefenseQuestions.slice(0, 2).map((rd, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[#17143F]">
                    {rd.projectOrExperience}
                  </span>
                  <span className="text-xs font-mono text-[#6941F5] font-semibold">
                    Target Skill: {rd.expectedConcepts?.join(", ") || "Technical Core"}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#17143F] m-0">
                  {rd.question}
                </h4>
                <p className="text-xs text-[#51607A] m-0 leading-relaxed">
                  <strong>Interviewer Focus:</strong> {rd.whyAsked}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── 05. RECENT MOCK SIMULATIONS PREVIEW ── */}
      {completedMocks.length > 0 && (
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
            <div>
              <h3 className="text-lg font-black text-[#17143F] m-0">
                Recent Mock Simulations ({completedMocks.length})
              </h3>
              <p className="text-xs text-[#51607A] mt-0.5 m-0">
                Completed interview loops with evaluated rubrics and readiness index.
              </p>
            </div>
            <Link
              href="/interview/mock"
              className="text-xs font-bold text-[#6941F5] hover:underline"
            >
              Launch Simulation &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#E9E2FF]">
            {completedMocks.slice(0, 3).map((m: any, i: number) => (
              <div
                key={m.id || i}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]">
                      {m.track || "Full Loop"}
                    </span>
                    <span className="text-xs font-bold text-[#17143F]">
                      {m.targetRole}
                    </span>
                  </div>
                  <p className="text-xs text-[#51607A] m-0">
                    {m.roundsCount || 5} Rounds Evaluated • {m.date || "Recent"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-[#10B981]">
                    {m.overallScore}% Readiness
                  </span>
                  <Link
                    href="/career-intelligence/passport"
                    className="text-xs font-bold text-[#6941F5] hover:underline shrink-0"
                  >
                    View in Passport
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── 06. BOOKMARKED QUESTIONS PREVIEW ── */}
      {savedQuestions.length > 0 && (
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
            <div>
              <h3 className="text-lg font-black text-[#17143F] m-0">
                Your Saved Questions ({savedQuestions.length})
              </h3>
              <p className="text-xs text-[#51607A] mt-0.5 m-0">
                Bookmarked questions saved for quick rehearsal.
              </p>
            </div>
            <Link
              href="/interview/questions"
              className="text-xs font-bold text-[#6941F5] hover:underline"
            >
              View in Question Bank &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#E9E2FF]">
            {savedQuestions.slice(0, 3).map((q) => (
              <div
                key={q.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#F0ECFF] text-[#6941F5]">
                      {q.category}
                    </span>
                    <span className="text-xs font-bold text-[#17143F]">
                      {q.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#51607A] m-0 line-clamp-1">
                    {q.whyAsked}
                  </p>
                </div>
                <Link
                  href="/interview/questions"
                  className="text-xs font-bold text-[#6941F5] hover:underline shrink-0"
                >
                  Practice
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default InterviewOverviewWorkspace;
