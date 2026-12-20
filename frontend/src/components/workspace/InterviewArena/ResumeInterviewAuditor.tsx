"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Send,
  HelpCircle,
  ChevronRight
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface ResumeQuestion {
  id: string;
  type: string;
  category: string;
  difficulty: string;
  question: string;
  sourceSection: string;
  sourceText: string;
  claim: string;
  whyAsked: string;
  expectedConcepts: string[];
  followups?: string[];
}

export function ResumeInterviewAuditor() {
  const { resumeData } = useResume();
  const { profile } = useCareerProfileStore();

  const [questions, setQuestions] = useState<ResumeQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerEvaluationResult | null>(null);
  const [showProvenance, setShowProvenance] = useState(true);

  // Fetch or generate resume questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const payload = resumeData || {
          projects: profile.projects,
          experience: profile.experience,
          skills: profile.skills
        };

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/resume-questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const json = await res.json();
          setQuestions(json.questions || []);
        }
      } catch (e) {
        console.error("Error fetching resume questions:", e);
      }
    };
    fetchQuestions();
  }, [resumeData, profile]);

  const currentQ = questions[currentIdx];

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim() || isEvaluating || !currentQ) return;

    setIsEvaluating(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQ.question,
          user_answer: userAnswer.trim(),
          category: "resume",
          expected_concepts: currentQ.expectedConcepts
        })
      });

      if (res.ok) {
        const json = await res.json();
        setEvaluation(json.evaluation);
      }
    } catch (e) {
      console.error("Resume answer evaluation error:", e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = () => {
    setEvaluation(null);
    setUserAnswer("");
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setCurrentIdx(0);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] text-center flex flex-col items-center gap-3">
        <div className="w-6 h-6 border-2 border-[#5F4A8B] border-t-transparent rounded-full animate-spin" />
        <h3 className="text-[14px] font-bold text-[#28252D]">Auditing verified resume data...</h3>
        <p className="text-[12px] text-[#536174]">Extracting projects, skills, and metrics for tailored interrogation.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#28252D]">
      {/* Top Header Card */}
      <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E1EC] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-sm">
            <FileText size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-[#28252D]">Resume-Grounding Audit</h2>
              <span className="text-[10px] font-bold bg-[#18794E]/10 text-[#18794E] px-2 py-0.5 rounded-full border border-[#18794E]/20">
                Verified Claims
              </span>
            </div>
            <p className="text-[12px] text-[#536174]">
              Questions generated strictly from your uploaded resume. Zero fabricated information.
            </p>
          </div>
        </div>

        <div className="text-[12px] font-bold text-[#536174]">
          Question <strong className="text-[#28252D]">{currentIdx + 1}</strong> of {questions.length}
        </div>
      </div>

      {/* Provenance Box ("Why was I asked this?") */}
      {currentQ && (
        <div className="bg-[#F7F5F2] p-4 sm:p-5 rounded-2xl border border-[#E6E1EC] flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#28252D]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={15} />
              <span>Question Provenance - Why Was I Asked This?</span>
            </div>
            <span className="text-[#536174]">Section: {currentQ.sourceSection}</span>
          </div>

          <p className="text-[13px] text-[#28252D] font-medium leading-relaxed bg-[#FFFFFF] p-3 rounded-xl border border-[#E6E1EC]">
            &ldquo;{currentQ.sourceText}&rdquo;
          </p>

          <p className="text-[12px] text-[#536174] italic">
            {currentQ.whyAsked}
          </p>
        </div>
      )}

      {/* Question Card */}
      {currentQ && (
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#5F4A8B]/10 text-white px-2.5 py-0.5 rounded-md">
              {currentQ.category}
            </span>
            <span className="text-[12px] text-[#536174]">Difficulty: {currentQ.difficulty}</span>
          </div>

          <h3 className="text-[17px] font-extrabold text-[#28252D] leading-relaxed">
            {currentQ.question}
          </h3>
        </div>
      )}

      {/* Answer Area or Evaluation Result */}
      {evaluation ? (
        <AnswerAnalysisModal
          evaluation={evaluation}
          questionText={currentQ.question}
          userAnswerText={userAnswer}
          onContinue={handleNextQuestion}
          onRetry={() => setEvaluation(null)}
        />
      ) : (
        <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
          <label className="text-[12px] font-bold uppercase tracking-wider text-[#536174]">
            Your Evidence-Based Response
          </label>

          <textarea
            rows={6}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Explain the architectural choices, tools utilized, root causes, and quantifiable outcomes achieved in this project..."
            className="w-full p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] leading-relaxed resize-none"
          />

          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] text-[#536174]">
              Your response will be audited for technical grounding against your resume claims.
            </span>

            <button
              onClick={handleSubmitAnswer}
              disabled={!userAnswer.trim() || isEvaluating}
              className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-[13px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {isEvaluating ? (
                <span>Auditing Answer...</span>
              ) : (
                <>
                  <span>Submit Audit Response</span>
                  <Send size={13} />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
