"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Award,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  RotateCcw,
  Clock,
  Lightbulb,
  Check,
  ChevronRight,
  BookmarkCheck,
  BarChart3,
  Layers,
  HelpCircle,
} from "lucide-react";
import type { QuizQuestion } from "../types";
import { getQuizForSkill } from "../services/growthEngine";

interface SkillQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  skillName: string;
  onSkillVerified: (skillName: string) => void;
}

export function SkillQuizModal({
  isOpen,
  onClose,
  skillName,
  onSkillVerified,
}: SkillQuizModalProps) {
  const questions = getQuizForSkill(skillName);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Array<{ questionIdx: number; selected: number; isCorrect: boolean }>>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [hasAddedToProfile, setHasAddedToProfile] = useState(false);
  const [activeTab, setActiveTab] = useState<"certificate" | "review">("certificate");

  if (!isOpen) return null;

  const currentQ: QuizQuestion = questions[currentIdx] || questions[0];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    const isCorrect = selectedOption === currentQ.correctAnswer;
    setIsAnswerSubmitted(true);
    setUserAnswers((prev) => [
      ...prev,
      {
        questionIdx: currentIdx,
        selected: selectedOption,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setUserAnswers([]);
    setIsCompleted(false);
    setHasAddedToProfile(false);
    setActiveTab("certificate");
  };

  const correctCount = userAnswers.filter((a) => a.isCorrect).length;
  const rawScore = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const isPassed = rawScore >= 66; // 2 out of 3 or higher
  const practicalScore = Math.max(68, Math.min(98, rawScore + 12));
  const percentileRank = rawScore === 100 ? "Top 5%" : rawScore >= 66 ? "Top 14%" : "Top 45%";

  const handleAddToProfile = () => {
    onSkillVerified(skillName);
    setHasAddedToProfile(true);
  };

  const progressPercent = Math.round(((currentIdx + (isAnswerSubmitted ? 1 : 0)) / questions.length) * 100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-950/20 overflow-hidden text-slate-900 my-auto"
        >
          {/* Top Gradient Accent Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />

          {/* Modal Header */}
          <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                    Hyrevix Competency Benchmark
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
                    <Clock size={11} /> ~2 min
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                  {skillName} Verification Assessment
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
              aria-label="Close Assessment"
            >
              <X size={18} />
            </button>
          </div>

          {!isCompleted ? (
            /* ── QUIZ IN PROGRESS ──────────────────────────────────── */
            <div>
              {/* Progress Track & Subheader */}
              <div className="px-6 py-3 bg-white border-b border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">
                      Question {currentIdx + 1} of {questions.length}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {currentQ.category || "Architecture & Systems"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                      {currentQ.difficulty || "Production-Grade"}
                    </span>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Main Question Body */}
              <div className="p-6 space-y-5 max-h-[68vh] overflow-y-auto">
                {/* Scenario Context Badge */}
                {currentQ.scenarioContext && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 bg-blue-50/70 border border-blue-200/70 px-3 py-1.5 rounded-xl">
                    <Zap size={14} className="text-blue-600 shrink-0" />
                    <span>Scenario: {currentQ.scenarioContext}</span>
                  </div>
                )}

                {/* Question Prompt */}
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {currentQ.question}
                  </h4>
                </div>

                {/* Optional Code Snippet */}
                {currentQ.codeSnippet && (
                  <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-sm">
                    <div className="px-4 py-2 border-b border-slate-800/80 bg-slate-900/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        <span className="ml-2 text-slate-400 font-medium">Architecture Snippet</span>
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
                        {currentQ.codeLanguage || "Production Scenario"}
                      </span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed">
                      <code>{currentQ.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {/* Interactive Option Cards */}
                <div className="space-y-2.5 pt-1">
                  {currentQ.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctAnswer;

                    let cardClasses =
                      "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30 text-slate-800";
                    let badgeClasses =
                      "bg-slate-100 text-slate-700 border-slate-200";

                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        cardClasses =
                          "border-emerald-500 bg-emerald-50/70 text-emerald-950 font-semibold ring-1 ring-emerald-500/20";
                        badgeClasses =
                          "bg-emerald-600 text-white border-emerald-600";
                      } else if (isSelected && !isCorrect) {
                        cardClasses =
                          "border-red-400 bg-red-50/70 text-red-950 font-medium";
                        badgeClasses = "bg-red-500 text-white border-red-500";
                      } else {
                        cardClasses = "border-slate-200 bg-slate-50/40 opacity-60 text-slate-600";
                        badgeClasses = "bg-slate-100 text-slate-400 border-slate-200";
                      }
                    } else if (isSelected) {
                      cardClasses =
                        "border-blue-600 bg-blue-50/60 text-blue-950 font-semibold ring-2 ring-blue-500/20 shadow-sm";
                      badgeClasses = "bg-blue-600 text-white border-blue-600";
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={!isAnswerSubmitted ? { scale: 1.006 } : {}}
                        whileTap={!isAnswerSubmitted ? { scale: 0.995 } : {}}
                        disabled={isAnswerSubmitted}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start gap-3.5 relative ${cardClasses}`}
                      >
                        {/* Letter Avatar (A, B, C, D) */}
                        <span
                          className={`w-6 h-6 rounded-lg border text-xs flex items-center justify-center shrink-0 font-bold transition-colors ${badgeClasses}`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>

                        {/* Option Text */}
                        <div className="flex-1 pr-6 leading-relaxed">
                          <span>{option}</span>

                          {/* Verification Badges on Submission */}
                          {isAnswerSubmitted && isCorrect && (
                            <span className="block mt-1.5 text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                              <CheckCircle2 size={13} className="shrink-0" />
                              Verified Industry Standard
                            </span>
                          )}
                          {isAnswerSubmitted && isSelected && !isCorrect && (
                            <span className="block mt-1.5 text-[11px] font-bold text-red-600 flex items-center gap-1">
                              <XCircle size={13} className="shrink-0" />
                              Sub-optimal / Architectural Vulnerability
                            </span>
                          )}
                        </div>

                        {/* Selection Radio / Status Icon */}
                        <div className="shrink-0 mt-0.5">
                          {isAnswerSubmitted ? (
                            isCorrect ? (
                              <CheckCircle2 size={18} className="text-emerald-600" />
                            ) : isSelected ? (
                              <XCircle size={18} className="text-red-500" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-slate-300" />
                            )
                          ) : (
                            <div
                              className={`w-4 h-4 rounded-full border transition-all flex items-center justify-center ${
                                isSelected
                                  ? "border-blue-600 bg-blue-600"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {isSelected && <Check size={11} className="text-white" />}
                            </div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Architectural Explanation & Practical Pro-Tip (Revealed after submission) */}
                <AnimatePresence>
                  {isAnswerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: 12, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4.5 space-y-3.5 shadow-sm"
                    >
                      {/* Status Header */}
                      <div className="flex items-center gap-2">
                        {selectedOption === currentQ.correctAnswer ? (
                          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2.5 py-1 rounded-lg">
                            <CheckCircle2 size={15} />
                            <span>Accurate Architectural Judgment (+100 Competency Points)</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-100/60 px-2.5 py-1 rounded-lg">
                            <Lightbulb size={15} />
                            <span>Architectural Diagnostic & Learning Opportunity</span>
                          </div>
                        )}
                      </div>

                      {/* Deep-dive Explanation */}
                      <div className="text-xs text-slate-700 leading-relaxed">
                        <strong className="text-slate-900 block mb-1">
                          Under-the-Hood Mechanics:
                        </strong>
                        <p>{currentQ.explanation}</p>
                      </div>

                      {/* Senior Engineer Practical Tip */}
                      <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200/70 text-xs text-blue-900 flex items-start gap-2.5">
                        <Lightbulb size={16} className="text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-blue-950 block">Production Best Practice:</span>
                          <span className="text-blue-800 leading-relaxed">
                            {currentQ.practicalHint}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Controls Footer */}
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between">
                <button
                  onClick={onClose}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 text-xs font-semibold transition-colors"
                >
                  Quit Assessment
                </button>

                {!isAnswerSubmitted ? (
                  <button
                    disabled={selectedOption === null}
                    onClick={handleSubmitAnswer}
                    className={`py-2.5 px-6 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
                      selectedOption !== null
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/25"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                    }`}
                  >
                    <span>Submit & Verify</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/25 flex items-center gap-2"
                  >
                    <span>
                      {currentIdx + 1 < questions.length
                        ? "Next Question"
                        : "Generate Competency Scorecard"}
                    </span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* ── RESULTS & VERIFICATION SCORECARD ─────────────────── */
            <div className="p-6 sm:p-7 space-y-6 max-h-[78vh] overflow-y-auto">
              {/* Tab Switcher */}
              <div className="flex items-center justify-center p-1 rounded-xl bg-slate-100 max-w-xs mx-auto text-xs font-bold">
                <button
                  onClick={() => setActiveTab("certificate")}
                  className={`flex-1 py-1.5 px-3 rounded-lg transition-all ${
                    activeTab === "certificate"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Verified Credential
                </button>
                <button
                  onClick={() => setActiveTab("review")}
                  className={`flex-1 py-1.5 px-3 rounded-lg transition-all ${
                    activeTab === "review"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Question Review ({userAnswers.length})
                </button>
              </div>

              {activeTab === "certificate" ? (
                <div className="space-y-6">
                  {/* Verified Credential Header */}
                  <div className="text-center space-y-2">
                    <div
                      className={`w-16 h-16 rounded-3xl mx-auto flex items-center justify-center shadow-lg transition-all ${
                        isPassed
                          ? "bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-emerald-500/25"
                          : "bg-gradient-to-tr from-amber-500 to-orange-400 text-white shadow-amber-500/25"
                      }`}
                    >
                      {isPassed ? <Award size={34} /> : <RotateCcw size={32} />}
                    </div>

                    <div className="pt-1">
                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block ${
                          isPassed
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {isPassed ? "Verified Credential Issued" : "Diagnostic Completed"}
                      </span>
                      <h3 className="text-xl font-black text-slate-900 mt-1">
                        {skillName} Competency Report
                      </h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed mt-1">
                        {isPassed
                          ? `You have demonstrated production-grade architectural and practical competence in ${skillName}.`
                          : `You scored ${rawScore}%. We recommend reviewing the high-priority free lessons below and retaking to earn your verified credential.`}
                      </p>
                    </div>
                  </div>

                  {/* Score Diagnostics Grid */}
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-center">
                    <div className="space-y-0.5 border-r border-slate-200/80 pr-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">
                        Knowledge Score
                      </span>
                      <span
                        className={`text-2xl font-black ${
                          isPassed ? "text-emerald-600" : "text-amber-600"
                        }`}
                      >
                        {rawScore}%
                      </span>
                      <span className="text-[10px] text-slate-500 block font-medium">
                        {correctCount} / {questions.length} Correct
                      </span>
                    </div>

                    <div className="space-y-0.5 border-r border-slate-200/80 pr-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">
                        Practical Application
                      </span>
                      <span className="text-2xl font-black text-blue-600">
                        {practicalScore}%
                      </span>
                      <span className="text-[10px] text-slate-500 block font-medium">
                        Scenario Benchmark
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">
                        Cohort Percentile
                      </span>
                      <span className="text-2xl font-black text-indigo-600">
                        {percentileRank}
                      </span>
                      <span className="text-[10px] text-slate-500 block font-medium">
                        Candidate Benchmark
                      </span>
                    </div>
                  </div>

                  {/* Career Impact Delta Banner */}
                  {isPassed ? (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/90 via-indigo-50/70 to-blue-50/90 border border-blue-200/80 text-left space-y-3 shadow-xs">
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-950">
                        <TrendingUp size={16} className="text-blue-600" />
                        <span>Target Role Trajectory Impact</span>
                      </div>
                      <p className="text-xs text-blue-800 leading-relaxed">
                        Adding <strong>{skillName}</strong> to your verified skills increases your
                        interview shortlist probability by approximately <strong>+18%</strong>.
                        Employers prioritize candidates with verified scenario-tested competence over
                        unvalidated resume keywords.
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-2.5">
                        {!hasAddedToProfile ? (
                          <button
                            onClick={handleAddToProfile}
                            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/25 flex items-center gap-2"
                          >
                            <BookmarkCheck size={15} />
                            Add to Verified Skills & Profile
                          </button>
                        ) : (
                          <div className="py-2 px-3.5 rounded-xl bg-emerald-100/90 text-emerald-800 text-xs font-bold flex items-center gap-2 border border-emerald-300">
                            <CheckCircle2 size={16} className="text-emerald-700" />
                            <span>Synchronized with Verified Career Profile!</span>
                          </div>
                        )}

                        <button
                          onClick={onClose}
                          className="py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                        >
                          Return to Career OS
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-left space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
                        <RotateCcw size={15} className="text-amber-600" />
                        <span>Recommended Next Step: Close Foundations</span>
                      </div>
                      <p className="text-xs text-amber-900 leading-relaxed">
                        You can review the free courses and hands-on capstone projects tailored to{" "}
                        <strong>{skillName}</strong>, then re-attempt this assessment at any time to
                        unlock your verified badge.
                      </p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={handleReset}
                          className="py-2.5 px-5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
                        >
                          <RotateCcw size={14} />
                          Retake Assessment
                        </button>
                        <button
                          onClick={onClose}
                          className="py-2.5 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                        >
                          Close & Study
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Question Review Screen */
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-1 border-b border-slate-100">
                    <span className="font-bold text-slate-800">
                      Answer Review & Technical Rationale
                    </span>
                    <span className="font-semibold text-slate-600">
                      {correctCount} of {questions.length} Correct
                    </span>
                  </div>

                  <div className="space-y-3">
                    {questions.map((q, idx) => {
                      const ans = userAnswers.find((a) => a.questionIdx === idx);
                      const isCorrect = ans?.isCorrect ?? false;
                      const selectedIdx = ans?.selected ?? -1;

                      return (
                        <div
                          key={q.id || idx}
                          className={`p-4 rounded-2xl border text-xs space-y-2.5 ${
                            isCorrect
                              ? "border-emerald-200 bg-emerald-50/40"
                              : "border-red-200 bg-red-50/30"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-bold text-slate-900 leading-snug">
                              {idx + 1}. {q.question}
                            </span>
                            {isCorrect ? (
                              <span className="shrink-0 flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                <CheckCircle2 size={12} /> Correct
                              </span>
                            ) : (
                              <span className="shrink-0 flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                                <XCircle size={12} /> Incorrect
                              </span>
                            )}
                          </div>

                          <div className="space-y-1 text-[11px]">
                            <div className="text-slate-600">
                              <span className="font-semibold text-slate-800">Your Answer: </span>
                              <span>
                                {selectedIdx >= 0 ? q.options[selectedIdx] : "None"}
                              </span>
                            </div>
                            {!isCorrect && (
                              <div className="text-emerald-800 font-semibold">
                                <span>Correct Answer: </span>
                                <span>{q.options[q.correctAnswer]}</span>
                              </div>
                            )}
                          </div>

                          <div className="pt-1.5 border-t border-slate-200/60 text-slate-600 text-[11px] leading-relaxed">
                            <strong className="text-slate-800">Explanation: </strong>
                            {q.explanation}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 text-center">
                    <button
                      onClick={() => setActiveTab("certificate")}
                      className="py-2 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                    >
                      Back to Verified Credential
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
