"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  UserCheck,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Send,
  CheckCircle2,
  HelpCircle,
  ShieldCheck
} from "lucide-react";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface Props {
  initialType?: "behavioral" | "hr";
}

export function BehavioralHRArena({ initialType = "behavioral" }: Props) {
  const [activeTab, setActiveTab] = useState<"behavioral" | "hr">(initialType);

  const BEHAVIORAL_TOPICS = [
    "Leadership & Ownership", "Conflict Resolution", "Failure & Recovery",
    "Team Collaboration", "Communication Breakdown", "Adaptability", "Decision Making Under Uncertainty"
  ];

  const HR_TOPICS = [
    "Tell me about yourself", "Greatest Strengths & Weaknesses", "Career Goals (3-5 Years)",
    "Why Our Company?", "Why Should We Hire You?", "Salary Expectations", "Career Gaps"
  ];

  const [selectedTopic, setSelectedTopic] = useState(BEHAVIORAL_TOPICS[0]);
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerEvaluationResult | null>(null);

  // STAR Guide input helpers toggle
  const [useStarHelper, setUseStarHelper] = useState(false);
  const [situationText, setSituationText] = useState("");
  const [taskText, setTaskText] = useState("");
  const [actionText, setActionText] = useState("");
  const [resultText, setResultText] = useState("");

  const SAMPLE_QUESTIONS: Record<string, string> = {
    "Leadership & Ownership": "Tell me about a time you owned a high-stakes project with ambiguous requirements. How did you align the team and drive delivery?",
    "Conflict Resolution": "Describe a situation where you had a strong disagreement with a technical lead or product manager. How did you reach consensus?",
    "Failure & Recovery": "Tell me about a project that failed or missed a critical deadline. What was the root cause and what did you learn?",
    "Team Collaboration": "Describe an instance where you mentored a junior engineer or unblocked a cross-functional teammate under deadline pressure.",
    "Tell me about yourself": "Walk me through your career journey, highlighting your core technical competencies and what drives your engineering passion.",
    "Greatest Strengths & Weaknesses": "What is your single greatest engineering strength, and what technical area are you actively working to improve?",
    "Why Our Company?": "Why are you interested in joining our engineering organization specifically, and how do our mission and tech stack align with your goals?"
  };

  const currentQ = SAMPLE_QUESTIONS[selectedTopic] || `Discuss your experience with ${selectedTopic}, detailing specific actions taken and measurable outcomes.`;

  const handleSubmitAnswer = async () => {
    let finalAnswer = userAnswer.trim();
    if (useStarHelper && activeTab === "behavioral") {
      finalAnswer = `[Situation]: ${situationText}\n[Task]: ${taskText}\n[Action]: ${actionText}\n[Result]: ${resultText}`;
    }

    if (!finalAnswer || isEvaluating) return;

    setIsEvaluating(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentQ,
          user_answer: finalAnswer,
          category: activeTab,
        })
      });

      if (res.ok) {
        const json = await res.json();
        setEvaluation(json.evaluation);
      }
    } catch (e) {
      console.error("Behavioral/HR eval error:", e);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#28252D]">
      {/* Tab Switcher & Topic Selector */}
      <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-[#F7F5F2] p-1 rounded-xl border border-[#E6E1EC]">
            <button
              onClick={() => {
                setActiveTab("behavioral");
                setSelectedTopic(BEHAVIORAL_TOPICS[0]);
                setEvaluation(null);
              }}
              className={`px-4 py-2 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                activeTab === "behavioral"
                  ? "bg-[#5F4A8B] text-white shadow-sm"
                  : "text-[#536174] hover:text-[#28252D]"
              }`}
            >
              Behavioral (STAR)
            </button>

            <button
              onClick={() => {
                setActiveTab("hr");
                setSelectedTopic(HR_TOPICS[0]);
                setEvaluation(null);
              }}
              className={`px-4 py-2 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                activeTab === "hr"
                  ? "bg-[#5F4A8B] text-white shadow-sm"
                  : "text-[#536174] hover:text-[#28252D]"
              }`}
            >
              HR & Culture
            </button>
          </div>

          <span className="text-[12px] text-[#536174] font-medium">
            {activeTab === "behavioral" ? "STAR Rubric (Situation 15%, Task 15%, Action 30%, Result 20%)" : "HR Rubric (Clarity, Specificity, Relevance)"}
          </span>
        </div>

        {/* Topic Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
          {(activeTab === "behavioral" ? BEHAVIORAL_TOPICS : HR_TOPICS).map((topic) => (
            <button
              key={topic}
              onClick={() => {
                setSelectedTopic(topic);
                setEvaluation(null);
                setUserAnswer("");
              }}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedTopic === topic
                  ? "bg-[#5F4A8B]/10 text-white border border-[#5F4A8B]/30"
                  : "bg-[#F7F5F2] text-[#536174] border border-[#E6E1EC] hover:bg-[#FFFFFF]"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#FFFFFF] p-5 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#5F4A8B]/10 text-white px-2.5 py-0.5 rounded-md self-start">
            {selectedTopic}
          </span>
          {activeTab === "behavioral" && (
            <button
              onClick={() => setUseStarHelper(!useStarHelper)}
              className="text-[11px] font-bold text-[#28252D] hover:underline cursor-pointer self-start sm:self-auto"
            >
              {useStarHelper ? "Switch to Freeform Text" : "Use Structured STAR Helper Form"}
            </button>
          )}
        </div>

        <h3 className="text-[17px] font-extrabold text-[#28252D] leading-relaxed">
          {currentQ}
        </h3>
      </div>

      {/* Answer Area or Evaluation Result */}
      {evaluation ? (
        <AnswerAnalysisModal
          evaluation={evaluation}
          questionText={currentQ}
          userAnswerText={userAnswer || "Structured STAR response submitted."}
          onContinue={() => {
            setEvaluation(null);
            setUserAnswer("");
          }}
          onRetry={() => setEvaluation(null)}
        />
      ) : (
        <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
          {useStarHelper && activeTab === "behavioral" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
              <div>
                <label className="text-[11px] font-bold uppercase text-[#536174]">Situation (Context & Timeline)</label>
                <textarea
                  rows={3}
                  value={situationText}
                  onChange={(e) => setSituationText(e.target.value)}
                  placeholder="Set up the scenario, company context, and timeline..."
                  className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] resize-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-[#536174]">Task (Goal & Challenge)</label>
                <textarea
                  rows={3}
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="What was the specific goal, deadline, or constraint?"
                  className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] resize-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-[#536174]">Action (What YOU Personally Executed)</label>
                <textarea
                  rows={3}
                  value={actionText}
                  onChange={(e) => setActionText(e.target.value)}
                  placeholder="Detail the technical actions, debugging, and leadership you took..."
                  className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] resize-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-[#536174]">Result (Quantified Outcome & Metrics)</label>
                <textarea
                  rows={3}
                  value={resultText}
                  onChange={(e) => setResultText(e.target.value)}
                  placeholder="What was the quantified impact (e.g. 40% latency reduction)?"
                  className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] resize-none"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-bold uppercase tracking-wider text-[#536174]">
                Your Response
              </label>

              <textarea
                rows={6}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Structure your answer with concrete project examples, measurable impact, and professional reflection..."
                className="w-full p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] leading-relaxed resize-none"
              />
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] text-[#536174]">
              Evaluated with evidence grounding. Highlights personal action vs passive results.
            </span>

            <button
              onClick={handleSubmitAnswer}
              disabled={isEvaluating}
              className="px-6 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-[13px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {isEvaluating ? (
                <span>Evaluating Response...</span>
              ) : (
                <>
                  <span>Submit Answer</span>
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
