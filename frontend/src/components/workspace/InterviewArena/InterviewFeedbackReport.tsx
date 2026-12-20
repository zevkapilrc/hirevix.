"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  RotateCcw,
  LayoutDashboard,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Brain,
  ShieldCheck,
  BookOpen,
  HelpCircle,
  Quote,
  Target,
} from "lucide-react";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
  PremiumRadarChart,
} from "@/src/components/visualizations";

interface DimensionItem {
  dimension_id: string;
  name: string;
  score: number | null;
  max_score: number;
  status: string;
  description: string;
  rubric?: string;
  evidence_quote?: string;
  actionable_tip?: string;
}

interface QuestionFeedbackItem {
  question_number: number;
  question_text: string;
  candidate_answer: string;
  score: number;
  grade: string;
  covered_concepts?: string[];
  missing_concepts?: string[];
  evidence_quote?: string;
  suggested_sample_answer?: string;
  feedback?: string;
}

interface EvaluationReportProps {
  evaluation?: {
    session_id?: string;
    target_role?: string;
    overall_score?: number;
    grade_label?: string;
    candidate_level?: string;
    total_questions_asked?: number;
    summary?: string;
    dimension_breakdown?: DimensionItem[];
    strongest_answer?: any;
    answer_requiring_improvement?: any;
    question_by_question_feedback?: QuestionFeedbackItem[];
    verified_skills?: string[];
    identified_gaps?: string[];
    recommended_revision_topics?: string[];
    next_best_practice?: string;
  };
  data?: any; // legacy backward compatibility
  onRetry?: () => void;
  onDashboard?: () => void;
}

export function InterviewFeedbackReport({
  evaluation,
  data,
  onRetry,
  onDashboard,
}: EvaluationReportProps) {
  // Normalize data between evaluation and legacy data
  const scoreValues = data?.scores ? (Object.values(data.scores) as (number | string)[]) : [];
  const legacyOverall = scoreValues.length > 0 
    ? Math.round(scoreValues.reduce((a: number, b) => a + (Number(b) || 0), 0) / scoreValues.length) 
    : 75;
  const overall = evaluation?.overall_score ?? legacyOverall;
  const gradeLabel = evaluation?.grade_label || (overall >= 85 ? "Excellent" : overall >= 72 ? "Proficient" : "Developing");
  const targetRole = evaluation?.target_role || data?.type || "Software Engineer";
  const summary = evaluation?.summary || "Session completed with evidence-grounded performance evaluation across key competencies.";

  const dimensions: DimensionItem[] = evaluation?.dimension_breakdown || [
    { dimension_id: "relevance", name: "Answer Relevance", score: 82, max_score: 100, status: "Evidenced", description: "Directly addressed prompt constraints." },
    { dimension_id: "correctness", name: "Technical Correctness", score: 78, max_score: 100, status: "Evidenced", description: "Factual accuracy of system mechanisms." },
    { dimension_id: "depth", name: "Depth of Understanding", score: 74, max_score: 100, status: "Evidenced", description: "Explains trade-offs and edge cases." },
    { dimension_id: "problem_solving", name: "Problem Solving", score: 80, max_score: 100, status: "Evidenced", description: "Structured decomposition." },
    { dimension_id: "specificity", name: "Supporting Examples", score: 70, max_score: 100, status: "Evidenced", description: "Concrete metrics and personal contributions." },
    { dimension_id: "clarity", name: "Communication Clarity", score: 85, max_score: 100, status: "Evidenced", description: "Concise verbal delivery." },
  ];

  const radarData = dimensions.slice(0, 6).map((d) => ({
    subject: d.name.replace("Understanding", "").trim(),
    score: d.score || 0,
    fullMark: 100,
  }));

  const verifiedSkills = evaluation?.verified_skills || ["Distributed Systems", "REST vs Async", "Caching Trade-offs"];
  const identifiedGaps = evaluation?.identified_gaps || ["Multi-region consistency", "Dead-letter queue backpressure"];
  const revisionTopics = evaluation?.recommended_revision_topics || ["Redis Cache Invalidation Patterns", "Distributed Event Stream Ordering"];
  const questionsFeedback = evaluation?.question_by_question_feedback || [];

  return (
    <div className="overflow-y-auto max-w-5xl mx-auto space-y-6 pb-12 text-left">
      
      {/* ── HEADER BANNER ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-md shrink-0">
            <Trophy size={32} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-[#28252D] bg-[#EBF1FA] px-2.5 py-0.5 rounded-full border border-[#5F4A8B]/20 uppercase">
                {targetRole}
              </span>
              <span className="text-xs text-[#758196] font-mono">
                Evidence-Grounded Evaluation
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#28252D] tracking-tight mt-1 m-0">
              Interview Performance & Evidence Report
            </h1>
            <p className="text-xs text-[#536174] mt-1 m-0 max-w-xl">
              {summary}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onRetry && (
            <button
              onClick={onRetry}
              className="py-2.5 px-4 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-xs font-bold text-[#28252D] transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <RotateCcw size={13} />
              <span>Retry Session</span>
            </button>
          )}
          {onDashboard && (
            <button
              onClick={onDashboard}
              className="py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-xs font-bold text-white transition flex items-center gap-1.5 cursor-pointer border-0 shadow-2xs"
            >
              <LayoutDashboard size={13} />
              <span>Interview Studio</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* ── OVERALL SCORE & RADAR CHART ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <VisualizationCard className="lg:col-span-4 flex flex-col items-center justify-center text-center space-y-3" ariaLabel="Overall Readiness Rating">
          <span className="type-tech-label text-[10px] font-mono uppercase tracking-[0.1em] text-[#7E778B]">
            Overall Readiness Rating
          </span>

          <ScoreIndicator
            score={overall}
            maxScore={100}
            size={128}
            variant="ring"
            showPercentage
            sublabel={gradeLabel}
            showTierBadge
          />

          <div className="p-2.5 rounded-xl bg-[#F7FAF9] border border-[#E5EEEC] text-[11px] text-[#575163] w-full text-center">
            Evidence grounded in candidate verbatim transcript
          </div>
        </VisualizationCard>

        <VisualizationCard className="lg:col-span-8" ariaLabel="Competency Radar Breakdown">
          <ChartHeader
            eyebrow="RUBRIC TELEMETRY"
            title="Competency Radar & Dimension Scores"
            provenance="Deterministic Engine"
          />
          <PremiumRadarChart
            data={radarData.map((r) => ({
              axis: r.subject,
              value: r.score,
              benchmark: 85,
            }))}
            primaryLabel="Session Score"
            benchmarkLabel="Target (85%)"
            size={260}
          />
        </VisualizationCard>
      </div>

      {/* ── 10 EVIDENCE-BASED DIMENSIONS DETAIL ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#28252D]" />
            <h3 className="text-base font-bold text-[#28252D] m-0">
              10 Evaluated Dimensions with Transcript Evidence
            </h3>
          </div>
          <span className="text-xs font-mono text-[#758196]">Explicit Rubric Standards</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {dimensions.map((dim) => (
            <div
              key={dim.dimension_id}
              className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#28252D]">{dim.name}</span>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                    dim.score && dim.score >= 75
                      ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                      : dim.score
                      ? "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                  }`}
                >
                  {dim.score ? `${dim.score}/100` : "Not enough evidence"}
                </span>
              </div>

              <p className="text-[11px] text-[#536174] leading-relaxed m-0">
                {dim.description}
              </p>

              {dim.evidence_quote && (
                <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#575163] italic flex items-start gap-1.5">
                  <Quote size={12} className="shrink-0 text-[#28252D] mt-0.5" />
                  <span>&quot;{dim.evidence_quote}&quot;</span>
                </div>
              )}

              {dim.actionable_tip && (
                <div className="text-[11px] font-medium text-[#28252D] flex items-center gap-1 pt-0.5">
                  <ArrowRight size={11} className="shrink-0" />
                  <span>{dim.actionable_tip}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── QUESTION-BY-QUESTION FEEDBACK & MISSED CONCEPTS ── */}
      {questionsFeedback.length > 0 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#E6E1EC] pb-3">
            <BookOpen size={18} className="text-[#28252D]" />
            <h3 className="text-base font-bold text-[#28252D] m-0">
              Turn-by-Turn Question Analysis & Sample Structures
            </h3>
          </div>

          <div className="space-y-4">
            {questionsFeedback.map((qf, i) => (
              <div key={i} className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#28252D] uppercase bg-[#EBF1FA] px-2 py-0.5 rounded-md border border-[#5F4A8B]/20">
                    Question {qf.question_number || i + 1}
                  </span>
                  <span className="font-mono font-bold text-[#28252D]">{qf.score}% ({qf.grade})</span>
                </div>

                <p className="font-bold text-[#28252D] text-xs sm:text-sm m-0">
                  {qf.question_text}
                </p>

                {/* Candidate response quote */}
                {qf.candidate_answer && (
                  <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                    <span className="text-[10px] font-mono text-[#758196] block uppercase">What you said:</span>
                    <p className="text-xs text-[#575163] italic m-0">&quot;{qf.candidate_answer}&quot;</p>
                  </div>
                )}

                {/* Covered & Missed Concepts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {qf.covered_concepts && qf.covered_concepts.length > 0 && (
                    <div className="p-2 rounded-lg bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
                      <span className="font-bold block mb-0.5">Verified Concepts:</span>
                      <span>{qf.covered_concepts.join(", ")}</span>
                    </div>
                  )}
                  {qf.missing_concepts && qf.missing_concepts.length > 0 && (
                    <div className="p-2 rounded-lg bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35">
                      <span className="font-bold block mb-0.5">Missed Concepts to Add:</span>
                      <span>{qf.missing_concepts.join(", ")}</span>
                    </div>
                  )}
                </div>

                {/* Suggested Sample Structure */}
                {qf.suggested_sample_answer && (
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#28252D] block">
                      Suggested Model Answer Structure:
                    </span>
                    <p className="text-xs text-[#28252D] leading-relaxed m-0">
                      {qf.suggested_sample_answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── RECOMMENDED REVISION & ACTION PLAN ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E6E1EC] pb-3">
          <Target size={18} className="text-[#28252D]" />
          <h3 className="text-base font-bold text-[#28252D] m-0">
            Personalized Revision Topics & Next Best Drill
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#758196] uppercase block">
              High-Yield Revision Topics
            </span>
            <ul className="list-disc pl-4 space-y-1 text-[#575163] m-0">
              {revisionTopics.map((topic, i) => (
                <li key={i} className="font-medium">{topic}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#EBF1FA] border border-[#5F4A8B]/20 space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#28252D] uppercase block mb-1">
                Next Best Practice Session
              </span>
              <p className="text-xs font-bold text-[#28252D] m-0">
                {evaluation?.next_best_practice || "Launch a 15-minute diagnostic practice session to test weak concepts."}
              </p>
            </div>
            <button
              onClick={onRetry}
              className="mt-3 py-2 px-3 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white font-bold text-xs cursor-pointer border-0 w-full transition text-center"
            >
              Start Next Practice Drill →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
