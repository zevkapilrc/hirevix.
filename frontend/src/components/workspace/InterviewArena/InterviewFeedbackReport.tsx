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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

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
        className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#6941F5] text-white flex items-center justify-center shadow-md shrink-0">
            <Trophy size={32} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-[#17143F] bg-[#EBF1FA] px-2.5 py-0.5 rounded-full border border-[#6941F5]/20 uppercase">
                {targetRole}
              </span>
              <span className="text-xs text-[#758196] font-mono">
                Evidence-Grounded Evaluation
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#172B45] tracking-tight mt-1 m-0">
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
              className="py-2.5 px-4 rounded-xl border border-[#D5DCE5] bg-white hover:bg-[#F4F6F9] text-xs font-bold text-[#172B45] transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <RotateCcw size={13} />
              <span>Retry Session</span>
            </button>
          )}
          {onDashboard && (
            <button
              onClick={onDashboard}
              className="py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#0c1f35] text-xs font-bold text-white transition flex items-center gap-1.5 cursor-pointer border-0 shadow-2xs"
            >
              <LayoutDashboard size={13} />
              <span>Interview Studio</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* ── OVERALL SCORE & RADAR CHART ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Score Dial */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs flex flex-col items-center justify-center text-center space-y-3">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196]">
            Overall Readiness Rating
          </span>

          <div className="relative flex items-center justify-center my-2">
            <div className="w-32 h-32 rounded-full border-8 border-[#FAF8FF] border-t-[#102844] flex items-center justify-center shadow-inner">
              <div className="text-center">
                <span className="text-3xl font-extrabold text-[#172B45] font-mono block">
                  {overall}%
                </span>
                <span className="text-[10px] font-bold text-[#536174] uppercase tracking-wider block">
                  {gradeLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5EAF1] text-[11px] text-[#536174] w-full text-center">
            Evidence grounded in candidate verbatim transcript
          </div>
        </div>

        {/* Radar & Dimension Bars */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E7E3F5" />
                <PolarAngleAxis dataKey="subject" stroke="#51607A" tick={{ fontSize: 10 }} />
                <Radar name="Candidate" dataKey="score" stroke="#102844" fill="#102844" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5 text-xs">
            <span className="text-[10px] font-mono font-bold text-[#758196] uppercase tracking-wider block border-b border-[#E7E3F5] pb-1">
              Competency Breakdown
            </span>
            {dimensions.slice(0, 6).map((d) => (
              <div key={d.dimension_id} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="font-semibold text-[#172B45]">{d.name}</span>
                  <span className="font-mono font-bold text-[#17143F]">{d.score ?? "N/A"}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#FAF8FF] overflow-hidden">
                  <div
                    className="h-full bg-[#6941F5] rounded-full transition-all duration-300"
                    style={{ width: `${d.score || 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 10 EVIDENCE-BASED DIMENSIONS DETAIL ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#17143F]" />
            <h3 className="text-base font-bold text-[#172B45] m-0">
              10 Evaluated Dimensions with Transcript Evidence
            </h3>
          </div>
          <span className="text-xs font-mono text-[#758196]">Explicit Rubric Standards</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {dimensions.map((dim) => (
            <div
              key={dim.dimension_id}
              className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#172B45]">{dim.name}</span>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                    dim.score && dim.score >= 75
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : dim.score
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  }`}
                >
                  {dim.score ? `${dim.score}/100` : "Not enough evidence"}
                </span>
              </div>

              <p className="text-[11px] text-[#536174] leading-relaxed m-0">
                {dim.description}
              </p>

              {dim.evidence_quote && (
                <div className="p-2 rounded-lg bg-white border border-[#E5EAF1] text-[11px] text-[#334155] italic flex items-start gap-1.5">
                  <Quote size={12} className="shrink-0 text-[#17143F] mt-0.5" />
                  <span>&quot;{dim.evidence_quote}&quot;</span>
                </div>
              )}

              {dim.actionable_tip && (
                <div className="text-[11px] font-medium text-[#17143F] flex items-center gap-1 pt-0.5">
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
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#E5EAF1] pb-3">
            <BookOpen size={18} className="text-[#17143F]" />
            <h3 className="text-base font-bold text-[#172B45] m-0">
              Turn-by-Turn Question Analysis & Sample Structures
            </h3>
          </div>

          <div className="space-y-4">
            {questionsFeedback.map((qf, i) => (
              <div key={i} className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-[#17143F] uppercase bg-[#EBF1FA] px-2 py-0.5 rounded-md border border-[#6941F5]/20">
                    Question {qf.question_number || i + 1}
                  </span>
                  <span className="font-mono font-bold text-[#17143F]">{qf.score}% ({qf.grade})</span>
                </div>

                <p className="font-bold text-[#172B45] text-xs sm:text-sm m-0">
                  {qf.question_text}
                </p>

                {/* Candidate response quote */}
                {qf.candidate_answer && (
                  <div className="p-2.5 rounded-xl bg-white border border-[#E5EAF1] space-y-1">
                    <span className="text-[10px] font-mono text-[#758196] block uppercase">What you said:</span>
                    <p className="text-xs text-[#334155] italic m-0">&quot;{qf.candidate_answer}&quot;</p>
                  </div>
                )}

                {/* Covered & Missed Concepts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {qf.covered_concepts && qf.covered_concepts.length > 0 && (
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <span className="font-bold block mb-0.5">Verified Concepts:</span>
                      <span>{qf.covered_concepts.join(", ")}</span>
                    </div>
                  )}
                  {qf.missing_concepts && qf.missing_concepts.length > 0 && (
                    <div className="p-2 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                      <span className="font-bold block mb-0.5">Missed Concepts to Add:</span>
                      <span>{qf.missing_concepts.join(", ")}</span>
                    </div>
                  )}
                </div>

                {/* Suggested Sample Structure */}
                {qf.suggested_sample_answer && (
                  <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#D5DCE5] space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#17143F] block">
                      Suggested Model Answer Structure:
                    </span>
                    <p className="text-xs text-[#172B45] leading-relaxed m-0">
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
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5EAF1] shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E5EAF1] pb-3">
          <Target size={18} className="text-[#17143F]" />
          <h3 className="text-base font-bold text-[#172B45] m-0">
            Personalized Revision Topics & Next Best Drill
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E5EAF1] space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#758196] uppercase block">
              High-Yield Revision Topics
            </span>
            <ul className="list-disc pl-4 space-y-1 text-[#334155] m-0">
              {revisionTopics.map((topic, i) => (
                <li key={i} className="font-medium">{topic}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-[#EBF1FA] border border-[#6941F5]/20 space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#17143F] uppercase block mb-1">
                Next Best Practice Session
              </span>
              <p className="text-xs font-bold text-[#172B45] m-0">
                {evaluation?.next_best_practice || "Launch a 15-minute diagnostic practice session to test weak concepts."}
              </p>
            </div>
            <button
              onClick={onRetry}
              className="mt-3 py-2 px-3 rounded-xl bg-[#6941F5] hover:bg-[#0c1f35] text-white font-bold text-xs cursor-pointer border-0 w-full transition text-center"
            >
              Start Next Practice Drill →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
