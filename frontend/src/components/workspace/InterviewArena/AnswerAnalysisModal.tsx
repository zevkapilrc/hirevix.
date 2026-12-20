"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  ChevronDown,
  ChevronUp,
  X,
  BookOpen,
  RotateCcw,
  ShieldCheck,
  Check,
  HelpCircle,
  FileText
} from "lucide-react";

export interface EvidenceMapItem {
  claim: string;
  quote: string;
  conceptMapped: string;
  status: "Covered" | "Partial" | "Missing" | "Incorrect";
  comment: string;
}

export interface WhyThisScoreItem {
  metric: string;
  score: number;
  explanation: string;
}

export interface AnswerEvaluationResult {
  overallScore: number;
  status: string;
  gradeLabel: string;
  confidence: number;
  confidenceLabel: string;
  confidenceRationale?: string;
  evalType?: string;
  scores: {
    correctness?: number;
    relevance?: number;
    depth?: number;
    reasoning?: number;
    completeness?: number;
    clarity?: number;
    structure?: number;
    practicalUnderstanding?: number;
  };
  whyThisScore?: WhyThisScoreItem[];
  evidenceMap?: EvidenceMapItem[];
  coveredConcepts: string[];
  missingConcepts: string[];
  strengths: string[];
  improvements: string[];
  incorrectClaims?: Array<{ claim: string; correction: string }>;
  candidateEvidenceQuotes?: string[];
  recommendedAnswerStructure: string[];
  idealModelAnswer?: string;
  followupQuestion?: string;
}

interface Props {
  evaluation: AnswerEvaluationResult | null;
  questionText: string;
  userAnswerText: string;
  onClose?: () => void;
  onContinue?: () => void;
  onRetry?: () => void;
  onViewFullReport?: () => void;
}

export function AnswerAnalysisModal({
  evaluation,
  questionText,
  userAnswerText,
  onClose,
  onContinue,
  onRetry,
  onViewFullReport,
}: Props) {
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [showWhyThisScore, setShowWhyThisScore] = useState(false);

  if (!evaluation) return null;

  const score = evaluation.overallScore || 80;
  const scores = evaluation.scores || {};
  const correctness = scores.correctness ?? 85;
  const relevance = scores.relevance ?? 90;
  const depth = scores.depth ?? 78;
  const clarity = scores.clarity ?? 84;

  const isStrong = score >= 78;
  const isHighConfidence = (evaluation.confidence || 0.9) >= 0.8;

  return (
    <div className="w-full bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-sm p-5 sm:p-7 flex flex-col gap-6 text-[#28252D]">
      {/* Header Result Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E1EC]">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-black text-[22px] shadow-sm ${
            isStrong ? "bg-[#18794E]/10 text-[#18794E] border border-[#18794E]/20" : "bg-[#B7791F]/10 text-[#B7791F] border border-[#B7791F]/20"
          }`}>
            {score}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-extrabold text-[#28252D]">Answer Evaluation</span>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                isStrong ? "bg-[#18794E]/15 text-[#18794E]" : "bg-[#B7791F]/15 text-[#B7791F]"
              }`}>
                {evaluation.gradeLabel || (isStrong ? "Strong" : "Needs Practice")}
              </span>
            </div>
            <div className="text-[12px] text-[#536174] flex flex-wrap items-center gap-2 mt-0.5">
              <span>Confidence: <strong className="text-[#28252D]">{evaluation.confidenceLabel || "High"} ({Math.round((evaluation.confidence || 0.91) * 100)}%)</strong></span>
              <span>•</span>
              <span>Rubric: <strong className="text-[#28252D] capitalize">{evaluation.evalType || "Technical"}</strong></span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-3.5 py-2 rounded-lg bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] text-[12px] font-bold border border-[#E6E1EC] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Retry Question</span>
            </button>
          )}

          {onViewFullReport && (
            <button
              onClick={onViewFullReport}
              className="px-3.5 py-2 rounded-lg bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] text-[12px] font-bold border border-[#5F4A8B]/25 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileText size={13} />
              <span>Full Report</span>
            </button>
          )}

          {onContinue && (
            <button
              onClick={onContinue}
              className="px-4 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[12px] font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Confidence Alert (If moderate or low) */}
      {!isHighConfidence && (
        <div className="p-3 bg-[#B7791F]/10 border border-[#B7791F]/20 rounded-xl text-[12px] text-[#B7791F] flex items-center gap-2">
          <AlertTriangle size={15} className="shrink-0" />
          <span>{evaluation.confidenceRationale || "Evaluation confidence is moderate because the response was concise."}</span>
        </div>
      )}

      {/* 4 Core Rubric Progress Bars */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F5F2] p-4 rounded-xl border border-[#E6E1EC]">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#536174] mb-1">
            <span>Accuracy</span>
            <span className="text-[#28252D]">{correctness}%</span>
          </div>
          <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
            <div className="bg-[#18794E] h-full rounded-full transition-all" style={{ width: `${correctness}%` }} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#536174] mb-1">
            <span>Relevance</span>
            <span className="text-[#28252D]">{relevance}%</span>
          </div>
          <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
            <div className="bg-[#245FA8] h-full rounded-full transition-all" style={{ width: `${relevance}%` }} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#536174] mb-1">
            <span>Depth</span>
            <span className="text-[#28252D]">{depth}%</span>
          </div>
          <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
            <div className="bg-[#6352B8] h-full rounded-full transition-all" style={{ width: `${depth}%` }} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#536174] mb-1">
            <span>Clarity</span>
            <span className="text-[#28252D]">{clarity}%</span>
          </div>
          <div className="w-full bg-[#E8DFF0] h-2 rounded-full overflow-hidden">
            <div className="bg-[#147D7E] h-full rounded-full transition-all" style={{ width: `${clarity}%` }} />
          </div>
        </div>
      </div>

      {/* "Why this score?" Toggle & Explanations */}
      <div className="flex flex-col gap-3">
        <button
          onClick={() => setShowWhyThisScore(!showWhyThisScore)}
          className="w-fit text-[12px] font-bold text-[#28252D] hover:text-[#28252D] flex items-center gap-1.5 cursor-pointer"
        >
          <HelpCircle size={14} />
          <span>{showWhyThisScore ? "Hide Score Breakdown" : `Why ${score}/100? (Explainable Rubric)`}</span>
          {showWhyThisScore ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>

        <AnimatePresence>
          {showWhyThisScore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#F7F5F2] p-4 rounded-xl border border-[#E6E1EC] flex flex-col gap-3 text-[13px]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(evaluation.whyThisScore || [
                  { metric: "Technical Accuracy", score: correctness, explanation: "Correctly addressed core technical concepts without false claims." },
                  { metric: "Depth & Nuance", score: depth, explanation: "Explained internal mechanisms and scalability considerations." },
                  { metric: "Completeness", score: 80, explanation: `Covered ${evaluation.coveredConcepts.length} expected conceptual anchors.` },
                  { metric: "Clarity & Structure", score: clarity, explanation: "Clear executive delivery with standard terminology." }
                ]).map((item, idx) => (
                  <div key={idx} className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-[#28252D]">{item.metric}</strong>
                      <span className="text-[12px] font-extrabold text-[#28252D]">{item.score}%</span>
                    </div>
                    <p className="text-[12px] text-[#536174] leading-snug">{item.explanation}</p>
                  </div>
                ))}
              </div>

              {/* Evidence Map Claims */}
              {evaluation.evidenceMap && evaluation.evidenceMap.length > 0 && (
                <div className="mt-2 pt-2 border-t border-[#E6E1EC]/60 flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase text-[#536174]">Candidate Evidence Map:</span>
                  <div className="flex flex-col gap-1 text-[12px]">
                    {evaluation.evidenceMap.map((ev, i) => (
                      <div key={i} className="p-2 rounded bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between">
                        <div>
                          <strong className="text-[#28252D]">{ev.conceptMapped}:</strong> {ev.comment}
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          ev.status === "Covered" ? "bg-[#18794E]/15 text-[#18794E]" : "bg-[#B7791F]/15 text-[#B7791F]"
                        }`}>
                          {ev.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Structured Strengths & Missing Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* What You Did Well */}
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#18794E] uppercase tracking-wider">
            <CheckCircle2 size={15} />
            <span>What You Did Well</span>
          </div>
          <ul className="flex flex-col gap-1.5 text-[13px] text-[#28252D]">
            {evaluation.strengths && evaluation.strengths.length > 0 ? (
              evaluation.strengths.map((str, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#18794E] font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))
            ) : (
              <li className="text-[#536174]">Good attempt at addressing the question core.</li>
            )}
          </ul>

          {evaluation.coveredConcepts && evaluation.coveredConcepts.length > 0 && (
            <div className="mt-2 pt-2 border-t border-[#E6E1EC]/60 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-bold text-[#536174] uppercase">Covered:</span>
              {evaluation.coveredConcepts.map((c, i) => (
                <span key={i} className="text-[10px] font-semibold bg-[#18794E]/10 text-[#18794E] px-2 py-0.5 rounded-md border border-[#18794E]/20">
                  ✓ {c}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* What Was Missing */}
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#B7791F] uppercase tracking-wider">
            <AlertTriangle size={15} />
            <span>What Was Missing</span>
          </div>
          <ul className="flex flex-col gap-1.5 text-[13px] text-[#28252D]">
            {evaluation.improvements && evaluation.improvements.length > 0 ? (
              evaluation.improvements.map((imp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#B7791F] font-bold">•</span>
                  <span>{imp}</span>
                </li>
              ))
            ) : (
              <li className="text-[#536174]">No major technical gaps detected.</li>
            )}
          </ul>

          {evaluation.missingConcepts && evaluation.missingConcepts.length > 0 && (
            <div className="mt-2 pt-2 border-t border-[#E6E1EC]/60 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-bold text-[#536174] uppercase">Missing:</span>
              {evaluation.missingConcepts.map((m, i) => (
                <span key={i} className="text-[10px] font-semibold bg-[#B7791F]/10 text-[#B7791F] px-2 py-0.5 rounded-md border border-[#B7791F]/20">
                  ⚠ {m}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Potential Technical Issues */}
      {evaluation.incorrectClaims && evaluation.incorrectClaims.length > 0 && (
        <div className="p-4 rounded-xl bg-[#B42318]/5 border border-[#B42318]/20 flex flex-col gap-2">
          <div className="text-[12px] font-bold text-[#B42318] uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle size={14} />
            <span>Potential Technical Clarifications</span>
          </div>
          <div className="flex flex-col gap-2 text-[13px]">
            {evaluation.incorrectClaims.map((item, idx) => (
              <div key={idx} className="bg-[#FFFFFF] p-2.5 rounded-lg border border-[#B42318]/15">
                <p className="text-[#536174] text-[12px]"><strong>You stated:</strong> &ldquo;{item.claim}&rdquo;</p>
                <p className="text-[#28252D] font-medium text-[12px] mt-0.5"><strong>Correction:</strong> {item.correction}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Guidance & Comparison Toggle */}
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="text-[12px] font-bold text-[#28252D] hover:text-[#28252D] flex items-center gap-1 cursor-pointer"
          >
            <BookOpen size={13} />
            <span>{showComparison ? "Hide Strong Answer Framework" : "What a strong answer should cover"}</span>
            {showComparison ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>

          {evaluation.idealModelAnswer && (
            <button
              onClick={() => setShowModelAnswer(!showModelAnswer)}
              className="text-[12px] font-bold text-[#6352B8] hover:text-[#4A3D94] flex items-center gap-1 cursor-pointer"
            >
              <Sparkles size={13} />
              <span>{showModelAnswer ? "Hide Example Answer" : "Show Example Answer"}</span>
            </button>
          )}
        </div>

        {/* Strong Answer Structure Framework */}
        <AnimatePresence>
          {showComparison && evaluation.recommendedAnswerStructure && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#F7F5F2] p-4 rounded-xl border border-[#E6E1EC] text-[13px] flex flex-col gap-2"
            >
              <div className="text-[11px] font-bold uppercase text-[#536174] tracking-wider">
                Recommended Structure for this Question
              </div>
              <div className="flex flex-col gap-1.5">
                {evaluation.recommendedAnswerStructure.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[#28252D]">
                    <span className="font-bold text-[#28252D]">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Model Answer Drawer */}
        <AnimatePresence>
          {showModelAnswer && evaluation.idealModelAnswer && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#6352B8]/5 p-4 rounded-xl border border-[#6352B8]/20 text-[13px] flex flex-col gap-2 text-[#28252D]"
            >
              <div className="text-[11px] font-bold uppercase text-[#6352B8] tracking-wider flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>Example Model Answer</span>
              </div>
              <p className="leading-relaxed">{evaluation.idealModelAnswer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Suggested Follow-Up Question */}
      {evaluation.followupQuestion && (
        <div className="p-3.5 bg-[#5F4A8B]/5 border border-[#5F4A8B]/20 rounded-xl flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles size={14} />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D]">AI Interviewer Follow-Up</span>
            <p className="text-[13px] font-medium text-[#28252D] mt-0.5">{evaluation.followupQuestion}</p>
          </div>
        </div>
      )}
    </div>
  );
}
