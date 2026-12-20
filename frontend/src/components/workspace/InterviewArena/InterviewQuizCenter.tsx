"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Flame,
  Award,
  BookOpen,
  Clock,
  Check,
  ChevronRight
} from "lucide-react";

interface QuizQuestion {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctOption: string;
  explanation: string;
  whyOthersWeaker?: Record<string, string>;
  category: string;
  difficulty: string;
}

interface Props {
  targetRole?: string;
  onSelectPractice?: (category: string) => void;
}

export function InterviewQuizCenter({
  targetRole = "Software Engineer",
  onSelectPractice,
}: Props) {
  const [selectedMode, setSelectedMode] = useState<string>("daily");
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredLog, setAnsweredLog] = useState<{ qId: string; selected: string; correct: string; isCorrect: boolean }[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // 7 Quiz Modes
  const QUIZ_MODES = [
    { id: "daily", label: "Daily Challenge", desc: "Today's 5-question interview challenge", tag: "5 Min", icon: Flame },
    { id: "quick", label: "Quick Quiz", desc: "10 rapid-fire technical questions", tag: "10 Min", icon: HelpCircle },
    { id: "role", label: "Role Quiz", desc: `Specific to ${targetRole}`, tag: "Tailored", icon: BookOpen },
    { id: "technical", label: "Technical Quiz", desc: "Python, SQL, System Design, and DSA", tag: "In-Depth", icon: Sparkles },
    { id: "behavioral", label: "Behavioral Quiz", desc: "Situational judgment and STAR scenarios", tag: "Leadership", icon: Award },
    { id: "readiness", label: "Readiness Quiz", desc: "Broad assessment of interview readiness", tag: "Diagnostic", icon: Clock },
    { id: "weak_skill", label: "Weak Skill Quiz", desc: "Focus on previously missed concepts", tag: "Targeted", icon: RotateCcw },
  ];

  // Fetch quiz questions from backend
  const startQuiz = async (mode: string) => {
    setSelectedMode(mode);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setCurrentQIndex(0);
    setScore(0);
    setAnsweredLog([]);
    setQuizCompleted(false);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/quiz?mode=${mode}&count=5`);
      if (res.ok) {
        const json = await res.json();
        setQuestions(json.quizzes || []);
      }
    } catch (e) {
      console.error("Failed to load quiz from API, using fallback data:", e);
    }
    setQuizStarted(true);
  };

  const currentQ = questions[currentQIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(optId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption || isAnswerSubmitted || !currentQ) return;

    const isCorrect = selectedOption === currentQ.correctOption;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnsweredLog((prev) => [
      ...prev,
      {
        qId: currentQ.id,
        selected: selectedOption,
        correct: currentQ.correctOption,
        isCorrect: isCorrect
      }
    ]);
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerSubmitted(false);

    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  // ── 1. MODE SELECTION SCREEN ─────────────────────────────────────
  if (!quizStarted) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#28252D]">
        <div>
          <h2 className="text-[20px] font-black text-[#28252D] tracking-tight">Interview Quiz Center</h2>
          <p className="text-[13px] text-[#536174] mt-0.5">
            Test interview concepts, situational judgment, and technical frameworks with instant explanations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUIZ_MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <div
                key={mode.id}
                onClick={() => startQuiz(mode.id)}
                className="p-5 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] hover:border-[#147D7E]/50 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-[#147D7E]/10 text-[#147D7E] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="text-[10px] font-bold uppercase text-[#147D7E] bg-[#147D7E]/10 px-2 py-0.5 rounded-md">
                      {mode.tag}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-extrabold text-[#28252D] group-hover:text-[#147D7E] transition-colors">
                    {mode.label}
                  </h3>
                  <p className="text-[12px] text-[#536174] mt-1 leading-relaxed">
                    {mode.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#E6E1EC]/60 text-[12px] font-bold text-[#147D7E]">
                  <span>Start Quiz</span>
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── 2. QUIZ COMPLETION SCREEN ────────────────────────────────────
  if (quizCompleted) {
    const totalQ = questions.length;
    const pct = Math.round((score / Math.max(1, totalQ)) * 100);

    return (
      <div className="max-w-2xl mx-auto bg-[#FFFFFF] p-6 sm:p-8 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-6 text-[#28252D]">
        <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#147D7E]">Quiz Complete</span>
            <h2 className="text-[20px] font-black text-[#28252D]">Performance Summary</h2>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#147D7E]/10 text-[#147D7E] flex items-center justify-center font-black text-[18px]">
            {score}/{totalQ}
          </div>
        </div>

        <div className="p-4 bg-[#F7F5F2] rounded-xl border border-[#E6E1EC] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-[#536174] uppercase">Accuracy Rate</span>
            <div className="text-[24px] font-black text-[#28252D]">{pct}%</div>
          </div>
          <span className={`text-[12px] font-bold px-3 py-1 rounded-full ${
            pct >= 80 ? "bg-[#18794E]/15 text-[#18794E]" : "bg-[#B7791F]/15 text-[#B7791F]"
          }`}>
            {pct >= 80 ? "Excellent Readiness" : "Needs Review"}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setQuizStarted(false)}
            className="px-4 py-2 rounded-xl bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] text-[12px] font-bold border border-[#E6E1EC] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Choose Another Quiz</span>
          </button>

          <button
            onClick={() => startQuiz(selectedMode)}
            className="px-5 py-2.5 rounded-xl bg-[#147D7E] hover:bg-[#0F6061] text-white text-[13px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <span>Retake Challenge</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    );
  }

  // ── 3. ACTIVE QUIZ QUESTION SCREEN ───────────────────────────────
  if (!currentQ) return null;

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5 text-[#28252D]">
      {/* Top Question Step & Category */}
      <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E6E1EC] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-bold bg-[#147D7E]/10 text-[#147D7E] px-2.5 py-0.5 rounded-md border border-[#147D7E]/20">
            {currentQ.category}
          </span>
          <span className="text-[12px] text-[#536174] font-medium">Difficulty: {currentQ.difficulty}</span>
        </div>

        <div className="text-[12px] font-bold text-[#536174]">
          Question <strong className="text-[#28252D]">{currentQIndex + 1}</strong> of {questions.length}
        </div>
      </div>

      {/* Question Statement */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
        <h3 className="text-[16px] sm:text-[18px] font-bold text-[#28252D] leading-relaxed">
          {currentQ.question}
        </h3>

        {/* Options List */}
        <div className="flex flex-col gap-2.5 pt-2">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = isAnswerSubmitted && opt.id === currentQ.correctOption;
            const isWrongSelected = isAnswerSubmitted && isSelected && !isCorrect;

            let borderClass = "border-[#E6E1EC] hover:border-[#147D7E]/40 bg-[#F7F5F2]";
            if (isSelected && !isAnswerSubmitted) {
              borderClass = "border-[#147D7E] bg-[#147D7E]/5 text-[#147D7E] font-bold";
            } else if (isCorrect) {
              borderClass = "border-[#18794E] bg-[#18794E]/10 text-[#18794E] font-bold";
            } else if (isWrongSelected) {
              borderClass = "border-[#B42318] bg-[#B42318]/10 text-[#B42318]";
            }

            return (
              <div
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                className={`p-3.5 rounded-xl border text-[13px] flex items-center justify-between transition-all cursor-pointer ${borderClass}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[12px] ${
                    isCorrect
                      ? "bg-[#18794E] text-white"
                      : isWrongSelected
                      ? "bg-[#B42318] text-white"
                      : isSelected
                      ? "bg-[#147D7E] text-white"
                      : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#536174]"
                  }`}>
                    {opt.id}
                  </div>
                  <span>{opt.text}</span>
                </div>

                {isCorrect && <CheckCircle2 size={16} className="text-[#18794E]" />}
                {isWrongSelected && <XCircle size={16} className="text-[#B42318]" />}
              </div>
            );
          })}
        </div>

        {/* Submit / Next Button */}
        <div className="flex items-center justify-end pt-3">
          {!isAnswerSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedOption}
              className="px-6 py-2.5 rounded-xl bg-[#147D7E] hover:bg-[#0F6061] disabled:opacity-50 text-white text-[13px] font-bold transition-all shadow-sm cursor-pointer"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[13px] font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
            >
              <span>{currentQIndex < questions.length - 1 ? "Next Question" : "View Final Score"}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Explanation Drawer (Shows immediately after submit) */}
      {isAnswerSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4 text-[13px]"
        >
          {/* Explanation Header */}
          <div className="flex items-center gap-2">
            {selectedOption === currentQ.correctOption ? (
              <span className="text-[12px] font-bold text-[#18794E] bg-[#18794E]/10 px-2.5 py-1 rounded-md flex items-center gap-1">
                <CheckCircle2 size={14} /> Correct Answer
              </span>
            ) : (
              <span className="text-[12px] font-bold text-[#B42318] bg-[#B42318]/10 px-2.5 py-1 rounded-md flex items-center gap-1">
                <XCircle size={14} /> Incorrect - Correct option is {currentQ.correctOption}
              </span>
            )}
          </div>

          {/* Why Correct Works */}
          <div className="p-3.5 bg-[#F7F5F2] rounded-xl border border-[#E6E1EC]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#147D7E] block mb-1">
              Why the correct answer works:
            </span>
            <p className="leading-relaxed text-[#28252D]">{currentQ.explanation}</p>
          </div>

          {/* Why Other Alternatives Are Weaker */}
          {currentQ.whyOthersWeaker && (
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">
                Why other alternatives are weaker:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                {Object.entries(currentQ.whyOthersWeaker).map(([key, reason]) => (
                  <div key={key} className="p-2.5 bg-[#F7F5F2] rounded-lg border border-[#E6E1EC]">
                    <strong className="text-[#28252D]">Option {key}:</strong> {reason}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
