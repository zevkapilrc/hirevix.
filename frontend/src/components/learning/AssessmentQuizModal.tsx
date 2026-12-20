"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { auth } from "@/src/lib/firebase";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

async function getOptionalAuthHeaders(extra: Record<string, string> = {}) {
  const headers: Record<string, string> = { ...extra };
  try {
    const token = await auth.currentUser?.getIdToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {}
  return headers;
}

interface AssessmentQuizModalProps {
  quizId: string;
  onClose: () => void;
}

export function AssessmentQuizModal({ quizId, onClose }: AssessmentQuizModalProps) {
  const [loading, setLoading] = useState(true);
  const [quizData, setQuizData] = useState<any>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const headers = await getOptionalAuthHeaders();
        const res = await fetch(`${BACKEND_URL}/api/v1/learning/assessments/${quizId}`, { headers });
        const data = await res.json().catch(() => ({}));
        if (mounted && res.ok && data.success) {
          setQuizData(data);
        } else if (mounted && !res.ok) {
          toast.error("Could not load assessment questions.");
        }
      } catch (err) {
        console.error("Failed to load assessment:", err);
        if (mounted) toast.error("Could not load assessment questions.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [quizId]);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (result) return; // Locked once submitted
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleSubmit = async () => {
    if (!quizData) return;
    const answeredCount = Object.keys(selectedAnswers).length;
    if (answeredCount < quizData.questions.length) {
      toast.error(`Please answer all questions (${answeredCount}/${quizData.questions.length} answered).`);
      return;
    }

    setIsSubmitting(true);
    try {
      const headers = await getOptionalAuthHeaders({ "Content-Type": "application/json" });
      const res = await fetch(`${BACKEND_URL}/api/v1/learning/assessments/submit`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          assessment_id: quizId,
          user_id: auth.currentUser?.uid || "anonymous",
          answers: selectedAnswers,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setResult(data);
        if (data.passed) {
          toast.success(`Passed with ${data.score_percent}%! Skill validated into Career DNA.`);
        } else {
          toast.error(`Scored ${data.score_percent}%. Passing score is 70%. Review explanations below.`);
        }
      } else {
        toast.error(data?.detail || "Failed to submit assessment.");
      }
    } catch {
      toast.error("Failed to submit assessment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#000000]/80  animate-in fade-in duration-200">
      <div className="bg-[#FFFFFF] w-full max-w-3xl max-h-[90vh] rounded-[28px] border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden font-sans">
        {/* HEADER */}
        <div className="p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5F4A8B] uppercase tracking-wider">
              <Award className="w-4 h-4" /> Skill Verification Assessment
            </div>
            <h2 className="text-xl font-bold font-display text-[#28252D] mt-1">
              {quizData ? quizData.title : "Topic Assessment"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border border-transparent hover:border-[#E6E1EC] transition-all"
            aria-label="Close Assessment"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          {loading ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#5F4A8B] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-[#575163] font-mono">Loading verified assessment...</p>
            </div>
          ) : result ? (
            /* RESULTS SCREEN */
            <div className="space-y-6">
              <div
                className={`p-6 rounded-2xl border text-center space-y-3 ${
                  result.passed
                    ? "bg-emerald-50/70 border-[#CBE3D6] text-emerald-950"
                    : "bg-rose-50/70 border-[#F2D2D2]/50 text-rose-950"
                }`}
              >
                <div className="inline-flex p-3 rounded-full bg-[#FFFFFF] shadow-sm">
                  {result.passed ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-[#B74747]" />
                  )}
                </div>
                <h3 className="text-2xl font-bold font-display">
                  {result.passed ? "Assessment Passed!" : "Assessment Incomplete"}
                </h3>
                <p className="text-sm font-semibold">
                  Score: {result.score_percent}% ({result.correct_count} / {result.total_questions} correct)
                </p>
                {result.passed ? (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-[#287A55] text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified Competency Ingested into Career DNA
                  </div>
                ) : (
                  <p className="text-xs text-[#B74747] max-w-md mx-auto">
                    You need 70% to pass. Study the detailed question explanations below and retake whenever you&apos;re ready.
                  </p>
                )}
              </div>

              {/* DETAILED QUESTION BREAKDOWN */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#575163]">
                  Answer Explanations & Verification Evidence
                </h4>
                {result.feedback.map((item: any, idx: number) => (
                  <div
                    key={item.question_id || idx}
                    className={`p-5 rounded-2xl border ${
                      item.is_correct
                        ? "bg-emerald-50/40 border-emerald-100"
                        : "bg-rose-50/40 border-rose-100"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}.
                      </span>
                      <div className="space-y-2 flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#28252D]">
                          {item.question}
                        </p>
                        <div className="text-xs space-y-1">
                          <p className={item.is_correct ? "text-[#287A55] font-medium" : "text-[#B74747] font-medium"}>
                            Your choice: Option {item.user_choice + 1} {item.is_correct ? "✓" : "✗"}
                          </p>
                          {!item.is_correct && (
                            <p className="text-[#287A55] font-medium">
                              Correct answer: Option {item.correct_choice + 1}
                            </p>
                          )}
                          <p className="text-xs text-[#575163] bg-[#FFFFFF] p-3 rounded-xl border border-[#E6E1EC]/60 mt-2">
                            <strong>Explanation:</strong> {item.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* QUESTIONS SCREEN */
            <div className="space-y-6">
              {quizData?.questions.map((q: any, qIdx: number) => {
                const currentSelection = selectedAnswers[q.id];

                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF]/40 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#5F4A8B]/10 text-[#5F4A8B] text-xs font-bold flex items-center justify-center shrink-0">
                        {qIdx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-[#28252D] leading-snug">
                          {q.question}
                        </h4>
                        <span className="text-[10px] font-semibold text-[#5F4A8B] uppercase tracking-wider">
                          Competency: {q.skill}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 pl-9">
                      {q.options.map((opt: string, optIdx: number) => {
                        const isSelected = currentSelection === optIdx;

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-full text-left p-3 rounded-xl text-xs sm:text-sm transition-all flex items-center gap-3 border ${
                              isSelected
                                ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                                : "bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC]"
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                isSelected
                                  ? "border-white bg-[#FFFFFF] text-[#5F4A8B]"
                                  : "border-[#E6E1EC] text-[#575163]"
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 sm:px-8 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
          {result ? (
            <>
              <button
                onClick={handleRetake}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#575163] hover:text-[#28252D] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] transition-all flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Assessment
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all shadow-sm"
              >
                Close & Return
              </button>
            </>
          ) : (
            <>
              <span className="text-xs text-[#575163]">
                {Object.keys(selectedAnswers).length} of {quizData?.questions?.length || 0} answered
              </span>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || loading}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 transition-all shadow-sm flex items-center gap-2"
              >
                {isSubmitting ? "Grading..." : "Submit for Evaluation"} <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
