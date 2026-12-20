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
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
  PremiumRadarChart,
  PremiumBarChart,
  PremiumLineChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

export function InterviewAnalyticsWorkspace() {
  const { profile } = useCareerProfileStore();
  const targetRole =
    profile.targetRoles?.[0] || profile.currentRole || "AI Systems Engineer";

  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${apiBase}/api/v1/interviews/analytics`);
      if (res.ok) {
        const json = await res.json();
        setAnalyticsData(json);
      } else {
        throw new Error("Backend response not ok");
      }
    } catch {
      // Fallback from localStorage (actual recorded local sessions only; no synthetic multipliers)
      let localSessions: any[] = [];
      if (typeof window !== "undefined") {
        try {
          localSessions = JSON.parse(
            localStorage.getItem("hirevix_completed_mock_interviews") || "[]"
          );
        } catch {}
      }

      if (localSessions.length > 0) {
        const scoredSessions = localSessions.filter(
          (s) => typeof s.overallScore === "number"
        );
        const avg =
          scoredSessions.length > 0
            ? Math.round(
                scoredSessions.reduce((a, s) => a + s.overallScore, 0) /
                  scoredSessions.length
              )
            : 0;
        const typeBuckets: Record<string, number[]> = {};
        for (const s of scoredSessions) {
          const t = String(s.track || "Technical");
          if (!typeBuckets[t]) typeBuckets[t] = [];
          typeBuckets[t].push(s.overallScore);
        }
        const perfByTypeReal: Record<string, number> = {};
        for (const [k, vals] of Object.entries(typeBuckets)) {
          perfByTypeReal[k] = Math.round(
            vals.reduce((a, b) => a + b, 0) / vals.length
          );
        }
        setAnalyticsData({
          status: "success",
          has_data: true,
          overall_score: avg,
          total_sessions: localSessions.length,
          total_questions_answered: localSessions.reduce(
            (acc, s) => acc + (Number(s.roundsCount) || 0),
            0
          ),
          five_dimensions: {
            technical_knowledge: perfByTypeReal["Technical"] ?? 0,
            problem_solving: perfByTypeReal["Coding"] ?? 0,
            communication: 0,
            behavioral_preparation: perfByTypeReal["Behavioral"] ?? 0,
            practical_experience: perfByTypeReal["System Design"] ?? 0,
          },
          performance_by_type: perfByTypeReal,
          topic_weaknesses: [],
          historical_trends: localSessions.map((s) => ({
            id: s.id,
            date: s.date || "Session",
            role: s.targetRole || targetRole,
            score: typeof s.overallScore === "number" ? s.overallScore : 0,
            status: "completed",
            duration: 30,
            questions_answered: Number(s.roundsCount) || 0,
          })),
          recommended_moves: [],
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
              description: "Complete practice drills across core domains to calibrate your 5-dimensional analytics profile.",
              action_label: "Explore Question Bank",
              action_url: "/interview/questions",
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
      <section className="p-6 sm:p-8 rounded-[24px] bg-surface border border-line shadow-level-1 relative isolate overflow-hidden">
        <HomeHeroBackdrop />

        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-line">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF4F0] border border-[#C9DFD2] text-[#174C3C] type-tech-label text-[11px] uppercase tracking-wider mb-3">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Interview Intelligence &bull; Performance Analytics</span>
              </div>

              <h1 className="type-page-heading text-2xl sm:text-3xl lg:text-4xl text-ink-950 tracking-tight leading-tight m-0">
                Interview Performance &amp; Historical Trends
              </h1>

              <p className="type-body text-xs sm:text-sm text-ink-600 leading-relaxed mt-2 m-0 text-balance">
                Objective, evidence-based performance telemetry calculated across real practice sessions, question attempts, and rubric evaluations.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={fetchAnalytics}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs cursor-pointer"
              >
                <RefreshCw size={14} className={isLoading ? "animate-spin text-primary-600" : "text-ink-500"} />
                <span>Refresh Telemetry</span>
              </button>
            </div>
          </div>

          {/* Key Summary Bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-dark-dotted text-white border border-white/15 shadow-level-2">
              <span className="text-[10px] font-mono font-bold uppercase text-primary-300 block">
                Composite Readiness
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span data-numeric="true" className="type-dashboard-number text-3xl font-semibold text-white font-sans tabular-nums">
                  {hasData ? `${overallScore}%` : "-"}
                </span>
                {hasData && (
                  <span className="text-[11px] font-semibold text-emerald-400">
                    Calibrated
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
              <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
                Recorded Sessions
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span data-numeric="true" className="type-dashboard-number text-3xl font-semibold text-ink-950 font-sans tabular-nums">
                  {analyticsData?.total_sessions || 0}
                </span>
                <span className="text-[11px] font-semibold text-ink-500">
                  Total Loops
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
              <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
                Questions Evaluated
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span data-numeric="true" className="type-dashboard-number text-3xl font-semibold text-emerald-600 font-sans tabular-nums">
                  {analyticsData?.total_questions_answered || 0}
                </span>
                <span className="text-[11px] font-semibold text-ink-500">
                  Answers Graded
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs flex flex-col justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#575163] block">
                Identified Weaknesses
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-black text-[#B74747] font-mono">
                  {weaknesses.length}
                </span>
                <span className="text-[11px] font-semibold text-[#575163]">
                  Open Areas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02. INSUFFICIENT DATA / CALIBRATION BANNER ── */}
      {!hasData && (
        <div className="p-6 rounded-[28px] bg-amber-50/80 border border-[#E6E1EC]/35 text-[#5F4A8B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold m-0">Baseline Diagnostic Required</h4>
              <p className="text-xs text-[#5F4A8B] m-0 leading-relaxed">
                You have not completed any evaluated interview practice sessions yet. Practice questions in the Question Bank to generate 5-dimensional skill telemetry.
              </p>
            </div>
          </div>
          <Link
            href="/interview/questions"
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 no-underline text-center shadow-xs"
          >
            Open Question Bank
          </Link>
        </div>
      )}

      {/* ── 03. 5-DIMENSIONAL ASSESSMENT BREAKDOWN ── */}
      <VisualizationCard ariaLabel="5-Dimensional Competency Breakdown">
        <ChartHeader
          eyebrow="INTERVIEW RUBRIC TELEMETRY"
          title="5-Dimensional Competency Breakdown"
          subtitle={`Recorded rubric performance for ${targetRole}.`}
          provenance="Verified Evidence"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-[#E5EEEC] bg-[#FAF8F5] p-4 sm:p-5">
            {hasData ? (
              <PremiumRadarChart
                data={[
                  { axis: "Technical", value: dims.technical_knowledge ?? 0, benchmark: 85 },
                  { axis: "Problem Solving", value: dims.problem_solving ?? 0, benchmark: 85 },
                  { axis: "Communication", value: dims.communication ?? 0, benchmark: 85 },
                  { axis: "Behavioral", value: dims.behavioral_preparation ?? 0, benchmark: 85 },
                  { axis: "Practical Exp", value: dims.practical_experience ?? 0, benchmark: 85 },
                ]}
                primaryLabel="Recorded Avg"
                benchmarkLabel="Target (85%)"
                size={270}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <ScoreIndicator score={0} maxScore={100} size={112} variant="arc" label="No Sessions" />
                <p className="text-xs text-[#7E778B] mt-3 max-w-xs m-0">
                  Complete an evaluated practice round to plot your 5-axis rubric profile.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[
              {
                title: "Technical Knowledge",
                score: hasData ? (dims.technical_knowledge ?? 0) : null,
                icon: Server,
                detail: "Language internals, database models, backend frameworks & API principles",
              },
              {
                title: "Problem Solving",
                score: hasData ? (dims.problem_solving ?? 0) : null,
                icon: Code2,
                detail: "Algorithmic thinking, data structures, edge cases & space-time trade-offs",
              },
              {
                title: "Communication",
                score: hasData ? (dims.communication ?? 0) : null,
                icon: FileText,
                detail: "Technical articulation, clarity of trade-offs, structured answer flow",
              },
              {
                title: "Behavioral Preparation",
                score: hasData ? (dims.behavioral_preparation ?? 0) : null,
                icon: UserCheck,
                detail: "STAR framework mastery, incident recovery, cross-functional collaboration",
              },
              {
                title: "Practical Experience",
                score: hasData ? (dims.practical_experience ?? 0) : null,
                icon: Layers,
                detail: "Resume project defense, production debugging, real architecture trade-offs",
              },
            ].map((dim, idx) => {
              const Icon = dim.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] space-y-2.5 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#ECF4F1] border border-[#C5DBD2] text-[#5F4A8B]">
                      <Icon size={14} />
                    </span>
                    <span className="font-heading text-xs font-semibold text-[#28252D]">
                      {dim.title}
                    </span>
                  </div>
                  <ProgressIndicator
                    value={dim.score}
                    max={100}
                    size="sm"
                    helperText={dim.detail}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </VisualizationCard>

      {/* ── 04. PERFORMANCE BY TRACK & TOPIC WEAKNESSES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualizationCard ariaLabel="Performance by Interview Track">
          <ChartHeader
            eyebrow="TRACK COMPARISON"
            title="Performance by Interview Track"
            subtitle="Aggregated scores across Technical, Behavioral, System Design, and Coding."
            provenance="Verified Evidence"
          />
          <PremiumBarChart
            data={
              hasData
                ? Object.entries(perfByType).map(([track, score]: [string, any]) => ({
                    label: track,
                    value: Number(score || 0),
                  }))
                : []
            }
            layout="horizontal"
            primaryLabel="Track Score"
            valueSuffix="%"
            maxValue={100}
            emptyTitle="No track breakdown yet"
            emptyDescription="Track-level averages appear once your first interview round is scored."
            height={190}
          />
        </VisualizationCard>

        {/* Historical Score Trend + Weak Topics */}
        <VisualizationCard ariaLabel="Session Score Progression">
          <ChartHeader
            eyebrow="SESSION TREND"
            title="Score Progression Over Time"
            subtitle="Recorded overall interview score per completed session."
            provenance="Verified Evidence"
          />
          <PremiumLineChart
            data={(trends || []).map((t: any, idx: number) => ({
              label: t.date || `Run ${idx + 1}`,
              value: Number(t.score || 0),
            }))}
            primaryLabel="Session Score"
            valueSuffix="%"
            height={190}
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            emptyTitle="No historical sessions recorded"
            emptyDescription="Complete 2 or more practice sessions to visualize score trajectory."
          />
        </VisualizationCard>
      </div>

      {/* Topic Weaknesses Row */}
      <div className="grid grid-cols-1 gap-6">
        <VisualizationCard ariaLabel="Identified Weak Topics">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5EEEC]">
            <div>
              <h3 className="text-lg font-display font-bold text-[#28252D] m-0">
                Identified Weak Topics ({weaknesses.length})
              </h3>
              <p className="font-sans text-xs text-[#575163] mt-0.5 m-0">
                Persistent concept gaps flagged across evaluated interview turns.
              </p>
            </div>
            <Link href="/interview/questions" className="text-xs font-bold text-[#5F4A8B] hover:underline">
              Practice Library &rarr;
            </Link>
          </div>

          {weaknesses.length > 0 ? (
            <div className="space-y-3">
              {weaknesses.map((w: any) => (
                <div key={w.id} className="p-4 rounded-xl border border-[#F2D2D2]/50 bg-rose-50/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#28252D]">{w.topic}</span>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-[#FDF0F0] text-[#B74747]">
                      {w.severity} priority &bull; {w.occurrences}x detected
                    </span>
                  </div>
                  {w.missing_concepts && w.missing_concepts.length > 0 && (
                    <div className="text-[11px] text-[#575163]">
                      <strong>Missing Concepts:</strong> {w.missing_concepts.join(", ")}
                    </div>
                  )}
                  <Link
                    href={`/interview/questions?search=${encodeURIComponent(w.topic)}`}
                    className="inline-block text-[11px] font-bold text-[#5F4A8B] hover:underline pt-1"
                  >
                    Target in Question Bank &rarr;
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-[#575163] space-y-2">
              <CheckCircle2 size={24} className="mx-auto text-[#10B981]" />
              <p className="m-0">No recurring weaknesses detected.</p>
              <p className="text-[11px] text-[#575163]">Complete more practice rounds to reveal specific improvement opportunities.</p>
            </div>
          )}
        </VisualizationCard>
      </div>

      {/* ── 05. HISTORICAL SESSIONS & NEXT RECOMMENDED MOVES ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Historical Sessions Log */}
        <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-[#E6E1EC]">
            <h3 className="text-lg font-display font-bold text-[#28252D] m-0">
              Historical Session Log
            </h3>
            <p className="font-sans text-xs text-[#575163] mt-0.5 m-0">
              Past completed practice loops and evaluated drills.
            </p>
          </div>

          {trends.length > 0 ? (
            <div className="divide-y divide-[#E6E1EC]">
              {trends.slice(0, 5).map((t: any) => (
                <div key={t.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#28252D]">{t.role}</div>
                    <div className="text-[11px] text-[#575163]">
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
            <div className="text-center py-8 text-xs text-[#575163] space-y-2">
              <Video size={24} className="mx-auto text-[#5F4A8B]/60" />
              <p className="m-0">No past sessions recorded.</p>
            </div>
          )}
        </section>

        {/* Next Recommended Moves */}
        <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="pb-3 border-b border-[#E6E1EC]">
            <h3 className="text-lg font-display font-bold text-[#28252D] m-0">
              Next Recommended Moves
            </h3>
            <p className="font-sans text-xs text-[#575163] mt-0.5 m-0">
              Data-backed action items to raise your overall readiness index.
            </p>
          </div>

          <div className="space-y-3">
            {recommendations.map((rec: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2">
                <h4 className="text-xs font-bold text-[#28252D] m-0">{rec.title}</h4>
                <p className="text-xs text-[#575163] m-0 leading-relaxed">{rec.description}</p>
                <Link
                  href={rec.action_url}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline pt-1"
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
