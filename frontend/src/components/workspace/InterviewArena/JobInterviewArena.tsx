"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Plus,
  Send,
  RotateCcw,
  Target,
  FileCheck
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface Props {
  jobId?: string;
  targetRole?: string;
  companyName?: string;
}

export function JobInterviewArena({
  jobId = "sample-job",
  targetRole = "Senior Software Engineer",
  companyName = "Top Tech Employer",
}: Props) {
  const { profile, addMissingSkill } = useCareerProfileStore();

  const [jobData, setJobData] = useState<any>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<AnswerEvaluationResult | null>(null);
  const [addedGaps, setAddedGaps] = useState<string[]>([]);

  useEffect(() => {
    const fetchJobQuestions = async () => {
      try {
        const payload = {
          title: targetRole,
          company: companyName,
          matchScore: 87,
          requiredSkills: ["High-Scale Microservices", "PostgreSQL Optimization", "Redis Caching"],
          missingSkills: ["AWS Cloud Deployment (ECS/Fargate)", "Distributed Caching"],
          industry: "Enterprise Cloud Platforms"
        };

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/job-questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ job_data: payload })
        });

        if (res.ok) {
          const json = await res.json();
          setJobData(json.data);
        }
      } catch (e) {
        console.error("Failed to load job interview questions:", e);
      }
    };
    fetchJobQuestions();
  }, [jobId, targetRole, companyName]);

  const questions = jobData?.questions || [];
  const currentQ = questions[currentIdx];

  const handleAddGapToGrowth = (skillName: string) => {
    addMissingSkill(skillName, targetRole);
    setAddedGaps([...addedGaps, skillName]);
  };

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
          category: "technical",
          expected_concepts: currentQ.expectedConcepts
        })
      });

      if (res.ok) {
        const json = await res.json();
        setEvaluation(json.evaluation);
      }
    } catch (e) {
      console.error("Job interview evaluation error:", e);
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

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6 text-[#28252D]">
      {/* Top Header Card */}
      <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#245FA8] text-white flex items-center justify-center shadow-sm">
              <Building2 size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[16px] font-extrabold text-[#28252D]">
                  {companyName} · {targetRole}
                </h2>
                <span className="text-[10px] font-bold bg-[#245FA8]/10 text-[#245FA8] px-2 py-0.5 rounded-full border border-[#245FA8]/20">
                  Job Grounded
                </span>
              </div>
              <p className="text-[12px] text-[#536174]">
                Targeted preparation aligning your resume against verified job requirements.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-[#536174]">Job Match</div>
              <div className="text-[20px] font-black text-[#18794E]">{jobData?.matchScore || 87}%</div>
            </div>
            <div className="h-8 w-[1px] bg-[#E8DFF0]" />
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-[#536174]">Readiness</div>
              <div className="text-[20px] font-black text-[#28252D]">{jobData?.interviewReadiness || 74}%</div>
            </div>
          </div>
        </div>

        {/* Missing Skill Gaps Callout with Growth Path Action */}
        {jobData?.missingAreas && jobData.missingAreas.length > 0 && (
          <div className="p-4 bg-[#F7F5F2] rounded-xl border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B7791F] flex items-center gap-1.5">
                <AlertTriangle size={14} /> Identified Gaps for this Role
              </span>
              <p className="text-[12px] text-[#536174] mt-0.5">
                Targeted interview questions will test: <strong>{jobData.missingAreas.join(", ")}</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {jobData.missingAreas.map((skill: string) => {
                const isAdded = addedGaps.includes(skill);
                return (
                  <button
                    key={skill}
                    onClick={() => handleAddGapToGrowth(skill)}
                    disabled={isAdded}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                      isAdded
                        ? "bg-[#18794E]/15 text-[#18794E] border border-[#18794E]/30"
                        : "bg-[#5F4A8B] text-white hover:bg-[#49376F]"
                    }`}
                  >
                    {isAdded ? <CheckCircle2 size={12} /> : <Plus size={12} />}
                    <span>{isAdded ? "Added to Growth Path" : `Add ${skill} to Growth`}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Question Statement */}
      {currentQ && (
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#245FA8]/10 text-[#245FA8] px-2.5 py-0.5 rounded-md">
              {currentQ.category}
            </span>
            <span className="text-[12px] text-[#536174]">Difficulty: {currentQ.difficulty}</span>
          </div>

          <h3 className="text-[17px] font-extrabold text-[#28252D] leading-relaxed">
            {currentQ.question}
          </h3>

          <p className="text-[12px] text-[#536174] italic">
            Why this question: {currentQ.whyAsked}
          </p>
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
            Your Response for {companyName}
          </label>

          <textarea
            rows={6}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Explain how your engineering experience aligns with this requirement, describing specific architectural trade-offs..."
            className="w-full p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#245FA8] leading-relaxed resize-none"
          />

          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] text-[#536174]">
              Evaluated against role-specific requirements and company context.
            </span>

            <button
              onClick={handleSubmitAnswer}
              disabled={!userAnswer.trim() || isEvaluating}
              className="px-6 py-2.5 rounded-xl bg-[#245FA8] hover:bg-[#2855C0] disabled:opacity-50 text-white text-[13px] font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              {isEvaluating ? (
                <span>Evaluating Response...</span>
              ) : (
                <>
                  <span>Submit for Evaluation</span>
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
