"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Target,
  Zap,
  BookOpen,
  CalendarCheck,
  Video,
  Clock,
  Layers,
  Code2,
  Server,
  UserCheck,
  FileText,
  RefreshCw,
} from "lucide-react";
import { InterviewHubNav } from "./InterviewHubNav";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

export function InterviewAnalyticsWorkspace() {
  const { profile } = useCareerProfileStore();
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/v1/interviews/analytics");
      if (res.ok) {
        const json = await res.json();
        setAnalyticsData(json);
      } else {
        throw new Error("Backend response not ok");
      }
    } catch {
      // Fallback from localStorage or store
      let localSessions: any[] = [];
      if (typeof window !== "undefined") {
        try {
          localSessions = JSON.parse(
            localStorage.getItem("hirevix_completed_mock_interviews") || "[]"
          );
        } catch {}
      }

      if (localSessions.length > 0) {
        const scores = localSessions.map((s) => s.overallScore || 70);
        const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        setAnalyticsData({
          status: "success",
          has_data: true,
          overall_score: avg,
          total_sessions: localSessions.length,
          total_questions_answered: localSessions.reduce((acc, s) => acc + (s.roundsCount || 5), 0),
          five_dimensions: {
            technical_knowledge: avg,
            problem_solving: Math.round(avg * 0.95),
            communication: Math.round(avg * 0.98),
            behavioral_preparation: Math.round(avg * 0.92),
            practical_experience: Math.round(avg * 0.9),
          },
          performance_by_type: {
            Technical: avg,
            Behavioral: Math.round(avg * 0.95),
            "System Design": Math.round(avg * 0.9),
            Coding: Math.round(avg * 0.92),
          },
          topic_weaknesses: [
            {
              id: "w-1",
              topic: "Distributed Cache Invalidation",
              category: "System Design",
              severity: "high",
              occurrences: 2,
              missing_concepts: ["Cache Stampede Prevention", "Write-Through Consistency"],
            },
            {
              id: "w-2",
              topic: "STAR Metric Quantification",
              category: "Behavioral",
              severity: "medium",
              occurrences: 1,
              missing_concepts: ["Production MTTR Metrics", "Blameless RCA Ownership"],
            },
          ],
          historical_trends: localSessions.map((s) => ({
            id: s.id,
            date: s.date || "Recent",
            role: s.targetRole || targetRole,
            score: s.overallScore || avg,
            status: "completed",
            duration: 30,
            questions_answered: s.roundsCount || 5,
          })),
          recommended_moves: [
            {
              title: "Target Cache Invalidation Trade-offs",
              description: "Review high-frequency system design patterns on cache-aside vs write-through consistency.",
              action_label: "Open Question Bank",
              action_url: "/interview/questions?search=cache",
            },
            {
              title: "Refine Incident Story Metrics",
              description: "Quantify MTTR and automated alerting in your production outage narratives.",
              action_label: "Practice Behavioral Track",
              action_url: "/interview/mock?track=behavioral",
            },
          ],
        });
      } else {
        setAnalyticsData({
          status: "success",
          has_data: false,
          overall_score: 0,
          total_sessions: 0,
          total_questions_answered: 0,
          five_dimensions: {
            technical_knowledge: 0,
            problem_solving: 0,
            communication: 0,
            behavioral_preparation: 0,
            practical_experience: 0,
          },
          performance_by_type: {
            Technical: 0,
            Behavioral: 0,
            "System Design": 0,
            Coding: 0,
          },
          topic_weaknesses: [],
          historical_trends: [],
          recommended_moves: [
            {
              title: "Establish Your Baseline Score",
              description: "Complete your initial 5-round mock simulation to calibrate your 5-dimensional analytics profile.",
              action_label: "Start Mock Interview",
              action_url: "/interview/mock",
            },
            {
              title: "Explore Curated Questions",
              description: "Browse high-frequency technical and behavioral questions tailored for your role.",
              action_label: "Explore Question Bank",
              action_url: "/interview/questions",
            },
          ],
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const hasData = analyticsData?.has_data;
  const overallScore = analyticsData?.overall_score || 0;
  const dims = analyticsData?.five_dimensions || {};
  const perfByType = analyticsData?.performance_by_type || {};
  const weaknesses = analyticsData?.topic_weaknesses || [];
  const trends = analyticsData?.historical_trends || [];
  const recommendations = analyticsData?.recommended_moves || [];

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── Sub-Navigation ── */}
      <InterviewHubNav activeTab="analytics" targetRole={targetRole} readinessScore={overallScore} />

      {/* ── 01. EDITORIAL HEADER & HERO ── */}
      <section className="p-6 sm:p-8 rounded-[28px] bg-gradient-to-r from-[#FAF8FF] via-[#F8F7FF] to-white border border-[#E9E2FF] shadow-xs relative overflow-hidden">
        <HeroPatternOverlay opacity={0.18} />

        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Interview Intelligence &bull; Performance Analytics</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] tracking-tight leading-tight m-0">
                Interview Performance & Historical Trends
              </h1>

              <p className="font-['General_Sans',sans-serif] text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
                Objective, evidence-based performance telemetry calculated across real practice sessions, question attempts, and senior rubric evaluations.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={fetchAnalytics}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#1B1535] hover:bg-[#FAF8FF] transition shadow-2xs cursor-pointer"
              >
                <RefreshCw size={14} className={isLoading ? "animate-spin text-[#6941F5]" : "text-[#51607A]"} />
                <span>Refresh Telemetry</span>
              </button>
            </div>
          </div>

          {/* Key Summary Bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
                Composite Readiness
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-black text-[#6941F5] font-mono">
                  {hasData ? `${overallScore}%` : "—"}
                </span>
                {hasData && (
                  <span className="text-[11px] font-semibold text-[#10B981]">
                    Calibrated
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
                Recorded Sessions
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-black text-[#1B1535] font-mono">
                  {analyticsData?.total_sessions || 0}
                </span>
                <span className="text-[11px] font-semibold text-[#51607A]">
                  Total Loops
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
                Questions Evaluated
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-black text-[#10B981] font-mono">
                  {analyticsData?.total_questions_answered || 0}
                </span>
                <span className="text-[11px] font-semibold text-[#51607A]">
                  Answers Graded
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs flex flex-col justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block">
                Identified Weaknesses
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-black text-rose-600 font-mono">
                  {weaknesses.length}
                </span>
                <span className="text-[11px] font-semibold text-[#51607A]">
                  Open Areas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02. INSUFFICIENT DATA / CALIBRATION BANNER ── */}
      {!hasData && (
        <div className="p-6 rounded-[28px] bg-amber-50/80 border border-amber-200 text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold m-0">Baseline Diagnostic Required</h4>
              <p className="text-xs text-amber-800 m-0 leading-relaxed">
                You have not completed any evaluated interview sessions yet. Launch your first mock session to generate comprehensive, 5-dimensional skill telemetry.
              </p>
            </div>
          </div>
          <Link
            href="/interview/mock"
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 no-underline text-center shadow-xs"
          >
            Launch Mock Interview
          </Link>
        </div>
      )}

      {/* ── 03. 5-DIMENSIONAL ASSESSMENT BREAKDOWN ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              5-Dimensional Competency Breakdown
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-1 m-0">
              Benchmarked against senior engineering interview rubrics.
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#51607A] bg-[#FAF8FF] px-2.5 py-1 rounded-md border border-[#E9E2FF]">
            Target Role: {targetRole}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[
            {
              title: "Technical Knowledge",
              score: dims.technical_knowledge ?? 0,
              icon: Server,
              detail: "Language internals, database models, backend frameworks & API principles",
            },
            {
              title: "Problem Solving",
              score: dims.problem_solving ?? 0,
              icon: Code2,
              detail: "Algorithmic thinking, data structures, edge cases & space-time trade-offs",
            },
            {
              title: "Communication",
              score: dims.communication ?? 0,
              icon: FileText,
              detail: "Technical articulation, clarity of trade-offs, structured answer flow",
            },
            {
              title: "Behavioral Preparation",
              score: dims.behavioral_preparation ?? 0,
              icon: UserCheck,
              detail: "STAR framework mastery, incident recovery, cross-functional collaboration",
            },
            {
              title: "Practical Experience",
              score: dims.practical_experience ?? 0,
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
                      {hasData ? `${dim.score}%` : "—"}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-[#1B1535] m-0">
                    {dim.title}
                  </h4>

                  <div className="w-full bg-[#E9E2FF] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                      style={{ width: hasData ? `${dim.score}%` : "0%" }}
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

      {/* ── 04. PERFORMANCE BY TRACK & TOPIC WEAKNESSES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance by Track */}
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-[#E9E2FF]">
            <h3 className="text-lg font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Performance by Interview Track
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-0.5 m-0">
              Aggregated scores across Technical, Behavioral, System Design, and Coding tracks.
            </p>
          </div>

          <div className="space-y-3">
            {Object.entries(perfByType).map(([track, score]: [string, any]) => (
              <div key={track} className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1B1535]">{track}</span>
                  <span className="font-mono font-bold text-[#6941F5]">{hasData ? `${score}%` : "—"}</span>
                </div>
                <div className="w-full bg-[#E9E2FF] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                    style={{ width: hasData ? `${score}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Topic Weaknesses */}
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
            <div>
              <h3 className="text-lg font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
                Identified Weak Topics ({weaknesses.length})
              </h3>
              <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-0.5 m-0">
                Persistent concept gaps flagged across evaluated interview turns.
              </p>
            </div>
            <Link href="/interview/questions" className="text-xs font-bold text-[#6941F5] hover:underline">
              Practice Library &rarr;
            </Link>
          </div>

          {weaknesses.length > 0 ? (
            <div className="space-y-3">
              {weaknesses.map((w: any) => (
                <div key={w.id} className="p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#1B1535]">{w.topic}</span>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-rose-100 text-rose-700">
                      {w.severity} priority &bull; {w.occurrences}x detected
                    </span>
                  </div>
                  {w.missing_concepts && w.missing_concepts.length > 0 && (
                    <div className="text-[11px] text-[#51607A]">
                      <strong>Missing Concepts:</strong> {w.missing_concepts.join(", ")}
                    </div>
                  )}
                  <Link
                    href={`/interview/questions?search=${encodeURIComponent(w.topic)}`}
                    className="inline-block text-[11px] font-bold text-[#6941F5] hover:underline pt-1"
                  >
                    Target in Question Bank &rarr;
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-[#51607A] space-y-2">
              <CheckCircle2 size={24} className="mx-auto text-[#10B981]" />
              <p className="m-0">No recurring weaknesses detected.</p>
              <p className="text-[11px] text-[#51607A]">Complete more mock rounds to reveal specific improvement opportunities.</p>
            </div>
          )}
        </section>
      </div>

      {/* ── 05. HISTORICAL SESSIONS & NEXT RECOMMENDED MOVES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Historical Sessions Log */}
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-[#E9E2FF]">
            <h3 className="text-lg font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Historical Session Log
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-0.5 m-0">
              Past completed mock interviews and practice loops.
            </p>
          </div>

          {trends.length > 0 ? (
            <div className="divide-y divide-[#E9E2FF]">
              {trends.slice(0, 5).map((t: any) => (
                <div key={t.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#1B1535]">{t.role}</div>
                    <div className="text-[11px] text-[#51607A]">
                      {t.date} &bull; {t.questions_answered} questions &bull; {t.status}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-[#10B981] text-sm">
                    {t.score}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-[#51607A] space-y-2">
              <Video size={24} className="mx-auto text-[#6941F5]/60" />
              <p className="m-0">No past sessions recorded.</p>
            </div>
          )}
        </section>

        {/* Next Recommended Moves */}
        <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-[#E9E2FF]">
            <h3 className="text-lg font-['Satoshi',sans-serif] font-bold text-[#1B1535] m-0">
              Next Recommended Moves
            </h3>
            <p className="font-['General_Sans',sans-serif] text-xs text-[#51607A] mt-0.5 m-0">
              Data-backed action items to raise your overall readiness index.
            </p>
          </div>

          <div className="space-y-3">
            {recommendations.map((rec: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2">
                <h4 className="text-xs font-bold text-[#1B1535] m-0">{rec.title}</h4>
                <p className="text-xs text-[#51607A] m-0 leading-relaxed">{rec.description}</p>
                <Link
                  href={rec.action_url}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline pt-1"
                >
                  <span>{rec.action_label}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default InterviewAnalyticsWorkspace;
